"use client";

import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import "./services.css";

export default function Services() {
  return <section id="services" aria-labelledby="services-title">
    <div className="services-heading">
      <p>AHMEDABAD &nbsp; / &nbsp; ENGINEERING SERVICES</p>
      <h2 id="services-title">Services</h2>
    </div>
    <div className="service-grid">
      {services.map(({ id, name, detail }, i) =>
        <article key={id} id={id}>
          <span>0{i + 1}</span>
          <h3>{name}</h3>
          <p>{detail}</p>
          <a href="#quote" onClick={() => window.dispatchEvent(new CustomEvent("amardeep:quote-machine", { detail: name }))}>
            Discuss {name.toLowerCase()} <ArrowUpRight size={16} aria-hidden />
          </a>
        </article>)}
    </div>
  </section>;
}
