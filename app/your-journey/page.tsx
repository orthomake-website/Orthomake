
import type { Metadata } from "next";
import Image from "next/image";

import { CallToAction } from "@/components/sections/CallToAction";
import { JourneyStepsFull } from "@/components/sections/JourneySteps";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { journeySteps } from "@/lib/data/journey";

export const metadata: Metadata = {
  title: "Your Prosthetic Journey",
  description:
    "What to expect at Orthomake, from healing and preparation to consultation, planning, fitting, mobility training and ongoing care.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHeader title="Your Prosthetic Journey" />

      {/* INTRODUCTION */}

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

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
              Every person's journey is different. Together, we develop
              a personalized prosthetic care plan based on your individual
              needs, physical abilities, lifestyle, and personal goals.
            </p>
          </div>

          <div>
            <Image
              src="/images/assessment-casting.jpg"
              alt="Clinical assessment and casting for a personalized prosthetic socket"
              width={1600}
              height={950}
              className="h-auto w-full rounded-xl object-contain"
              priority
            />
          </div>

        </div>
      </Section>

      {/* HEALING AND PREPARATION */}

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

      {/* FIVE-STEP PROSTHETIC JOURNEY */}

      <Section tone="mist" labelledBy="steps-heading">
        <SectionHeading id="steps-heading">
          Your Journey, Step By Step
        </SectionHeading>

        <JourneyStepsFull steps={journeySteps} />
      </Section>

      {/* CONSULTATION */}

      <CallToAction
        title="Start With A Consultation"
        body="Your first step is a conversation with the prosthetist about your needs and goals."
      />
    </>
  );
}
