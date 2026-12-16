import FactoryFilm from "./FactoryFilm";
import { ArrowRight, Plus } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <section
      id="process"
      data-scene
      aria-labelledby="process-title"
      className="story-scene border-t border-line"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      {/* STAGE — no image here; the drawn rail is the only depth cue. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <div className="proc-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            09 — ENGINEERING &amp; QUALITY
          </p>
          <h2
            id="process-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            HOW IT IS MADE.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Core engineering work stays under one roof.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <FactoryFilm slot="process" label="Inside the Ahmedabad works" />
          <div className="border-t border-line">
            {PROCESS_STEPS.map((step, index) => (
              <details key={step.id} name="engineering-capabilities" open={index === 0} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-3 hover:text-amber [&::-webkit-details-marker]:hidden">
                  <span className="mono-label text-xs tracking-widest text-amber">{step.index}</span>
                  <span className="text-lg font-semibold group-open:text-amber">{step.title}</span>
                  <Plus size={18} aria-hidden className="ml-auto shrink-0 text-dim group-open:rotate-45 motion-safe:transition-transform" />
                </summary>
                <p className="max-w-[54ch] pl-8 pr-5 pb-5 text-sm leading-relaxed text-dim">{step.description}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Into 10 */}
        <div className="proc-outro mt-12 lg:mt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-end">
            <a
              href="#company"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[11px] tracking-[0.15em] text-dim">
                10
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
