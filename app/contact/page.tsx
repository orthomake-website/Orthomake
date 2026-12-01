import type { Metadata } from "next";

import { ClinicDetails } from "@/components/sections/ClinicDetails";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: `Call Orthomake on ${site.phone.display} or request an appointment online. 1637 Woodroffe Ave, Unit 007, Nepean, Ontario.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us and book an appointment"
        intro={
          <p>
            The quickest way to reach us is by phone. You can also send a request below and we will call you back.
          </p>
        }
      />

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex flex-col gap-10">
          <section aria-labelledby="call-heading" className="on-dark rounded-2xl bg-brand p-7 text-white sm:p-8">
            <h2 id="call-heading" className="text-2xl text-white">
              Call the clinic
            </h2>
            <a
              href={site.phone.href}
              className="mt-3 inline-flex items-center gap-3 font-display text-3xl font-bold text-white sm:text-4xl"
            >
              <Icon name="phone" className="size-8" />
              {site.phone.display}
            </a>
          </section>

          <section aria-labelledby="details-heading">
            <h2 id="details-heading" className="mb-6 text-3xl">
              Clinic details
            </h2>
            <ClinicDetails headingLevel={3} />
          </section>

          {site.visitNotes ? (
            <section aria-labelledby="visiting-heading">
              <h2 id="visiting-heading" className="mb-4 text-3xl">
                Visiting the clinic
              </h2>
              <dl className="flex flex-col gap-4">
                {site.visitNotes.map((note) => (
                  <div key={note.title}>
                    <dt className="font-bold">{note.title}</dt>
                    <dd>{note.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section aria-labelledby="referral-heading" className="rounded-2xl border-2 border-line p-7">
            <h2 id="referral-heading" className="text-2xl">
              Referring a patient?
            </h2>
            <p className="mt-3">
              Clinicians can call or email us to refer a patient for a prosthetic assessment
              {site.fax ? `, or fax a referral to ${site.fax}` : ""}.
            </p>
          </section>
        </div>

        <section id="request" aria-labelledby="request-heading" className="rounded-2xl border-2 border-line p-6 sm:p-9">
          <h2 id="request-heading" className="mb-6 text-3xl">
            Request an appointment
          </h2>
          <ContactForm responseTime={site.responseTime} />
        </section>
      </Container>
    </>
  );
}
