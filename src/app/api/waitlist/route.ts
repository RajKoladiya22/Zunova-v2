import { isEmail, normalizePhone } from "@/lib/phone";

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

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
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
    lang: payload.lang === "hi" || payload.lang === "gu" ? payload.lang : "en",
    source: "zunova-waitlist",
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      redirect: "follow",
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
