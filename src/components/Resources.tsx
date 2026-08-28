import { ArrowUpRight } from "lucide-react";
import SpecTable from "@/components/SpecTable";
import { BROCHURE, VIDEO } from "@/lib/data";

/**
 * 09 — RESOURCES (structural shell).
 *
 * This is the new home of the MLP specification configurator, which moved out
 * of Precision.tsx into SpecTable.tsx. The brochure is linked from the BROCHURE
 * data, not embedded — no PDF viewer here by design.
 */
export default function Resources() {
  return (
    <section
      id="resources"
      aria-label="Resources"
      className="border-t border-line bg-bg2"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24">
        <p className="mono-label text-xs tracking-[0.2em] text-amber">
          09 — RESOURCES
        </p>
        <h2 className="mt-4 max-w-[520px] text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.01em]">
          SPECIFICATIONS
          <br />
          AND DOWNLOADS
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-16">
          {/* MLP specification configurator */}
          <div>
            <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
              MLP SPECIFICATIONS
            </p>
            <div className="mt-5">
              <SpecTable />
            </div>
          </div>

          {/* Downloads and links */}
          <div>
            <p className="mono-label text-[10px] tracking-[0.15em] text-dim">
              DOWNLOADS
            </p>
            <ul className="mt-5 max-w-[440px]">
              <li className="border-b border-line">
                <a
                  href={BROCHURE.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-6 py-4 text-sm text-ink hover:text-amber"
                >
                  <span>
                    {BROCHURE.title}
                    <span className="mono-label mt-1 block text-[10px] tracking-[0.12em] text-dim">
                      {BROCHURE.format} · {BROCHURE.pages} PAGES
                    </span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden className="mt-0.5 shrink-0" />
                </a>
              </li>
              <li className="border-b border-line">
                <a
                  href={VIDEO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-6 py-4 text-sm text-ink hover:text-amber"
                >
                  <span>
                    Machines in operation
                    <span className="mono-label mt-1 block text-[10px] tracking-[0.12em] text-dim">
                      VIDEO · YOUTUBE
                    </span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden className="mt-0.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
