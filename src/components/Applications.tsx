import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  APPLICATIONS_CATCH_ALL,
  APPLICATION_GROUPS,
  type ApplicationGroupId,
} from "@/lib/data";

/**
 * 05 — APPLICATIONS.
 *
 * Answers the only question 04 leaves open: "can this be used for my kind of
 * work?" One idea only — the published application sectors.
 *
 * Everything visible is iterated from APPLICATION_GROUPS. Earlier editorial
 * part/material examples were removed because the source brochure publishes
 * sectors but leaves its component grid unlabelled.
 */
const LABEL: Record<ApplicationGroupId, string> = {
  automotive: "Automobile",
  "seals-valves-hydraulics": "Pumps / Valves / Mechanical Seals",
  "precision-engineering": "General Engineering / Tools & Gauges",
  "ceramics-semiconductor": "Ceramics / Semiconductor",
  "optics-glass-quartz": "Glass / Optics / Quartz",
};

export default function Applications() {
  return (
    <section
      id="applications"
      data-scene
      aria-labelledby="applications-title"
      className="story-scene border-t border-line bg-bg2"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      <div aria-hidden data-scene-env className="story-scene__env">
        <div data-scene-glow className="story-scene__glow" />
      </div>
      {/* STAGE — no image here, so the scene stays a single plane. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <div className="app-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            05 — APPLICATIONS
          </p>
          <h2
            id="applications-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            USED IN THESE APPLICATIONS.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Five kinds of work these machines are used for.
          </p>
        </div>

        <div className="application-catalog mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
          <Image src="/images/application-components.webp" width={900} height={734}
            alt="Components pictured together in the Amardeep applications brochure"
            sizes="(min-width: 1024px) 40vw, 100vw" className="application-plate w-full" />
          <ol className="app-list">
          {APPLICATION_GROUPS.map((group) => (
              <li
                key={group.id}
                className="app-row grid gap-2 border-t border-line py-5 last:border-b"
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono-label text-[11px] tracking-[0.15em] text-amber">
                    {group.index}
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                    {LABEL[group.id]}
                  </h3>
                </div>

                <div>
                  <p className="pl-8 text-sm leading-relaxed text-dim">
                    {group.description}
                  </p>
                </div>
              </li>
          ))}
        </ol>
        </div>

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
              <span className="mono-label text-[11px] tracking-[0.15em] text-dim">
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
