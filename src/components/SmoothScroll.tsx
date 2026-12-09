"use client";

import { useEffect, useRef } from "react";

/**
 * Native document scrolling.
 *
 * This component deliberately does not create a Lenis instance, intercept
 * wheel/touch input, pin sections, or replace the browser scrollbar. The
 * browser owns all normal page scrolling. The small helpers remain exported
 * so the now-unmounted legacy StoryScroll component still type-checks if it
 * remains in the project.
 */
export function setPresentationScroll(top: number) {
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

export function holdPresentationScroll() {
  // Native page scrolling is never locked by the site-level scroll wrapper.
  return () => {};
}

export function scrollPresentationTo(top: number) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: reducedMotion ? "auto" : "smooth",
  });

  // Return an interruption handler for compatibility with the old controller.
  return () => window.scrollTo({ top: window.scrollY, behavior: "auto" });
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const documentHeight = document.documentElement.scrollHeight;
      const scrollableHeight = Math.max(0, documentHeight - window.innerHeight);
      const fraction = scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;

      if (progress.current) {
        progress.current.style.transform = `scaleX(${fraction})`;
      }
    };

    const scrollToQuote = () => {
      const quote = document.querySelector<HTMLElement>("#quote");
      if (!quote) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      quote.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("amardeep:quote-machine", scrollToQuote);

    // Keep the progress indicator accurate as images and content finish loading.
    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(document.body);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("amardeep:quote-machine", scrollToQuote);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progress} />
      </div>
      {children}
    </>
  );
}
