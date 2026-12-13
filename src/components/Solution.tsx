"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SOLUTION_GROUPS, type SolutionGroupId } from "@/lib/data";

const SUPPORTING_VISUALS: Record<SolutionGroupId, { label: string; src: string }[]> = {
  machinery: [
    { label: "Open-table lapping machine", src: "/images/workshop/blue-lapping-machine.webp" },
    { label: "Vertical machine assembly", src: "/images/workshop/upright-machine.webp" },
  ],
  process: [
    { label: "Grooved lapping plate", src: "/images/workshop/grooved-lapping-plate.webp" },
    {
      label: "CONDITIONING RINGS",
      src: "/images/workshop/conditioning-rings.webp",
    },
  ],
  consumables: [
    { label: "LAPPING PASTE", src: "/images/solution/lapping-paste.png" },
    { label: "LAPPING OIL", src: "/images/solution/lapping-oil.png" },
    { label: "ABRASIVE", src: "/images/solution/abrasive.png" },
  ],
  measurement: [
    {
      label: "MONOCHROMATIC CHECK LIGHT",
      src: "/images/solution/monochromatic-check-light.png",
    },
  ],
};

const HOLD_MS = 7000;
type Slide = { to: number; phase: "prepare" | "moving" };

export default function Solution() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [slide, setSlide] = useState<Slide | null>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let onScreen = false;
    function syncVisibility() {
      const playing = onScreen && !document.hidden;
      setVisible(playing);
      if (!playing) setSlide(previous => previous?.phase === "prepare" ? null : previous);
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || slide || hovered) return;
    const timer = window.setTimeout(() => {
      setSlide(previous => previous ?? { to: (current + 1) % SOLUTION_GROUPS.length, phase: "prepare" });
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [current, slide, visible, hovered]);

  useEffect(() => {
    if (slide?.phase !== "prepare") return;
    let cancelled = false;
    const rail = track.current!;
    const images = rail.children[slide.to].querySelectorAll("img");
    Promise.all(Array.from(images, image => image.decode())).then(() => {
      if (cancelled) return;
      // Commit the side-by-side starting positions before enabling movement.
      rail.getBoundingClientRect();
      setSlide({ to: slide.to, phase: "moving" });
    }).catch(() => {
      if (!cancelled) setSlide(null);
    });
    return () => { cancelled = true; };
  }, [slide]);

  return (
    <section
      ref={section}
      id="solution"
      data-scene
      aria-labelledby="solution-title"
      className="story-scene border-t border-line"
    >

      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      {/* STAGE — no image here, so the scene stays a single plane. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <div className="sol-copy max-w-[640px]">
          <p className="mono-label text-xs tracking-[0.2em] text-amber">
            04 — COMPLETE SOLUTION
          </p>
          <h2
            id="solution-title"
            className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
          >
            THE MACHINE IS ONLY PART OF IT.
          </h2>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
            We also make the parts, materials and tools that go with it.
          </p>
        </div>

        <div className="mt-9 border border-line bg-bg/65" data-moving={slide?.phase === "moving"}>
          <div role="group" aria-label="Solution categories"
            onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
            onPointerLeave={() => setHovered(false)} className="grid grid-cols-2 gap-px border-b border-line md:grid-cols-4">
            {SOLUTION_GROUPS.map((group, index) => {
              const label = <><span className="mono-label text-[10px] opacity-70">{group.index}</span>{group.title}</>;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={current === index}
                  aria-controls="solution-products"
                  onClick={() => {
                    if (index !== current) setSlide(previous => previous ?? { to: index, phase: "prepare" });
                  }}
                  data-position={index === current ? "current" : index === slide?.to ? "next" : undefined}
                  className="relative flex min-h-16 cursor-pointer items-center gap-3 overflow-hidden bg-bg/40 px-3 text-left text-sm font-semibold hover:bg-amber/10 focus-visible:outline-offset-[-3px] sm:px-5 sm:text-base"
                >
                  {label}
                  <span aria-hidden className="sol-selection pointer-events-none absolute inset-0 flex items-center gap-3 bg-ink px-3 text-bg sm:px-5">{label}</span>
                </button>
              );
            })}
          </div>
          <div id="solution-products" className="overflow-hidden">
            <div ref={track} className="sol-track grid" onTransitionEnd={event => {
              if (event.target !== track.current || event.propertyName !== "transform" || slide?.phase !== "moving") return;
              setCurrent(slide.to);
              setSlide(null);
            }}>
              {SOLUTION_GROUPS.map((active, index) => {
                const activeId = active.id;
                const visuals = SUPPORTING_VISUALS[activeId];
                return (
                  <div key={activeId} data-category={activeId} inert={index !== current} aria-hidden={index !== current}
                    className="col-start-1 row-start-1 grid min-w-0 md:grid-cols-2"
                    style={{
                      visibility: index === current || index === slide?.to ? "visible" : "hidden",
                      transform: index === slide?.to ? "translate3d(100%,0,0)" : undefined,
                    }}>
                    <div className="flex flex-col justify-center p-6 md:p-10">
                      <h3 className="text-3xl font-semibold tracking-tight">{active.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-dim">{active.description}</p>
                      <ul className="mt-6 divide-y divide-line border-y border-line">
                        {active.items.map((item) => (
                          <li key={item.name} className="flex items-baseline gap-3 py-2 text-sm">
                            <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-amber" />
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 border-t border-line bg-amber/5 p-4 md:border-t-0 md:border-l md:p-6">
                      {visuals.map((visual) => (
                        <figure key={visual.src} className={visuals.length === 1 ? "w-full" : "w-[calc(50%-0.5rem)]"}>
                          <div className={visuals.length === 1 ? "relative h-52 md:h-64" : activeId === "machinery" ? "relative aspect-[3/4]" : "relative h-24 sm:h-32"}>
                            <Image
                              loading="eager"
                              src={visual.src}
                              alt=""
                              fill
                              sizes={visuals.length === 1 ? "(min-width: 768px) 40vw, 85vw" : "(min-width: 768px) 20vw, 40vw"}
                              className="object-contain"
                            />
                          </div>
                          <figcaption className="mono-label mt-3 text-center text-[10px] uppercase tracking-widest text-dim">
                            {visual.label}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Into 05 */}
        <div className="sol-outro mt-12 lg:mt-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[48ch] text-sm leading-relaxed text-dim">
              These are used in many different industries.
            </p>
            <a
              href="#applications"
              className="group inline-flex shrink-0 items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
            >
              <span className="mono-label text-[11px] tracking-[0.15em] text-dim">
                05
              </span>
              Where these are used
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
