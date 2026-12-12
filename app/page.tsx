import Link from "next/link";

import { CallToAction } from "@/components/sections/CallToAction";
import { ClinicDetails } from "@/components/sections/ClinicDetails";
import { FaqItems } from "@/components/sections/FaqList";
import { JourneyStepsCompact } from "@/components/sections/JourneySteps";
import { SolutionTile } from "@/components/sections/SolutionCard";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { faqGroups, featuredFaqIds } from "@/lib/data/faqs";
import { journeyIntro, journeySteps } from "@/lib/data/journey";
import { clinician } from "@/lib/data/research";
import { solutions } from "@/lib/data/solutions";
import { bookHref, site } from "@/lib/site";

const startingPoints = [
  {
    title: "I am new to limb loss",
    body: "Learn what to expect after amputation, from residual limb healing and preparation to walking with your first prosthesis.",
    href: "/your-journey",
    cta: "Your journey, step by step",
  },
  {
    title: "I already use a prosthesis",
    body: "Socket adjustments, replacements, and follow-up care as your residual limb, socket fit, or prosthetic needs change.",
    href: "/faq#fitting",
    cta: "Fitting and ongoing care",
  },
  {
    title: "I am referring a patient",
    body: "Call or email us to refer a patient for a prosthetic assessment.",
    href: "/contact",
    cta: "Contact the clinic",
  },
];

export default function HomePage() {
  const featuredFaqs = faqGroups
    .flatMap((group) => group.faqs)
    .filter((faq) => featuredFaqIds.includes(faq.id));

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="border-b border-line bg-mist">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="font-display text-base font-semibold tracking-[0.08em] text-muted uppercase">
              Prosthetic clinic in Nepean, Ottawa
            </p>
            <h1 id="hero-heading" className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Advancing Prosthetic Care Through Clinical Practice and Research
            </h1>
            <p className="mt-6 max-w-reading text-xl sm:text-[1.375rem]">
              Individualized prosthetic assessment, fitting, and ongoing care informed by scientific research and extensive clinical experience,
              with a focus on improving comfort, mobility, and quality of life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={bookHref} icon="calendar">
                Book an appointment
              </ButtonLink>
              <ButtonLink href={site.phone.href} variant="secondary" icon="phone">
                Call {site.phone.display}
              </ButtonLink>
            </div>
          </div>

          <aside
            aria-labelledby="visit-heading"
            className="rounded-2xl border-2 border-line bg-white p-7 shadow-sm sm:p-8"
          >
            <h2 id="visit-heading" className="mb-6 text-2xl">
              Visit or call the clinic
            </h2>
            <ClinicDetails headingLevel={3} />
          </aside>
        </Container>
      </section>

      {/* Starting points */}
      <Section labelledBy="start-heading">
        <SectionHeading id="start-heading">Where would you like to start?</SectionHeading>
        <ul className="grid gap-6 md:grid-cols-3">
          {startingPoints.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-3 rounded-2xl border-2 border-line p-7 no-underline hover:border-brand hover:bg-mist"
              >
                <span className="font-display text-2xl font-bold text-brand">{item.title}</span>
                <span className="text-ink">{item.body}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 font-bold text-brand underline decoration-2">
                  {item.cta}
                  <Icon name="arrowRight" className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Journey summary */}
      <Section tone="mist" labelledBy="journey-heading">
        <SectionHeading id="journey-heading" intro={journeyIntro}>
          Your prosthetic journey
        </SectionHeading>
        <JourneyStepsCompact steps={journeySteps} />
        <div className="mt-10">
          <ButtonLink href="/your-journey" variant="secondary">
            See each step in detail
          </ButtonLink>
        </div>
      </Section>

      {/* Solutions summary */}
      <Section labelledBy="solutions-heading">
        <SectionHeading
          id="solutions-heading"
          intro="The right prosthesis depends on the level of limb loss, your residual limb, your physical abilities, daily activities and personal goals."
        >
          Lower-limb prosthetic solutions
        </SectionHeading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <SolutionTile key={solution.slug} solution={solution} />
          ))}
        </ul>
        <div className="mt-10">
          <ArrowLink href="/prosthetic-solutions">Learn about each type of prosthesis</ArrowLink>
        </div>
      </Section>

      {/* Clinician */}
      <Section tone="mist" labelledBy="clinician-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="font-display text-base font-semibold tracking-[0.08em] text-muted uppercase">
              Who you will see
            </p>
            <h2 id="clinician-heading" className="mt-3 text-3xl sm:text-4xl">
              {clinician.name}
            </h2>
            <p className="mt-3 text-xl font-bold text-muted">{clinician.role}</p>
          </div>
          <div>
            <ul className="flex flex-col gap-4">
              {clinician.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="check" className="mt-1 size-6 text-brand" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ArrowLink href="/about">About Hossein and his research</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQs */}
      <Section labelledBy="faq-heading" width="prose">
        <SectionHeading id="faq-heading">Common questions</SectionHeading>
        <FaqItems faqs={featuredFaqs} />
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <ArrowLink href="/faq">See all questions</ArrowLink>
          <ArrowLink href="/faq#funding">Funding and insurance</ArrowLink>
        </div>
      </Section>

      <CallToAction />
    </>
  );
}
