"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { COMPANY_CREDENTIALS, COMPANY_FACTS, VIDEO } from "@/lib/data";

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
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="company"
      data-scene
      aria-labelledby="company-title"
      className="story-scene border-t border-line bg-bg2"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      <div aria-hidden data-scene-env className="story-scene__env">
        <div data-scene-glow className="story-scene__glow" />
      </div>
      {/* STAGE — the whole composition moves as one. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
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

        <div className="co-body mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
          {/* Video. Facade first — the YouTube player is only loaded on click. */}
          <div className="co-video">
            {/* The film is this scene's visual plane. */}
            <div data-scene-plane="visual">
              <div className="relative aspect-video w-full overflow-hidden border border-line bg-bg">
                {playing ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${VIDEO.youtubeId}?autoplay=1&rel=0`}
                    title={`${COMPANY_FACTS.name} — machines in operation`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Play video: ${COMPANY_FACTS.name} machines in operation`}
                    className="group absolute inset-0 h-full w-full cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${VIDEO.youtubeId}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="img-mono absolute inset-0 h-full w-full scale-[1.35] object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-90 motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/25 to-transparent"
                    />
                    <span className="absolute bottom-5 left-5 flex items-center gap-3 text-ink">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/40 bg-bg/60 transition-colors duration-300 group-hover:border-amber group-hover:text-amber motion-reduce:transition-none">
                        <Play size={15} aria-hidden fill="currentColor" />
                      </span>
                      <span className="mono-label text-[11px] tracking-[0.15em]">
                        Watch the machines running
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-dim">
                A short film of our machines at work. Plays on YouTube.
              </p>
            </div>
          </div>

          <div className="co-aside">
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

        <section
          aria-labelledby="company-credentials-title"
          className="co-credentials mt-12 border-t border-line pt-7 lg:mt-16"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
                Supporting documents
              </p>
              <h3
                id="company-credentials-title"
                className="mt-2 text-xl font-semibold tracking-[-0.01em]"
              >
                DOCUMENTED CREDENTIALS
              </h3>
            </div>
            <p className="max-w-[38ch] text-xs leading-relaxed text-dim">
              Original company-supplied documents. Dates are shown as printed.
            </p>
          </div>

          <ul className="mt-7 grid border-t border-line lg:grid-cols-3">
            {COMPANY_CREDENTIALS.map((credential) => (
              <li
                key={credential.id}
                className="border-b border-line py-5 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <a
                  href={credential.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[56px_minmax(0,1fr)] gap-4"
                  aria-label={`View ${credential.title} original document (opens in a new tab)`}
                >
                  <img
                    src={credential.href}
                    alt=""
                    width={300}
                    height={400}
                    loading="lazy"
                    className="h-[74px] w-14 border border-line object-cover object-top opacity-55 grayscale transition duration-500 group-hover:opacity-80 group-hover:grayscale-[0.35] motion-reduce:transition-none"
                  />
                  <span className="min-w-0">
                    <span className="mono-label block text-[9px] leading-relaxed tracking-[0.12em] text-amber">
                      {credential.documentType}
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-snug text-ink">
                      {credential.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-dim">
                      {credential.issuer}
                    </span>
                    <span className="mt-2 block text-[11px] leading-relaxed text-dim">
                      {credential.detail}
                    </span>
                    <span className="mt-2 flex items-center gap-1 text-[10px] leading-relaxed text-dim">
                      {credential.dateLine}
                      <ArrowUpRight
                        size={11}
                        aria-hidden
                        className="shrink-0 text-amber"
                      />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
