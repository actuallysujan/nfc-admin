export function AmberSquiggle({ className = "h-8 w-16" }) {
  return (
    <svg
      viewBox="0 0 96 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 29C14 10 25 10 31 24C37 38 48 36 55 19C62 2 75 5 89 21"
        stroke="#f59e0b"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DashedCurvedArrow({ className = "h-16 w-20" }) {
  return (
    <svg
      viewBox="0 0 110 90"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M95 72C66 78 36 56 32 16"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="2.2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M22 25L32 13L43 24"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PenNibGlowBadge({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/15 shadow-[0_0_24px_rgba(245,158,11,0.35)] ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-amber-400">
        <path
          d="M12 19L19 12L22 15L15 22L12 19Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M18 13L16.5 5.5L2 2L5.5 16.5L13 18L18 13Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M2 2L9.586 9.586"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="11" cy="11" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
