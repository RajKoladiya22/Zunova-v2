"use client";

import type { CSSProperties } from "react";
import { createPortal } from "react-dom";

export type JoinPhase = "idle" | "pending" | "success" | "error";

export type JoinFlightOrigin = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
};

export function readJoinFlight(): JoinFlightOrigin | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const icon = document.querySelector(".join-submit .join-submit-icon");
  const box = icon?.getBoundingClientRect();
  if (!box) return null;
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const endX = x < window.innerWidth * 0.55 ? window.innerWidth - 40 : 40;
  const endY = Math.max(36, Math.min(y - window.innerHeight * 0.62, window.innerHeight * 0.18));
  const dx = endX - x;
  const dy = endY - y;
  const travel = (Math.atan2(dy, dx) * 180) / Math.PI;
  return {
    x,
    y,
    dx,
    dy,
    rot: travel + 45,
  };
}

export function JoinSubmit({
  label,
  pendingLabel,
  phase,
  flight,
}: {
  label: string;
  pendingLabel: string;
  phase: JoinPhase;
  flight: JoinFlightOrigin | null;
}) {
  const busy = phase === "pending" || phase === "success";

  return (
    <>
      <button type="submit" disabled={busy} className={`join-submit is-${phase}`}>
        <span className="join-submit-label">
          {phase === "pending" ? pendingLabel : label}
          {phase === "pending" ? (
            <span className="join-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : null}
        </span>
        <span className="join-submit-icon" aria-hidden="true">
          {phase === "success" ? <CheckIcon /> : <PlaneIcon />}
        </span>
      </button>
      {flight ? <PlaneFlight {...flight} /> : null}
    </>
  );
}

export function JoinLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  return (
    <a href={href} className={`join-link ${className}`}>
      <span>{label}</span>
      <span className="join-link-icon" aria-hidden="true">
        <PlaneIcon />
      </span>
    </a>
  );
}

function PlaneFlight({ x, y, dx, dy, rot }: JoinFlightOrigin) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="join-flight"
      style={
        {
          left: x,
          top: y,
          "--fly-x": `${dx}px`,
          "--fly-y": `${dy}px`,
          "--fly-rot": `${rot}deg`,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <span className="join-flight-plane">
        <PlaneMark />
      </span>
    </div>,
    document.body,
  );
}

function PlaneIcon() {
  return <PlaneMark />;
}

function PlaneMark() {
  return (
    <svg className="join-plane" viewBox="0 0 122.56 122.88" aria-hidden="true">
      <path
        fill="currentColor"
        d="M2.33,44.58,117.33.37a3.63,3.63,0,0,1,5,4.56l-44,115.61h0a3.63,3.63,0,0,1-6.67.28L53.93,84.14,89.12,33.77,38.85,68.86,2.06,51.24a3.63,3.63,0,0,1,.27-6.66Z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="join-check" aria-hidden="true">
      <path
        d="M5 12.5 9.5 17 19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
