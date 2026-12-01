import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { ResearchList } from "@/components/sections/ResearchList";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  approach,
  clinician,
  currentResearch,
  previousResearch,
  previousResearchIntro,
} from "@/lib/data/research";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Research",
  description:
    "Meet Hossein Gholizadeh, PhD, CP(c), a Canadian-certified prosthetist and researcher, and learn about Orthomake's prosthetic research.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Orthomake" title={clinician.name} intro={<p className="font-bold">{clinician.role}</p>}>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-8 gap-y-3">
          <a href="#approach" className="font-bold text-brand underline">
            Our approach
          </a>
          <a href="#research" className="font-bold text-brand underline">
            Research projects
          </a>
        </nav>
      </PageHeader>

      <Section labelledBy="bio-heading">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="bio-heading" className="sr-only">
              Biography
            </h2>
            <div className="prose-copy max-w-reading">
              {clinician.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            {site.linkedInUrl ? (
              <a href={site.linkedInUrl} className="mt-8 inline-flex items-center gap-2 font-bold text-brand underline">
                <span>Connect on LinkedIn</span>
                <Icon name="external" className="size-5" />
              </a>
            ) : null}
          </div>
          <aside aria-labelledby="highlights-heading" className="self-start rounded-2xl bg-mist p-7">
            <h3 id="highlights-heading" className="text-2xl">
              At a glance
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              {clinician.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="check" className="mt-1 size-6 text-brand" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section tone="mist" id="approach" labelledBy="approach-heading" width="prose">
        <h2 id="approach-heading" className="text-3xl sm:text-4xl">
          {approach.title}
        </h2>
        <div className="prose-copy mt-6">
          {approach.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="research" labelledBy="research-heading">
        <SectionHeading id="research-heading">Research projects</SectionHeading>
        <div className="grid gap-14 lg:grid-cols-2">
          <section aria-labelledby="current-heading">
            <h3 id="current-heading" className="mb-4 font-display text-2xl text-ink">
              Current research
            </h3>
            <ResearchList projects={currentResearch} />
          </section>
          <section aria-labelledby="previous-heading">
            <h3 id="previous-heading" className="font-display text-2xl text-ink">
              Previous research
            </h3>
            <p className="mt-2 mb-4 text-muted">{previousResearchIntro}</p>
            <ResearchList projects={previousResearch} />
          </section>
        </div>
        <p className="mt-12 max-w-reading">
          To learn more about our research projects and scientific publications, please call{" "}
          <a href={site.phone.href} className="font-bold text-brand underline">
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-brand underline">
            {site.email}
          </a>
          .
        </p>
      </Section>

      <CallToAction />
    </>
  );
}
