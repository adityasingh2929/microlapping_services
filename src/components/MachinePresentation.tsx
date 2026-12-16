"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RANGE_MACHINES } from "@/lib/showcase";
import { COMPANY_FACTS } from "@/lib/data";
import MachineViewer from "./MachineViewer";

const SWAP_MS = 1400;
const TURN_MS = 6600;
const ARC = -50 * Math.PI / 180;

type Turntable = HTMLElement & {
  readonly turntableRotation: number;
  resetTurntableRotation(radians: number): void;
};

export default function MachinePresentation() {
  const stage = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const active = slide % RANGE_MACHINES.length;

  useEffect(() => {
    const container = stage.current!;
    const viewer = container.querySelector<Turntable>('[data-active="true"] model-viewer')!;
    const arc = matchMedia("(prefers-reduced-motion: reduce)").matches ? ARC / 2 : ARC;
    let frame = 0;
    let visible = false;
    let previous = 0;
    let elapsed = 0;
    let waiting = 0;
    let start: number | undefined;

    function tick(now: number) {
      const delta = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      // Allow a slow model to load without trapping the carousel on a poster.
      if (viewer.dataset.status === "loading" && waiting < 8000) {
        waiting += delta;
      } else {
        elapsed += delta;
      }
      const progress = Math.max(0, Math.min(1, (elapsed - (slide ? SWAP_MS : 0)) / TURN_MS));
      if (progress > 0 && viewer.dataset.status === "ready") {
        // Keep each machine's last angle through the swap, then turn back on its next visit.
        start ??= viewer.turntableRotation;
        const end = start < arc / 2 ? 0 : arc;
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        viewer.resetTurntableRotation(start + (end - start) * eased);
      }
      if (progress === 1) {
        setSlide(index => index + 1);
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(container);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [slide]);

  return <div className="hero-composition">
    <div className="hero-intro">
      <div className="origin-marks">
        <Image src="/logos/make-in-india.png" alt="Make in India" width={2000} height={913} sizes="140px" className="india-mark" preload />
        <div className="established-mark"><span>EST.</span><strong>{COMPANY_FACTS.established}</strong></div>
      </div>
      <h1>Precision lapping and polishing machines</h1>
      <p>Manufacturer and supplier of lapping machines in India, exporting lapping machines worldwide.</p>
      <div className="hero-actions">
        <a href="#quote" className="cta-primary px-6 py-3 font-semibold" onClick={() => {
          window.dispatchEvent(new CustomEvent("amardeep:quote-machine", { detail: RANGE_MACHINES[active].name }));
        }}>Request a Quote</a>
        <a href="#machines">View all machines</a>
      </div>
    </div>
    <div ref={stage} className="hero-machines" aria-label="Featured machines">
      {RANGE_MACHINES.map((machine, index) => <div key={machine.key} className="hero-machine" data-active={index === active}
        data-motion={slide === 0 ? "idle" : index === active ? "enter" : "exit"} aria-hidden={index !== active} inert>
        <MachineViewer machine={machine} retry={0} onRetry={() => {}} displayOnly />
        <p className="hero-machine-name">{machine.name}</p>
      </div>)}
    </div>
  </div>;
}
