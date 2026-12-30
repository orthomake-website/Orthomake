import Link from "next/link";
import Image from "next/image";

import HeroSlideshow from "@/components/HeroSlideshow";

import { CallToAction } from "@/components/sections/CallToAction";
import { FaqItems } from "@/components/sections/FaqList";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { faqGroups, featuredFaqIds } from "@/lib/data/faqs";
import { bookHref, site } from "@/lib/site";

const startingPoints = [
  {
    title: "New to Limb Loss?",
    image: "/images/new-to-limb-loss.jpg",
    imageAlt: "Bilateral below-knee residual limbs",
    body: "Learn what to expect after amputation, from residual limb healing and preparation to walking with your first prosthesis.",
    href: "/your-journey",
    cta: "Your journey, step by step",
  },
  {
    title: "Already Using a Prosthesis?",
    image: "/images/prosthetic-walking.jpg",
    imageAlt: "Patient using a lower-limb prosthesis",
    body: "Socket adjustments, replacements, and follow-up care as your residual limb, socket fit, or prosthetic needs change.",
    href: "/faq#fitting",
    cta: "Fitting and ongoing care",
  },
];

export default function HomePage() {
  const featuredFaqs = faqGroups
    .flatMap((group) => group.faqs)
    .filter((faq) => featuredFaqIds.includes(faq.id));

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-line bg-[#F4F6F8]"
      >
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="font-display text-base font-semibold tracking-[0.08em] text-muted uppercase">
              PROSTHETIC CARE | OTTAWA, ONTARIO
            </p>

            <h1
              id="hero-heading"
              className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]"
            >
              Advancing Prosthetic Care Through Clinical
              Practice and Research
            </h1>

            <p className="mt-6 max-w-reading text-xl sm:text-[1.375rem]">
              Personalized prosthetic care combining scientific
              research and clinical expertise to improve
              comfort, mobility, and quality of life.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={bookHref} icon="calendar">
                Book an appointment
              </ButtonLink>

              <ButtonLink
                href={site.phone.href}
                variant="secondary"
                icon="phone"
              >
                Call {site.phone.display}
              </ButtonLink>
            </div>
          </div>

          <HeroSlideshow />
        </Container>
      </section>

      {/* Prosthetic Care at Every Stage */}
      <Section labelledBy="start-heading">
        <SectionHeading id="start-heading">
          Prosthetic Care at Every Stage
        </SectionHeading>

        <ul className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {startingPoints.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-3 rounded-2xl border-2 border-line bg-[#F4F6F8] p-7 no-underline transition-colors duration-300 ease-in-out hover:border-brand hover:bg-[#E6EFF8] focus-visible:border-brand focus-visible:bg-[#E6EFF8]"
              >
                {/* Small photograph */}
                <div className="relative mx-auto mb-3 h-40 w-full max-w-[220px] overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="220px"
                    className="object-contain"
                  />
                </div>

                <span className="font-display text-2xl font-bold text-brand">
                  {item.title}
                </span>

                <span className="text-ink">
                  {item.body}
                </span>

                <span className="mt-auto inline-flex items-center gap-2 pt-2 font-bold text-brand underline decoration-2">
                  {item.cta}

                  <Icon
                    name="arrowRight"
                    className="size-5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQs */}
      <Section
        tone="mist"
        labelledBy="faq-heading"
        width="prose"
      >
        <SectionHeading id="faq-heading">
          Common Questions
        </SectionHeading>

        <FaqItems faqs={featuredFaqs} />

        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <ArrowLink href="/faq">
            See All Questions
          </ArrowLink>

          <ArrowLink href="/faq#funding">
            Funding
          </ArrowLink>
        </div>
      </Section>

      {/* Homepage Call-to-Action */}
      <CallToAction
        title="Looking for Prosthetic Care?"
        body="Whether you need your first prosthesis, a replacement, or adjustments to your existing prosthesis, we are here to help."
        primary={{
          label: "Request an Appointment",
          href: bookHref,
        }}
      />
    </>
  );
}
