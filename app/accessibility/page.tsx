import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Orthomake's commitment to an accessible website, and how to tell us about a barrier.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        title="Accessibility"
        intro={<p>We want everyone to be able to use this website, including people who use assistive technology.</p>}
      />
      <Container width="prose" className="prose-copy py-16">
        <h2 className="text-2xl">Our goal</h2>
        <p>
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. The site is built
          with large, high-contrast text, a typeface designed for low-vision readers, clear headings, and
          controls that work with a keyboard and with screen readers.
        </p>

        <h2 className="pt-6 text-2xl">Making text larger</h2>
        <p>
          You can make everything on this site larger with your browser&apos;s zoom. On a computer, hold Ctrl
          (or Command on a Mac) and press the plus key. On a phone or tablet, pinch outwards with two fingers.
        </p>

        <h2 className="pt-6 text-2xl">Tell us about a problem</h2>
        <p>
          If something on this website is hard to use, or you need information in another format, please call
          us on{" "}
          <a href={site.phone.href} className="font-bold text-brand underline">
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-brand underline">
            {site.email}
          </a>
          . We will help you directly and work to fix the problem.
        </p>
      </Container>
    </>
  );
}
