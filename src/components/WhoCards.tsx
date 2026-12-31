"use client";

import type { PointerEvent } from "react";
import type { Copy } from "@/lib/copy";

type Tone = "deep" | "lilac" | "mist" | "plum";

type Card = {
  slot: string;
  tone: Tone;
  chip: string;
  title: string;
  body: string;
  icon: number;
};

const SLATS = 8;

export function WhoCards({ t }: { t: Copy }) {
  const cards: Card[] = [
    {
      slot: "who-primary",
      tone: "deep",
      chip: t.who1k,
      title: t.who1,
      body: t.who1p,
      icon: 0,
    },
    {
      slot: "who-plan",
      tone: "lilac",
      chip: t.who2k,
      title: t.who2,
      body: t.who2p,
      icon: 1,
    },
    {
      slot: "who-home",
      tone: "mist",
      chip: t.who3k,
      title: t.who3,
      body: t.who3p,
      icon: 2,
    },
    {
      slot: "who-clinic",
      tone: "plum",
      chip: t.who4k,
      title: t.who4,
      body: t.who4p,
      icon: 3,
    },
  ];

  function light(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType === "touch") return;
    const grid = event.currentTarget;
    const nodes = grid.querySelectorAll<HTMLElement>(".who-card");
    nodes.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(event.clientX - cx, event.clientY - cy);
      const near = Math.max(0, 1 - dist / 460);
      card.style.setProperty("--near", near.toFixed(3));
    });
  }

  function dim(event: PointerEvent<HTMLUListElement>) {
    event.currentTarget.querySelectorAll<HTMLElement>(".who-card").forEach((card) => {
      card.style.setProperty("--near", "0");
    });
  }

  return (
    <ul className="who-grid" onPointerMove={light} onPointerLeave={dim}>
      {cards.map((card) => (
        <li key={card.slot} className={card.slot}>
          <WhoCard card={card} />
        </li>
      ))}
    </ul>
  );
}

function WhoCard({ card }: { card: Card }) {
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.classList.add("is-tilting");
    node.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${((x - 0.5) * 6).toFixed(2)}deg`);
  }

  function rest(event: PointerEvent<HTMLElement>) {
    const node = event.currentTarget;
    node.classList.remove("is-tilting");
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  }

  return (
    <article
      className={`who-card who-${card.tone}`}
      onPointerMove={tilt}
      onPointerLeave={rest}
    >
      <span className="who-glow" aria-hidden="true" />
      <span className="who-prism" aria-hidden="true">
        {Array.from({ length: SLATS }, (_, index) => (
          <span
            key={index}
            className="who-slat"
            style={{ ["--i" as string]: index }}
          >
            <span className="who-slat-face" />
            <span className="who-slat-back" />
          </span>
        ))}
      </span>
      {card.slot === "who-primary" ? (
        <span className="who-mark" aria-hidden="true">
          <WhoIcon index={card.icon} />
        </span>
      ) : null}
      <span className="who-copy">
        <span className="who-meta">
          <span className="who-icon">
            <WhoIcon index={card.icon} />
          </span>
          <span className="who-chip">{card.chip}</span>
        </span>
        <h3 className="heading who-title">{card.title}</h3>
        <span className="who-rule" aria-hidden="true" />
        <p className="who-body">{card.body}</p>
      </span>
    </article>
  );
}

function WhoIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (index === 0) {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19c.7-3.2 3.2-5 6.5-5s5.8 1.8 6.5 5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2.5" />
        <path d="M8 3.5v3M16 3.5v3M4 10h16" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg {...common}>
        <path d="M4.5 11.5 12 5l7.5 6.5" />
        <path d="M7 10.5V19h10v-8.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 4.5h6v4h4v6h-4v4H9v-4H5v-6h4z" />
    </svg>
  );
}
