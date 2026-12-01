import Link from "next/link";
import type { ReactNode } from "react";

import { Icon, type IconName } from "./Icon";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark border-2 border-brand hover:border-brand-dark",
  secondary: "bg-white text-brand border-2 border-brand hover:bg-mist",
  /** For dark (brand) backgrounds. */
  light: "bg-white text-brand border-2 border-white hover:bg-mist-strong",
  outlineLight: "bg-transparent text-white border-2 border-white hover:bg-white/10",
} as const;

export type ButtonVariant = keyof typeof variants;

const base =
  "inline-flex items-center justify-center gap-3 rounded-lg font-bold no-underline transition-colors";

const sizes = {
  md: "min-h-13 px-6 py-3 text-lg",
  /** Still at least 44px tall, for compact bars. */
  sm: "min-h-11 px-4 py-2 text-base sm:text-lg",
} as const;

/**
 * A link styled as a button. Uses Next.js <Link> for pages on this site and
 * a plain <a> for phone, email and external links.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  icon?: IconName;
  className?: string;
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon ? <Icon name={icon} /> : null}
      <span>{children}</span>
    </>
  );

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}

/** A text link with an arrow, for "read more" style links. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`font-bold text-brand underline decoration-2 hover:decoration-accent ${className}`}>
      {children}
      <span className="ml-2 inline-block align-[-0.2em]">
        <Icon name="arrowRight" className="size-5" />
      </span>
    </Link>
  );
}
