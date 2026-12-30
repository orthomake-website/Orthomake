import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookHref, site } from "@/lib/site";

/** Call-to-action section near the bottom of each page. */
export function CallToAction({
  title = "Looking for Prosthetic Care?",
  body = "Whether you need your first prosthesis, a replacement, or adjustments to your existing prosthesis, we are here to help.",
  primary = { label: "Request an Appointment", href: bookHref },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
}) {
  const headingId = "cta-heading";
  return (
    <section aria-labelledby={headingId} className="on-dark bg-brand text-white">
      <Container className="flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-reading">
          <h2 id={headingId} className="text-3xl text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-xl text-white/90">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-4">
          <ButtonLink href={primary.href} variant="light" icon="calendar">
            {primary.label}
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="outlineLight" icon="phone">
            Call {site.phone.display}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
