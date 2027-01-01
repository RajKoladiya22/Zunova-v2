"use client";

import { useEffect, useRef, useState } from "react";
import { PackScene } from "@/components/PackScenes";
import type { Copy } from "@/lib/copy";

const THEMES = [
  {
    bg: "#00423F",
    fg: "#FFFFFF",
    muted: "#F1EDF1",
    accent: "#CBBCD2",
    line: "rgba(255,255,255,0.14)",
    track: "rgba(255,255,255,0.16)",
    fill: "#CBBCD2",
  },
  {
    bg: "#3C0025",
    fg: "#FFFFFF",
    muted: "#F1EDF1",
    accent: "#CBBCD2",
    line: "rgba(255,255,255,0.14)",
    track: "rgba(255,255,255,0.16)",
    fill: "#CBBCD2",
  },
  {
    bg: "#CBBCD2",
    fg: "#00423F",
    muted: "#3C0025",
    accent: "#3C0025",
    line: "rgba(0,66,63,0.16)",
    track: "rgba(0,66,63,0.16)",
    fill: "#3C0025",
  },
  {
    bg: "#F1EDF1",
    fg: "#00423F",
    muted: "#3C0025",
    accent: "#A14C77",
    line: "rgba(0,66,63,0.14)",
    track: "rgba(0,66,63,0.14)",
    fill: "#005551",
  },
] as const;

function clamp01(n: number) {
  return n < 0 ? 0 : n > 1 ? 1 : n;
}

function PreviewPanel({
  t,
  index,
  active,
  background,
}: {
  t: Copy;
  index: number;
  active: boolean;
  background: string;
}) {
  return (
    <div
      className="sol-preview absolute inset-0"
      style={{ opacity: active ? 1 : 0 }}
      aria-hidden={!active}
    >
      <PackScene t={t} index={index} background={background} />
    </div>
  );
}

export function SolutionsShowcase({ t }: { t: Copy }) {
  const rootRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const theme = THEMES[active];
  const steps = [
    {
      title: t.sol1,
      body: t.sol1p,
      products: [
        [t.m1, t.m1for, t.m1p],
        [t.m2, t.m2for, t.m2p],
      ],
    },
    {
      title: t.sol2,
      body: t.sol2p,
      products: [[t.m3, t.m3for, t.m3p]],
    },
    {
      title: t.sol3,
      body: t.sol3p,
      products: [[t.m4, t.m4for, t.m4p]],
    },
    {
      title: t.sol4,
      body: t.sol4p,
      products: [],
    },
  ] as const;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rows = rowRefs.current.filter(Boolean) as HTMLElement[];
      if (!rows.length) return;

      const anchor = window.innerHeight * 0.48;
      let next = 0;
      let best = Number.POSITIVE_INFINITY;
      rows.forEach((row, index) => {
        const box = row.getBoundingClientRect();
        const mid = (box.top + box.bottom) / 2;
        const distance = Math.abs(mid - anchor);
        if (distance < best) {
          best = distance;
          next = index;
        }
      });

      const first = rows[0].getBoundingClientRect();
      const last = rows[rows.length - 1].getBoundingClientRect();
      const span = Math.max(last.bottom - first.top, 1);
      const nextProgress = clamp01((anchor - first.top) / span);

      setActive((current) => (current === next ? current : next));
      setProgress((current) => (Math.abs(current - nextProgress) < 0.004 ? current : nextProgress));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goTo(index: number) {
    const row = rowRefs.current[index];
    if (!row) return;
    const header = document.querySelector("header");
    const headerH = header?.getBoundingClientRect().height ?? 0;
    const top = row.getBoundingClientRect().top + window.scrollY - headerH - 24;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section
      ref={rootRef}
      id="answers"
      className="range-section relative scroll-mt-24"
      style={{ backgroundColor: theme.bg, color: theme.fg }}
    >
      <span id="range" className="absolute top-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-16 lg:py-20">
        <div className="lg:sticky lg:top-28 lg:flex lg:h-[calc(100vh-7.5rem)] lg:flex-col lg:self-start">
          <p className="shrink-0 text-sm font-semibold tracking-wide" style={{ color: theme.accent }}>
            {t.mh}
          </p>
          <h2 className="heading mt-3 max-w-[14em] shrink-0 text-[clamp(1.9rem,3.6vw,2.75rem)]">{t.solH}</h2>
          <p className="mt-4 max-w-[34em] shrink-0" style={{ color: theme.muted }}>
            {t.solIntro}
          </p>
          <div className="relative mt-4 hidden min-h-0 flex-1 lg:block">
            {steps.map((step, index) => (
              <PreviewPanel
                key={step.title}
                t={t}
                index={index}
                active={active === index}
                background={THEMES[index].bg}
              />
            ))}
          </div>
          <p className="mt-2 hidden shrink-0 text-sm lg:block" style={{ color: theme.muted }}>
            {t.cd}
          </p>
          <div className="mt-4 hidden shrink-0 gap-1.5 lg:flex" role="tablist" aria-label={t.solH}>
            {steps.map((step, index) => {
              const fill = clamp01(progress * steps.length - index) * 100;
              return (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  aria-label={step.title}
                  onClick={() => goTo(index)}
                  className="flex min-h-11 flex-1 items-center"
                >
                  <span
                    className="block h-[3px] w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: theme.track }}
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${fill}%`, backgroundColor: theme.fill }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <ol>
          {steps.map((step, index) => (
            <li
              key={step.title}
              ref={(node) => {
                rowRefs.current[index] = node;
              }}
              className={`sol-feature border-t py-8 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:py-12 ${
                active === index ? "is-active" : ""
              }`}
              style={{ borderColor: theme.line }}
            >
              <div className="relative mb-6 lg:hidden">
                <PackScene t={t} index={index} background={THEMES[index].bg} />
              </div>
              <p className="text-sm font-semibold tracking-wide" style={{ color: theme.accent }}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="heading mt-3 max-w-[16em] text-[clamp(1.45rem,2.2vw,2rem)]">{step.title}</h3>
              <p className="mt-3 max-w-[34em]" style={{ color: theme.muted }}>
                {step.body}
              </p>
              {step.products.length ? (
                <div className="mt-6 space-y-5">
                  {step.products.map(([name, purpose, body]) => (
                    <article key={`${step.title}-${name}`}>
                      <h4 className="heading text-[1.15rem]">{name}</h4>
                      <p className="mt-1 text-sm font-semibold" style={{ color: theme.accent }}>
                        {purpose}
                      </p>
                      <p className="mt-1 max-w-[36em]" style={{ color: theme.muted }}>
                        {body}
                      </p>
                    </article>
                  ))}
                </div>
              ) : null}
              <p className="mt-5 text-sm lg:hidden" style={{ color: theme.muted }}>
                {t.cd}
              </p>
              {index === steps.length - 1 ? (
                <p className="mt-5 max-w-[36em]" style={{ color: theme.muted }}>
                  {t.mn}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
