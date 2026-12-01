import type { ReactNode } from "react";

import { Icon } from "./Icon";

/**
 * A question that opens to show its answer. Built on <details>/<summary>,
 * so it works with a keyboard and screen readers without any JavaScript.
 */
export function AccordionItem({
  id,
  title,
  children,
  defaultOpen = false,
}: {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      id={id}
      open={defaultOpen}
      className="group rounded-xl border-2 border-line bg-white open:border-brand"
    >
      <summary className="flex min-h-16 list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-xl font-bold text-ink hover:bg-mist sm:px-6">
        <span>{title}</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-mist text-brand group-open:bg-brand group-open:text-white">
          <Icon name="plus" className="size-5 group-open:hidden" strokeWidth={2.5} />
          <Icon name="minus" className="hidden size-5 group-open:block" strokeWidth={2.5} />
        </span>
      </summary>
      <div className="prose-copy px-5 pb-6 sm:px-6">{children}</div>
    </details>
  );
}
