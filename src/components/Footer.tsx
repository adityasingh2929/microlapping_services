"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

const COLUMNS: { head: string; links: { label: string; href: string }[] }[] = [
  {
    head: "MACHINES",
    links: [
      { label: "Pneumatic Lapping", href: "#machines" },
      { label: "Single Side", href: "#machines" },
      { label: "Tabletop", href: "#machines" },
      { label: "Flat Lapping", href: "#machines" },
      { label: "Double Sided", href: "#machines" },
    ],
  },
  {
    head: "COMPANY",
    links: [
      { label: "Craft", href: "#process" },
      { label: "Applications", href: "#applications" },
      { label: "Export", href: "#reach" },
      { label: "Resources", href: "#resources" },
    ],
  },
  {
    head: "CONTACT",
    links: [
      { label: "+91 93761 75732", href: "tel:+919376175732" },
      { label: "+91 97373 39090", href: "tel:+919737339090" },
      {
        label: "info@amardeepmicrolapping.com",
        href: "mailto:info@amardeepmicrolapping.com",
      },
    ],
  },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".footer-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".footer-sweep",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 78%",
              end: "top 28%",
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          ".footer-reveal:last-child",
          { x: -18 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1.5,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <footer ref={root} aria-label="Site footer" className="bg-footer-bg">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-16 md:px-16">
        {/* Top */}
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="footer-reveal max-w-[360px]">
            <p className="text-[17px] font-semibold tracking-[0.25em] text-ink">
              AMARDEEP
            </p>
            <p className="mt-3.5 max-w-[300px] text-[12.5px] leading-relaxed text-dim">
              Lapping and polishing machines, engineered and specified to order
              for precision finishing lines.
            </p>
          </div>
          <div className="footer-reveal flex flex-wrap gap-x-16 gap-y-10">
            {COLUMNS.map((col) => (
              <nav key={col.head} aria-label={col.head}>
                <p className="mono-label text-[10px] tracking-[0.2em] text-amber">
                  {col.head}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[12.5px] text-footer-link underline-offset-4 transition-colors hover:text-amber hover:underline"
                      >
                        {link.label}
                        {link.href.startsWith("http") && (
                          <ArrowUpRight
                            size={11}
                            aria-hidden
                            className="ml-1 inline"
                          />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="footer-reveal relative mt-11 h-px w-full bg-line" aria-hidden>
          <span className="footer-sweep absolute inset-0" />
        </div>

        {/* Bottom */}
        <div className="footer-reveal mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[11px] text-dim">
            © 2026 Amardeep. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-[11px] text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[11px] text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Terms of Sale
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
