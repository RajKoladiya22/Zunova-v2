import { isEmail, normalizePhone } from "@/lib/phone";
import { isLang } from "@/lib/langs";

type Payload = {
  name?: string;
  phone?: string;
  city?: string;
  email?: string;
  role?: string;
  stage?: string;
  diet?: string;
  needs?: string[];
  consent?: boolean;
  researchConsent?: boolean;
  lang?: string;
  website?: string;
};

const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX = 30;
const PHONE_WINDOW_MS = 60 * 60 * 1000;
const PHONE_MAX = 3;
const UPSTREAM_TIMEOUT_MS = 20_000;

const ipHits = new Map<string, number[]>();
const phoneHits = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

function pruneHits(store: Map<string, number[]>, windowMs: number, now: number) {
  for (const [key, times] of store) {
    const kept = times.filter((time) => now - time < windowMs);
    if (kept.length) store.set(key, kept);
    else store.delete(key);
  }
}

function takeHit(
  store: Map<string, number[]>,
  key: string,
  windowMs: number,
  max: number,
  now: number,
) {
  pruneHits(store, windowMs, now);
  const times = store.get(key) || [];
  if (times.length >= max) return false;
  times.push(now);
  store.set(key, times);
  return true;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  const now = Date.now();
  if (!takeHit(ipHits, clientIp(request), IP_WINDOW_MS, IP_MAX, now)) {
    return json({ ok: false, error: "rate" }, 429);
  }

  if (payload.website) {
    return json({ ok: true });
  }

  const name = (payload.name || "").trim();
  const phone = normalizePhone(payload.phone || "");
  const email = (payload.email || "").trim();
  const city = (payload.city || "").trim().slice(0, 60);
  const consent = Boolean(payload.consent);
  const researchConsent = Boolean(payload.researchConsent);
  const needs = Array.isArray(payload.needs) ? payload.needs.slice(0, 12) : [];
  const hasResearch = Boolean(
    payload.role || payload.stage || payload.diet || needs.length,
  );

  if (name.length < 2 || name.length > 80) return json({ ok: false, error: "name" }, 400);
  if (!phone) return json({ ok: false, error: "phone" }, 400);
  if (!isEmail(email)) return json({ ok: false, error: "email" }, 400);
  if (!consent) return json({ ok: false, error: "consent" }, 400);
  if (hasResearch && !researchConsent) {
    return json({ ok: false, error: "research" }, 400);
  }

  const phoneKey = phone.replace(/\D/g, "");
  if (!takeHit(phoneHits, phoneKey, PHONE_WINDOW_MS, PHONE_MAX, now)) {
    return json({ ok: false, error: "rate" }, 429);
  }

  const configured = (process.env.GOOGLE_SCRIPT_URL || process.env.WAITLIST_ENDPOINT || "").trim();
  if (!configured) {
    return json({ ok: true, preview: true });
  }
  const endpoint = scriptUrl_(configured);
  if (!endpoint) {
    return json({ ok: false, error: "config" }, 500);
  }

  const record = {
    name,
    phone,
    city,
    email,
    role: researchConsent ? payload.role || "" : "",
    stage: researchConsent ? payload.stage || "" : "",
    diet: researchConsent ? payload.diet || "" : "",
    needs: researchConsent ? needs : [],
    consent: "yes",
    researchConsent: researchConsent ? "yes" : "no",
    lang: isLang(payload.lang) ? payload.lang : "en",
    source: "zunova-waitlist",
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      redirect: "follow",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    const text = await response.text();
    let parsed: { ok?: boolean } = {};
    try {
      parsed = JSON.parse(text) as { ok?: boolean };
    } catch {
      parsed = {};
    }
    if (!response.ok || parsed.ok !== true) {
      return json({ ok: false, error: "upstream" }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "upstream" }, 502);
  }
}

function scriptUrl_(endpoint: string) {
  const value = endpoint.replace(/^['"]|['"]$/g, "").trim();
  if (/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(value)) {
    return value;
  }
  if (/^[A-Za-z0-9_-]+$/.test(value)) {
    return `https://script.google.com/macros/s/${value}/exec`;
  }
  return "";
}
