import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the Orthomake website handles the information you send us.",
};

// DRAFT: this describes what the website itself does. Have the clinic review
// it, and add anything their own privacy practices require, before launch.

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy" intro={<p>How this website handles the information you send us.</p>} />
      <Container width="prose" className="prose-copy py-16">
        <h2 className="text-2xl">What we collect</h2>
        <p>
          If you use the appointment request form, we receive your name, phone number, and, if you choose to
          give them, your email address, the best time to call, and your message. We use these details only
          to reply to your request.
        </p>
        <p>
          The form asks you not to include detailed medical information. We will discuss your health and
          care needs with you directly.
        </p>

        <h2 className="pt-6 text-2xl">How it is handled</h2>
        <p>
          Your request is sent to the clinic by email. The website does not keep a copy in a database. Our
          email delivery provider processes the message only to deliver it.
        </p>
        <p>
          The website does not use advertising or tracking cookies. To block spam, the form uses Cloudflare
          Turnstile, which checks that a request comes from a person. Our hosting provider keeps standard
          technical logs, such as IP addresses, for security.
        </p>

        <h2 className="pt-6 text-2xl">Questions</h2>
        <p>
          For questions about your personal information, call us on{" "}
          <a href={site.phone.href} className="font-bold text-brand underline">
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-brand underline">
            {site.email}
          </a>
          .
        </p>
      </Container>
    </>
  );
}
