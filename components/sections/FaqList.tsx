
import { ArrowLink } from "@/components/ui/Button";
import { AccordionItem } from "@/components/ui/Accordion";
import type { Faq, FaqGroup } from "@/lib/data/faqs";

function formatText(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

/** Questions that have an answer. Unanswered ones stay hidden. */
export function answered(faqs: Faq[]) {
  return faqs.filter(
    (faq): faq is Faq & { answer: string[] } => faq.answer !== null
  );
}

export function FaqItems({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="flex flex-col gap-4">
      {answered(faqs).map((faq) => (
        <AccordionItem key={faq.id} id={faq.id} title={faq.question}>
          {faq.answer.map((paragraph, index) => (
            <p key={`${faq.id}-${index}`}>
              {formatText(paragraph)}
            </p>
          ))}

          {faq.link ? (
            <ArrowLink href={faq.link.href}>
              {faq.link.label}
            </ArrowLink>
          ) : null}
        </AccordionItem>
      ))}
    </div>
  );
}

export function FaqGroupSection({ group }: { group: FaqGroup }) {
  const headingId = `faq-${group.id}`;
  const visible = answered(group.faqs);

  if (visible.length === 0 && !group.emptyMessage) return null;

  return (
    <section
      id={group.id}
      aria-labelledby={headingId}
      className="flex flex-col gap-5"
    >
      <h2 id={headingId} className="text-3xl">
        {group.title}
      </h2>

      {visible.length > 0 ? (
        <FaqItems faqs={group.faqs} />
      ) : (
        <p className="rounded-xl border-2 border-line bg-mist p-6">
          {group.emptyMessage}
        </p>
      )}
    </section>
  );
}
