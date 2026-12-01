# Orthomake website

Website for Orthomake Orthotics & Prosthetics, a prosthetic clinic in Nepean, Ottawa.

Built with Next.js (App Router), TypeScript and Tailwind CSS, and hosted on Cloudflare Workers through the OpenNext adapter. Every page is pre-built as static HTML. The only server code is the contact form endpoint.

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

Without email keys, the contact form still works locally: submissions are printed in the terminal instead of being emailed.

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Standard Next.js production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run preview` | Builds for Cloudflare and runs the real Worker locally (http://localhost:8787) |
| `npm run deploy` | Builds for Cloudflare and deploys |

## Where things are

```
app/                      Pages (one folder per URL) and the contact API
  page.tsx                Home
  your-journey/           Your Journey
  prosthetic-solutions/   Prosthetic Solutions
  about/                  About & Research
  faq/                    FAQs
  contact/                Contact and appointment request form
  privacy/, accessibility/
  api/contact/route.ts    Receives the form, checks it, emails the clinic
  fonts/                  Bundled fonts (Atkinson Hyperlegible, Montserrat)
components/
  layout/                 Header, footer, menus, skip link
  sections/               Page sections (hero pieces, journey steps, FAQ list, form...)
  ui/                     Small building blocks (buttons, icons, accordion, logo)
lib/
  site.ts                 Clinic phone, email, address, hours: ONE place
  data/                   Page copy: journey, solutions, research, FAQs
  validation.ts           Contact form rules (shared by browser and server)
  email.ts, turnstile.ts  Email sending and spam check
```

### Editing content

Most text lives in `lib/`, not in the page files:

- **Phone, address, email, hours, parking notes:** `lib/site.ts`
- **FAQs:** `lib/data/faqs.ts`
- **Journey steps:** `lib/data/journey.ts`
- **Types of prostheses:** `lib/data/solutions.ts`
- **Biography and research projects:** `lib/data/research.ts`

Anything set to `null` in these files (opening hours, unanswered FAQs, research summaries) is hidden on the site until filled in, so the site never shows placeholder text.

## Content still needed from the clinic

- [ ] Opening hours: `site.hours` in `lib/site.ts`
- [ ] Parking, accessible entrance and transit notes: `site.visitNotes`
- [ ] How quickly they reply to form requests: `site.responseTime`
- [ ] Fax number for referrals, if used: `site.fax`
- [ ] LinkedIn profile link: `site.linkedInUrl`
- [ ] FAQ answers marked `answer: null` in `lib/data/faqs.ts` (funding and insurance, maintenance, how long a prosthesis takes to make, who can benefit). Medical and funding answers must come from the clinic.
- [ ] One-line plain-language summaries for research projects, and the rest of the previous-research list (the brief stops after two)
- [ ] The original logo as a vector file (SVG). `components/ui/Logo.tsx` is a text recreation for now.
- [ ] Photos the clinic has the rights and patient consent to use. Put them in `public/images/` and use `next/image`.
- [ ] Review of the privacy page (`app/privacy/page.tsx`), which describes what the website does but is not legal advice

## Deploying to Cloudflare

Set this up in an account the clinic owns, and add yourself as a member.

1. **Log in:** `npx wrangler login`
2. **Deploy:** `npm run deploy`. The first deploy creates a Worker named `orthomake-website` (set in `wrangler.jsonc`).
3. **Add secrets** (once):
   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_FROM_EMAIL     # e.g. Orthomake website <website@orthomake.ca>
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```
   `CONTACT_TO_EMAIL` and `NEXT_PUBLIC_SITE_URL` are plain settings in `wrangler.jsonc`.
4. **Turnstile site key:** `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is read when the site is built, so put it in `.env.local` (or your CI's environment) before running `npm run deploy`.
5. **Custom domain:** in the Cloudflare dashboard, open the Worker > Settings > Domains & Routes and add `orthomake.ca` (the domain's DNS must be on Cloudflare).

You can also connect the GitHub repo in the Cloudflare dashboard (Workers Builds) so each push to `main` deploys automatically. Use `npx opennextjs-cloudflare build` as the build command and `npx opennextjs-cloudflare deploy` as the deploy command, and add the environment variables there.

### Contact form setup

- **Email (Resend):** create an account at resend.com, verify the clinic's domain (adds a few DNS records), then create an API key. Without a verified domain, Resend only sends to your own address.
- **Spam protection (Cloudflare Turnstile):** Cloudflare dashboard > Turnstile > add a widget for the domain. It gives a site key (public) and a secret key.
- If email isn't configured in production, the form tells visitors to call instead of failing silently.
- Nothing is stored: each request exists only as the email the clinic receives. The form asks visitors not to include medical details.

## Accessibility

The site targets WCAG 2.1 AA, with older visitors in mind:

- 20px body text in Atkinson Hyperlegible, a typeface designed for low-vision readers
- Navy-on-white text (15:1 contrast). The light blue from the logo is used for decoration only, never for text.
- Phone number and booking button stay at the top of the screen while scrolling
- Buttons and links at least 44px tall, underlined links, visible keyboard focus
- Skip link, landmarks, `aria-current` on the menu, FAQ accordions built on `<details>`
- Form errors appear under each field, are announced, and receive focus

Before launch, test with the keyboard only, at 200% zoom, with a screen reader (VoiceOver or NVDA), and in Lighthouse's accessibility audit.
