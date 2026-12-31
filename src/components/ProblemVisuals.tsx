const stroke = {
  fill: "none",
  stroke: "#00423F",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ProblemVisual({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
      {index === 0 ? <PlateIcon /> : null}
      {index === 1 ? <BreakfastIcon /> : null}
      {index === 2 ? <NauseaIcon /> : null}
      {index === 3 ? <WaterIcon /> : null}
      {index === 4 ? <GutIcon /> : null}
      {index === 5 ? <SpiceIcon /> : null}
      {index === 6 ? <OfficeIcon /> : null}
      {index === 7 ? <StrengthIcon /> : null}
    </svg>
  );
}

function PlateIcon() {
  return (
    <>
      <ellipse cx="32" cy="36" rx="20" ry="12" {...stroke} />
      <ellipse cx="32" cy="36" rx="12" ry="6" {...stroke} />
      <circle cx="28" cy="35" r="2.2" fill="#A14C77" />
    </>
  );
}

function BreakfastIcon() {
  return (
    <>
      <path d="M16 30h26c0 11-5.5 17-13 17s-13-6-13-17Z" {...stroke} />
      <path d="M42 33h5a5 5 0 0 1 0 10h-4" {...stroke} />
      <path d="M23 22c0-3 2-4 2-7" {...stroke} />
      <path d="M31 22c0-3 2-4 2-7" {...stroke} />
    </>
  );
}

function NauseaIcon() {
  return (
    <>
      <path d="M18 42h28" {...stroke} />
      <path d="M22 42c0-8 4-12 10-12s10 4 10 12" {...stroke} />
      <path d="M20 24c3 3 6 3 9 0 3 3 6 3 9 0" {...stroke} />
      <path d="M24 18c2 2 5 2 7 0" {...stroke} />
    </>
  );
}

function WaterIcon() {
  return (
    <>
      <path d="M22 16h20l-2 34H24L22 16Z" {...stroke} />
      <path d="M24 34h16" {...stroke} />
      <path d="M32 16v-4" {...stroke} />
    </>
  );
}

function GutIcon() {
  return (
    <path
      d="M18 18c16 0 20 8 12 14-10 8-8 14 4 16 12 2 16 8 8 14"
      {...stroke}
    />
  );
}

function SpiceIcon() {
  return (
    <>
      <path
        d="M22 40c2-10 10-18 20-20 2 6-2 12-6 16-5 5-10 8-14 8 0-2 0-3 0-4Z"
        {...stroke}
      />
      <path d="M40 18c2-4 6-5 8-3" {...stroke} />
      <circle cx="34" cy="30" r="2.2" fill="#A14C77" />
    </>
  );
}

function OfficeIcon() {
  return (
    <>
      <rect x="16" y="26" width="32" height="22" rx="5" {...stroke} />
      <path d="M26 26v-5h12v5" {...stroke} />
      <path d="M16 36h32" {...stroke} />
      <path d="M28 36v4h8v-4" {...stroke} />
    </>
  );
}

function StrengthIcon() {
  return (
    <>
      <path d="M14 48h12V38h12V28h12V18" {...stroke} />
    </>
  );
}
