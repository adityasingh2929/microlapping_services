"use client";

import ExportRoutes from "./ExportRoutes";

/**
 * India is an intentionally simplified geographic outline rather than a
 * raster trace. It is sized within the same wide map viewport as WorldMap so
 * the two tab panels retain an identical footprint.
 */
const INDIA_OUTLINE =
  "M164 8 L172 9 L178 14 L187 12 L194 16 L192 22 L185 24 L181 29 L184 35 L193 39 L203 43 L215 44 L224 49 L237 48 L244 54 L238 59 L231 60 L226 67 L221 70 L216 67 L210 70 L207 77 L201 81 L195 89 L189 95 L184 104 L180 114 L175 126 L169 130 L166 124 L166 115 L162 107 L157 99 L153 89 L150 81 L146 74 L139 68 L132 62 L130 55 L135 49 L141 46 L146 39 L151 33 L155 27 L158 20 L162 14 Z";

export interface IndiaMapMarker {
  code: string;
  stateCode: string;
  name: string;
  x: number;
  y: number;
}

// Coordinates are in the SVG's geographic drawing space. The first ten map
// to the left panel column and the second ten to the right panel column.
export const INDIA_MAP_MARKERS: IndiaMapMarker[] = [
  { code: "DEL", stateCode: "DL", name: "Delhi", x: 166, y: 31 },
  { code: "BOM", stateCode: "MH", name: "Mumbai", x: 144, y: 66 },
  { code: "BLR", stateCode: "KA", name: "Bengaluru", x: 168, y: 94 },
  { code: "MAA", stateCode: "TN", name: "Chennai", x: 187, y: 94 },
  { code: "CCU", stateCode: "WB", name: "Kolkata", x: 216, y: 63 },
  { code: "AMD", stateCode: "GJ", name: "Ahmedabad", x: 145, y: 54 },
  { code: "LKO", stateCode: "UP", name: "Lucknow", x: 184, y: 43 },
  { code: "ATQ", stateCode: "PB", name: "Amritsar", x: 160, y: 25 },
  { code: "JAI", stateCode: "RJ", name: "Jaipur", x: 158, y: 48 },
  { code: "BHO", stateCode: "MP", name: "Bhopal", x: 166, y: 61 },
  { code: "HYD", stateCode: "TG", name: "Hyderabad", x: 177, y: 69 },
  { code: "PNQ", stateCode: "PN", name: "Pune", x: 153, y: 76 },
  { code: "GUR", stateCode: "HR", name: "Gurugram", x: 165, y: 34 },
  { code: "RPR", stateCode: "CG", name: "Raipur", x: 190, y: 72 },
  { code: "BBI", stateCode: "OR", name: "Bhubaneswar", x: 207, y: 78 },
  { code: "COK", stateCode: "KL", name: "Kochi", x: 164, y: 110 },
  { code: "MYQ", stateCode: "KA", name: "Mysuru", x: 165, y: 98 },
  { code: "DED", stateCode: "UK", name: "Dehradun", x: 169, y: 24 },
  { code: "STV", stateCode: "GJ", name: "Surat", x: 150, y: 61 },
  { code: "CJB", stateCode: "TN", name: "Coimbatore", x: 174, y: 105 },
];

export default function IndiaMap({
  activeMarker,
  onActiveMarkerChange,
  className,
}: {
  activeMarker: string | null;
  onActiveMarkerChange: (code: string | null) => void;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 134"
      role="group"
      aria-label={`Dotted map of India. ${INDIA_MAP_MARKERS.map((marker) => marker.name).join(", ")} can be focused or selected to show each city name.`}
      className={className}
    >
      <defs>
        <pattern id="india-dot-grid" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.72" className="fill-line" />
        </pattern>
      </defs>

      <g transform="translate(-7.48 -2.76) scale(1.04)">
        <path
          d={INDIA_OUTLINE}
          fill="url(#india-dot-grid)"
          className="text-line"
          aria-hidden="true"
        />

        <ExportRoutes points={INDIA_MAP_MARKERS} originCode="AMD" />
        <g>
          {INDIA_MAP_MARKERS.map((marker) => {
            const selected = activeMarker === marker.code;
            return (
              <g
                key={marker.code}
                data-marker={marker.code}
                className="wm-marker cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`Show ${marker.name}`}
                aria-pressed={selected}
                onMouseEnter={() => onActiveMarkerChange(marker.code)}
                onMouseLeave={() => onActiveMarkerChange(null)}
                onFocus={() => onActiveMarkerChange(marker.code)}
                onBlur={() => onActiveMarkerChange(null)}
                onClick={() => onActiveMarkerChange(marker.code)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onActiveMarkerChange(selected ? null : marker.code);
                  }
                }}
              >
                <circle cx={marker.x} cy={marker.y} r="3.5" fill="transparent" pointerEvents="all" />
                {selected ? (
                  <circle
                    cx={marker.x}
                    cy={marker.y}
                    r="5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    className="text-amber/45"
                  />
                ) : null}
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={selected ? 2.9 : 2}
                  className="map-marker-dot fill-amber"
                />
                {selected ? (
                  <text
                    x={marker.x}
                    y={marker.y - 8}
                    textAnchor="middle"
                    pointerEvents="none"
                    className="map-marker-label fill-ink text-[6px] font-semibold"
                    stroke="var(--color-bg)" strokeWidth="2" paintOrder="stroke"
                  >
                    {marker.name}
                  </text>
                ) : null}
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}
