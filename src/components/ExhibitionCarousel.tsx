"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ExhibitionPhoto } from "@/lib/data";

/**
 * One year's stand photographs, as a single-image horizontal carousel.
 *
 * The track is an ordinary horizontally scrollable strip with CSS scroll
 * snapping, which is what makes this cheap and robust: touch swipe, trackpad
 * swipe, and the browser's own momentum and snapping are native behaviour and
 * cost nothing. Only two things are added on top —
 *
 *   1. mouse drag, which the platform does not give a scroll container. A
 *      pointerdown from a mouse takes pointer capture and maps horizontal
 *      movement onto scrollLeft. Snapping is switched off for the duration,
 *      because a mandatory snap fights a scrollLeft that is being written
 *      every pointermove, and is switched back on and re-snapped on release.
 *   2. previous / next buttons, so the carousel is operable by keyboard and
 *      is not a hover-only or gesture-only affordance.
 *
 * The index is never stored as the source of truth for position — it is read
 * back out of scrollLeft, so the counter always agrees with what is on screen
 * no matter which of the four input routes moved it.
 *
 * overflow-x lives entirely inside this element and `overscroll-x-contain`
 * stops a swipe that runs off the end from chaining to the page or to the
 * browser's back gesture. The page itself never gains horizontal scroll.
 *
 * The photographs are shown in their supplied colour. There is deliberately no
 * grayscale, desaturation or opacity treatment on them anywhere in this file.
 */
export default function ExhibitionCarousel({
  year,
  photos,
}: {
  year: string;
  photos: ExhibitionPhoto[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startScroll: 0, active: false });

  /** Read the live position back off the track. */
  const syncIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    setIndex(Math.max(0, Math.min(photos.length - 1, next)));
  }, [photos.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", syncIndex, { passive: true });
    return () => el.removeEventListener("scroll", syncIndex);
  }, [syncIndex]);

  /**
   * Move to a slide and take the index with it, rather than waiting to read it
   * back off a scroll event. Scroll events are frame-coupled — a background or
   * throttled tab can stop delivering them entirely — so a counter that only
   * ever learned its position from scrolling would sit and lie. The buttons and
   * the keyboard know where they are sending the track, so they say so; the
   * scroll listener stays on to cover the routes that have no such intent
   * (touch swipe, trackpad, drag momentum).
   */
  const goTo = useCallback(
    (to: number) => {
      const el = trackRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(photos.length - 1, to));
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: reduce ? "auto" : "smooth",
      });
      setIndex(clamped);
    },
    [photos.length]
  );

  const step = (delta: number) => {
    const to = Math.max(0, Math.min(photos.length - 1, index + delta));
    if (to !== index) goTo(to);
  };

  // ── Mouse drag ────────────────────────────────────────────────────────────
  // Touch and trackpad are left entirely to the platform; only a mouse needs
  // this, so anything that is not a mouse falls straight through.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      startX: e.clientX,
      startScroll: el.scrollLeft,
      active: true,
    };
    setDragging(true);
    // Capture can throw if the pointer is already gone by the time we ask for
    // it. The drag still works without it, so this is never worth a crash.
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* no capture; pointermove on the track still drives the drag */
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
    const el = trackRef.current;
    if (!el) return;
    try {
      if (el.hasPointerCapture(e.pointerId))
        el.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    // Snapping was off while the pointer was down; land on whichever slide is
    // nearest now rather than leaving the track parked between two.
    goTo(Math.round(el.scrollLeft / el.clientWidth));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const label = `${year} exhibition photographs`;

  return (
    <section aria-label={label}>
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="mono-label text-[11px] tracking-[0.15em] text-ink">
          {year}
        </h4>
        <p aria-hidden className="mono-label text-[11px] tracking-[0.12em] text-dim">
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </p>
      </div>

      <div
        ref={trackRef}
        role="group"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={`exh-track mt-2.5 flex w-full overflow-x-auto overscroll-x-contain border border-line bg-bg2/40 ${
          dragging ? "exh-track--dragging cursor-grabbing" : "cursor-grab"
        }`}
      >
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className="exh-slide relative aspect-[4/3] w-full shrink-0"
            aria-hidden={i !== index}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              draggable={false}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 100vw"
              className="select-none object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={index === 0}
          aria-label={`Previous ${year} image`}
          className="flex h-7 w-7 items-center justify-center border border-line text-dim transition-colors hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft size={14} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={index === photos.length - 1}
          aria-label={`Next ${year} image`}
          className="flex h-7 w-7 items-center justify-center border border-line text-dim transition-colors hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight size={14} aria-hidden />
        </button>
      </div>
    </section>
  );
}
