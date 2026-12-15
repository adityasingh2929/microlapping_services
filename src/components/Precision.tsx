"use client";

import FactoryFilm from "./FactoryFilm";
import { useRef } from "react";
import CrossfadeGallery from "./CrossfadeGallery";
import { ArrowRight } from "lucide-react";
import { PRECISION_OUTCOMES, type PrecisionOutcomeId } from "@/lib/data";

/**
 * 03 — PRECISION.
 *
 * Answers one question, immediately: "what do these machines help me achieve?"
 * Five results, one short line each. Nothing to click, nothing to work out.
 *
 * The outcomes are iterated from PRECISION_OUTCOMES so the set and its order
 * stay data-driven. DISPLAY holds the plain-language wording shown to
 * visitors — a simplification of each approved `description`, quoted above it,
 * not a new claim. The technical `points` in the data are deliberately not
 * rendered here: they explain *how* the machine gets there, which belongs to
 * 06 Engineering & Quality rather than to this section.
 */
const DISPLAY: Record<PrecisionOutcomeId, { label: string; plain: string }> = {
  // "A face lapped flat across its whole area, not just at its high points."
  flatness: { label: "Flatness", plain: "A flat surface, all the way across." },
  // "Both faces of a component held true to one another across the part."
  parallelism: {
    label: "Parallelism",
    plain: "Both sides stay true to each other.",
  },
  // "Stock removed evenly so finished parts arrive at a consistent thickness."
  "thickness-control": {
    label: "Thickness",
    plain: "Parts come out at the thickness you need.",
  },
  // "The finish left on the face, from lapped matte through to polished."
  "surface-finish": {
    label: "Surface Finish",
    plain: "The finish you asked for, from matte through to polished.",
  },
  // "The same result on the first part and the last part of the batch."
  repeatability: {
    label: "Consistency",
    plain: "The same result on the first part and the last.",
  },
};


const PRECISION_IMAGES = [
  { src: "/images/precision/IMG_1916.webp", alt: "Circular metal plate with a square grid of grooves on white protective foam", caption: "Grid-grooved plate", position: "50% 45%", fit: "cover" as const },
  { src: "/images/precision/IMG_1919.webp", alt: "Grooved circular metal plate viewed at an angle on the workshop floor", caption: "Grooved plate in the workshop", position: "50% 62%", fit: "cover" as const },
  { src: "/images/precision/IMG_1924.webp", alt: "Smooth circular metal disc resting on white protective foam", caption: "Smooth metal disc", position: "50% 50%", fit: "contain" as const },
  { src: "/images/precision/IMG_3870.webp", alt: "Lapping machine with conditioning rings, a metal component and fluid delivery nozzles", caption: "Lapping machine and component", position: "50% 45%", fit: "cover" as const },
  { src: "/images/precision/p1.webp", alt: "Copper-coloured annular plate with radial grooves and visible surface marks", caption: "Radially grooved annular plate", position: "50% 48%", fit: "cover" as const },
  { src: "/images/precision/p2.webp", alt: "Close view of a circular metal plate with square grid grooves on protective foam", caption: "Grid-grooved plate detail", position: "50% 45%", fit: "cover" as const },
];


export default function Precision() {
  const root = useRef<HTMLElement>(null);


  return (
    <section
      ref={root}
      id="precision"
      aria-labelledby="precision-title"
      data-scene
      className="story-scene relative"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />

      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}

      {/* STAGE — the whole composition moves as one. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <div className="prec-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            03 — PRECISION
          </p>
          <h2
            id="precision-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            WHAT PRECISION MEANS.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Five results a lapping or polishing machine is there to give you.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center lg:gap-20">
          {/* The five results */}
          <ol className="prec-list">
            {PRECISION_OUTCOMES.map((outcome, i) => {
              const { label, plain } = DISPLAY[outcome.id];
              return (
                <li
                  key={outcome.id}
                  className="prec-row border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="mono-label text-[11px] tracking-[0.15em] text-amber">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                      {label}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-dim">
                    {plain}
                  </p>
                </li>
              );
            })}
          </ol>

          <FactoryFilm slot="precision" label="Surface finishing" className="prec-visual">
            <CrossfadeGallery images={PRECISION_IMAGES} className="prec-visual" caption="FIG. 03 — PLATES, SURFACES & LAPPING EQUIPMENT" />
          </FactoryFilm>
        </div>

        {/* Into 04 */}
        <div className="prec-outro mt-14 border-t border-line pt-7 lg:mt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[48ch] text-sm leading-relaxed text-dim">
              Getting these results takes more than the machine on its own.
            </p>
            <a
              href="#solution"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[11px] tracking-[0.15em] text-dim">
                04
              </span>
              What supports the process
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
