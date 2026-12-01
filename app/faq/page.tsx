import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { FaqGroupSection, answered } from "@/components/sections/FaqList";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { faqGroups, faqIntro } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about prosthetic care at Orthomake: after amputation, getting started, fitting and rehabilitation, maintenance, and funding in Ontario.",
};

export default function FaqPage() {
  const groups = faqGroups.filter((group) => answered(group.faqs).length > 0 || group.emptyMessage);

  return (
    <>
      <PageHeader title="Frequently asked questions" intro={<p>{faqIntro}</p>}>
        <nav aria-labelledby="topics-heading">
          <h2 id="topics-heading" className="mb-3 font-display text-lg text-ink">
            Jump to a topic
          </h2>
          <ul className="flex flex-wrap gap-3">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex min-h-12 items-center rounded-lg border-2 border-brand bg-white px-4 text-lg font-bold text-brand no-underline hover:bg-mist-strong"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Container width="prose" className="flex flex-col gap-16 py-16">
        {groups.map((group) => (
          <FaqGroupSection key={group.id} group={group} />
        ))}
      </Container>

      <CallToAction
        title="Didn't find your answer?"
        body="Call us and we will be happy to help."
        primary={{ label: "Contact the clinic", href: "/contact" }}
      />
    </>
  );
}
