"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";

import { NavLinks } from "./NavLinks";

/**
 * Menu button and panel for screens too narrow for the full menu.
 * The panel opens below the header and closes when a link is chosen,
 * when Escape is pressed, or when the button is pressed again.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-13 items-center gap-2 rounded-lg border-2 border-brand bg-white px-4 font-display text-lg font-semibold text-brand hover:bg-mist"
      >
        <Icon name={open ? "close" : "menu"} />
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b-4 border-brand bg-white px-5 pt-4 pb-6 shadow-lg sm:px-8"
      >
        <NavLinks layout="stack" onNavigate={() => setOpen(false)} />
      </nav>
    </div>
  );
}
