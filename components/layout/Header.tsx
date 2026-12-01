import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { bookHref, site } from "@/lib/site";

import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

/**
 * Two rows:
 * 1. A slim bar that stays at the top of the screen while scrolling, so the
 *    phone number and booking button are always one tap away.
 * 2. The logo and main menu, which scroll away normally.
 */
export function Header() {
  return (
    <>
      <aside aria-label="Call or book an appointment" className="on-dark sticky top-0 z-50 bg-brand text-white">
        <Container className="flex min-h-16 items-center justify-between gap-3">
          <a
            href={site.phone.href}
            className="inline-flex items-center gap-2 py-2 font-bold whitespace-nowrap text-white no-underline hover:underline"
          >
            <Icon name="phone" className="size-6" />
            <span>
              <span className="sr-only sm:not-sr-only">Call </span>
              {site.phone.display}
            </span>
          </a>

          <p className="hidden items-center gap-2 text-lg text-white lg:flex">
            <Icon name="pin" className="size-5 text-accent-soft" />
            <span>
              {site.address.street}, {site.address.city}
            </span>
          </p>

          <ButtonLink
            href={bookHref}
            variant="light"
            size="sm"
            icon="calendar"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book an appointment</span>
          </ButtonLink>
        </Container>
      </aside>

      <header className="relative border-b border-line bg-white">
        <Container className="flex min-h-24 items-center justify-between gap-6 py-3">
          <Logo />
          <nav aria-label="Main" className="hidden xl:block">
            <NavLinks layout="row" />
          </nav>
          <MobileNav />
        </Container>
      </header>
    </>
  );
}
