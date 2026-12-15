"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RANGE_MACHINES } from "@/lib/showcase";
import { COMPANY_FACTS } from "@/lib/data";
import MachineViewer from "./MachineViewer";

export default function MachinePresentation() {
  const [slide, setSlide] = useState(0);
  const active = slide % RANGE_MACHINES.length;

  useEffect(() => {
    let timer: number | undefined;
    function schedule() {
      window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(() => setSlide(index => index + 1), 8000);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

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
    <div className="hero-machines" aria-label="Featured machines">
      {RANGE_MACHINES.map((machine, index) => <div key={machine.key} className="hero-machine" data-active={index === active}
        data-motion={slide === 0 ? "idle" : index === active ? "enter" : "exit"} aria-hidden={index !== active} inert>
        <MachineViewer machine={machine} retry={0} onRetry={() => {}} displayOnly />
        <p className="hero-machine-name">{machine.name}</p>
      </div>)}
    </div>
  </div>;
}
