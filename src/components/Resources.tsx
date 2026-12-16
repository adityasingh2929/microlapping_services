import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SpecTable from "@/components/SpecTable";
import { BROCHURE } from "@/lib/data";
import "./resources.css";

export default function Resources() {
  return (
    <section id="resources" data-scene aria-labelledby="resources-title" className="story-scene border-t border-line">
      <div data-scene-stage className="story-scene__stage">
        <p className="mono-label mb-2 text-xs tracking-[0.2em] text-amber">07 — TECHNICAL RESOURCES</p>
        <h2 id="resources-title">Machine Specifications</h2>
        <p className="spec-intro">Select a machine model to explore its technical specifications.</p>

        <div className="resource-columns">
          <SpecTable />
          <aside aria-label="Machine brochure and enquiry">
            <div className="resource-document">
              <Image src="/brochure/cover.webp" width={400} height={518} alt="" />
              <div>
                <span className="resource-label">{BROCHURE.format} · {BROCHURE.pages} pages</span>
                <h3>{BROCHURE.title}</h3>
              </div>
            </div>
            <a href={BROCHURE.href} target="_blank" rel="noopener noreferrer">
              View brochure
              <span className="sr-only">({BROCHURE.format}, opens in a new tab)</span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
            <a href={BROCHURE.href} download>
              Download brochure
              <span className="sr-only">({BROCHURE.format})</span>
              <ArrowDown size={18} aria-hidden />
            </a>
            <p>
              Need help choosing?{" "}
              <a href="#quote">Tell us about your part.</a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
