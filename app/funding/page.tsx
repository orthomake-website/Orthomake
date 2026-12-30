import type { Metadata } from "next";
import Link from "next/link";

import { CallToAction } from "@/components/sections/CallToAction";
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

const fundingDescriptions = [
  "Provincial funding for eligible prosthetic devices.",
  "Additional financial assistance for eligible ODSP recipients.",
  "Financial assistance for eligible Ontario Works recipients.",
  "Prosthetic coverage related to workplace injuries.",
  "Prosthetic benefits for eligible veterans and military personnel.",
  "Health benefits for eligible First Nations and Inuit clients.",
  "Coverage through individual or employer insurance plans.",
  "Support and financial assistance for eligible amputees.",
];

const fundingSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Discuss your prosthetic needs and individual circumstances.",
  },
  {
    number: "02",
    title: "Explore Funding Options",
    description:
      "Identify potential funding programs and insurance coverage.",
  },
  {
    number: "03",
    title: "Application Support",
    description:
      "Receive guidance with relevant funding requirements and documentation.",
  },
  {
    number: "04",
    title: "Prosthetic Care",
    description:
      "Proceed with prosthetic care following the necessary funding arrangements.",
  },
];

export default function FundingPage() {
  return (
    <>
      {/* FUNDING HEADER */}

      <section className="border-b border-line bg-mist py-12 sm:py-16">

        <Container>

          <div className="mx-auto max-w-5xl">

            <h1 className="text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">
              Prosthetic Funding
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-brand sm:text-2xl">
              Helping You Access the Prosthetic Care You Need
            </h2>

            <div className="mt-6 flex max-w-3xl flex-col gap-4 leading-relaxed">

              {fundingIntro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-6 py-3 font-bold text-white no-underline hover:opacity-90"
            >
              Contact Us About Funding
            </Link>

          </div>

        </Container>

      </section>

      {/* FUNDING OPTIONS */}

      <Container className="py-12 sm:py-16">

        <div className="mx-auto max-w-5xl">

          <h2 className="text-3xl font-bold text-brand">
            Explore Your Funding Options
          </h2>

          <p className="mb-8 mt-3 max-w-3xl leading-relaxed">
            Select a funding program to learn more about
            eligibility, coverage and available financial assistance.
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {fundingSections.map((section, index) => (
              <details
                key={section.id}
                id={section.id}
                className="group scroll-mt-24 self-start rounded-xl border border-line bg-mist"
              >

                {/* FUNDING CARD HEADER */}

                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl p-6 hover:bg-white [&::-webkit-details-marker]:hidden">

                  <div className="flex-1">

                    <h3 className="text-lg font-bold leading-snug text-brand sm:text-xl">
                      {section.title}
                    </h3>

                    {fundingDescriptions[index] && (
                      <p className="mt-3 text-sm leading-relaxed text-ink">
                        {fundingDescriptions[index]}
                      </p>
                    )}

                    <p className="mt-4 text-sm font-semibold text-brand group-open:hidden">
                      Learn more
                    </p>

                    <p className="mt-4 hidden text-sm font-semibold text-brand group-open:block">
                      Show less
                    </p>

                  </div>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl font-medium leading-none text-brand group-open:hidden"
                  >
                    +
                  </span>

                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 text-2xl font-medium leading-none text-brand group-open:block"
                  >
                    −
                  </span>

                </summary>

                {/* EXPANDABLE FUNDING INFORMATION */}

                <div className="flex flex-col gap-5 border-t border-line bg-white p-6 leading-relaxed">

                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {/* ELIGIBILITY AND COVERAGE LISTS */}

                  {section.lists?.map((list, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-mist p-5"
                    >

                      <p className="mb-3 font-bold text-brand">
                        {list.title}
                      </p>

                      <ul className="list-disc space-y-2 pl-5">

                        {list.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}

                      </ul>

                    </div>
                  ))}

                  {/* ADDITIONAL PRIVATE INSURANCE INFORMATION */}

                  {section.id === "private-insurance" && (
                    <p>{privateInsuranceAdditional}</p>
                  )}

                  {/* FUNDING SUBSECTIONS */}

                  {section.subsections?.map((subsection) => (
                    <div
                      key={subsection.title}
                      className="mt-3 flex flex-col gap-4 border-t border-line pt-5"
                    >

                      <h4 className="text-xl font-bold text-brand">
                        {subsection.title}
                      </h4>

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

                  {/* OFFICIAL FUNDING WEBSITE */}

                  {section.link && (
                    <p className="border-t border-line pt-4">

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

              </details>
            ))}

          </div>

          {/* FUNDING DISCLAIMER */}

          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            {fundingDisclaimer}
          </p>

        </div>

      </Container>

      {/* HOW WE CAN HELP */}

      <section className="border-y border-line bg-mist py-12 sm:py-16">

        <Container>

          <div className="mx-auto max-w-5xl">

            <h2 className="text-3xl font-bold text-brand">
              How We Can Help
            </h2>

            <p className="mb-8 mt-4 max-w-3xl leading-relaxed">
              We aim to make the prosthetic funding process
              easier to understand and help you navigate
              available options.
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {fundingSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-line bg-white p-6"
                >

                  <p className="text-3xl font-bold text-brand">
                    {step.number}
                  </p>

                  <h3 className="mt-4 text-lg font-bold text-brand">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed">
                    {step.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </Container>

      </section>

      {/* CONTACT AND CONSULTATION */}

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
