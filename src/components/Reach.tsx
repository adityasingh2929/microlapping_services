"use client";

import { useEffect, useMemo, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import WorldMap, { type MapMarker } from "@/components/WorldMap";
import {
  CONTACTS,
  EXHIBITIONS,
  HOME_COUNTRY,
  REACH_COUNTRIES,
} from "@/lib/data";

/**
 * 08 — WHERE WE ARE.
 *
 * Two plain answers: where the company is, and where its machines have gone.
 *
 * The address is CONTACTS.address — the company's current supplied address,
 * which supersedes the older one printed in the brochure. The directions link
 * is built from that same address, so the two can never disagree.
 *
 * Markets are HOME_COUNTRY plus REACH_COUNTRIES, named individually. The
 * legacy "20+ export countries" claim is deliberately not represented, and no
 * count is displayed — the names are the whole of the claim. The map is a
 * quiet plot of those same names, never the only place they appear.
 *
 * COORDS is presentational only: an approximate point per country so its
 * marker lands in the right part of the world. It carries no claim about where
 * inside a country anything was supplied.
 */
const COORDS: Record<string, [lon: number, lat: number]> = {
  IN: [79, 22],
  AR: [-64, -34],
  BR: [-51, -12],
  ID: [107, -6],
  MY: [102, 4],
  MX: [-102, 23],
  OM: [57, 21],
  PE: [-75, -10],
  QA: [51.2, 25.3],
  SA: [45, 24],
  AE: [54, 24],
};

export default function Reach() {
  const root = useRef<HTMLElement>(null);

  const markers = useMemo<MapMarker[]>(
    () =>
      [
        { ...HOME_COUNTRY, home: true },
        ...REACH_COUNTRIES.map((c) => ({ ...c, home: false })),
      ]
        .filter((c) => COORDS[c.code])
        .map((c) => ({
          code: c.code,
          name: c.name,
          lon: COORDS[c.code][0],
          lat: COORDS[c.code][1],
          home: c.home,
        })),
    []
  );

  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    CONTACTS.address.oneLine
  )}`;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".reach-copy > *",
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
          ".reach-place > *",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".reach-place", start: "top 86%" },
          }
        );
        gsap.fromTo(
          ".reach-world > *",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".reach-world", start: "top 84%" },
          }
        );
        // The destinations settle in after the map itself is there.
        gsap.fromTo(
          ".wm-marker",
          { opacity: 0, scale: 0.4, transformOrigin: "center" },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: "back.out(2)",
            scrollTrigger: { trigger: ".reach-world", start: "top 78%" },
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
      id="reach"
      aria-labelledby="reach-title"
      className="border-t border-line bg-bg"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
        <div className="reach-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            08 — WHERE WE ARE
          </p>
          <h2
            id="reach-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            MADE IN AHMEDABAD.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            Everything is built at our own works in {HOME_COUNTRY.name}.
          </p>
        </div>

        {/* Part A — the address, and how to get there. */}
        <div className="reach-place mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-10">
          <div>
            <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
              Our works
            </p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-ink">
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
          </div>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start text-sm text-ink transition-colors hover:text-amber sm:self-end"
          >
            Get directions
            <ArrowUpRight size={15} aria-hidden className="cta-arrow" />
          </a>
        </div>

        {/* Part B — where the machines have gone. */}
        <div className="reach-world mt-16 lg:mt-20">
          <h3 className="max-w-[640px] text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.1] tracking-[-0.015em]">
            SHIPPED BEYOND INDIA.
          </h3>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-dim">
            Machines from Ahmedabad have gone to these markets.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <div className="border border-line bg-bg2/40 p-3 sm:p-6">
              <WorldMap
                markers={markers}
                label={`World map. ${HOME_COUNTRY.name} is marked as the home country, alongside ${REACH_COUNTRIES.map(
                  (c) => c.name
                ).join(", ")}. The same names are listed as text beside the map.`}
                className="h-auto w-full"
              />
              <p className="mono-label mt-4 text-[10px] leading-relaxed tracking-[0.12em] text-dim">
                The markets named here — not every country supplied
              </p>
            </div>

            <div>
              <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
                Home
              </p>
              <p className="mt-3 border-b border-line pb-3 text-base font-semibold tracking-[-0.01em]">
                {HOME_COUNTRY.name}
              </p>

              <p className="mono-label mt-8 text-[10px] tracking-[0.15em] text-dim">
                We also ship to
              </p>
              <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {REACH_COUNTRIES.map((country) => (
                  <li
                    key={country.code}
                    className="flex items-baseline gap-3 border-b border-line py-2.5 text-sm"
                  >
                    <span className="mono-label text-[10px] tracking-[0.12em] text-dim">
                      {country.code}
                    </span>
                    <span className="text-ink">{country.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-5">
                <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
                  Seen at industry exhibitions
                </p>
                <p className="mt-2.5 text-sm text-ink">
                  {EXHIBITIONS.map((e) => e.year).join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
