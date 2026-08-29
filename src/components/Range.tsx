"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Plus } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { RANGE_MACHINES } from "@/lib/data";

// three.js stays out of the initial homepage bundle and off the server render.
const MachineViewer = dynamic(() => import("@/components/MachineViewer"), { ssr: false });

export default function Range() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1279px)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".range-head > *, .range-sticky, .range-row",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.15,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 76%" },
          }
        );
        gsap.to(".range-head, .range-sticky, .range-list", {
          y: -28,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "bottom 55%",
            end: "bottom top",
            scrub: 1.65,
          },
        });
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1280px)", () => {
      const ctx = gsap.context(() => {
        const count = RANGE_MACHINES.length;
        const moveScan = gsap.quickTo(".range-scan", "xPercent", {
          duration: 0.85,
          ease: "power3.out",
        });
        gsap.fromTo(
          ".range-head > *",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          }
        );
        gsap.fromTo(
          ".range-row",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            stagger: 0.11,
            ease: "power3.out",
            scrollTrigger: { trigger: ".range-list", start: "top 80%" },
          }
        );
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: `+=${count * 90}%`,
          pin: ".range-pin",
          onUpdate: (self) => {
            const idx = Math.min(count - 1, Math.max(0, Math.floor(self.progress * count)));
            setActive(idx);
            moveScan(-110 + self.progress * 220);
          },
        });
        gsap.to(".range-head, .range-sticky, .range-list", {
          y: -34,
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: `bottom ${Math.max(20, 72 - count * 6)}%`,
            end: "bottom top",
            scrub: 1.65,
          },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const current = RANGE_MACHINES[active];
  const tag = current.tag ?? `INDEX ${current.index} — 05 PLATFORMS`;

  // Warm the other four GLBs once the first one is up, so switching is instant.
  const otherModels = useMemo(
    () => RANGE_MACHINES.filter((m) => m.model !== current.model).map((m) => m.model),
    [current.model]
  );

  const addToQuote = (machine: string) => {
    window.dispatchEvent(new CustomEvent("amardeep:quote-machine", { detail: machine }));
  };

  return (
    <section
      ref={root}
      id="machines"
      aria-label="Shop the range"
      className="relative bg-bg"
    >
      <div className="range-pin xl:min-h-screen xl:content-center">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
          {/* Head */}
          <div className="range-head flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono-label text-xs tracking-[0.2em] text-amber">
                02 — SHOP THE RANGE
              </p>
              <h2 className="mt-3 max-w-[520px] text-3xl font-semibold leading-tight md:text-[32px]">
                Five platforms. Indexed and specified to order.
              </h2>
            </div>
            <p className="text-[13px] text-dim">
              Specifications indicative — sizing and lead time confirmed on
              quote.
            </p>
          </div>
          <div className="mt-8 h-px w-full bg-line" aria-hidden />

          {/* Body */}
          <div className="mt-10 grid gap-12 xl:grid-cols-[minmax(0,660px)_minmax(0,1fr)] xl:gap-12">
            {/* Selected machine — interactive 3D viewer */}
            <div className="range-sticky xl:self-start">
              <div className="img-vignette relative aspect-[66/43] w-full overflow-hidden">
                <MachineViewer
                  src={current.model}
                  hiddenNodes={current.hiddenNodes}
                  preload={otherModels}
                  className="absolute inset-0"
                />
                <div className="range-scan absolute inset-y-0 -left-1/2 w-1/3" aria-hidden />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0)_55%,rgba(18,18,18,0.72)_100%)]"
                />
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="mono-label text-[11px] tracking-[0.15em] text-dim">{tag}</p>
                  <h3 className="mt-1.5 text-[17px] font-semibold text-ink">
                    {current.name}
                  </h3>
                  <p className="mono-label mt-1 text-[10.5px] tracking-[0.1em] text-dim">
                    {current.meta}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addToQuote(current.name)}
                  className="micro-button flex shrink-0 items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-[11px] tracking-[0.1em] text-bg transition-transform hover:scale-[1.03]"
                >
                  <Plus size={13} aria-hidden />
                  ADD TO QUOTE
                </button>
              </div>
            </div>

            {/* Machine index */}
            <div className="range-list">
              <div className="flex items-center justify-between border-b border-line pb-3.5">
                <p className="mono-label text-[10.5px] tracking-[0.2em] text-dim">
                  MACHINE INDEX
                </p>
                <p className="mono-label text-[10.5px] tracking-[0.2em] text-dim">
                  01 – 05
                </p>
              </div>
              <ul>
                {RANGE_MACHINES.map((m, i) => {
                  const isActive = active === i;
                  return (
                    <li
                      key={m.index}
                      className="range-row group relative border-b border-line"
                    >
                      <span
                        aria-hidden
                        className={`absolute left-0 top-0 h-full w-px origin-top bg-amber transition-transform duration-500 ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      {/* Row-wide hit area. Sits under the content so the quote
                          button below keeps its own click. */}
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={isActive}
                        aria-label={`View ${m.name} in 3D`}
                        className="absolute inset-0 z-0 cursor-pointer"
                      />
                      <div className="pointer-events-none relative z-10 flex items-center gap-4 py-5 md:gap-5">
                        <span
                          className={`mono-label w-6 shrink-0 text-xs transition-colors duration-300 ${
                            isActive ? "text-amber" : "text-dim"
                          }`}
                        >
                          {m.index}
                        </span>
                        <div className="relative h-[58px] w-[76px] shrink-0 overflow-hidden">
                          <Image
                            src={m.image}
                            alt=""
                            fill
                            sizes="76px"
                            className={`img-mono object-cover transition-transform duration-700 ease-out ${
                              isActive ? "scale-[1.06]" : "scale-100"
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3
                            className={`text-[14.5px] font-semibold transition-colors duration-300 ${
                              isActive ? "text-ink" : "text-ink/80"
                            }`}
                          >
                            {m.name}
                          </h3>
                          <span
                            aria-hidden
                            className="mt-1 block h-px max-w-[72px] origin-left scale-x-0 bg-amber/60 transition-transform duration-500 group-hover:scale-x-100"
                          />
                          <p className="mt-0.5 text-xs leading-relaxed text-dim">
                            {m.desc}
                          </p>
                          <p className="mono-label mt-1 text-[9.5px] tracking-[0.1em] text-dim">
                            {m.meta}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Add ${m.name} to quote`}
                          onClick={() => addToQuote(m.name)}
                          className="micro-icon pointer-events-auto relative z-20 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-dim text-ink transition-colors hover:border-amber hover:text-amber"
                        >
                          <Plus size={13} aria-hidden />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
