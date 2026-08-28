"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Atmosphere() {
  const orb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          orb.current,
          { x: "-9vw", y: "22vh", opacity: 0.4 },
          {
            x: "9vw",
            y: "-78vh",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.4,
            },
          }
        );
      });
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <div className="tech-grid absolute inset-0" />
      <div className="grain grain-anim absolute -inset-[12%]" />
      <div
        ref={orb}
        className="ambient-orb absolute h-[80vmax] w-[80vmax] will-anim"
        style={{ left: "-24vmax", top: "-6vmax" }}
      />
    </div>
  );
}
