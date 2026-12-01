"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The main menu links. Marks the current page with aria-current so screen
 * readers announce it, and with a thick underline so it's visible.
 */
export function NavLinks({
  layout,
  onNavigate,
}: {
  layout: "row" | "stack";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  if (layout === "row") {
    return (
      <ul className="flex items-center gap-x-7">
        {navLinks.map((link) => {
          const current = isCurrent(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`block py-3 font-display text-[1.05rem] font-semibold whitespace-nowrap text-brand decoration-[3px] underline-offset-8 ${
                  current ? "underline decoration-accent" : "no-underline hover:underline hover:decoration-brand"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {navLinks.map((link) => {
        const current = isCurrent(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={`flex min-h-14 items-center rounded-lg px-4 font-display text-xl font-semibold no-underline ${
                current ? "bg-brand text-white" : "bg-mist text-brand hover:bg-mist-strong"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
