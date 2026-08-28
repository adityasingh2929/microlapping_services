# Amardeep — Precision Lapping & Polishing Machines

Production homepage built from the approved Caption D Pencil design
(`../design.pen`, final approved composition mirrored in
`../design-caption-d-ox-alpha.pen`).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger (scroll motion, pinned machine index)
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
    Range.tsx           # 02 — machine index; pinned scroll progress (desktop)
    Precision.tsx       # 03 — editorial intro + MLP selector/spec table (switchable)
    Quote.tsx           # 04 — quote form, proof rail
    Footer.tsx          # 05 — footer
    SmoothScroll.tsx    # Lenis integration
  lib/
    data.ts             # machine range, MLP specification data, proof stats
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
| `machine-pneumatic.jpg`     | Range — featured   | Pneumatic lapping machine (flagship)      |
| `machine-single-side.jpg`   | Range — index 01   | Single side lapping machine               |
| `machine-tabletop.jpg`      | Range — index 02   | Tabletop lapping machine                  |
| `machine-flat.jpg`          | Range — index 03   | Flat lapping machine                      |
| `machine-double-sided.jpg`  | Range — index 04   | Double sided lapping machine              |
| `precision-inspection.jpg`  | Precision — visual | Flatness verification / inspection scene  |
| `quote-workshop.jpg`        | Quote — background | Workshop / factory floor, dark            |

A grayscale treatment (`img-mono` utility in `globals.css`) is applied in
code, so colour photography can be dropped in without design changes.

## Notes

- Motion is wrapped in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`;
  Lenis is disabled entirely for reduced-motion users.
- The pinned machine-index effect runs on desktop (≥1024px) only; mobile and
  tablet use normal scrolling.
- The quote form is front-end only — wire the `onSubmit` handler in
  `src/components/Quote.tsx` to your backend or form service.
- Proof-rail numbers (2002 / 20+ / 6 / 100%) are placeholders from the design;
  verify before publishing.
