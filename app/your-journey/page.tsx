import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { JourneyStepsFull } from "@/components/sections/JourneySteps";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { healing, journeyIntro, journeySteps } from "@/lib/data/journey";

export const metadata: Metadata = {
  title: "Your Prosthetic Journey",
  description:
    "What to expect at Orthomake, from healing and preparation to consultation, planning, fitting, mobility training and ongoing care.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHeader title="Your prosthetic journey" intro={<p>{journeyIntro}</p>} />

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
          <ArrowLink href="/faq#after-amputation">Questions About Healing After Amputation</ArrowLink>
        </div>
      </Section>

      <Section tone="mist" labelledBy="steps-heading">
        <SectionHeading id="steps-heading">Your Journey, Step By Step</SectionHeading>
        <JourneyStepsFull steps={journeySteps} />
      </Section>

      <CallToAction
        title="Start With A Consultation"
        body="Your first step is a conversation with the prosthetist about your needs and goals."
      />
    </>
  );
}
