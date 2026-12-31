"use client";

import { useEffect, useRef } from "react";
import type { Copy } from "@/lib/copy";

export function DaySteps({ t }: { t: Copy }) {
  const board = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const node = board.current;
    if (!node) return;
    node.classList.add("is-ready");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.add("is-in");
        observer.disconnect();
      },
      { threshold: 0.28 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const steps = [
    { chip: t.day1k, title: t.day1, body: t.day1p, icon: 0, care: false },
    { chip: t.day2k, title: t.day2, body: t.day2p, icon: 1, care: false },
    { chip: t.day3k, title: t.day3, body: t.day3p, icon: 2, care: true },
  ];

  return (
    <ol ref={board} className="day-board">
      {steps.map((step) => (
        <li key={step.title} className={`day-step${step.care ? " day-care" : ""}`}>
          <span className="day-icon" aria-hidden="true">
            <DayIcon index={step.icon} />
          </span>
          <div>
            <p className="day-chip">{step.chip}</p>
            <h3 className="heading day-title">{step.title}</h3>
            <p className="day-body">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function DayIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (index === 0) {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="13.6" rx="8" ry="3.2" />
        <path d="M4.2 13.6c.5 2.7 3.7 4.6 7.8 4.6s7.3-1.9 7.8-4.6" />
        <path d="M8.6 10.4c.7-1.8 2-2.7 3.4-2.7s2.7.9 3.4 2.7" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg {...common}>
        <path d="M7 3.6h10l-1.3 16.8H8.3L7 3.6Z" />
        <path d="M8.2 12.4h7.6" />
        <path d="M9.2 8.1c.7.55 1.5.55 2.2 0s1.5-.55 2.2 0" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M7.6 4.2h2.4l1.3 3.4-1.7 1.3a11 11 0 0 0 5.5 5.5l1.3-1.7 3.4 1.3v2.4c0 1.2-1 2.1-2.2 2A14.2 14.2 0 0 1 5.6 6.4c-.1-1.2.8-2.2 2-2.2Z" />
    </svg>
  );
}
