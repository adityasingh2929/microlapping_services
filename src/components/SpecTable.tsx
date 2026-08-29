"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { MLP_MODELS, MLP_SPEC_NOTES, SPEC_LABELS, SPEC_ORDER } from "@/lib/data";

/**
 * MLP-18 → MLP-56 specification configurator.
 *
 * Lifted verbatim out of Precision.tsx so the spec data can live wherever the
 * architecture needs it (currently Resources) without the conceptual Precision
 * section being forced to carry it. Markup, spec values, selector behaviour and
 * the row/value reveal motion are unchanged — only the class prefix moved from
 * `prec-` to `spec-`, since these were GSAP selectors with no CSS attached.
 */
export default function SpecTable() {
  const root = useRef<HTMLDivElement>(null);
  const valueRefs = useRef<(HTMLTableCellElement | null)[]>([]);
  const [selected, setSelected] = useState(MLP_MODELS[0].id);
  const model = MLP_MODELS.find((m) => m.id === selected) ?? MLP_MODELS[0];

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".spec-table-row",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".spec-table", start: "top 85%" },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const switchModel = (id: string) => {
    if (id === selected) return;
    setSelected(id);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      gsap.fromTo(
        valueRefs.current.filter(Boolean),
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power3.out" }
      );
    });
  };

  return (
    <div ref={root}>
      {/* MLP size selector */}
      <div
        role="group"
        aria-label="Machine size selector"
        className="grid w-full max-w-[420px] grid-cols-3 gap-2"
      >
        {MLP_MODELS.map((m) => {
          const isSel = m.id === selected;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={isSel}
              onClick={() => switchModel(m.id)}
              className={`mono-label rounded-full border py-2.5 text-center text-[12px] tracking-[0.08em] transition-colors duration-200 ${
                isSel
                  ? "pill-selected border-amber text-amber"
                  : "border-line text-dim hover:border-dim hover:text-ink"
              }`}
            >
              {m.id}
            </button>
          );
        })}
      </div>

      {/* Specification table */}
      <table className="spec-table mt-7 w-full max-w-[480px] border-collapse">
        <caption className="sr-only">
          Technical specifications for model {model.id}
        </caption>
        <tbody>
          {SPEC_ORDER.map((key, i) => (
            <tr key={key} className="spec-table-row border-b border-line">
              <th
                scope="row"
                className="mono-label py-3 text-left text-[11px] font-normal tracking-[0.12em] text-dim"
              >
                {SPEC_LABELS[key]}
              </th>
              <td
                ref={(el) => {
                  valueRefs.current[i] = el;
                }}
                className="py-3 text-right text-xs text-ink"
              >
                {model.specs[key]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="mt-4 max-w-[480px] space-y-1">
        {MLP_SPEC_NOTES.map((note) => (
          <li key={note} className="text-[12px] leading-relaxed text-dim">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}
