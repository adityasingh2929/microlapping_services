# Amardeep — Precision Lapping & Polishing Machines

Production homepage built from the approved Caption D Pencil design
(`../design.pen`, final approved composition mirrored in
`../design-caption-d-ox-alpha.pen`).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger (scroll motion)
- Lenis (smooth scrolling, disabled with `prefers-reduced-motion`)
- lucide-react icons

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # production build
npm run start    # serve production build
```

Local preview URL: **http://localhost:3000**

## Structure

```
src/
  app/
    layout.tsx          # fonts (Geist / Geist Mono), metadata, smooth-scroll shell
    page.tsx            # section composition
    globals.css         # design tokens + base styles
  components/
    Hero.tsx            # 01 — full-screen hero, layered parallax, scroll cue
    Range.tsx           # 02 — grey and blue Micro machine showcase
    Precision.tsx       # 03 — precision outcomes
    Quote.tsx           # 04 — quote form, proof rail
    Footer.tsx          # 05 — footer
    SmoothScroll.tsx    # Lenis integration
  lib/
    data.ts             # MLP specification data, proof stats
    gsap.ts             # GSAP + ScrollTrigger registration
public/
  images/               # local imagery (see below)
```

## Image assets — what to replace

All imagery was exported from the approved design and is stored locally in
`public/images/`. Replace these files (keep the same filenames) with final
photography:

| File                        | Used in            | Content                                   |
| --------------------------- | ------------------ | ----------------------------------------- |
| `hero-industrial.jpg`       | Hero background    | Industrial machinery, full-bleed          |
| `precision-inspection.jpg`  | Precision — visual | Flatness verification / inspection scene  |
| `quote-workshop.jpg`        | Quote — background | Workshop / factory floor, dark            |

A grayscale treatment (`img-mono` utility in `globals.css`) is applied in
code, so colour photography can be dropped in without design changes.

## Notes

- Motion is wrapped in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`;
  Lenis is disabled entirely for reduced-motion users.
- The pinned machine-index effect runs on desktop (≥1024px) only; mobile and
  tablet use normal scrolling.
- The quote form submits to the server-side `/api/enquiries` endpoint (Resend).
- Proof-rail numbers (2002 / 20+ / 6 / 100%) are placeholders from the design;
  verify before publishing.


## Contact and quotation setup

The existing homepage owns `#machines`, `#quote` and `#contact`; there are no
separate product or contact routes. `/machine-test` is an existing viewer test page.
The project is linked to Vercel through local `.vercel/project.json`.

Copy `.env.example` to `.env.local` and configure the values, or set them in the
Vercel project environment. Preserve any existing credentials. Redeploy after
changing contact values, which are passed from the server layout to the client
provider during rendering (the homepage is prerendered).

- `COMPANY_PHONE_NUMBER`, `COMPANY_EMAIL`: optional overrides for the general
  CTAs; blank values use the approved contacts already in `src/lib/data.ts`.
  Named people and alternate email addresses in the footer remain available.
- `COMPANY_WHATSAPP_NUMBER`: confirmed WhatsApp number including country code.
  Blank/invalid values render an unavailable label, never a fabricated wa.me link.
- `QUOTE_EMAIL`: quotation recipient. `ENQUIRY_RECIPIENT_EMAIL` remains a legacy
  fallback. Neither is used as a sender.
- `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`: server-only credentials and verified sender
  for the existing Resend integration. No new service or dependency is installed.

The form requires an email provider to send. Without configuration the endpoint
returns 503 and the form offers email/call alternatives. Success means Resend
accepted the message; confirm actual inbox delivery in the provider dashboard.
Do not prefix credentials with `NEXT_PUBLIC_` or put them in Next config `env`.
Only public contact fields are passed to client components.

Shared validation enforces required fields, bounds, phone/email shape, quantity,
allowed contact methods and strict payload keys. The API also checks origin,
JSON type, body size and a honeypot. Provider idempotency keys protect retries
of unchanged submissions within Resend's retention window. This is lightweight
spam protection, not a distributed rate limiter; configure deployment-level
rate limiting if traffic warrants it. No database is required.

`src/lib/analytics.ts` emits `amardeep:conversion` CustomEvents for
`quote_form_started`, `quote_form_submitted`, `whatsapp_clicked`, `email_clicked`
and `phone_clicked`. Connect a consent-aware analytics listener when needed.
No analytics service is installed and form values/PII are never included.

Verification: `node --test tests/contact.test.mjs`, `npm run lint`, `npx tsc --noEmit`, `npm run build`.
Use provider mocks for success/failure testing; do not send test enquiries to
company inboxes without approval. After configuration, manually verify WhatsApp
account ownership, dialer/mail-app handoff and inbox delivery.

## Machine showcase

The two configurations in `src/lib/showcase.ts` drive the viewer, specifications and quote suggestions. The selected model loads near the viewport from `public/showcase/` using the locally licensed model-viewer module. The blue configuration can be linked with `/?machine=blue#machines`. Both quote buttons publish the existing `amardeep:quote-machine` string event. The independent brochure comparison stays in Resources.
