import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SpecTable from "@/components/SpecTable";
import { BROCHURE } from "@/lib/data";

/**
 * 09 — RESOURCES.
 *
 * A reference stop, not another pitch. Two things only: the machine numbers,
 * and the brochure. The video link that used to sit here has moved out — the
 * company video is section 07's, and a second copy of it here would be a third
 * category this section does not need.
 *
 * Specs come from SpecTable, which owns MLP_MODELS / SPEC_ORDER / SPEC_LABELS /
 * MLP_SPEC_NOTES. Nothing is re-declared here.
 *
 * The brochure is linked, never embedded — no iframe, no viewer. Both actions
 * point at BROCHURE.href, the real PDF in public/: one opens it, one saves it.
 *
 * No GSAP in this section by design. It reads as the calm reference point near
 * the end of the journey, and SpecTable already carries its own restrained,
 * reduced-motion-gated reveal.
 */
export default function Resources() {
  return (
    <section
      id="resources"
      data-scene
      aria-labelledby="resources-title"
      className="story-scene border-t border-line bg-bg2"
    >
      {/* ENVIRONMENT — sticky, decorative; holds the viewport for this scene. */}
      <div aria-hidden data-scene-env className="story-scene__env">
        <div data-scene-glow className="story-scene__glow" />
      </div>
      {/* STAGE — the calm reference scene; one plane, no parallax. */}
      <div
        data-scene-stage
        className="story-scene__stage mx-auto max-w-[1440px] px-5 py-20 md:px-16 lg:py-24"
      >
        <p className="mono-label text-xs tracking-[0.2em] text-amber">
          09 — RESOURCES
        </p>
        <h2
          id="resources-title"
          className="mt-4 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]"
        >
          NEED THE DETAILS?
        </h2>
        <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-dim">
          The machine numbers, and the full brochure.
        </p>

        <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-20 lg:pt-12">
          {/* Machine numbers */}
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.01em]">
              Machine specifications.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dim">
              Pick a size to see its numbers.
            </p>
            {/* Safety net: if the table ever outgrows a narrow screen it
                scrolls here, not the page. */}
            <div className="mt-6 max-w-full overflow-x-auto">
              <SpecTable />
            </div>
          </div>

          {/* The brochure */}
          <div className="brochure-panel">
            <h3 className="text-lg font-semibold tracking-[-0.01em]">
              The full brochure.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dim">
              Our printed brochure, as a PDF.
            </p>

            <div className="brochure-card mt-6 grid items-center gap-6 border border-line p-5 sm:grid-cols-[minmax(90px,0.6fr)_1fr]">
              <Image src="/brochure/cover.webp" width={400} height={518} alt="" className="w-full max-w-40" />
              <div>
              <p className="mono-label text-[11px] tracking-[0.15em] text-amber">
                {BROCHURE.format} · {BROCHURE.pages} pages
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {BROCHURE.title}
              </p>

              <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:gap-6">
                <a
                  href={BROCHURE.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-ink transition-colors hover:text-amber"
                >
                  View brochure
                  <span className="sr-only">
                    ({BROCHURE.format}, opens in a new tab)
                  </span>
                  <ArrowUpRight size={15} aria-hidden className="cta-arrow" />
                </a>
                <a
                  href={BROCHURE.href}
                  download
                  className="inline-flex items-center gap-2.5 text-sm text-dim transition-colors hover:text-amber"
                >
                  Download brochure
                  <span className="sr-only">({BROCHURE.format})</span>
                  <ArrowDown size={15} aria-hidden />
                </a>
              </div>
              </div>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-dim">
              Need help choosing?{" "}
              <a
                href="#quote"
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
              >
                Tell us about your part
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
