
import type { Metadata } from "next";
import Image from "next/image";

import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Your Prosthetic Journey",
  description:
    "What to expect at Orthomake, from healing and preparation to consultation, planning, fitting, mobility training and ongoing care.",
};

const journeySteps = [
  {
    title: "Getting to Know You",
    subtitle: "Initial consultation and clinical assessment",
    image: "/images/clinical-assessment.jpg",
    alt: "Clinical assessment of the residual limb",
    paragraphs: [
      "Your first appointment is an opportunity for us to understand your needs, answer your questions, and learn what matters most to you.",
      "We assess your residual limb, skin condition, muscle strength, joint movement, and mobility to help identify suitable prosthetic options.",
    ],
  },
  {
    title: "Designing the Right Prosthesis for You",
    subtitle: "Personalized prosthetic planning",
    image: "/images/TT Prostheses.jpg",
    alt: "Examples of lower-limb prosthetic designs",
    paragraphs: [
      "Together, we develop a personalized prosthetic plan based on your physical abilities, lifestyle, and personal goals.",
      "We explain suitable socket designs, suspension systems, prosthetic components, expected costs, and available funding options.",
    ],
  },
  {
    title: "Creating Your First Prosthesis",
    subtitle: "Casting, fabrication and fitting",
    image: "/images/casting-fabrication-fitting-original.jpg",
    alt: "Three stages of prosthetic care: casting, fabrication and clinical fitting",
    paragraphs: [
      "We capture the shape of your residual limb to create a custom-made prosthetic socket — the part of the prosthesis that connects your limb to the artificial leg.",
      "During fitting appointments, we carefully assess socket comfort, alignment, stability, and function. Adjustments are made to support safe and comfortable movement.",
    ],
  },
  {
    title: "Taking Your First Steps",
    subtitle: "Mobility training and rehabilitation",
    image: "/images/prosthetic-walking.jpg",
    alt: "Walking with a lower-limb prosthesis",
    paragraphs: [
      "Learning to use a prosthesis takes time and practice. You may begin with standing, weight shifting, and balance exercises before progressing to walking and everyday activities.",
      "Where appropriate, we collaborate with your physiotherapist and rehabilitation team to support your mobility, confidence, and independence.",
    ],
  },
  {
    title: "Supporting You Beyond Your First Steps",
    subtitle: "Ongoing care and support",
    image: "/images/bicycle.jpg",
    alt: "Cycling with a lower-limb prosthesis",
    paragraphs: [
      "Your prosthetic journey does not end when you receive your prosthesis. Your residual limb, activity level, and mobility needs may change over time.",
      "Regular follow-up appointments, socket adjustments, alignment checks, and maintenance help support long-term comfort, safety, and mobility.",
    ],
  },
];

export default function JourneyPage() {
  return (
    <>
      <PageHeader title="Your Prosthetic Journey" />

      {/* ========================================
          SECTION 1: INTRODUCTION — NO IMAGE
      ======================================== */}

      <Section width="prose">

        <div className="prose-copy">

          <h2 className="mb-6 text-2xl sm:text-3xl">
            From Limb Loss to Moving Forward
          </h2>

          <p>
            Limb loss brings many changes, and it is natural to have
            questions about your recovery, mobility, and future independence.
          </p>

          <p>
            At Orthomake, we guide you through every stage of your
            prosthetic journey, from preparing for your first prosthesis
            to developing the skills and confidence to return to your
            everyday activities.
          </p>

          <p>
            Every person&apos;s journey is different. Together, we develop
            a personalized prosthetic care plan based on your individual
            needs, physical abilities, lifestyle, and personal goals.
          </p>

        </div>

      </Section>

      {/* ========================================
          SECTION 2: HEALING AND PREPARATION
      ======================================== */}

      <Section labelledBy="healing-heading">

        <h2
          id="healing-heading"
          className="text-3xl sm:text-4xl"
        >
          Before You Begin: Healing and Preparation
        </h2>

        <div className="prose-copy mt-6">

          <p>
            Following amputation, your body needs time to heal and adapt.
            Preparing your residual limb and maintaining your physical
            abilities are important steps towards receiving your first
            prosthesis.
          </p>

        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">

          {/* WOUND HEALING */}

          <div className="rounded-xl border border-slate-200 bg-white p-6">

            <svg
              className="mb-4 h-9 w-9 text-[#002060]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              <path d="M3 12h5l2-4 3 8 2-4h6" />
            </svg>

            <h3 className="text-xl">
              Wound Healing
            </h3>

            <p className="mt-3">
              Allowing your surgical wound to heal and monitoring
              your skin condition.
            </p>

          </div>

          {/* SWELLING MANAGEMENT */}

          <div className="rounded-xl border border-slate-200 bg-white p-6">

            <svg
              className="mb-4 h-9 w-9 text-[#002060]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="7"
                width="18"
                height="10"
                rx="3"
                transform="rotate(-45 12 12)"
              />
              <path d="m8 8 8 8M6 10l8 8M10 6l8 8" />
            </svg>

            <h3 className="text-xl">
              Swelling Management
            </h3>

            <p className="mt-3">
              Using compression socks or bandaging, as recommended
              by your healthcare team, to reduce swelling and shape
              your residual limb.
            </p>

          </div>

          {/* STRENGTH AND MOBILITY */}

          <div className="rounded-xl border border-slate-200 bg-white p-6">

            <svg
              className="mb-4 h-9 w-9 text-[#002060]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="4" r="2" />
              <path d="m7 21 3-6 3 2 3 4" />
              <path d="m6 12 4-4 4 1 4 4" />
              <path d="m10 8 2 6" />
            </svg>

            <h3 className="text-xl">
              Strength and Mobility
            </h3>

            <p className="mt-3">
              Maintaining muscle strength, joint movement, balance,
              and physical abilities through rehabilitation.
            </p>

          </div>

          {/* PROSTHETIC PREPARATION */}

          <div className="rounded-xl border border-slate-200 bg-white p-6">

            <svg
              className="mb-4 h-9 w-9 text-[#002060]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="4" width="14" height="18" rx="2" />
              <rect x="9" y="2" width="6" height="4" rx="1" />
              <path d="m9 14 2 2 4-4" />
            </svg>

            <h3 className="text-xl">
              Prosthetic Preparation
            </h3>

            <p className="mt-3">
              Meeting with your prosthetist, discussing prosthetic
              options, and exploring available funding.
            </p>

          </div>

        </div>

        {/* READINESS FOR FIRST PROSTHESIS */}

        <div className="mt-10">

          <h3 className="text-2xl sm:text-3xl">
            When Will I Be Ready for My First Prosthesis?
          </h3>

          <div className="prose-copy mt-4">

            <p>
              The timing of your first prosthetic fitting depends
              on wound healing, swelling, overall health, and
              physical readiness. Your prosthetist and rehabilitation
              team will help determine when it is appropriate to
              begin fitting.
            </p>

            <p>
              You do not need to wait until your limb is fully healed
              to meet with a prosthetist. An early consultation can
              help you understand your options, explore funding,
              and prepare for your first fitting.
            </p>

          </div>

        </div>

        <div className="mt-8">

          <ArrowLink href="/faq#after-amputation">
            Questions About Healing After Amputation
          </ArrowLink>

        </div>

      </Section>

      {/* ========================================
          SECTION 3: YOUR JOURNEY, STEP BY STEP
      ======================================== */}

      <Section tone="mist" labelledBy="steps-heading">

        <SectionHeading id="steps-heading">
          Your Journey, Step by Step
        </SectionHeading>

        <p className="mb-10 mt-4">
          Five stages of personalized prosthetic care, from your
          first consultation to ongoing support.
        </p>

        {/* CLICKABLE FIVE-STEP OVERVIEW */}

        <nav
          aria-label="Prosthetic journey stages"
          className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-5"
        >

          {[
            "Assessment",
            "Planning",
            "Fitting",
            "Training",
            "Follow-up",
          ].map((label, index) => (

            <a
              key={label}
              href={`#step-${index + 1}`}
              className="group flex flex-col items-center gap-3 rounded-lg text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002060]"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#002060] text-lg font-bold text-white transition-all duration-200 group-hover:scale-110 group-hover:bg-[#0077B6] group-focus-visible:bg-[#0077B6] motion-reduce:transition-none motion-reduce:transform-none">
                {index + 1}
              </div>

              <span className="text-sm font-semibold text-[#002060] transition-colors group-hover:text-[#0077B6] group-hover:underline">
                {label}
              </span>

            </a>

          ))}

        </nav>

        {/* DETAILED JOURNEY STEPS */}

        <div className="space-y-12">

          {journeySteps.map((step, index) => (

            <div
              key={step.title}
              id={`step-${index + 1}`}
              className="scroll-mt-28 grid items-center gap-8 border-b border-slate-200 pb-12 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-12"
            >

              {/* STEP TEXT */}

              <div
                className={
                  index % 2 === 0
                    ? "lg:order-1"
                    : "lg:order-2"
                }
              >

                <div className="mb-4 flex items-center gap-3">

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#002060] font-bold text-white">
                    {index + 1}
                  </span>

                  <span className="text-sm font-semibold uppercase tracking-wider text-[#002060]">
                    Step {index + 1}
                  </span>

                </div>

                <h3 className="text-2xl sm:text-3xl">
                  {step.title}
                </h3>

                <p className="mt-3 font-semibold text-[#002060]">
                  {step.subtitle}
                </p>

                <div className="prose-copy mt-4">

                  {step.paragraphs.map((paragraph) => (

                    <p key={paragraph}>
                      {paragraph}
                    </p>

                  ))}

                </div>

              </div>

              {/* STEP PHOTOGRAPH */}

              <div
                className={
                  index % 2 === 0
                    ? "lg:order-2"
                    : "lg:order-1"
                }
              >

                {index === 2 ? (

                  /* WIDE CASTING, FABRICATION AND FITTING IMAGE */

                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={2048}
                    height={727}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-auto w-full rounded-xl object-contain"
                  />

                ) : (

                  /* STANDARD STEP PHOTOGRAPHS */

                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">

                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-contain"
                    />

                  </div>

                )}

              </div>

            </div>

          ))}

        </div>

      </Section>

      {/* ========================================
          SECTION 4: CONSULTATION
      ======================================== */}

      <CallToAction
        title="Start With A Consultation"
        body="Your first step is a conversation with the prosthetist about your needs and goals."
      />

    </>
  );
}
