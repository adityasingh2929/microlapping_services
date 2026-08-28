"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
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

export default function Precision() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".prec-copy > *",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.13,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 74%" },
          }
        );
        gsap.fromTo(
          ".prec-visual",
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 68%" },
          }
        );
        gsap.fromTo(
          ".prec-row",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: "power3.out",
            scrollTrigger: { trigger: ".prec-list", start: "top 82%" },
          }
        );
        gsap.to(".prec-img", {
          yPercent: -12,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.7,
          },
        });
        gsap.fromTo(
          ".prec-scan",
          { yPercent: -140, opacity: 0 },
          {
            yPercent: 140,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.8,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });

    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".prec-tilt",
            { rotateX: 2.2, scale: 1.05 },
            {
              rotateX: -2.2,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.6,
              },
            }
          );
        }, root);
        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="precision"
      aria-labelledby="precision-title"
      className="relative bg-bg2"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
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

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center lg:gap-20">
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
                    <span className="mono-label text-[10px] tracking-[0.15em] text-amber">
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

          {/* Reference figure */}
          <div className="prec-visual will-anim">
            <div
              className="relative overflow-hidden"
              style={{ perspective: "1200px" }}
            >
              <div className="prec-tilt img-vignette relative aspect-[4/5] w-full will-anim sm:aspect-[3/2] lg:aspect-[4/5]">
                <Image
                  src="/images/precision-inspection.jpg"
                  alt="A lapping plate being checked for flatness"
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="prec-img img-mono object-cover will-anim"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.15),rgba(18,18,18,0.5))]" />
                <div
                  className="prec-scan absolute inset-x-0 top-0 h-1/3"
                  aria-hidden
                />
              </div>
            </div>
            <div className="border-b border-line py-3.5">
              <p className="mono-label text-[10.5px] tracking-[0.15em] text-dim">
                FIG. 03 — CHECKING A SURFACE FOR FLATNESS
              </p>
            </div>
          </div>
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
              <span className="mono-label text-[10px] tracking-[0.15em] text-dim">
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
