import Link from "next/link";

/**
 * The Orthomake wordmark as an inline SVG, matching the colours in the
 * brief. Being an image, it's covered by WCAG's exception for logos, so the
 * light-blue "MAKE" can keep the brand colour.
 *
 * When the clinic sends their original vector logo, put the file in /public
 * and replace the <svg> below with <img src="/logo.svg" alt="Orthomake,
 * Orthotics & Prosthetics. Home page" ...>, keeping the link around it.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const ortho = tone === "dark" ? "var(--color-brand)" : "#ffffff";
  const sub = tone === "dark" ? "var(--color-muted)" : "#ffffff";
  const box = tone === "dark" ? "var(--color-line)" : "rgba(255,255,255,0.55)";

  return (
    <Link href="/" className="inline-block shrink-0 self-start no-underline">
      <svg
        role="img"
        aria-label="Orthomake, Orthotics & Prosthetics. Home page"
        viewBox="0 0 260 56"
        className="h-auto w-[210px] sm:w-[250px]"
      >
        <text
          x="3"
          y="30"
          textLength="252"
          lengthAdjust="spacing"
          fontFamily="var(--font-montserrat), sans-serif"
          fontWeight="700"
          fontSize="29"
        >
          <tspan fill={ortho}>ORTHO</tspan>
          <tspan fill="var(--color-accent)">MAKE</tspan>
        </text>
        <rect x="1" y="38.5" width="258" height="16" fill="none" stroke={box} strokeWidth="1" />
        <text
          x="130"
          y="50"
          textAnchor="middle"
          textLength="236"
          lengthAdjust="spacing"
          fontFamily="var(--font-montserrat), sans-serif"
          fontWeight="500"
          fontSize="8.5"
          fill={sub}
        >
          ORTHOTICS &amp; PROSTHETICS
        </text>
      </svg>
    </Link>
  );
}
