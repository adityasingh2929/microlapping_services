"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { RANGE_MACHINES } from "@/lib/showcase";
import MachineViewer from "./MachineViewer";
import { ContactCTA } from "./ContactCTA";
import "./showcase.css";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("amardeep:machine-selected", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("amardeep:machine-selected", callback);
  };
}
const readSelection = () => new URLSearchParams(location.search).get("machine") === "blue" ? "blue" : "original";

export default function Range() {
  const key = useSyncExternalStore(subscribe, readSelection, () => null);
  const machine = RANGE_MACHINES[key === "blue" ? 1 : 0];
  const [retry, setRetry] = useState(0);
  function select(next: typeof machine.key) {
    if (next === key) return;
    const url = new URL(location.href);
    url.searchParams.set("machine", next);
    history.pushState(null, "", url);
    setRetry(0);
    window.dispatchEvent(new Event("amardeep:machine-selected"));
  }
  function quote() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.getElementById("quote")?.scrollIntoView({ behavior: "instant" });
    }
    window.dispatchEvent(new CustomEvent("amardeep:quote-machine", { detail: machine.name }));
  }
  return <section id="machines" className="machine-showcase" aria-label="Micro lapping machines">
    <div className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span />{machine.eyebrow}</p>
        <h2 className="machine-title">Machine <em>{machine.number}.</em></h2>
        <p className="intro">{machine.intro}</p>
        <a className="text-link" href="#machine-stage">Take a closer look <span aria-hidden>↗</span></a>
        <div className="hero-meta"><span>LAPPING MACHINE</span><span>AMARDEEP ENTERPRISE</span></div>
      </div>
      <div className="viewer-wrap" id="machine-stage">
        <div className="machine-picker" role="group" aria-label="Choose a machine">
          {RANGE_MACHINES.map(item => <button key={item.key} onClick={() => select(item.key)}
            aria-pressed={machine === item} className={machine === item ? "active" : ""}>
            <i aria-hidden className={"swatch " + (item.key === "blue" ? "blue" : "grey")} />
            <span>Machine {item.number}<span>{item.key === "blue" ? "Blue" : "Grey"} machine</span></span>
          </button>)}
        </div>
        <span className="viewer-watermark" aria-hidden>{machine.watermark}</span>
        {key && <MachineViewer key={key + retry} machine={machine} retry={retry} onRetry={() => setRetry(n => n + 1)} />}
      </div>
    </div>
    <div className="spec-strip" aria-label="Key specifications">
      {machine.strip.map(([label, value, unit]) => <div key={label}><span>{label}</span><strong>{value} <small>{unit}</small></strong></div>)}
      <p>{machine.tagline[0]}<br /><b>{machine.tagline[1]}</b></p>
    </div>
    <div className="details section">
      <div className="section-heading"><p className="eyebrow">02 / THE DETAILS</p>
        <h2>Look closer.<br />It’s all connected.</h2>
        <p>From the circular working assembly to the operator console, explore the components that define the machine.</p></div>
      <div className="detail-grid">{machine.details.map((card, index) =>
        <article className="detail-card" key={card.image}>
          <div className="detail-image"><Image unoptimized src={"/showcase/" + card.image} alt={card.alt} width={900} height={700} /></div>
          <div className="detail-copy"><span>0{index + 1}</span><h3>{card.title}</h3><p>{card.description}</p></div>
        </article>)}</div>
    </div>
    <div className="specifications section">
      <div><p className="eyebrow">03 / MACHINE SPECIFICATIONS</p>
        <h2>The essentials.<br />Clearly defined.</h2><p>{machine.note}</p>
        <button className="text-link" onClick={quote}>Request a Quote <span aria-hidden>↗</span></button>
        <div className="mt-4 flex flex-wrap gap-3"><ContactCTA kind="whatsapp" product={machine.name} /><ContactCTA kind="email" product={machine.name} /></div>
      </div>
      <dl>{machine.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </section>;
}
