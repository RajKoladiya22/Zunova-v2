const stroke = {
  fill: "none",
  stroke: "#00423F",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SolutionVisual({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
      {index === 0 ? <ProteinIcon /> : null}
      {index === 1 ? <HydrationIcon /> : null}
      {index === 2 ? <GingerIcon /> : null}
      {index === 3 ? <HomeIcon /> : null}
    </svg>
  );
}

function ProteinIcon() {
  return (
    <>
      <path d="M24 14h16l3 8v26a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6V22l3-8Z" {...stroke} />
      <path d="M22 28h20" {...stroke} />
      <circle cx="32" cy="38" r="2.2" fill="#A14C77" />
    </>
  );
}

function HydrationIcon() {
  return (
    <>
      <path d="M32 12c8 10 14 17 14 25a14 14 0 0 1-28 0c0-8 6-15 14-25Z" {...stroke} />
      <path d="M26 38c2 4 6 6 10 4" {...stroke} />
    </>
  );
}

function GingerIcon() {
  return (
    <>
      <ellipse cx="32" cy="32" rx="16" ry="12" {...stroke} />
      <path d="M24 32h16" {...stroke} />
      <path d="M40 20c3-4 8-4 10-1" {...stroke} />
      <circle cx="28" cy="32" r="2.2" fill="#A14C77" />
    </>
  );
}

function HomeIcon() {
  return (
    <>
      <path d="M14 30 32 16l18 14" {...stroke} />
      <path d="M20 28v20h24V28" {...stroke} />
      <path d="M28 48V36h8v12" {...stroke} />
    </>
  );
}
