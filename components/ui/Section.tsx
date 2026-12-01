import type { ReactNode } from "react";

import { Container } from "./Container";

const tones = {
  white: "bg-white",
  mist: "bg-mist",
  brand: "on-dark bg-brand text-white",
} as const;

export function Section({
  children,
  tone = "white",
  width = "page",
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  width?: "page" | "prose";
  id?: string;
  /** id of the section's heading, so screen readers can list the region. */
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 sm:py-20 ${className}`}>
      <Container width={width}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  children,
  intro,
  className = "",
}: {
  id: string;
  children: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-10 max-w-reading ${className}`}>
      <h2 id={id} className="text-3xl sm:text-4xl">
        {children}
      </h2>
      {intro ? <p className="mt-4 text-xl text-muted">{intro}</p> : null}
    </div>
  );
}
