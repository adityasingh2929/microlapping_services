"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "@/lib/gsap";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    // Keep every in-page journey on the same easing curve. Native anchor jumps
    // fight Lenis and can make the pinned range feel abrupt.
    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
      }
      const target = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = target?.getAttribute("href");
      if (!href || href === "#") return;
      const destination = document.querySelector(href);
      if (!(destination instanceof HTMLElement)) return;

      event.preventDefault();
      history.replaceState(null, "", href);
      lenis.scrollTo(destination, { duration: 1.05, offset: 0 });
    };

    document.addEventListener("click", onAnchorClick);
    const onQuoteMachine = () => {
      const quote = document.querySelector("#quote");
      if (quote instanceof HTMLElement) lenis.scrollTo(quote, { duration: 1.05, offset: 0 });
    };
    window.addEventListener("amardeep:quote-machine", onQuoteMachine);
    const progressTween = gsap.to(progress.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0.7,
      },
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("amardeep:quote-machine", onQuoteMachine);
      progressTween.scrollTrigger?.kill();
      progressTween.kill();
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden>
        <span ref={progress} />
      </div>
      {children}
    </>
  );
}
