"use client";

import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";
import { gsap } from "@/lib/gsap";

/**
 * Top-level navigation. Restrained by design — deeper destinations live in the
 * quick-navigation panel below. Every href must resolve to a real section id
 * rendered on the page; no "#" placeholders.
 */
const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Machines", href: "#machines" },
  { label: "Process", href: "#process" },
  { label: "Applications", href: "#applications" },
  { label: "Company", href: "#company" },
  { label: "Exhibitions", href: "#exhibitions" },
  { label: "Resources", href: "#resources" },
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
  { label: "Exhibitions", href: "#exhibitions" },
  { label: "Resources", href: "#resources" },
  { label: "Request a Quote", href: "#quote" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const navPill = useRef<HTMLElement>(null);
  const quickNavToggle = useRef<HTMLButtonElement>(null);
  const [isQuickNavOpen, setIsQuickNavOpen] = useState(false);

  const followQuickNav = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const destination = document.querySelector(href);
    if (!(destination instanceof HTMLElement)) return;
    history.replaceState(null, "", href);
    destination.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    setIsQuickNavOpen(false);
  };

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
      <div className="hero-media absolute inset-0 overflow-hidden will-anim">
        <Image
          src="/exhibition-images/2019/Exhibition-year2019-image-3-1.jpg"
          alt="Amardeep lapping machine and operator console at the 2019 exhibition"
          fill
          priority
          sizes="(min-width: 768px) 46vw, 100vw"
          className="hero-bg img-mono object-cover"
        />
        <div className="hero-atmosphere absolute -inset-[12%]" aria-hidden />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Navigation */}
      <header className="hero-nav relative z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-7 md:px-8 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <nav
          ref={navPill}
          aria-label="Brand and quick navigation"
          data-open={isQuickNavOpen}
          className="nav-pill relative flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-black/40 py-2 pl-3 pr-2.5 backdrop-blur-sm"
        >
          <a
            href="#home"
            aria-label="Amardeep Enterprise — home"
            className="nav-wordmark flex items-center gap-3 text-[15px] font-bold tracking-[0.18em] text-ink"
          >
            <Image
              src="/logos/amardeep-enterprise-removebg-preview.png"
              alt=""
              width={129}
              height={120}
              priority
              sizes="48px"
              className="h-12 w-auto object-contain"
            />
            <span className="hidden sm:inline">AMARDEEP</span>
          </a>
          <button
            ref={quickNavToggle}
            type="button"
            aria-label={isQuickNavOpen ? "Close quick navigation" : "Open quick navigation"}
            aria-expanded={isQuickNavOpen}
            aria-controls="quick-navigation"
            onClick={() => setIsQuickNavOpen((open) => !open)}
            className="nav-toggle grid h-12 w-12 place-items-center rounded-full text-ink/80 hover:text-amber xl:hidden"
          >
            {isQuickNavOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
          <div
            id="quick-navigation"
            data-open={isQuickNavOpen}
            className="quick-nav absolute left-0 top-[calc(100%+0.6rem)] w-[220px] rounded-2xl border border-white/10 bg-[#151515]/95 p-2 shadow-2xl backdrop-blur-md xl:hidden"
          >
            <p className="mono-label px-3 pb-2 pt-1 text-[10px] tracking-[0.16em] text-dim">QUICK NAVIGATION</p>
            <div className="max-h-[min(70svh,26rem)] overflow-y-auto overscroll-contain">
              {QUICK_NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={(event) => followQuickNav(event, href)}
                  className="quick-nav-item block rounded-xl px-3 py-3 text-sm text-ink/85 hover:text-amber"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <nav
          aria-label="Primary"
          className="nav-pill hidden rounded-full border border-white/10 bg-black/40 px-8 py-4.5 backdrop-blur-sm xl:block xl:justify-self-center"
        >
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link text-[15px] text-ink/85 hover:text-amber"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <div
            aria-label="Micro"
            className="micro-brand flex min-h-12 items-center border-l border-line pl-5"
          >
            <Image
              src="/logos/amardeep-enterprise-Micro-removebg-preview.png"
              alt="Micro"
              width={150}
              height={53}
              priority
              sizes="102px"
              className="h-8 w-auto object-contain"
            />
          </div>
        </div>
      </header>

      {/* Headline */}
      <div
        ref={content}
        className="hero-content relative z-10 flex flex-1 items-center px-5 md:px-16"
      >
        <div className="hero-intro flex flex-col items-start">
          <h1 className="overflow-hidden text-[clamp(2.75rem,6.8vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
            <span className="hero-line block will-anim">Precision lapping.</span>
            <span className="hero-line block will-anim">Polishing machines<span className="hero-period">.</span></span>
          </h1>
          <p className="hero-fade mt-6 max-w-[570px] text-[17px] leading-relaxed text-ink/85 [text-shadow:0_1px_14px_rgba(0,0,0,0.38)] will-anim md:mt-7 md:text-lg">
            Manufacturer and supplier of lapping machines in India, exporting
            pneumatic lapping machines worldwide.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 will-anim md:mt-9 md:gap-7">
            <a
              href="#quote"
              className="cta-primary group flex items-center gap-3 rounded-full bg-amber px-7 py-3.5 text-[15px] font-semibold text-bg md:px-8 md:py-4 md:text-base"
            >
              Request a Quote
              <ArrowRight size={17} aria-hidden className="cta-arrow" />
            </a>
            <a
              href="#machines"
              className="py-3.5 text-[15px] text-ink underline-offset-4 transition-colors hover:text-amber hover:underline md:py-4 md:text-base"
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
