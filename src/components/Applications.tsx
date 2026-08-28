"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { gsap } from "@/lib/gsap";
import {
  APPLICATIONS_CATCH_ALL,
  APPLICATION_GROUPS,
  type ApplicationGroupId,
} from "@/lib/data";

/**
 * 05 — APPLICATIONS.
 *
 * Answers the only question 04 leaves open: "can this be used for my kind of
 * work?" One idea only — used for parts like these.
 *
 * Everything visible is iterated from APPLICATION_GROUPS, so no part name can
 * drift from the approved data and nothing photographed-but-uncaptioned is
 * guessed at. Two lookup maps sit on top of the data, never replacing it:
 *
 * LABEL — the customer-facing group name. Only two differ from the data title:
 *   "Seals / Valves / Hydraulics" becomes "Seals / Pumps / Valves", because
 *   "Hydraulics" is not one of the brochure's published sectors (this group's
 *   sourceSectors are "Pumps & Valves" and "Mechanical Seals"); and
 *   "Optics / Glass / Quartz" becomes "Glass / Optics / Quartz", to read in
 *   the brochure's own order ("Glass, Optics & Quartz").
 *
 * PLAIN — the everyday-language sentence shown in place of the approved
 * `description`, which is quoted above each entry so the wording stays
 * checkable. No claim is added; the sentences only say it more simply.
 */
const LABEL: Record<ApplicationGroupId, string> = {
  automotive: "Automotive",
  "seals-valves-hydraulics": "Seals / Pumps / Valves",
  "precision-engineering": "Precision Engineering",
  "ceramics-semiconductor": "Ceramics / Semiconductor",
  "optics-glass-quartz": "Glass / Optics / Quartz",
};

const PLAIN: Record<ApplicationGroupId, string> = {
  // "Mating and sealing faces on engine, transmission and fuel-system parts."
  automotive: "Parts used in cars and engines.",
  // "Faces that have to seal - where flatness is the function, not a finish."
  "seals-valves-hydraulics":
    "Parts that have to seal, so their faces must be flat.",
  // "Toolroom, gauging and general precision work taken to a controlled face."
  "precision-engineering": "Tools, gauges and other precision parts.",
  // "Hard and brittle materials taken flat without breaking the edge."
  "ceramics-semiconductor": "Hard and advanced materials.",
  // "Optical faces lapped and polished to a specified finish."
  "optics-glass-quartz":
    "Parts where the surface has to be very flat and clear.",
};

export default function Applications() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<ApplicationGroupId | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".app-copy > *",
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
          ".app-row",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".app-list", start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".app-outro",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: ".app-outro", start: "top 92%" },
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
      id="applications"
      aria-labelledby="applications-title"
      className="border-t border-line bg-bg2"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
        <div className="app-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            05 — APPLICATIONS
          </p>
          <h2
            id="applications-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            USED FOR PARTS LIKE THESE.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Five kinds of work these machines are used for.
          </p>
        </div>

        <ol className="app-list mt-12 lg:mt-16">
          {APPLICATION_GROUPS.map((group) => {
            const isOpen = open === group.id;
            const panelId = `app-panel-${group.id}`;
            const buttonId = `app-toggle-${group.id}`;

            return (
              <li
                key={group.id}
                className="app-row grid gap-3 border-b border-line py-7 first:border-t first:border-line md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:gap-12 md:py-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono-label text-[10px] tracking-[0.15em] text-amber">
                    {group.index}
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                    {LABEL[group.id]}
                  </h3>
                </div>

                <div>
                  <p className="max-w-[46ch] text-sm leading-relaxed text-ink">
                    {PLAIN[group.id]}
                  </p>

                  <ul className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    {group.components.map((component, j) => (
                      <li
                        key={component}
                        className="flex items-center gap-2.5 text-xs leading-relaxed text-dim"
                      >
                        {j > 0 ? (
                          <span aria-hidden className="text-dim/50">
                            ·
                          </span>
                        ) : null}
                        {component}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : group.id)}
                    className="mt-4 inline-flex items-center gap-2 text-xs text-dim transition-colors hover:text-amber"
                  >
                    <Plus
                      size={13}
                      aria-hidden
                      className={`transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                    {isOpen ? "Show less" : "More detail"}
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="mt-4 border-l border-line pl-4"
                  >
                    <dl className="space-y-3">
                      <div>
                        <dt className="mono-label text-[10px] tracking-[0.15em] text-dim">
                          Parts
                        </dt>
                        <dd className="mt-1.5 max-w-[52ch] text-xs leading-relaxed text-ink">
                          {group.components.join(" · ")}
                        </dd>
                      </div>

                      {group.materials.length > 0 ? (
                        <div>
                          <dt className="mono-label text-[10px] tracking-[0.15em] text-dim">
                            Materials
                          </dt>
                          <dd className="mt-1.5 max-w-[52ch] text-xs leading-relaxed text-ink">
                            {group.materials.join(" · ")}
                          </dd>
                        </div>
                      ) : null}

                      <div>
                        <dt className="mono-label text-[10px] tracking-[0.15em] text-dim">
                          Industries
                        </dt>
                        <dd className="mt-1.5 max-w-[52ch] text-xs leading-relaxed text-ink">
                          {group.sourceSectors.join(" · ")}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Into 06 */}
        <div className="app-outro mt-12 lg:mt-14">
          <p className="max-w-[52ch] text-xs leading-relaxed text-dim">
            {APPLICATIONS_CATCH_ALL}
          </p>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[48ch] text-sm leading-relaxed text-dim">
              All of it is made and checked in our own works.
            </p>
            <a
              href="#process"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[10px] tracking-[0.15em] text-dim">
                06
              </span>
              How it is made
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
