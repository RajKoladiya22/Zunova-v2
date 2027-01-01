"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Brandmark, Logo, PrimaryLogo } from "@/components/Logo";
import { DaySteps } from "@/components/DaySteps";
import {
  JoinLink,
  JoinSubmit,
  readJoinFlight,
  type JoinFlightOrigin,
  type JoinPhase,
} from "@/components/JoinButton";
import { ValuesCards } from "@/components/ValuesCards";
import { ProblemsBento } from "@/components/ProblemsBento";
import { WhoCards } from "@/components/WhoCards";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { FooterStrand, HeroStrand, ProblemsStrand } from "@/components/Strand";
import type { Copy } from "@/lib/copy";
import { FAQ_KEYS } from "@/lib/faq";
import { LANGS, langInfo, type Lang } from "@/lib/langs";
import { isEmail, normalizePhone } from "@/lib/phone";

type Errors = {
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
  research?: string;
  send?: string;
};

const NEED_KEYS = [
  "needProtein",
  "needMeals",
  "needBreakfast",
  "needHydration",
  "needNausea",
  "needDigestion",
  "needSpice",
  "needOffice",
  "needIndian",
  "needStrength",
] as const;

// Query string to carry over when switching language, so UTM tags survive.
// "lang" is dropped because /?lang=hi redirects to /hi.
function readSearch() {
  const params = new URLSearchParams(window.location.search);
  params.delete("lang");
  const query = params.toString();
  return query ? `?${query}` : "";
}

function subscribeNothing() {
  return () => undefined;
}

function useCarrySearch() {
  return useSyncExternalStore(subscribeNothing, readSearch, () => "");
}

// Each language has its own server-rendered page (/ for English, /hi, /ta and so on).
// The page passes in its language and only that language's copy, so the browser never
// downloads the other translations.
export function WaitlistApp({ lang, t }: { lang: Lang; t: Copy }) {
  const [joined, setJoined] = useState(false);

  return (
    <div className="flex min-h-full flex-col bg-mist text-deep">
      <a
        href="#join"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.skip}
      </a>
      <Header t={t} lang={lang} />
      <main className="flex-1">
        <Hero t={t} lang={lang} onJoined={() => setJoined(true)} />
        <Solutions t={t} />
        <Why t={t} />
        <Day t={t} />
        <Who t={t} />
        <Values t={t} />
        <Faq t={t} />
        <Privacy t={t} />
      </main>
      <Footer t={t} lang={lang} />
      {joined ? null : <MobileBar t={t} />}
    </div>
  );
}

function Header({ t, lang }: { t: Copy; lang: Lang }) {
  const search = useCarrySearch();

  return (
    <header className="sticky top-0 z-40 bg-deep pt-[env(safe-area-inset-top)] text-white">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8 lg:h-20">
        <a href="#top" className="inline-flex min-h-11 items-center" aria-label="Zunova">
          <Logo tone="dark" priority />
        </a>
        <div className="flex items-center gap-2">
          <div
            className="flex rounded-full bg-tide p-1"
            role="group"
            aria-label={t.lang}
          >
            {/* Languages with a short label sit here; the menu next to them lists all of them. */}
            {LANGS.filter((item) => item.label).map((item) => {
              const current = lang === item.id;
              return (
                <a
                  key={item.id}
                  href={`${item.path}${search}`}
                  lang={item.id}
                  hrefLang={item.tag}
                  aria-label={item.name}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5 text-sm font-medium ${
                    current ? "bg-lilac text-deep" : "text-white max-[359px]:hidden"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <LanguageMenu t={t} lang={lang} search={search} />
          </div>
          <JoinLink
            href="#join"
            label={t.navJoin}
            className="hidden min-h-11 cursor-pointer items-center rounded-full bg-lilac px-5 text-sm font-semibold text-plum md:inline-flex"
          />
        </div>
      </div>
    </header>
  );
}

// Every language as a plain link, in a native <details> so the links are in the page HTML
// and the menu opens without JavaScript. The script only closes it again.
function LanguageMenu({ t, lang, search }: { t: Copy; lang: Lang; search: string }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const menu = ref.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const menu = ref.current;
      if (event.key !== "Escape" || !menu?.open) return;
      const hadFocus = menu.contains(document.activeElement);
      menu.open = false;
      if (hadFocus) menu.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={ref}
      className="group relative"
      onBlur={(event) => {
        // Close when keyboard focus moves on. Safari reports no target on a mouse click.
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) event.currentTarget.open = false;
      }}
    >
      <summary
        aria-label={t.lang}
        className={`flex min-h-11 min-w-8 cursor-pointer list-none items-center justify-center rounded-full sm:min-w-11 [&::-webkit-details-marker]:hidden ${
          langInfo(lang).label ? "text-white" : "bg-lilac text-deep"
        }`}
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4 group-open:rotate-180" aria-hidden="true">
          <path
            d="M5 7.5 10 12.5 15 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <ul className="absolute right-0 top-full mt-3 grid w-max grid-cols-2 gap-1 rounded-[22px] bg-tide p-2 shadow-lg">
        {LANGS.map((item) => {
          const current = lang === item.id;
          return (
            <li key={item.id}>
              <a
                href={`${item.path}${search}`}
                lang={item.id}
                hrefLang={item.tag}
                aria-current={current ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-full px-4 text-sm font-medium ${
                  current ? "bg-lilac text-deep" : "text-white hover:bg-deep"
                }`}
              >
                {item.name}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

function Hero({ t, lang, onJoined }: { t: Copy; lang: Lang; onJoined: () => void }) {
  const indic = lang !== "en";
  const proofs = [t.proof1, t.proof2, t.proof3];

  return (
    <>
      <section id="top" className="relative overflow-hidden bg-deep text-white">
        <HeroStrand />
        <div className="relative mx-auto grid w-full max-w-[1240px] gap-5 px-5 pb-8 pt-5 sm:px-8 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,460px)] lg:items-center lg:gap-x-14 lg:gap-y-8 lg:py-20">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold tracking-wide text-lilac lg:mb-6">{t.soon}</p>
            <h1
              className="heading max-w-[14em] text-white"
              style={{
                fontSize: "clamp(2.125rem, 1.35rem + 3.3vw, 3.5rem)",
                lineHeight: indic ? 1.25 : 1.1,
                letterSpacing: indic ? 0 : "-0.02em",
              }}
            >
              {t.h1}
            </h1>
            <p className="mt-3 max-w-[34em] text-[17px] leading-[1.5] text-mist lg:mt-4 lg:text-[20px]">{t.sub}</p>
            <p className="mt-4 hidden text-[14px] font-semibold text-lilac lg:block">{t.tag}</p>
            <JoinLink
              href="#join"
              label={t.go}
              className="mt-10 hidden min-h-12 cursor-pointer items-center rounded-full bg-lilac px-7 text-base font-semibold text-plum hover:bg-white lg:inline-flex"
            />
          </div>
          <WaitlistForm t={t} lang={lang} onJoined={onJoined} />
          <p className="max-w-[40em] text-sm text-lilac lg:col-span-2">{t.noteHealth}</p>
        </div>
      </section>
      <ul className="mx-auto grid w-full max-w-[1240px] gap-3 px-5 py-6 sm:px-8 lg:grid-cols-3 lg:gap-6 lg:py-8">
        {proofs.map((proof) => (
          <li key={proof} className="flex items-start gap-3 text-[15px] font-medium text-deep lg:text-base">
            <CheckMark />
            <span>{proof}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function CheckMark() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path
        d="M6 10.2 8.6 12.8 14 7.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WaitlistForm({ t, lang, onJoined }: { t: Copy; lang: Lang; onJoined: () => void }) {
  const doneRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [stage, setStage] = useState("");
  const [diet, setDiet] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [researchConsent, setResearchConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<JoinPhase>("idle");
  const [flight, setFlight] = useState<JoinFlightOrigin | null>(null);
  const [done, setDone] = useState<"saved" | "preview" | null>(null);

  const researchOpen = Boolean(role || stage || diet || needs.length);

  function toggleNeed(key: string) {
    setNeeds((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  }

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = t.eName;
    if (!normalizePhone(phone)) next.phone = t.ePhone;
    if (!isEmail(email.trim())) next.email = t.eEmail;
    if (!consent) next.consent = t.eOk;
    if (researchOpen && !researchConsent) next.research = t.eResearch;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      if (next.research) {
        if (detailsRef.current) detailsRef.current.open = true;
        const researchBox = document.getElementById("research-ok");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        researchBox?.scrollIntoView({
          block: "center",
          behavior: reduceMotion ? "auto" : "smooth",
        });
        researchBox?.focus();
        return;
      }
      const first = next.name ? "name" : next.phone ? "phone" : next.email ? "email" : "ok";
      document.getElementById(first)?.focus();
      return;
    }

    setPhase("pending");
    setErrors({});
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          city: city.trim(),
          email: email.trim(),
          role,
          stage,
          diet,
          needs,
          consent,
          researchConsent,
          lang,
          website,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; preview?: boolean };
      if (!response.ok || !data.ok) throw new Error("save");
      if (!reduce) {
        setPhase("success");
        setFlight(readJoinFlight());
        await new Promise((resolve) => window.setTimeout(resolve, 1750));
      }
      setFlight(null);
      setDone(data.preview ? "preview" : "saved");
      onJoined();
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setFlight(null);
      setPhase("error");
      setErrors({ send: t.eSend });
      window.setTimeout(() => setPhase("idle"), 900);
    }
  }

  if (done) {
    return (
      <div
        id="join"
        ref={doneRef}
        tabIndex={-1}
        className="rounded-[28px] bg-white p-6 text-deep outline-none"
        
      >
        <Brandmark className="mb-4 w-[140px]" />
        <h2 className="heading text-[26px]">
          {done === "preview" ? t.pvH : t.okH}
        </h2>
        <p className="mt-3">{done === "preview" ? t.pvP : t.okP}</p>
      </div>
    );
  }

  return (
    <form
      id="join"
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-[28px] bg-white p-5 text-deep sm:p-6"
    >
      <h2 className="heading text-[26px]">{t.fh}</h2>
      <Field
        id="name"
        label={t.name}
        value={name}
        onChange={setName}
        error={errors.name}
        autoComplete="name"
      />
      <div className="grid gap-0 sm:grid-cols-2 sm:gap-3">
        <Field
          id="phone"
          label={t.phone}
          value={phone}
          onChange={setPhone}
          error={errors.phone}
          autoComplete="tel"
          inputMode="tel"
        />
        <Field
          id="city"
          label={`${t.city} ${t.opt}`}
          value={city}
          onChange={setCity}
          autoComplete="address-level2"
        />
      </div>
      <Field
        id="email"
        label={`${t.email} ${t.opt}`}
        value={email}
        onChange={setEmail}
        error={errors.email}
        autoComplete="email"
        inputMode="email"
      />

      <details ref={detailsRef} className="mt-5 rounded-[22px] bg-mist px-4 py-3">
        <summary className="cursor-pointer heading text-lg">
          {t.researchH}
        </summary>
        <p className="mt-2 text-sm">{t.researchP}</p>
        <Select
          id="role"
          label={t.role}
          value={role}
          onChange={setRole}
          options={[
            ["taking", t.roleTaking],
            ["planning", t.rolePlanning],
            ["family", t.roleFamily],
            ["clinician", t.roleClinician],
            ["other", t.roleOther],
          ]}
        />
        <Select
          id="stage"
          label={t.stage}
          value={stage}
          onChange={setStage}
          options={[
            ["start", t.stageStart],
            ["early", t.stageEarly],
            ["later", t.stageLater],
            ["stopped", t.stageStopped],
            ["na", t.stageNa],
          ]}
        />
        <Select
          id="diet"
          label={t.diet}
          value={diet}
          onChange={setDiet}
          options={[
            ["veg", t.dietVeg],
            ["egg", t.dietEgg],
            ["nonveg", t.dietNonveg],
          ]}
        />
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">{t.needs}</legend>
          <div className="mt-2 grid gap-2">
            {NEED_KEYS.map((key) => (
              <label key={key} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={needs.includes(key)}
                  onChange={() => toggleNeed(key)}
                  className="h-[22px] w-[22px] shrink-0 accent-teal"
                />
                {t[key]}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm">
          <input
            id="research-ok"
            type="checkbox"
            checked={researchConsent}
            onChange={(event) => setResearchConsent(event.target.checked)}
            className="mt-1 h-[22px] w-[22px] shrink-0 accent-teal"
            aria-invalid={Boolean(errors.research)}
            aria-describedby={errors.research ? "e-research" : undefined}
          />
          <span>{t.researchConsent}</span>
        </label>
        {errors.research ? (
          <p id="e-research" role="alert" className="mt-2 text-sm font-semibold text-plum">
            {errors.research}
          </p>
        ) : null}
      </details>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
        <input
          id="ok"
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-[22px] w-[22px] shrink-0 accent-teal"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby="e-ok"
        />
        <span>
          {t.consent}{" "}
          <a href="#privacy" className="underline underline-offset-2">
            {t.how}
          </a>
        </span>
      </label>
      {errors.consent ? (
        <p id="e-ok" role="alert" className="mt-1 text-sm font-semibold text-plum">
          {errors.consent}
        </p>
      ) : null}

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <JoinSubmit label={t.go} pendingLabel={t.sending} phase={phase} flight={flight} />
      {errors.send ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-plum">
          {errors.send}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  inputMode?: "tel" | "email";
}) {
  return (
    <div className="mt-4">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `e-${id}` : undefined}
        className="mt-1.5 h-[50px] w-full rounded-[14px] border-[1.5px] border-[#7F5876] bg-mist px-3.5 text-base text-deep aria-invalid:border-2 aria-invalid:border-[#A14C77]"
      />
      {error ? (
        <p id={`e-${id}`} role="alert" className="mt-1 text-sm font-semibold text-plum">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: [string, string][];
}) {
  return (
    <div className="mt-3">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 h-[50px] w-full rounded-[14px] border-[1.5px] border-[#7F5876] bg-white px-3 text-base text-deep aria-invalid:border-2 aria-invalid:border-[#A14C77]"
      >
        <option value="">—</option>
        {options.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );
}

function Why({ t }: { t: Copy }) {
  return (
    <section id="problems" className="problems-bg relative scroll-mt-24 rounded-4xl">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ProblemsStrand />
      </div>
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading max-w-[16em] text-[clamp(1.9rem,3.6vw,2.75rem)] text-deep">{t.whyH}</h2>
        <p className="mt-4 max-w-[42em] text-deep">{t.whyIntro}</p>
        <ProblemsBento t={t} />
      </div>
    </section>
  );
}

function Solutions({ t }: { t: Copy }) {
  return <SolutionsShowcase t={t} />;
}

function Day({ t }: { t: Copy }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-start lg:gap-16 lg:py-20">
        <div className="lg:sticky lg:top-28">
          <p className="day-pill">{t.dayK}</p>
          <h2 className="heading mt-4 max-w-[14em] text-[clamp(1.9rem,3.6vw,2.75rem)]">{t.dayH}</h2>
          <p className="mt-4 max-w-[34em]">{t.dayIntro}</p>
        </div>
        <DaySteps t={t} />
      </div>
    </section>
  );
}

function Who({ t }: { t: Copy }) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[38rem] text-center">
          <p className="who-pill">{t.whoK}</p>
          <h2 className="heading mt-4 text-[clamp(1.9rem,3.6vw,2.75rem)]">{t.whoH}</h2>
          <p className="mt-4">{t.whoIntro}</p>
        </div>
        <WhoCards t={t} />
      </div>
    </section>
  );
}

function Values({ t }: { t: Copy }) {
  return (
    <section className="bg-teal text-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <p className="values-pill">{t.vk}</p>
        <h2 className="heading mt-4 max-w-[14em] text-[clamp(1.9rem,3.6vw,2.75rem)]">
          {t.vh}
        </h2>
        <ValuesCards t={t} />
      </div>
    </section>
  );
}

function Faq({ t }: { t: Copy }) {
  const items = FAQ_KEYS.map(([question, answer]) => [t[question], t[answer]]);
  return (
    <section className="problems-bg">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start lg:gap-16 lg:py-20">
        <h2 className="heading text-[clamp(1.9rem,3.6vw,2.75rem)] lg:sticky lg:top-28">
          {t.qh}
        </h2>
        <div className="rounded-[28px] bg-white px-5 sm:px-7">
          {items.map(([question, answer], index) => (
            <FaqItem
              key={question}
              question={question}
              answer={answer}
              startOpen={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  startOpen,
}: {
  question: string;
  answer: string;
  startOpen: boolean;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (startOpen && ref.current) ref.current.open = true;
  }, [startOpen]);

  return (
    <details ref={ref} className="faq-item border-b border-lilac last:border-b-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4">
        <span className="heading text-xl">{question}</span>
        <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-lg leading-none text-plum" aria-hidden="true">
          +
        </span>
      </summary>
      <p className="faq-answer max-w-[65ch] pb-5">{answer}</p>
    </details>
  );
}

function Privacy({ t }: { t: Copy }) {
  const items = [
    [t.p1, t.p1d],
    [t.p2, t.p2d],
    [t.p3, t.p3d],
    [t.p4, t.p4d],
    [t.p5, t.p5d],
    [t.p6, t.p6d],
  ];
  return (
    <section id="privacy" className="bg-mist">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading text-[clamp(1.9rem,3.6vw,2.75rem)]">
          {t.ph}
        </h2>
        <dl className="mt-10 divide-y divide-lilac border-y border-lilac">
          {items.map(([title, body]) => (
            <div key={title} className="grid gap-2 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 sm:py-6">
              <dt className="heading text-lg">{title}</dt>
              <dd className="max-w-[62ch]">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer({ t, lang }: { t: Copy; lang: Lang }) {
  const search = useCarrySearch();
  const linkClass =
    "inline-flex min-h-11 items-center text-white underline decoration-lilac/80 underline-offset-4 hover:text-lilac";

  return (
    <footer className="rounded-t-[60px] relative overflow-hidden bg-deep pb-[calc(10rem+env(safe-area-inset-bottom))] pt-12 text-white md:pb-32">
      <FooterStrand />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <a href="#top" className="inline-flex min-h-11 items-center" aria-label="Zunova">
          <PrimaryLogo className="w-[240px] sm:w-[300px]" />
        </a>
        <div className="mt-6 flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-x-8">
          <a className={linkClass} href="mailto:info@zunovacare.com">
            info@zunovacare.com
          </a>
          <a
            className={linkClass}
            href="https://www.instagram.com/zunova.health/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram @zunova.health
          </a>
          <a className={linkClass} href="#privacy">
            {t.ph}
          </a>
          <a className={linkClass} href="#join">
            {t.go}
          </a>
        </div>
        <nav aria-labelledby="footer-languages" className="mt-6">
          <p id="footer-languages" className="text-sm font-semibold text-lilac">
            {t.lang}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {LANGS.map((item) => {
              const current = lang === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`${item.path}${search}`}
                    lang={item.id}
                    hrefLang={item.tag}
                    aria-current={current ? "page" : undefined}
                    className={
                      current ? "inline-flex min-h-11 items-center font-semibold text-lilac" : linkClass
                    }
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="mt-6 max-w-[75ch] border-t border-white/15 pt-5 text-sm leading-relaxed text-lilac">
          {t.leg}
        </p>
      </div>
    </footer>
  );
}

function MobileBar({ t }: { t: Copy }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const form = document.getElementById("join");
    if (!form) return;

    const update = () => {
      const formBox = form.getBoundingClientRect();
      const formOnScreen = formBox.bottom > 96 && formBox.top < window.innerHeight - 96;
      setVisible(!formOnScreen);
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <JoinLink
        href="#join"
        label={t.go}
        className="flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-plum text-base font-semibold text-white"
      />
    </div>
  );
}

