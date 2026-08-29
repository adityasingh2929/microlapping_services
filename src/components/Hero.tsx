"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { gsap } from "@/lib/gsap";

/**
 * Top-level navigation. Restrained by design — deeper destinations live in the
 * quick-navigation panel below. Every href must resolve to a real section id
 * rendered on the page; no "#" placeholders.
 */
const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "Machines", href: "#machines" },
  { label: "Applications", href: "#applications" },
  { label: "Company", href: "#company" },
  { label: "Contact", href: "#quote" },
];

/** Full section index, exposed from the quick-navigation menu. */
const QUICK_NAV_LINKS: { label: string; href: string }[] = [
  { label: "Machines", href: "#machines" },
  { label: "Precision", href: "#precision" },
  { label: "Complete Solution", href: "#solution" },
  { label: "Applications", href: "#applications" },
  { label: "Engineering & Quality", href: "#process" },
  { label: "Company", href: "#company" },
  { label: "Global Reach", href: "#reach" },
  { label: "Resources", href: "#resources" },
  { label: "Request a Quote", href: "#quote" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const navPill = useRef<HTMLElement>(null);
  const quickNavToggle = useRef<HTMLButtonElement>(null);
  const [isQuickNavOpen, setIsQuickNavOpen] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".hero-bg",
          { scale: 1.12 },
          { scale: 1, duration: 2.6, ease: "power3.out" }
        );
        gsap.fromTo(
          ".hero-nav",
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 1.25, ease: "power3.out" }
        );
        gsap.fromTo(
          ".hero-line",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.5, stagger: 0.16, ease: "power4.out", delay: 0.18 }
        );
        gsap.fromTo(
          ".hero-fade",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 1.3, stagger: 0.14, ease: "power3.out", delay: 0.62 }
        );
        gsap.to(".hero-bg", {
          yPercent: -10,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.7,
          },
        });
        gsap.fromTo(
          ".hero-atmosphere",
          { yPercent: -6 },
          {
            yPercent: 16,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
        gsap.to(content.current, {
          y: -112,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom 45%",
            scrub: 1.7,
          },
        });
        gsap.to(".hero-nav", {
          y: -28,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom 58%",
            scrub: 1.7,
          },
        });
        gsap.to(".hero-atmosphere", {
          opacity: 0.32,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.7,
          },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section || !window.matchMedia("(pointer: fine)").matches) return;

    const moveX = gsap.quickSetter(section, "--cursor-x") as (value: string) => void;
    const moveY = gsap.quickSetter(section, "--cursor-y") as (value: string) => void;
    const onMove = (event: PointerEvent) => {
      const bounds = section.getBoundingClientRect();
      moveX(`${((event.clientX - bounds.left) / bounds.width) * 100}%`);
      moveY(`${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    };
    const onLeave = () => {
      moveX("68%");
      moveY("36%");
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (!isQuickNavOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsQuickNavOpen(false);
      quickNavToggle.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navPill.current?.contains(event.target as Node)) return;
      setIsQuickNavOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isQuickNavOpen]);

  return (
    <section
      ref={root}
      id="home"
      aria-label="Introduction"
      className="hero-section relative flex h-svh min-h-[640px] flex-col overflow-hidden"
    >
      <div className="absolute inset-0 will-anim">
        <Image
          src="/images/hero-industrial.jpg"
          alt="Monochrome industrial machinery on the factory floor"
          fill
          priority
          sizes="100vw"
          className="hero-bg img-mono object-cover"
        />
        <div className="hero-atmosphere absolute -inset-[12%]" aria-hidden />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0)_35%,rgba(18,18,18,0.8)_100%)]" />
      </div>

      {/* Navigation */}
      <header className="hero-nav relative z-10 flex items-center justify-between px-5 py-6 md:px-8">
        <nav
          ref={navPill}
          aria-label="Primary"
          data-open={isQuickNavOpen}
          className="nav-pill flex items-center gap-2 rounded-full border border-white/10 bg-black/40 py-2.5 pl-5 pr-3 backdrop-blur-sm"
        >
          <a
            href="#home"
            className="nav-wordmark text-sm font-bold tracking-[0.18em] text-ink"
          >
            AMARDEEP
          </a>
          <span className="mx-2 hidden h-4 w-px bg-white/15 lg:block" aria-hidden />
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link text-sm text-ink/85 hover:text-amber"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            ref={quickNavToggle}
            type="button"
            aria-label="Open quick navigation"
            aria-expanded={isQuickNavOpen}
            aria-controls="quick-navigation"
            onClick={() => setIsQuickNavOpen((open) => !open)}
            className="nav-toggle ml-1 grid h-8 w-8 place-items-center rounded-full text-ink/80 hover:text-amber"
          >
            <Search size={15} aria-hidden />
          </button>
          <div
            id="quick-navigation"
            data-open={isQuickNavOpen}
            className="quick-nav absolute left-0 top-[calc(100%+0.6rem)] w-[220px] rounded-2xl border border-white/10 bg-[#151515]/95 p-2 shadow-2xl backdrop-blur-md"
          >
            <p className="mono-label px-3 pb-2 pt-1 text-[10px] tracking-[0.16em] text-dim">QUICK NAVIGATION</p>
            <div className="max-h-[min(70svh,26rem)] overflow-y-auto overscroll-contain">
              {QUICK_NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setIsQuickNavOpen(false)}
                  className="quick-nav-item block rounded-xl px-3 py-2.5 text-sm text-ink/85 hover:text-amber"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </nav>
        <a
          href="#quote"
          className="nav-cta flex items-center gap-2.5 rounded-full bg-amber py-2.5 pl-5 pr-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.02]"
        >
          Get a Quote
          <span
            aria-hidden
            className="grid h-6 w-6 place-items-center rounded-full border border-bg/30 text-xs text-bg"
          >
            0
          </span>
        </a>
      </header>

      {/* Headline */}
      <div
        ref={content}
        className="relative z-10 flex flex-1 items-center justify-end px-5 md:px-16"
      >
        <div className="flex max-w-[640px] flex-col items-end text-right">
          <h1 className="overflow-hidden text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
            <span className="hero-line block will-anim">PRECISION MACHINES.</span>
            <span className="hero-line block will-anim">ENGINEERED TO ORDER.</span>
          </h1>
          <p className="hero-fade mt-5 max-w-[420px] text-[16px] leading-relaxed text-dim will-anim">
            Lapping and polishing machines built and specified to your line —
            material, finish and tolerance confirmed before anything ships.
          </p>
          <div className="hero-fade mt-7 flex items-center gap-5 will-anim">
            <a
              href="#quote"
              className="cta-primary group flex items-center gap-2.5 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-bg"
            >
              Configure &amp; Get Quote
              <ArrowRight size={15} aria-hidden className="cta-arrow" />
            </a>
            <a
              href="#machines"
              className="text-sm text-ink underline-offset-4 transition-colors hover:text-amber hover:underline"
            >
              View all machines
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#machines"
        aria-label="Scroll to machines"
        className="hero-fade scroll-cue absolute bottom-10 right-8 z-10 hidden h-[52px] w-[52px] place-items-center rounded-full border border-ink/70 text-ink transition-colors hover:text-amber md:grid will-anim"
      >
        <ArrowDown size={18} aria-hidden />
      </a>
    </section>
  );
}
