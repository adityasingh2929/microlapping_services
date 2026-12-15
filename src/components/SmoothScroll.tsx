"use client";

import { useEffect, useRef } from "react";
import { observeScrollReveals } from "./scrollReveals";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(observeScrollReveals, []);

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

      quote.scrollIntoView({ behavior: "instant" });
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
