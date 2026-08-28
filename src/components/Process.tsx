"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { PROCESS_STEPS } from "@/lib/data";

/**
 * 06 — ENGINEERING & QUALITY.
 *
 * Answers "how do you make and support this?" with one idea: the same company
 * designs it, makes it, checks it and stands behind it.
 *
 * The six steps are iterated from PROCESS_STEPS so the set and its order stay
 * data-driven. PLAIN holds the everyday-language sentence shown for each step;
 * the approved `description` it replaces is quoted above it so the wording
 * stays checkable. Nothing here adds a capability the data does not state.
 */
const PLAIN: Record<string, string> = {
  // "Machines are engineered and designed in-house, including customisation to
  //  a customer's component and process."
  design: "We design every machine ourselves, and we can change it to suit your part.",
  // "Machines, lapping plates, conditioning rings and fixtures are manufactured
  //  at the Ahmedabad works."
  manufacturing: "We make the machines and their tooling at our own works.",
  // "Each machine is checked in-house against its specification before it moves on."
  "quality-control": "We check every machine against what it is meant to do.",
  // "Machines and measuring equipment are calibrated in-house using optical
  //  flats, monochromatic light and flatness gauges."
  calibration: "We make sure our machines and measuring tools read true.",
  // "Machines are run and trial-lapped before dispatch to confirm they perform
  //  as specified."
  testing: "We run the machine and lap real parts on it before it leaves.",
  // "Operator and process training is provided so the machine delivers the same
  //  result in the customer's plant."
  training: "We show your team how to use it, so you get the same result.",
};

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".proc-copy > *",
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
        // The amber rail draws itself along the path, left to right.
        gsap.fromTo(
          ".proc-rail",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: ".proc-list", start: "top 84%" },
          }
        );
        gsap.fromTo(
          ".proc-step",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.11,
            ease: "power3.out",
            scrollTrigger: { trigger: ".proc-list", start: "top 84%" },
          }
        );
        gsap.fromTo(
          ".proc-outro",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: ".proc-outro", start: "top 92%" },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="process"
      aria-labelledby="process-title"
      className="border-t border-line bg-bg"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
        <div className="proc-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            06 — ENGINEERING &amp; QUALITY
          </p>
          <h2
            id="process-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            HOW IT IS MADE.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Six steps, all under our own roof.
          </p>
        </div>

        {/* The path: one hairline with six marks on it. */}
        <div className="relative mt-12 lg:mt-16">
          <span
            aria-hidden
            className="proc-rail absolute left-0 top-0 hidden h-px w-full origin-left bg-amber/35 lg:block"
          />
          <ol className="proc-list grid gap-y-9 lg:grid-cols-6 lg:gap-y-0">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.id}
                className="proc-step relative border-t border-line pt-6 lg:pr-6"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-[3px] w-[3px] -translate-y-[1px] bg-amber"
                />
                <p className="mono-label text-[10px] tracking-[0.15em] text-amber">
                  {step.index}
                </p>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[34ch] text-xs leading-relaxed text-dim">
                  {PLAIN[step.id] ?? step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Into 07 */}
        <div className="proc-outro mt-12 lg:mt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[48ch] text-sm leading-relaxed text-dim">
              Nothing is handed off to someone else.
            </p>
            <a
              href="#company"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[10px] tracking-[0.15em] text-dim">
                07
              </span>
              Who we are
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
