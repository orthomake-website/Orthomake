
import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";

import {
  fundingIntro,
  fundingSections,
  fundingDisclaimer,
  fundingCallToAction,
  privateInsuranceAdditional,
} from "@/lib/data/funding";

export const metadata: Metadata = {
  title: "Prosthetic Funding",
  description:
    "Explore prosthetic funding options in Ontario, including ADP, ODSP, Ontario Works, WSIB, Veterans Affairs Canada, NIHB, private insurance and The War Amps.",
};

export default function FundingPage() {
  return (
    <>
      <PageHeader
        title="Prosthetic Funding"
        intro={
          <>
            {fundingIntro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </>
        }
      >
        <nav aria-label="Funding programs">
          <h2 className="mb-3 font-display text-lg text-ink">
            Explore funding options
          </h2>

          <ul className="flex flex-wrap gap-3">
            {fundingSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-12 items-center rounded-lg border-2 border-brand bg-white px-4 text-lg font-bold text-brand no-underline hover:bg-mist-strong"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Container
        width="prose"
        className="flex flex-col gap-12 py-16"
      >
        {fundingSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24"
          >
            <h2 className="mb-5 font-display text-2xl text-ink">
              {section.title}
            </h2>

            <div className="flex flex-col gap-4 leading-relaxed">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              {section.lists?.map((list, index) => (
                <div key={index}>
                  <p className="mb-3 font-semibold text-ink">
                    {list.title}
                  </p>

                  <ul className="list-disc space-y-2 pl-6">
                    {list.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {section.id === "private-insurance" && (
                <p>{privateInsuranceAdditional}</p>
              )}

              {section.subsections?.map((subsection) => (
                <div
                  key={subsection.title}
                  className="mt-4 flex flex-col gap-4"
                >
                  <h3 className="font-display text-xl text-ink">
                    {subsection.title}
                  </h3>

                  {subsection.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {subsection.link && (
                    <p>
                      <a
                        href={subsection.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand underline underline-offset-4 hover:text-ink"
                      >
                        {subsection.link.label}
                      </a>
                    </p>
                  )}
                </div>
              ))}

              {section.link && (
                <p>
                  <a
                    href={section.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline underline-offset-4 hover:text-ink"
                  >
                    {section.link.label}
                  </a>
                </p>
              )}
            </div>
          </section>
        ))}

        <p className="border-t border-line pt-6 text-sm leading-relaxed text-muted">
          {fundingDisclaimer}
        </p>
      </Container>

      <CallToAction
        title={fundingCallToAction.title}
        body={`${fundingCallToAction.body} ${fundingCallToAction.closing}`}
        primary={{
          label: "Contact the clinic",
          href: "/contact",
        }}
      />
    </>
  );
}
