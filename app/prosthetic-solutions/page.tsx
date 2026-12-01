import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolutionCard } from "@/components/sections/SolutionCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { solutions, solutionsIntro } from "@/lib/data/solutions";

export const metadata: Metadata = {
  title: "Prosthetic Solutions",
  description:
    "Lower-limb prostheses at Orthomake: partial foot, ankle (Syme), below-knee, above-knee and knee disarticulation, hip disarticulation and hemipelvectomy.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        title="Personalized prosthetic solutions for better mobility"
        intro={
          <div className="prose-copy">
            {solutionsIntro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        }
      />

      <Section labelledBy="levels-heading">
        <SectionHeading
          id="levels-heading"
          intro="Each drawing marks the level of limb loss that the prosthesis is designed for."
        >
          Lower-limb prostheses, by level of limb loss
        </SectionHeading>
        <div className="grid gap-6 lg:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </Section>

      <CallToAction
        title="Not sure which applies to you?"
        body="We will assess your needs and explain your options at your first appointment."
      />
    </>
  );
}
