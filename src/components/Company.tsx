"use client";

import FactoryFilm from "./FactoryFilm";
import Credentials from "./Credentials";
import { ArrowRight } from "lucide-react";
import { COMPANY_FACTS } from "@/lib/data";

/**
 * 07 — COMPANY / STORY.
 *
 * Answers "who is Amardeep?" and nothing else. 06 already covered how the work
 * is done, so the in-house capabilities appear here as labels only — a short
 * confirmation, not a second explanation.
 *
 * Deliberately absent: social links (Footer) and the map (Reach).
 *
 * The address is deliberately absent: 08 owns the physical location, and this
 * section links across to it rather than repeating it.
 *
 * The official company About Us page now verifies the founding year and the
 * source meaning carried by the short Mission, Vision and Quality statements.
 * Team copy is not repeated because the in-house capability list already gives
 * that part of the story a concrete form.
 */
// summary: "Amardeep Enterprise manufactures and exports lapping machines,
//   double sided fine grinding machines, polishing machines, and the plates,
//   rings, fixtures, consumables and measuring equipment that go with them,
//   from Ahmedabad, Gujarat, India."
// positioning: "Manufacturer and exporter of lapping and polishing machines"
const INTRO = `Since ${COMPANY_FACTS.established}, we have made and exported lapping, fine grinding and polishing machines from Ahmedabad, India — together with the tooling, materials and measuring equipment around them.`;

const PRINCIPLES = [
  { label: "Mission", copy: COMPANY_FACTS.philosophy.mission },
  { label: "Vision", copy: COMPANY_FACTS.philosophy.vision },
  { label: "Quality", copy: COMPANY_FACTS.philosophy.quality },
];

export default function Company() {

  return (
    <>
    <section
      id="company"
      data-scene
      aria-labelledby="company-title"
      className="story-scene border-t border-line"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      {/* STAGE — the whole composition moves as one. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <div id="company-intro">
          <div className="co-copy max-w-[640px]">
            <p className="mono-label text-xs tracking-[0.2em] text-amber">
              07 — COMPANY
            </p>
            <h2
              id="company-title"
              className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
            >
              {COMPANY_FACTS.name.toUpperCase()}.
            </h2>
            <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-ink">
              {INTRO}
            </p>
          </div>

          <div className="co-video">
            <div data-scene-plane="visual">
              <FactoryFilm slot="company" label="On the factory floor" />
            </div>
          </div>

        </div>
          <div id="principles" className="co-aside">
            <dl>
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.label}
                  className="grid gap-2 border-t border-line py-5 first:pt-0 first:border-t-0 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-5"
                >
                  <dt className="mono-label text-[11px] tracking-[0.15em] text-amber">
                    {principle.label}
                  </dt>
                  <dd className="max-w-[42ch] text-sm leading-relaxed text-ink">
                    {principle.copy}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t border-line pt-5">
              <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
                In-house capabilities
              </p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                {COMPANY_FACTS.capabilities.map((capability, i) => (
                  <li
                    key={capability.id}
                    className="flex items-center gap-2.5 text-xs leading-relaxed text-dim"
                  >
                    {i > 0 ? (
                      <span aria-hidden className="text-dim/50">
                        ·
                      </span>
                    ) : null}
                    {capability.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-line pt-5">
              <a
                href="#reach"
                className="group inline-flex items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
              >
                <span className="mono-label text-[11px] tracking-[0.15em] text-dim">
                  08
                </span>
                Where machines have gone
                <ArrowRight size={15} aria-hidden className="cta-arrow" />
              </a>
            </div>
          </div>
      </div>
    </section>
    <section id="credentials" className="story-scene">
      <div className="story-scene__stage mx-auto max-w-[1440px] px-5 md:px-16">
        <Credentials />
      </div>
    </section>
    </>
  );
}
