import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

/** The title band at the top of every inner page. */
export function PageHeader({
  title,
  intro,
  eyebrow,
  children,
}: {
  title: string;
  intro?: ReactNode;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-line bg-mist">
      <Container width="prose" className="py-14 sm:py-16">
        {eyebrow ? (
          <p className="mb-3 font-display text-base font-semibold tracking-[0.08em] text-muted uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {intro ? <div className="mt-5 text-xl sm:text-[1.375rem]">{intro}</div> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </div>
  );
}
