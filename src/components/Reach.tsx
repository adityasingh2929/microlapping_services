"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import ExhibitionCarousel from "@/components/ExhibitionCarousel";
import { MoreLocations } from "./DetailPanel";
import WorldMap, { type MapMarker } from "@/components/WorldMap";
import IndiaMap, { INDIA_MAP_MARKERS } from "@/components/IndiaMap";
import {
  CONTACTS,
  COMPANY_FACTS,
  VIDEO,
  EXHIBITIONS,
  HOME_COUNTRY,
  REACH_COUNTRIES,
} from "@/lib/data";

function WorksFilm() {
  const [playing, setPlaying] = useState(false);
  return <div className="works-film">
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
          <Image
            src="/images/workshop/machine-worktable.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[50%_58%] opacity-90 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
          />
          <span className="absolute bottom-5 left-5 flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-black/30 transition-colors duration-300 group-hover:bg-white group-hover:text-black motion-reduce:transition-none">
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
      Machines in operation at our Ahmedabad works.
    </p>
  </div>;
}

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

const DOMESTIC_CITY_COLUMNS = [
  ["Delhi", "Pune", "Rajkot", "Bengaluru", "Kolkata"],
  ["Mumbai", "Ahmedabad", "Hyderabad", "Chennai"],
] as const;

const featuredCities = new Set<string>(DOMESTIC_CITY_COLUMNS.flat());
const moreCities = INDIA_MAP_MARKERS.filter(m => !featuredCities.has(m.name));
const featuredCountries = REACH_COUNTRIES.slice(0, 7);
const moreCountries = REACH_COUNTRIES.slice(7);

export default function Reach() {
  const [mapView, setMapView] = useState<"international" | "domestic">(
    "international"
  );
  const [mapReplay, setMapReplay] = useState(0);
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [activeDomesticMarker, setActiveDomesticMarker] = useState<string | null>(
    null
  );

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

  return (
    <>
    <section
      id="reach"
      data-scene
      aria-labelledby="reach-title"
      className="story-scene border-t border-line"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      {/* STAGE — the whole composition moves as one. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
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
            Our machines are made at our works in {HOME_COUNTRY.name}.
          </p>
        </div>

        <div className="reach-place mt-8 grid items-center gap-6 border-t border-line pt-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          <div>
            <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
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
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              Get directions
              <ArrowUpRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
          <WorksFilm />
        </div>
      </div>
    </section>
    <section id="exports" className="story-scene">
      <div className="story-scene__stage mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="reach-world mt-16 lg:mt-20">
          <h3 className="max-w-[640px] text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.1] tracking-[-0.015em]">
            SHOWING EXPORTS.
          </h3>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-dim">
            Machines from Ahmedabad have gone to these named markets.
          </p>

          <div
            className="mt-10 inline-flex border border-line p-1"
            role="tablist"
            aria-label="Export location map"
          >
            {([
              ["international", "INTERNATIONAL"],
              ["domestic", "DOMESTIC"],
            ] as const).map(([view, label]) => (
              <button
                key={view}
                id={`reach-tab-${view}`}
                type="button"
                role="tab"
                aria-selected={mapView === view}
                aria-controls={`reach-panel-${view}`}
                tabIndex={mapView === view ? 0 : -1}
                onClick={() => {
                  setMapView(view);
                  if (view === mapView) setMapReplay((previous) => previous + 1);
                  setActiveMarker(null);
                  if (view === "domestic") setActiveDomesticMarker(null);
                }}
                className={`mono-label px-3 py-2 text-[11px] tracking-[0.15em] transition-colors motion-reduce:transition-none sm:px-4 ${
                  mapView === view
                    ? "bg-ink text-bg"
                    : "text-dim hover:text-ink focus-visible:bg-bg2 focus-visible:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mapView === "international" ? (
            <div
              id="reach-panel-international"
              role="tabpanel"
              aria-labelledby="reach-tab-international"
              className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start lg:gap-14"
            >
              <div
                data-scene-plane="visual"
                className="border border-line bg-bg2/40 p-3 sm:p-6"
              >
                <WorldMap
                  key={mapReplay}
                  markers={markers}
                  activeMarker={activeMarker}
                  onActiveMarkerChange={setActiveMarker}
                  label={`World map. ${HOME_COUNTRY.name} is marked as the home country, alongside ${REACH_COUNTRIES.map(
                    (c) => c.name
                  ).join(", ")}. Markers can be focused or selected to show each country name.`}
                  className="h-auto w-full"
                />
                <p className="mono-label mt-4 text-[11px] leading-relaxed tracking-[0.12em] text-dim">
                  {activeMarker
                    ? markers.find((marker) => marker.code === activeMarker)
                        ?.name
                    : "Focus or select a marker to show its name."}
                </p>
              </div>

              <div>
                <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
                  Home
                </p>
                <p className="mt-3 border-b border-line pb-3 text-base font-semibold tracking-[-0.01em]">
                  {HOME_COUNTRY.name}
                </p>

                <p className="mono-label mt-8 text-[11px] tracking-[0.15em] text-dim">
                  Export markets
                </p>
                <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {featuredCountries.map((country) => (
                    <li
                      key={country.code}
                      className="flex items-baseline gap-3 border-b border-line py-2.5 text-sm"
                    >
                      <span className="mono-label text-[11px] tracking-[0.12em] text-dim">
                        {country.code}
                      </span>
                      <span className="text-ink">{country.name}</span>
                    </li>
                  ))}
                  <MoreLocations places={moreCountries} />
                </ul>
              </div>
            </div>
          ) : (
            <div
              id="reach-panel-domestic"
              role="tabpanel"
              aria-labelledby="reach-tab-domestic"
              className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start lg:gap-14"
            >
              <div
                data-scene-plane="visual"
                className="border border-line bg-bg2/40 p-3 sm:p-6"
              >
                <IndiaMap
                  key={mapReplay}
                  activeMarker={activeDomesticMarker}
                  onActiveMarkerChange={setActiveDomesticMarker}
                  className="h-auto w-full"
                />
                <p className="mono-label mt-4 min-h-[2.25rem] text-[11px] leading-relaxed tracking-[0.12em] text-dim sm:min-h-0">
                  {activeDomesticMarker
                    ? INDIA_MAP_MARKERS.find(
                        (marker) => marker.code === activeDomesticMarker
                      )?.name
                    : "Focus or select a marker to show its name."}
                </p>
              </div>

              <div>
                <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
                  Home
                </p>
                <p className="mt-3 border-b border-line pb-3 text-base font-semibold tracking-[-0.01em]">
                  {HOME_COUNTRY.name}
                </p>

                <p className="mono-label mt-8 text-[11px] tracking-[0.15em] text-dim">
                  Cities served
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-8">
                  {DOMESTIC_CITY_COLUMNS.map((column) => (
                    <li key={column[0]}>
                      <ul>
                        {column.map((city) => (
                          <li
                            key={city}
                            className="flex items-baseline border-b border-line py-2.5 text-sm"
                          >
                            {city}
                          </li>
                        ))}
                        {column === DOMESTIC_CITY_COLUMNS[1] && <MoreLocations domestic places={moreCities} />}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="sr-only" aria-live="polite">
            {mapView === "international"
              ? "International export map selected"
              : "Domestic India map selected"}
          </div>

        </div>
      </div>
    </section>
    <section id="exhibitions" className="story-scene">
      <div className="story-scene__stage mx-auto max-w-[1440px] px-5 md:px-16">
          {/* Part C — evidence, not decoration. One restrained strip of stand
              photographs, kept small and secondary to the location and the
              map above it. Each year is the year on the supplied file; no
              event, venue or outcome is claimed. */}
          <div className="reach-shows mt-14 border-t border-line pt-6">
            <p className="mono-label text-[11px] tracking-[0.15em] text-dim">
              Seen at industry exhibitions
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {EXHIBITIONS.map((exhibition) => (
                <li key={exhibition.year}>
                  <ExhibitionCarousel
                    year={exhibition.year}
                    photos={exhibition.photos}
                  />
                </li>
              ))}
            </ul>
          </div>
      </div>
    </section>
    </>
  );
}
