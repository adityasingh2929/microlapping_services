"use client";

import ExportRoutes from "./ExportRoutes";

import { useMemo } from "react";

/**
 * A quiet dot-matrix world map, drawn as inline SVG. No mapping library, no
 * tiles, no external request.
 *
 * The land is described as a handful of coarse outlines in real longitude /
 * latitude, and the map is rendered by testing a regular lat/long lattice
 * against those outlines and drawing a dot where it falls on land. The
 * outlines are deliberately low-detail — they exist to give the markers
 * somewhere recognisable to sit, not to be an atlas. Coastlines are therefore
 * approximate; every place name shown on the page is text, never map colour.
 *
 * Projection is plain equirectangular: x = lon, y = -lat. Nothing here depends
 * on the projection being accurate for measurement.
 */

type Ring = [number, number][];

/** Coarse land outlines, [longitude, latitude], one closed ring each. */
const LAND: Ring[] = [
  // Eurasia (Europe, Russia, East and South Asia, Arabia)
  [
    [-9, 43], [-2, 48], [2, 51], [6, 53], [8, 57], [12, 58], [18, 59],
    [24, 60], [30, 65], [40, 68], [60, 70], [75, 73], [100, 76], [140, 73],
    [160, 68], [172, 66], [163, 60], [157, 52], [140, 46], [130, 42],
    [122, 32], [110, 21], [106, 10], [100, 6], [98, 12], [94, 17], [90, 22],
    [85, 20], [80, 13], [77, 8], [73, 17], [70, 22], [66, 25], [60, 25],
    [57, 25], [50, 28], [48, 29], [45, 24], [43, 13], [39, 17], [35, 28],
    [34, 31], [34, 36], [30, 40], [26, 40], [23, 38], [19, 40], [16, 41],
    [12, 44], [5, 43], [0, 41], [-3, 36], [-9, 37],
  ],
  // Africa
  [
    [-17, 21], [-16, 28], [-10, 31], [-6, 36], [0, 36], [11, 37], [20, 33],
    [25, 32], [32, 31], [34, 28], [37, 22], [39, 15], [43, 12], [51, 12],
    [48, 5], [41, -2], [40, -10], [35, -19], [33, -25], [27, -33], [20, -35],
    [15, -28], [12, -18], [13, -13], [9, -1], [9, 4], [5, 5], [-4, 5],
    [-8, 4], [-13, 9], [-17, 15],
  ],
  // North America
  [
    [-168, 66], [-160, 71], [-150, 70], [-135, 69], [-125, 70], [-110, 68],
    [-95, 68], [-85, 70], [-75, 78], [-65, 66], [-60, 55], [-55, 52],
    [-65, 45], [-70, 42], [-75, 35], [-81, 26], [-84, 30], [-90, 29],
    [-97, 26], [-97, 22], [-92, 18], [-88, 21], [-87, 15], [-83, 9],
    [-77, 8], [-84, 10], [-90, 14], [-96, 16], [-105, 20], [-110, 24],
    [-114, 28], [-117, 32], [-124, 40], [-125, 48], [-135, 57], [-150, 59],
    [-165, 60],
  ],
  // South America
  [
    [-77, 8], [-72, 11], [-62, 10], [-52, 5], [-50, 0], [-44, -2], [-38, -5],
    [-35, -8], [-39, -16], [-48, -25], [-53, -34], [-58, -38], [-62, -40],
    [-65, -45], [-68, -52], [-73, -54], [-74, -45], [-73, -37], [-71, -30],
    [-70, -20], [-76, -14], [-81, -6], [-80, 0], [-77, 4],
  ],
  // Australia
  [
    [113, -22], [114, -34], [121, -34], [129, -32], [137, -35], [141, -38],
    [147, -38], [150, -35], [153, -28], [146, -19], [142, -11], [136, -12],
    [130, -11], [125, -14], [117, -21],
  ],
  // Greenland
  [[-45, 60], [-20, 70], [-20, 80], [-45, 83], [-60, 78], [-55, 66]],
  // British Isles
  [[-5, 50], [-1, 53], [-3, 58], [-6, 57], [-6, 52]],
  // Japan
  [[130, 32], [137, 35], [141, 41], [145, 44], [141, 40], [136, 36], [131, 31]],
  // Madagascar
  [[43, -13], [50, -16], [48, -25], [44, -20]],
  // New Zealand
  [[172, -35], [178, -38], [174, -42], [170, -46], [167, -45]],
  // Sumatra
  [[95, 6], [100, 2], [106, -6], [102, -6], [97, 2]],
  // Java
  [[105, -6], [115, -7], [115, -9], [105, -8]],
  // Borneo
  [[109, 2], [117, 4], [119, -3], [110, -4]],
  // Sulawesi
  [[119, 1], [125, 1], [125, -5], [120, -5]],
  // New Guinea
  [[131, -1], [150, -7], [147, -9], [132, -5]],
];

function inRing(lon: number, lat: number, ring: Ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    ) {
      inside = !inside;
    }
  }
  return inside;
}

export interface MapMarker {
  code: string;
  name: string;
  lon: number;
  lat: number;
  /** The home country is drawn larger, with a ring. */
  home?: boolean;
}

/** Latitudes outside this band carry nothing we need to show. */
const LAT_TOP = 78;
const LAT_BOTTOM = -56;
const STEP = 3;

export default function WorldMap({
  markers,
  label,
  className,
  activeMarker,
  onActiveMarkerChange,
}: {
  markers: MapMarker[];
  label: string;
  className?: string;
  activeMarker?: string | null;
  onActiveMarkerChange?: (code: string | null) => void;
}) {
  const points = useMemo(() => markers.map(({ code, lon, lat }) => ({ code, x: lon, y: -lat })), [markers]);
  const dots = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    for (let lat = LAT_TOP; lat >= LAT_BOTTOM; lat -= STEP) {
      for (let lon = -180; lon <= 180; lon += STEP) {
        if (LAND.some((ring) => inRing(lon, lat, ring))) {
          out.push({ x: lon, y: -lat });
        }
      }
    }
    return out;
  }, []);

  return (
    <svg
      viewBox={`-180 ${-LAT_TOP} 360 ${LAT_TOP - LAT_BOTTOM}`}
      role="group"
      aria-label={label}
      className={className}
    >
      <g fill="currentColor" className="text-line" aria-hidden>
        {dots.map((d) => (
          <circle key={`${d.x},${d.y}`} cx={d.x} cy={d.y} r={0.75} />
        ))}
      </g>

      <ExportRoutes points={points} originCode="IN" />
      <g>
        {markers.map((m) => {
          const selected = activeMarker === m.code;
          return (
            <g
              key={m.code}
              data-marker={m.code}
              className="wm-marker cursor-pointer outline-none"
              role="button"
              tabIndex={0}
              aria-label={`Show ${m.name}`}
              aria-pressed={selected}
              onMouseEnter={() => onActiveMarkerChange?.(m.code)}
              onMouseLeave={() => onActiveMarkerChange?.(null)}
              onFocus={() => onActiveMarkerChange?.(m.code)}
              onBlur={() => onActiveMarkerChange?.(null)}
              onClick={() => onActiveMarkerChange?.(m.code)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onActiveMarkerChange?.(selected ? null : m.code);
                }
              }}
            >
              <circle cx={m.lon} cy={-m.lat} r="3.5" fill="transparent" pointerEvents="all" />
              {m.home || selected ? (
                <circle
                  cx={m.lon}
                  cy={-m.lat}
                  r={5.5}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={0.7}
                  className="text-amber/45"
                />
              ) : null}
              <circle
                cx={m.lon}
                cy={-m.lat}
                r={m.home || selected ? 2.9 : 2}
                className="map-marker-dot fill-amber"
              />
              {selected ? (
                <text
                  x={m.lon}
                  y={-m.lat - (m.home ? 8 : 5)}
                  textAnchor="middle"
                  pointerEvents="none"
                  className="map-marker-label fill-ink text-[6px] font-semibold"
                  stroke="var(--color-bg)" strokeWidth="2" paintOrder="stroke"
                >
                  {m.name}
                </text>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
