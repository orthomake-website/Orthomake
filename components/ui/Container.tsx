import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  width = "page",
}: {
  children: ReactNode;
  className?: string;
  /** "prose" keeps long text at a comfortable reading width. */
  width?: "page" | "prose";
}) {
  const max = width === "prose" ? "max-w-reading" : "max-w-page";
  return <div className={`mx-auto w-full ${max} px-5 sm:px-8 ${className}`}>{children}</div>;
}
