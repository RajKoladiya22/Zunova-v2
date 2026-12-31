"use client";

import { useEffect, useRef } from "react";
import type { Copy } from "@/lib/copy";

export function ValuesCards({ t }: { t: Copy }) {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const node = grid.current;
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
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const items = [
    { label: t.v1k, title: t.v1, body: t.v1p, icon: 0, plain: false },
    { label: t.v2k, title: t.v2, body: t.v2p, icon: 1, plain: false },
    { label: t.v3k, title: t.v3, body: t.v3p, icon: 2, plain: false },
    { label: t.v4k, title: t.v4, body: t.v4p, icon: 3, plain: true },
  ];

  return (
    <ul ref={grid} className="values-grid">
      {items.map((item) => (
        <li key={item.title} className={`values-card${item.plain ? " is-plain" : ""}`}>
          <span className="values-icon" aria-hidden="true">
            <ValueIcon index={item.icon} />
          </span>
          <p className="values-label">{item.label}</p>
          <h3 className="heading values-title">{item.title}</h3>
          <p className="values-body">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

function ValueIcon({ index }: { index: number }) {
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
        <path d="M7 4.5h10v15H7z" />
        <path d="M9.5 8.5h5" />
        <path d="M9.5 12h5" />
        <path d="M9.5 15.5h3.2" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg {...common}>
        <path d="M8 9.2 12 6.5l4 2.7v5.6L12 17.5 8 14.8z" />
        <path d="M5.5 5.5 18.5 18.5" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg {...common}>
        <path d="M9 4.5h6" />
        <path d="M10 4.5v4.2L6.4 16.2A2.4 2.4 0 0 0 8.5 19.5h7a2.4 2.4 0 0 0 2.1-3.3L14 8.7V4.5" />
        <path d="M8.2 14.2h7.6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <ellipse cx="12" cy="13.4" rx="7.4" ry="3.2" />
      <path d="M4.8 13.4c.5 2.6 3.5 4.4 7.2 4.4s6.7-1.8 7.2-4.4" />
    </svg>
  );
}
