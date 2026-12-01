/**
 * A simple side-view outline of a leg with the level of limb loss marked.
 * Purely decorative (the card text says the same thing), so it is hidden
 * from screen readers.
 */

const LEG =
  "M18 6 C10 30 10 70 18 96 C20 104 14 118 16 134 C18 150 26 160 26 172 L25 186 Q25 194 32 194 L76 194 Q82 194 80 188 Q78 183 64 180 Q50 178 44 170 C42 150 44 124 46 108 C50 102 52 96 50 90 C52 60 54 30 50 6 Z";

const TOP = 6;
const BOTTOM = 194;

export function LimbLevelDiagram({ level, id }: { level: number | "foot"; id: string }) {
  const keepId = `${id}-keep`;
  const cutId = `${id}-cut`;

  let keepPath: string;
  let cutPath: string;
  let marker: { x1: number; y1: number; x2: number; y2: number };

  if (level === "foot") {
    const x = 58;
    keepPath = `M0 0 H90 V168 H${x} V200 H0 Z`;
    cutPath = `M${x} 168 H90 V200 H${x} Z`;
    marker = { x1: x, y1: 166, x2: x, y2: 199 };
  } else {
    const y = TOP + level * (BOTTOM - TOP);
    keepPath = `M0 0 H90 V${y} H0 Z`;
    cutPath = `M0 ${y} H90 V200 H0 Z`;
    marker = { x1: 6, y1: y, x2: 84, y2: y };
  }

  return (
    <svg
      viewBox="0 0 90 200"
      aria-hidden="true"
      focusable="false"
      className="h-44 w-auto shrink-0"
    >
      <defs>
        <clipPath id={keepId}>
          <path d={keepPath} />
        </clipPath>
        <clipPath id={cutId}>
          <path d={cutPath} />
        </clipPath>
      </defs>
      <path
        d={LEG}
        clipPath={`url(#${keepId})`}
        fill="var(--color-mist-strong)"
        stroke="var(--color-brand)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={LEG}
        clipPath={`url(#${cutId})`}
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinejoin="round"
      />
      <line
        {...marker}
        stroke="var(--color-accent)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
