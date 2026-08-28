"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { COMPANY_FACTS, CONTACTS, VIDEO } from "@/lib/data";

/**
 * 07 — COMPANY / STORY.
 *
 * Answers "who is Amardeep?" and nothing else. 06 already covered how the work
 * is done, so the in-house capabilities appear here as labels only — a short
 * confirmation, not a second explanation.
 *
 * Deliberately absent:
 *  - a founding year. COMPANY_FACTS.established is flagged UNVERIFIED in the
 *    data, so no "since", no "N years", no derived statistic.
 *  - mission and vision. philosophy.mission / .vision are null; nothing is
 *    invented to fill them.
 *  - social links (Footer) and the map (Reach).
 *
 * The address comes from CONTACTS.address, which is the company's current
 * supplied address and supersedes the older brochure one.
 *
 * INTRO is plain-language, built only from COMPANY_FACTS.summary and
 * .positioning ("Manufacturer and exporter..."), both quoted below.
 */
// summary: "Amardeep Enterprise manufactures and exports lapping machines,
//   double sided fine grinding machines, polishing machines, and the plates,
//   rings, fixtures, consumables and measuring equipment that go with them,
//   from Ahmedabad, Gujarat, India."
// positioning: "Manufacturer and exporter of lapping and polishing machines"
const INTRO =
  "We make lapping, fine grinding and polishing machines in Ahmedabad, India. We also make the plates, rings, fixtures, materials and measuring tools that go with them — and we export them.";

export default function Company() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".co-copy > *",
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
          ".co-video",
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: ".co-body", start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".co-aside > *",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".co-body", start: "top 80%" },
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
      id="company"
      aria-labelledby="company-title"
      className="border-t border-line bg-bg2"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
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
                    <span className="mono-label text-[10px] tracking-[0.15em]">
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

          <div className="co-aside">
            <p className="max-w-[42ch] text-base leading-relaxed text-ink">
              {COMPANY_FACTS.philosophy.quality}
            </p>

            <div className="mt-9 border-t border-line pt-5">
              <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
                All done in-house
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
              <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
                Where we are
              </p>
              <address className="mt-3 text-xs not-italic leading-relaxed text-ink">
                {CONTACTS.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">
                  {CONTACTS.address.city}, {CONTACTS.address.state}-
                  {CONTACTS.address.postalCode}
                </span>
                <span className="block">{CONTACTS.address.country}</span>
              </address>
              <a
                href="#reach"
                className="group mt-5 inline-flex items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
              >
                <span className="mono-label text-[10px] tracking-[0.15em] text-dim">
                  08
                </span>
                Where we ship
                <ArrowRight size={15} aria-hidden className="cta-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
