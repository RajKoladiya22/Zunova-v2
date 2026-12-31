"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Brandmark, Logo, PrimaryLogo } from "@/components/Logo";
import { ProblemVisual } from "@/components/ProblemVisuals";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { FooterStrand, HeroStrand, ProblemsStrand } from "@/components/Strand";
import { LANGS, TEXT, type Copy, type Lang } from "@/lib/copy";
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

function detectLang(): Lang {
  if (typeof window === "undefined") return "en";
  const fromQuery = new URLSearchParams(window.location.search).get("lang");
  const stored = window.localStorage.getItem("zlang");
  const guess = (fromQuery || stored || navigator.language || "en").slice(0, 2);
  return guess === "hi" || guess === "gu" ? guess : "en";
}

function subscribeLang() {
  return () => undefined;
}

export function WaitlistApp() {
  const detected = useSyncExternalStore(subscribeLang, detectLang, () => "en" as Lang);
  const [override, setOverride] = useState<Lang | null>(null);
  const lang = override ?? detected;
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("zlang", lang);
  }, [lang]);

  return (
    <div className="flex min-h-full flex-col bg-mist text-deep">
      <a
        href="#join"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.skip}
      </a>
      <Header t={t} lang={lang} onLang={setOverride} />
      <main className="flex-1">
        <Hero t={t} />
        <Solutions t={t} />
        <Why t={t} />
        <Day t={t} />
        <Who t={t} />
        <Values t={t} />
        <Faq t={t} />
        <Privacy t={t} />
      </main>
      <Footer t={t} />
      <MobileBar t={t} />
      <InstallBanner t={t} />
    </div>
  );
}

function Header({
  t,
  lang,
  onLang,
}: {
  t: Copy;
  lang: Lang;
  onLang: (lang: Lang) => void;
}) {
  return (
    <header className="sticky top-0 z-40 bg-deep pt-[env(safe-area-inset-top)] text-white">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a href="#top" className="inline-flex min-h-11 items-center" aria-label="Zunova">
          <Logo tone="dark" priority />
        </a>
        <div className="flex items-center gap-2">
          <div
            className="flex rounded-full bg-tide p-1"
            role="group"
            aria-label={t.lang}
          >
            {LANGS.map((item) => (
              <button
                key={item.id}
                type="button"
                lang={item.id}
                aria-pressed={lang === item.id}
                aria-label={item.name}
                onClick={() => onLang(item.id)}
                className={`min-h-11 min-w-11 cursor-pointer rounded-full px-2.5 text-sm font-medium ${
                  lang === item.id ? "bg-lilac text-deep" : "text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <a
            href="#join"
            className="hidden min-h-11 cursor-pointer items-center rounded-full bg-lilac px-5 text-sm font-semibold text-plum md:inline-flex"
          >
            {t.navJoin}
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }: { t: Copy }) {
  return (
    <section id="top" className="relative overflow-hidden bg-deep text-white">
      <HeroStrand />
      <div className="relative mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,460px)] lg:items-center lg:gap-14 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-8 text-sm font-semibold tracking-wide text-lilac">{t.soon}</p>
          <p className="display text-[clamp(2.7rem,6.6vw,4.8rem)] text-white">{t.tag}</p>
          <h1 className="heading mt-8 max-w-[18em] text-[clamp(1.45rem,2.3vw,1.85rem)] text-white">
            {t.h1}
          </h1>
          <p className="mt-4 max-w-[34em] text-mist">{t.sub}</p>
          <a
            href="#join"
            className="mt-10 hidden min-h-12 cursor-pointer items-center rounded-full bg-lilac px-7 text-base font-semibold text-plum hover:bg-white md:inline-flex"
          >
            {t.go}
          </a>
          <p className="mt-8 max-w-[40em] text-sm text-lilac">{t.noteHealth}</p>
        </div>
        <WaitlistForm t={t} />
      </div>
    </section>
  );
}

function WaitlistForm({ t }: { t: Copy }) {
  const doneRef = useRef<HTMLDivElement>(null);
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
  const [sending, setSending] = useState(false);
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
      const first = next.name ? "name" : next.phone ? "phone" : next.email ? "email" : "ok";
      document.getElementById(first)?.focus();
      return;
    }

    setSending(true);
    setErrors({});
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
          lang: document.documentElement.lang,
          website,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; preview?: boolean };
      if (!response.ok || !data.ok) throw new Error("save");
      setDone(data.preview ? "preview" : "saved");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setErrors({ send: t.eSend });
    } finally {
      setSending(false);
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

      <details className="mt-5 rounded-[22px] bg-mist px-4 py-3">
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
                  className="h-5 w-5 accent-teal"
                />
                {t[key]}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={researchConsent}
            onChange={(event) => setResearchConsent(event.target.checked)}
            className="mt-1 h-5 w-5 accent-teal"
          />
          <span>{t.researchConsent}</span>
        </label>
        {errors.research ? <p className="mt-2 text-sm font-semibold text-plum">{errors.research}</p> : null}
      </details>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
        <input
          id="ok"
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-5 w-5 accent-teal"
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
        <p id="e-ok" className="mt-1 text-sm font-semibold text-plum">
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

      <button
        type="submit"
        disabled={sending}
        className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-plum px-5 text-lg font-semibold text-white disabled:cursor-wait disabled:opacity-60"
      >
        {sending ? t.sending : t.go}
      </button>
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
        className="mt-1.5 h-[50px] w-full rounded-[14px] border-[1.5px] border-lilac bg-mist px-3.5 text-base text-deep"
      />
      {error ? (
        <p id={`e-${id}`} className="mt-1 text-sm font-semibold text-plum">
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
        className="mt-1.5 h-[50px] w-full rounded-[14px] border-[1.5px] border-lilac bg-white px-3 text-base text-deep"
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
  const items = [
    [t.why1, t.why1p],
    [t.why2, t.why2p],
    [t.why3, t.why3p],
    [t.why4, t.why4p],
    [t.why5, t.why5p],
    [t.why6, t.why6p],
    [t.why7, t.why7p],
    [t.why8, t.why8p],
  ];
  return (
    <section id="problems" className="problems-bg relative scroll-mt-24 rounded-4xl">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ProblemsStrand />
      </div>
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading max-w-[16em] text-[clamp(1.9rem,3.6vw,2.75rem)] text-deep">{t.whyH}</h2>
        <p className="mt-4 max-w-[42em] text-deep">{t.whyIntro}</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {items.map(([title, body], index) => (
            <li
              key={title}
              className="grid grid-cols-[4.25rem_minmax(0,1fr)] items-start gap-4 rounded-[28px] bg-white p-5 sm:grid-cols-[4.75rem_minmax(0,1fr)] sm:gap-5 sm:p-6"
            >
              <span className="flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-[22px] bg-lilac sm:h-[4.75rem] sm:w-[4.75rem]">
                <ProblemVisual index={index} />
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="heading text-[22px] text-deep">{title}</h3>
                <p className="mt-2 text-deep">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Solutions({ t }: { t: Copy }) {
  return <SolutionsShowcase t={t} />;
}

function Day({ t }: { t: Copy }) {
  const items = [
    [t.day1, t.day1p],
    [t.day2, t.day2p],
    [t.day3, t.day3p],
  ];
  return (
    <section className="bg-mist">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading max-w-[16em] text-[clamp(1.9rem,3.6vw,2.75rem)]">{t.dayH}</h2>
        <p className="mt-4 max-w-[42em]">{t.dayIntro}</p>
        <ol className="relative mt-12 grid gap-0 lg:grid-cols-3 lg:gap-10">
          <span
            className="pointer-events-none absolute top-5 right-[calc((100%-5rem)/3-1.25rem)] left-5 hidden h-px bg-lilac lg:block"
            aria-hidden="true"
          />
          {items.map(([title, body], index) => (
            <li
              key={title}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 lg:block lg:pb-0"
            >
              {index < items.length - 1 ? (
                <span
                  className="absolute top-10 bottom-0 left-5 w-px bg-lilac lg:hidden"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-plum text-sm font-semibold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-6">
                <h3 className="heading text-[22px]">{title}</h3>
                <p className="mt-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Who({ t }: { t: Copy }) {
  const items = [
    [t.who1, t.who1p],
    [t.who2, t.who2p],
    [t.who3, t.who3p],
    [t.who4, t.who4p],
  ];
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading text-[clamp(1.9rem,3.6vw,2.75rem)]">{t.whoH}</h2>
        <p className="mt-4 max-w-[42em]">{t.whoIntro}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {items.map(([title, body], index) => (
            <article key={title} className="rounded-[28px] bg-mist px-6 py-6 sm:px-7 sm:py-7">
              <p className="text-sm font-semibold tracking-wide text-orchid">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="heading mt-3 text-[22px]">{title}</h3>
              <p className="mt-2">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values({ t }: { t: Copy }) {
  const items = [
    [t.v1, t.v1p],
    [t.v2, t.v2p],
    [t.v3, t.v3p],
    [t.v4, t.v4p],
  ];
  return (
    <section className="bg-teal text-white ">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="heading max-w-[14em] text-[clamp(1.9rem,3.6vw,2.75rem)]">
          {t.vh}
        </h2>
        <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {items.map(([title, body], index) => (
            <li key={title} className="grid gap-3 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start sm:gap-8 sm:py-7">
              <p className="text-sm font-semibold tracking-wide text-lilac">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="heading text-[22px]">{title}</h3>
                <p className="mt-2 max-w-[46em] text-mist">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq({ t }: { t: Copy }) {
  const items = [
    [t.q1, t.a1],
    [t.q2, t.a2],
    [t.q3, t.a3],
    [t.q4, t.a4],
    [t.q5, t.a5],
    [t.q6, t.a6],
    [t.q7, t.a7],
    [t.q8, t.a8],
  ];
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

function Footer({ t }: { t: Copy }) {
  const linkClass =
    "inline-flex min-h-11 items-center text-white underline decoration-lilac/80 underline-offset-4 hover:text-lilac";

  return (
    <footer className="relative overflow-hidden bg-deep pb-[calc(10rem+env(safe-area-inset-bottom))] pt-12 text-white md:pb-32">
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
      <a
        href="#join"
        className="flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-plum text-base font-semibold text-white"
      >
        {t.go}
      </a>
    </div>
  );
}

function InstallBanner({ t }: { t: Copy }) {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    if (window.localStorage.getItem("zinstall") === "no") return;
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
      setHidden(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (hidden || !promptEvent) return null;

  return (
    <div className="fixed inset-x-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 rounded-[24px] bg-deep p-4 text-white md:bottom-6 md:left-auto md:right-6 md:w-[360px]">
      <p className="text-sm">{t.install}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="min-h-11 flex-1 cursor-pointer rounded-full bg-lilac px-4 text-sm font-semibold text-deep"
          onClick={async () => {
            await promptEvent.prompt();
            setHidden(true);
          }}
        >
          {t.installBtn}
        </button>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-full px-4 text-sm"
          onClick={() => {
            window.localStorage.setItem("zinstall", "no");
            setHidden(true);
          }}
        >
          {t.dismiss}
        </button>
      </div>
    </div>
  );
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
};
