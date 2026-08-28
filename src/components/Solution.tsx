"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { SOLUTION_GROUPS, type SolutionGroupId } from "@/lib/data";

/**
 * 04 — COMPLETE SOLUTION.
 *
 * Answers the question 03 leaves open: "what does Amardeep provide so I can
 * get those results?" One idea only — the machine is part of the job, and the
 * things around it matter too.
 *
 * Groups and product names are iterated from SOLUTION_GROUPS, so nothing here
 * can drift from the approved data. PLAIN holds the everyday-language sentence
 * shown for each group; the approved `description` it replaces is quoted above
 * it so the wording stays checkable. `item.note` is intentionally not rendered
 * — the names alone keep this a summary rather than a catalogue.
 */
const PLAIN: Record<SolutionGroupId, string> = {
  // "The machines that do the work - lapping, fine grinding and polishing."
  machinery: "The machines that do the finishing.",
  // "The tooling that holds the workpiece and conditions the plate."
  process: "The parts that hold your work and keep the plate flat.",
  // "The abrasives and carriers that cut and finish the face."
  consumables: "The materials that do the cutting and polishing.",
  // "The instruments that prove the result before it ships."
  measurement: "The tools that check the result.",
};

export default function Solution() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".sol-copy > *",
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
          ".sol-row",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".sol-list", start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".sol-outro",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: ".sol-outro", start: "top 92%" },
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
      id="solution"
      aria-labelledby="solution-title"
      className="border-t border-line bg-bg"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
        <div className="sol-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            04 — COMPLETE SOLUTION
          </p>
          <h2
            id="solution-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            THE MACHINE IS ONLY PART OF IT.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            We also make the parts, materials and tools that go with it.
          </p>
        </div>

        <ol className="sol-list mt-12 lg:mt-16">
          {SOLUTION_GROUPS.map((group) => (
            <li
              key={group.id}
              className="sol-row grid gap-3 border-b border-line py-7 first:border-t first:border-line md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:gap-12 md:py-8"
            >
              <div className="flex items-baseline gap-4">
                <span className="mono-label text-[10px] tracking-[0.15em] text-amber">
                  {group.index}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                  {group.title}
                </h3>
              </div>

              <div>
                <p className="max-w-[46ch] text-sm leading-relaxed text-ink">
                  {PLAIN[group.id]}
                </p>
                <ul className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  {group.items.map((item, j) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2.5 text-xs leading-relaxed text-dim"
                    >
                      {j > 0 ? (
                        <span aria-hidden className="text-dim/50">
                          ·
                        </span>
                      ) : null}
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Into 05 */}
        <div className="sol-outro mt-12 lg:mt-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[48ch] text-sm leading-relaxed text-dim">
              These are used in many different industries.
            </p>
            <a
              href="#applications"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[10px] tracking-[0.15em] text-dim">
                05
              </span>
              Where these are used
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
