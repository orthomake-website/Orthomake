import type { Metadata } from "next";
import Image from "next/image";

import { CallToAction } from "@/components/sections/CallToAction";
import { ResearchList } from "@/components/sections/ResearchList";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/lib/site";

import {
  approach,
  clinician,
  currentResearch,
} from "@/lib/data/research";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Hossein Gholizadeh, PhD, CP(c), a Canadian-Certified Prosthetist, and learn more about prosthetic care at ORTHOMAKE.",
};

export default function AboutPage() {
  return (
    <>
      {/* PROFILE HEADER */}

      <section className="border-b border-line bg-mist py-10 sm:py-12">
        <Container>
          <div className="mx-auto max-w-5xl">

            <p className="mb-5 text-sm font-bold uppercase tracking-widest text-brand">
              Meet Your Prosthetist
            </p>

            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">

              {/* PROFILE PHOTO */}

              <div className="shrink-0">
                <Image
                  src="/images/Hossein.jpg"
                  alt="Hossein Gholizadeh, Canadian-Certified Prosthetist and Researcher"
                  width={170}
                  height={170}
                  priority
                  className="h-auto w-[150px] rounded-lg object-contain sm:w-[170px]"
                />
              </div>

              {/* NAME AND PROFESSIONAL DETAILS */}

              <div className="max-w-2xl">

                <h1 className="text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">
                  {clinician.name}
                </h1>

                <p className="mt-3 text-lg font-bold">
                  {clinician.role}
                </p>

                <p className="mt-3 max-w-xl text-base leading-relaxed">
                  Combining clinical expertise and scientific
                  research to advance personalized prosthetic care.
                </p>

              </div>

            </div>

            <nav
              aria-label="On this page"
              className="mt-6 flex flex-wrap gap-x-8 gap-y-3"
            >
              <a
                href="#approach"
                className="font-bold text-brand underline"
              >
                Our approach
              </a>

              <a
                href="#research"
                className="font-bold text-brand underline"
              >
                Research projects
              </a>
            </nav>

          </div>
        </Container>
      </section>

      {/* PROFESSIONAL ACHIEVEMENTS */}

      <Section labelledBy="highlights-heading">

        <h2 id="highlights-heading" className="sr-only">
          Professional achievements
        </h2>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="rounded-xl border border-line bg-mist p-6 text-center">

            <p className="text-4xl font-bold text-brand">
              30+
            </p>

            <p className="mt-3 font-medium">
              Years of clinical, academic and research experience
            </p>

          </div>

          <div className="rounded-xl border border-line bg-mist p-6 text-center">

            <p className="text-4xl font-bold text-brand">
              60+
            </p>

            <p className="mt-3 font-medium">
              Scientific publications
            </p>

          </div>

          <div className="rounded-xl border border-line bg-mist p-6 text-center">

            <p className="text-2xl font-bold text-brand">
              ISPO
            </p>

            <p className="mt-3 font-medium">
              Recipient of the Forchheimer Prize
            </p>

          </div>

        </div>

      </Section>

      {/* CLINICAL AND RESEARCH BACKGROUND */}

      <Section labelledBy="bio-heading">

        <div className="mx-auto max-w-5xl">

          <SectionHeading id="bio-heading">
            Clinical and Research Background
          </SectionHeading>

          <div className="prose-copy mt-6 max-w-none leading-relaxed">

            {clinician.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>
                {paragraph}
              </p>
            ))}

          </div>

          {clinician.linkedInUrl && (
            <a
              href={clinician.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-brand underline"
            >
              <span>
                Connect with Hossein on LinkedIn
              </span>

              <Icon
                name="external"
                className="size-5"
              />
            </a>
          )}

        </div>

      </Section>

      {/* CLINICAL APPROACH */}

      <Section
        tone="mist"
        id="approach"
        labelledBy="approach-heading"
      >

        <div className="mx-auto max-w-5xl">

          <h2
            id="approach-heading"
            className="text-3xl font-bold text-brand sm:text-4xl"
          >
            {approach.title}
          </h2>

          <div className="prose-copy mt-6 max-w-4xl">

            {approach.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>
                {paragraph}
              </p>
            ))}

          </div>

        </div>

      </Section>

      {/* RESEARCH AND INNOVATION */}

      <Section
        id="research"
        labelledBy="research-heading"
      >

        <div className="mx-auto max-w-5xl">

          <SectionHeading id="research-heading">
            Research and Innovation
          </SectionHeading>

          <p className="mb-8 mt-4 max-w-3xl leading-relaxed">
            Translating scientific knowledge into practical
            prosthetic solutions to improve comfort, mobility
            and quality of life.
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {currentResearch.map((project, index) => (
              <div
                key={index}
                className="rounded-xl border border-line bg-mist p-6"
              >
                <ResearchList projects={[project]} />
              </div>
            ))}

          </div>

          <p className="mt-10 max-w-3xl">

            To learn more about our research projects and
            scientific publications, please email us at{" "}

            <a
              href={`mailto:${site.email}`}
              className="font-bold text-brand underline"
            >
              {site.email}
            </a>
            .

          </p>

        </div>

      </Section>

      {/* CONTACT AND CONSULTATION */}

      <CallToAction />

    </>
  );
}
