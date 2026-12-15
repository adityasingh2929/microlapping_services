"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Menu, X, Play, Pause } from "lucide-react";
import { motionQuery, reducedMotion, toggleMotion, subscribeMotion } from "./motion";
import NavMenus from "./NavMenus";
import MachinePresentation from "./MachinePresentation";
import HeroBackdrop from "./HeroBackdrop";

/**
 * Fixed, minimal three-part navigation. The full-viewport workshop backdrop is
 * clipped to the header, so foreground content disappears behind it while the
 * header itself remains visually unchanged throughout the page journey.
 */
const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Process", href: "#process" },
  { label: "Applications", href: "#applications" },
  { label: "Company", href: "#company" },
  { label: "Exhibitions", href: "#exhibitions" },
  { label: "Resources", href: "#resources" },
];

/** Full section index, exposed from the compact navigation menu on smaller screens. */
const QUICK_NAV_LINKS: { label: string; href: string }[] = [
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
  const showMotion = useSyncExternalStore(subscribeMotion, () => matchMedia(motionQuery).matches, () => false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => true);
  const motionLabel = reduced ? "Enable animations" : "Reduce motion";
  const brandNav = useRef<HTMLElement>(null);
  const quickNavToggle = useRef<HTMLButtonElement>(null);
  const [isQuickNavOpen, setIsQuickNavOpen] = useState(false);

  useEffect(() => {
    if (!isQuickNavOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsQuickNavOpen(false);
      quickNavToggle.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (brandNav.current?.contains(event.target as Node)) return;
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
    <>
      <header className="hero-nav">
        {/*
          This is the same full-viewport workshop artwork used by the page.
          The parent clips it to the header's bounds, creating an opaque visual
          mask over scrolling content without introducing a separate backdrop.
        */}
        <div className="nav-backdrop-clip" aria-hidden="true">
          <HeroBackdrop className="nav-backdrop" />
        </div>

        <nav
          ref={brandNav}
          aria-label="Brand and quick navigation"
          data-open={isQuickNavOpen}
          className="hero-nav__brand"
        >
          <a
            href="#home"
            aria-label="Amardeep Enterprise — home"
            className="nav-wordmark"
          >
            <Image
              src="/logos/amardeep-enterprise-removebg-preview.png"
              alt=""
              width={129}
              height={120}
              priority
              sizes="32px"
              className="nav-wordmark__logo"
            />
            <span className="nav-wordmark__text">AMARDEEP</span>
          </a>

          <button
            ref={quickNavToggle}
            type="button"
            aria-label={isQuickNavOpen ? "Close quick navigation" : "Open quick navigation"}
            aria-expanded={isQuickNavOpen}
            aria-controls="quick-navigation"
            onClick={() => setIsQuickNavOpen((open) => !open)}
            className="nav-toggle"
          >
            {isQuickNavOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>

          <div
            inert={!isQuickNavOpen}
            id="quick-navigation"
            data-open={isQuickNavOpen}
            className="quick-nav"
          >
            <p className="mono-label px-3 pb-2 pt-1 text-[10px] tracking-[0.16em] text-dim">
              QUICK NAVIGATION
            </p>
            <div data-lenis-prevent className="max-h-[min(70svh,26rem)] overflow-y-auto overscroll-contain">
              {isQuickNavOpen && <NavMenus mobile close={() => setIsQuickNavOpen(false)} />}
              {QUICK_NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setIsQuickNavOpen(false)}
                  className="quick-nav-item block px-3 py-3 text-sm"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <nav aria-label="Primary" className="hero-nav__primary">
          <ul>
            <NavMenus />
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hero-nav__right">
          {showMotion && (
            <button type="button" className="motion-toggle" aria-label={motionLabel} title={motionLabel}
              onClick={toggleMotion}>
              {reduced ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
              <span>{motionLabel}</span>
            </button>
          )}
          <div aria-label="Micro" className="micro-brand">
            <Image
              src="/logos/amardeep-enterprise-Micro-removebg-preview.png"
              alt="Micro"
              width={150}
              height={53}
              priority
              sizes="70px"
              className="micro-brand__logo"
            />
          </div>
        </div>
      </header>

      <section id="home" aria-label="Featured machines" className="hero-section">
        <MachinePresentation />
      </section>
    </>
  );
}
