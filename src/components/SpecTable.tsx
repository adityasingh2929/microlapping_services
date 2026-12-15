"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { MLP_MODELS, MLP_SPEC_NOTES, SPEC_LABELS, type SpecKey } from "@/lib/data";

// The shared SPEC_ORDER is an abridged list. Use the complete brochure order here.
const rows = Object.keys(SPEC_LABELS) as SpecKey[];

function formatValue(value: string) {
  const unit = value.match(/ (mm|HP)$/)?.[0];
  return unit ? <>{value.slice(0, -unit.length)}<small>{unit}</small></> : value;
}

function Reading({ value, previous }: { value: string; previous?: string }) {
  return (
    <span className="spec-reading">
      <span>{formatValue(value)}</span>
      {previous && previous !== value && (
        <span aria-hidden="true">{formatValue(previous)}</span>
      )}
    </span>
  );
}

export default function SpecTable() {
  const sheet = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const model = MLP_MODELS[selected];
  const old = previous === null ? undefined : MLP_MODELS[previous];

  useLayoutEffect(() => {
    if (!old || !sheet.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setPrevious(null);
    const timeline = gsap.timeline({ onComplete: finish });
    const palette = getComputedStyle(sheet.current);
    const accent = palette.getPropertyValue("--color-amber").trim();
    const ink = palette.getPropertyValue("--color-ink").trim();
    const outgoing = sheet.current.querySelectorAll<HTMLElement>('.spec-reading > [aria-hidden="true"]');

    outgoing.forEach((before, index) => {
      const after = before.previousElementSibling!;
      const heading = index === 0;
      const start = heading ? 0 : 0.08 + (index - 1) * 0.05;
      timeline
        .to(before, { y: -15, opacity: 0, duration: 0.26, ease: "power2.inOut" }, start)
        .fromTo(after, { y: 15, opacity: 0 }, {
          y: 0, opacity: 1, duration: heading ? 0.34 : 0.4, ease: "power2.out",
        }, start + 0.07);

      if (!heading) {
        timeline
          .to(after, { color: accent, duration: 0.12 }, start)
          .to(after, { color: ink, duration: 0.5 }, start + 0.4);
      }
    });

    motion.addEventListener("change", finish);
    return () => {
      motion.removeEventListener("change", finish);
      timeline.revert();
    };
  }, [model, old]);

  function select(index: number) {
    if (index === selected) return;
    setPrevious(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? null : selected);
    setSelected(index);
  }

  return (
    <div>
      <div className="spec-sheet" ref={sheet}>
        <span className="resource-label" id="model-label">Select machine model</span>
        <div
          role="group"
          aria-labelledby="model-label"
          className="spec-selector"
          style={{ "--selected": selected, "--count": MLP_MODELS.length } as CSSProperties}
        >
          {MLP_MODELS.map(({ id }, index) => (
            <button key={id} type="button" aria-pressed={selected === index} onClick={() => select(index)}>
              {id}
            </button>
          ))}
        </div>

        <h3 id="spec-model" aria-live="polite" aria-atomic="true">
          <Reading value={model.id} previous={old?.id} />
          Technical Specifications
        </h3>
        <table aria-labelledby="spec-model">
          <tbody>
            {rows.map((key) => (
              <tr key={key}>
                <th scope="row">{SPEC_LABELS[key]}</th>
                <td><Reading value={model.specs[key]} previous={old?.specs[key]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="spec-notes">
        {MLP_SPEC_NOTES.map((note) => <li key={note}>{note}</li>)}
      </ul>
    </div>
  );
}
