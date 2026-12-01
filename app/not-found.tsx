import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <Container width="prose" className="py-24">
      <h1 className="text-4xl sm:text-5xl">We couldn&apos;t find that page</h1>
      <p className="mt-6 text-xl">
        The page may have moved. You can go back to the home page, or call us on{" "}
        <a href={site.phone.href} className="font-bold text-brand underline">
          {site.phone.display}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact the clinic
        </ButtonLink>
      </div>
    </Container>
  );
}
