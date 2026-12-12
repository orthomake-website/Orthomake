import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { EmailLink, PhoneLink } from "@/components/ui/PhoneLink";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-brand-deep text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo tone="light" />
          <p className="text-lg text-white/90">
            Personalized prosthetic care focused on mobility, comfort, and independence.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-display text-xl text-white">Visit the clinic</h2>
          <address className="not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.province} {site.address.postalCode}
          </address>
          <a href={site.directionsUrl} className="text-white underline">
            Get directions
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-display text-xl text-white">Contact</h2>
          <PhoneLink className="text-white underline" />
          <EmailLink className="text-white underline" />
          {site.hours ? (
            <dl className="mt-2">
              {site.hours.map((row) => (
                <div key={row.days}>
                  <dt className="font-bold">{row.days}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          <h2 className="font-display text-xl text-white">Pages</h2>
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white underline">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="text-white underline">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/accessibility" className="text-white underline">
                Accessibility
              </Link>
            </li>
          </ul>
        </nav>
      </Container>

      <div className="border-t border-white/20">
        <Container className="py-5 text-base text-white/80">
          © {site.legalName}
        </Container>
      </div>
    </footer>
  );
}
