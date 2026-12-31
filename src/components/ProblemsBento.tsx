"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import type { Copy } from "@/lib/copy";

const PROBLEM_ICONS = {
  plate: "/problems_icons/plate.png",
  morning: "/problems_icons/morning.png",
  fluids: "/problems_icons/fliides.png",
  meals: "/problems_icons/meals.png",
  gut: "/problems_icons/gut.png",
  office: "/problems_icons/office.png",
  strength: "/problems_icons/strength.png",
} as const;

type Card = {
  slot: string;
  icon: (typeof PROBLEM_ICONS)[keyof typeof PROBLEM_ICONS];
  chip: string;
  title: string;
  summary: string;
  body: string;
  featured?: boolean;
};

export function ProblemsBento({ t }: { t: Copy }) {
  const [open, setOpen] = useState(1);
  const cards: Card[] = [
    {
      slot: "problem-protein",
      icon: PROBLEM_ICONS.plate,
      chip: t.why1k,
      title: t.why1,
      summary: t.why1s,
      body: t.why1p,
      featured: true,
    },
    {
      slot: "problem-breakfast",
      icon: PROBLEM_ICONS.morning,
      chip: t.why2k,
      title: t.why2,
      summary: t.why2s,
      body: t.why2p,
    },
    {
      slot: "problem-thirst",
      icon: PROBLEM_ICONS.fluids,
      chip: t.why4k,
      title: t.why4,
      summary: t.why4s,
      body: t.why4p,
    },
    {
      slot: "problem-meal",
      icon: PROBLEM_ICONS.meals,
      chip: t.why3k,
      title: t.why3,
      summary: t.why3s,
      body: t.why3p,
    },
    {
      slot: "problem-gut",
      icon: PROBLEM_ICONS.gut,
      chip: t.why5k,
      title: t.why5,
      summary: t.why5s,
      body: t.why5p,
    },
    {
      slot: "problem-office",
      icon: PROBLEM_ICONS.office,
      chip: t.why7k,
      title: t.why7,
      summary: t.why7s,
      body: t.why7p,
    },
    {
      slot: "problem-strength",
      icon: PROBLEM_ICONS.strength,
      chip: t.why8k,
      title: t.why8,
      summary: t.why8s,
      body: t.why8p,
    },
  ];

  return (
    <ul className="problem-bento mt-10">
      {cards.map((card, index) => {
        const expanded = card.featured || open === index;
        return (
          <li key={card.slot} className={card.slot}>
            <ProblemCard
              card={card}
              expanded={expanded}
              onOpen={() => setOpen(index)}
            />
          </li>
        );
      })}
    </ul>
  );
}

function ProblemIcon({ src }: { src: string }) {
  return <Image src={src} alt="" width={512} height={512} />;
}

function ProblemCard({
  card,
  expanded,
  onOpen,
}: {
  card: Card;
  expanded: boolean;
  onOpen: () => void;
}) {
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.classList.add("is-tilting");
    node.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    node.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  }

  function rest(event: PointerEvent<HTMLElement>) {
    const node = event.currentTarget;
    node.classList.remove("is-tilting");
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  }

  const body = (
    <>
      <span className="problem-spot" aria-hidden="true" />
      <span className="problem-top">
        <span className="problem-icon">
          <ProblemIcon src={card.icon} />
        </span>
        <span className="problem-chip">{card.chip}</span>
        {card.featured ? null : (
          <span className="problem-plus" aria-hidden="true">
            +
          </span>
        )}
      </span>
      <h3 className="heading problem-title">{card.title}</h3>
      {card.featured ? null : (
        <span className="problem-summary" aria-hidden={expanded}>
          {card.summary}
        </span>
      )}
      <span className="problem-detail" aria-hidden={!expanded}>
        <span>
          <span className="problem-detail-copy">{card.body}</span>
        </span>
      </span>
      {card.featured ? (
        <span className="problem-motif" aria-hidden="true">
          <ProblemIcon src={card.icon} />
        </span>
      ) : null}
    </>
  );

  if (card.featured) {
    return (
      <article
        className="problem-card is-featured is-open"
        onPointerMove={tilt}
        onPointerLeave={rest}
      >
        {body}
      </article>
    );
  }

  return (
    <button
      type="button"
      className={`problem-card${expanded ? " is-open" : ""}`}
      aria-expanded={expanded}
      onClick={onOpen}
      onPointerMove={tilt}
      onPointerLeave={rest}
    >
      {body}
    </button>
  );
}
