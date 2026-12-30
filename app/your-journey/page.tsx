
import type { Metadata } from "next";
import Image from "next/image";

import { CallToAction } from "@/components/sections/CallToAction";
import { JourneyStepsFull } from "@/components/sections/JourneySteps";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { healing, journeySteps } from "@/lib/data/journey";

export const metadata: Metadata = {
  title: "Your Prosthetic Journey",
  description:
    "What to expect at Orthomake, from healing and preparation to consultation, planning, fitting, mobility training and ongoing care.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHeader title="Your Prosthetic Journey" />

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

      <Section labelledBy="healing-heading" width="prose">
        <h2 id="healing-heading" className="text-3xl sm:text-4xl">
          {healing.title}
        </h2>

        <div className="prose-copy mt-6">
          {healing.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8">
          <ArrowLink href="/faq#after-amputation">
            Questions About Healing After Amputation
          </ArrowLink>
        </div>
      </Section>

      <Section tone="mist" labelledBy="steps-heading">
        <SectionHeading id="steps-heading">
          Your Journey, Step By Step
        </SectionHeading>

        <JourneyStepsFull steps={journeySteps} />
      </Section>

      <CallToAction
        title="Start With A Consultation"
        body="Your first step is a conversation with the prosthetist about your needs and goals."
      />
    </>
  );
}
