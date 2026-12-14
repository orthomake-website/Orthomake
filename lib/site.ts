/**
 * The clinic's details, in one place.
 *
 * Everything on the site that shows the phone number, address, hours or
 * email reads from this file, so a change here updates every page.
 *
 * Fields set to `null` are still waiting on the clinic. The site hides
 * anything that is `null` instead of showing a placeholder, so it can go
 * live before every detail is confirmed. See "Content still needed" in
 * README.md.
 */

export type OpeningHours = { days: string; hours: string };

export const site = {
  name: "Orthomake",
  legalName: "Orthomake Orthotics & Prosthetics",
  tagline: "Orthotics & Prosthetics",
  description:
    "Personalized prosthetic care in Nepean, Ottawa, from a Canadian-certified prosthetist. Lower-limb prostheses, fitting, rehabilitation support and ongoing care.",

  /** Used for canonical links, the sitemap and social previews. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://orthomake.ca",

  phone: {
    display: "613-225-7444",
    /** Digits only with country code, for tel: links. */
    href: "tel:+16132257444",
  },

  email: "info@orthomake.ca",

  /** Fax for clinician referrals, if the clinic uses one. */
  fax: null as string | null,

  address: {
    street: "1637 Woodroffe Ave, Unit 007",
    city: "Nepean",
    province: "ON",
    postalCode: "K2G 1W2",
    country: "CA",
  },

  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1637+Woodroffe+Ave+Unit+007+Nepean+ON+K2G+1W2",

  /** Example: [{ days: "Monday to Friday", hours: "9:00 a.m. to 5:00 p.m." }] */
  hours: null as OpeningHours[] | null,

  /** Parking, accessible entrance and transit notes for the Contact page. */
  visitNotes: null as { title: string; body: string }[] | null,

  /** How soon the clinic replies to a form request, e.g. "one business day". */
  responseTime: null as string | null,

  linkedInUrl: null as string | null,
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.province} ${site.address.postalCode}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/your-journey", label: "Your Journey" },
  { href: "/prosthetic-solutions", label: "Prosthetic Solutions" },
  { href: "/about", label: "About" },
  { href: "/funding", label: "Funding" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export const bookHref = "/contact#request";
