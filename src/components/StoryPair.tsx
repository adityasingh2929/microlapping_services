"use client";

import { Children, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Observer } from "gsap/Observer";
import "./story-pair.css";

const DESKTOP_QUERY =
  "(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)";
const PROTECTED =
  'input,textarea,select,summary,dialog,[contenteditable],model-viewer,canvas,iframe,[data-story-ignore],[role="slider"]';

/**
 * Desktop-only two-screen storytelling prototype.
 * The browser scroll position is authoritative. ScrollTrigger pins the shared
 * stage and scrubs both foreground panels; Observer turns each wheel burst
 * into one fixed-duration movement between the two chapter positions.
 */
export default function StoryPair({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const panels = Children.toArray(children);

  useLayoutEffect(() => {
    const host = root.current;
    const stage = host?.querySelector<HTMLElement>(".story-pair__stage");
    if (!host || !stage || panels.length !== 2) return;

    const first = stage.querySelector<HTMLElement>(".story-pair__panel--precision");
    const second = stage.querySelector<HTMLElement>(".story-pair__panel--solution");
    if (!first || !second) return;

    gsap.registerPlugin(ScrollTrigger, Observer);

    const headerHeight = () =>
      document.querySelector<HTMLElement>(".hero-nav")?.getBoundingClientRect().height ?? 0;
    const scrollDistance = () => Math.max(1, window.innerHeight - headerHeight());
    const media = gsap.matchMedia();

    media.add(DESKTOP_QUERY, () => {
      let timeline: gsap.core.Timeline | undefined;
      let trigger: ScrollTrigger | undefined;
      let observer: Observer | undefined;
      let activeScrollTween: gsap.core.Tween | undefined;
      let scrollEndHandler: (() => void) | undefined;
      let anchorHandler: ((event: MouseEvent) => void) | undefined;
      let measureFrame = 0;
      let wheelQuietTimer: ReturnType<typeof window.setTimeout> | undefined;
      let wheelBurstKnown = false;
      let wheelBurstAllowed = false;
      let busy = false;
      let consumed = false;
      let gestureQuiet = true;

      // CSS enables the overlapping-panel layout only when the content fits.
      host.dataset.storyMode = "cinematic";

      const protectedTarget = (target: EventTarget | null) =>
        target instanceof Element &&
        (!!target.closest(PROTECTED) || !!document.querySelector("dialog[open]"));

      const syncAccessibility = (progress: number, direction = 1) => {
        const solutionIsCurrent = progress >= 0.5;
        // Put the incoming chapter above the outgoing chapter in either direction.
        gsap.set(first, { zIndex: direction < 0 ? 3 : 1 });
        gsap.set(second, { zIndex: direction < 0 ? 1 : 2 });
        first.inert = solutionIsCurrent;
        second.inert = !solutionIsCurrent;
        first.setAttribute("aria-hidden", String(solutionIsCurrent));
        second.setAttribute("aria-hidden", String(!solutionIsCurrent));
        host.dataset.storyActive = solutionIsCurrent ? "solution" : "precision";
        host.dataset.storyProgress = progress.toFixed(3);
        host.dataset.storyTransitioning = String(progress > 0.005 && progress < 0.995);
      };

      const finishGestureWhenQuiet = () => {
        if (!busy && gestureQuiet) consumed = false;
      };

      const isWithinStoryRange = () => {
        if (!trigger) return false;
        const y = window.scrollY;
        return y >= trigger.start - 2 && y <= trigger.end - 1;
      };

      const animateScrollTo = (targetY: number) => {
        if (activeScrollTween) activeScrollTween.kill();

        const position = { y: window.scrollY };
        if (Math.abs(position.y - targetY) < 1) {
          busy = false;
          finishGestureWhenQuiet();
          return;
        }

        busy = true;
        activeScrollTween = gsap.to(position, {
          y: targetY,
          duration: 1,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => {
            window.scrollTo({ top: position.y, behavior: "instant" });
            ScrollTrigger.update();
          },
          onComplete: () => {
            window.scrollTo({ top: targetY, behavior: "instant" });
            ScrollTrigger.update();
            activeScrollTween = undefined;
            busy = false;
            finishGestureWhenQuiet();
          },
          onInterrupt: () => {
            activeScrollTween = undefined;
            busy = false;
            finishGestureWhenQuiet();
          },
        });
      };

      // This listener runs before Observer. It decides whether the whole wheel
      // burst belongs to the pinned story and prevents the first event itself.
      const onNativeWheel = (event: WheelEvent) => {
        if (!wheelBurstKnown) {
          wheelBurstKnown = true;
          const inRange = isWithinStoryRange();
          const atBoundary = !!trigger && (
            (event.deltaY < 0 && trigger.progress <= 0.005) ||
            (event.deltaY > 0 && trigger.progress >= 0.995)
          );
          wheelBurstAllowed =
            inRange &&
            !atBoundary &&
            !event.ctrlKey &&
            Math.abs(event.deltaY) >= Math.abs(event.deltaX) &&
            !protectedTarget(event.target);
        }

        if (wheelBurstAllowed) event.preventDefault();

        window.clearTimeout(wheelQuietTimer);
        wheelQuietTimer = window.setTimeout(() => {
          wheelBurstKnown = false;
          wheelBurstAllowed = false;
          gestureQuiet = true;
          finishGestureWhenQuiet();
        }, 650);
      };

      // Register before Observer so the first event is classified and
      // preventDefault() is called before the browser applies native scrolling.
      window.addEventListener("wheel", onNativeWheel, { capture: true, passive: false });

      measureFrame = requestAnimationFrame(() => {
        const firstContent = first.querySelector<HTMLElement>("[data-scene-stage]");
        const secondContent = second.querySelector<HTMLElement>("[data-scene-stage]");
        const contentOverflows = [firstContent, secondContent].some(
          (content) => !!content && content.scrollHeight > content.clientHeight + 3,
        );

        if (contentOverflows) {
          delete host.dataset.storyMode;
          return;
        }

        gsap.set(first, { yPercent: 0, autoAlpha: 1 });
        gsap.set(second, { yPercent: 100, autoAlpha: 0 });
        syncAccessibility(0);

        timeline = gsap.timeline({
          scrollTrigger: {
            trigger: host,
            pin: stage,
            pinSpacing: true,
            start: () => `top top+=${headerHeight()}`,
            end: () => `+=${scrollDistance()}`,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => syncAccessibility(self.progress, self.direction),
            onRefresh: (self) => syncAccessibility(self.progress, self.direction),
          },
        });

        timeline
          .addLabel("precision", 0)
          .to(
            first,
            { yPercent: -100, autoAlpha: 0, duration: 1, ease: "none" },
            0,
          )
          .fromTo(
            second,
            { yPercent: 100, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 1, ease: "none" },
            0,
          )
          .addLabel("solution", 1);

        trigger = timeline.scrollTrigger;
        if (!trigger) return;

        observer = Observer.create({
          id: "amardeep-precision-solution",
          target: window,
          type: "wheel",
          preventDefault: false,
          capture: true,
          debounce: false,
          tolerance: 1,
          onChangeY: (self) => {
            if (!wheelBurstAllowed || !trigger || busy || consumed) return;

            const delta = self.deltaY;
            if (Math.abs(delta) < 1) return;

            const direction = Math.sign(delta);
            const progress = trigger.progress;
            const atStart = progress <= 0.005;
            const atEnd = progress >= 0.995;

            // Normal browser scrolling resumes at both boundaries.
            if ((direction < 0 && atStart) || (direction > 0 && atEnd)) return;

            consumed = true;
            gestureQuiet = false;
            animateScrollTo(direction > 0 ? trigger.end - 1 : trigger.start);
          },
          onStop: () => {
            gestureQuiet = true;
            finishGestureWhenQuiet();
          },
        });

        // The scrollbar remains native. ScrollTrigger follows it continuously;
        // once a manual drag ends, settle at the nearest chapter.
        scrollEndHandler = () => {
          if (!trigger || busy || !trigger.isActive) return;
          const progress = trigger.progress;
          if (progress <= 0.005 || progress >= 0.995) return;
          consumed = true;
          gestureQuiet = true;
          animateScrollTo(progress >= 0.5 ? trigger.end - 1 : trigger.start);
        };
        ScrollTrigger.addEventListener("scrollEnd", scrollEndHandler);

        // Anchors target the real scroll positions because the two panels share
        // a single pinned stage rather than separate document positions.
        anchorHandler = (event) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
            'a[href="#precision"], a[href="#solution"]',
          );
          if (!link || !trigger) return;

          event.preventDefault();
          const toSolution = link.getAttribute("href") === "#solution";
          history.replaceState(null, "", toSolution ? "#solution" : "#precision");
          window.scrollTo({
            top: toSolution ? trigger.end - 1 : trigger.start,
            behavior: "smooth",
          });
        };
        document.addEventListener("click", anchorHandler, true);

        ScrollTrigger.refresh();

        if (location.hash === "#solution") {
          requestAnimationFrame(() => {
            if (trigger) window.scrollTo({ top: trigger.end - 1, behavior: "instant" });
          });
        }
      });

      return () => {
        cancelAnimationFrame(measureFrame);
        window.clearTimeout(wheelQuietTimer);
        window.removeEventListener("wheel", onNativeWheel, true);
        observer?.kill();
        activeScrollTween?.kill();

        if (scrollEndHandler) {
          ScrollTrigger.removeEventListener("scrollEnd", scrollEndHandler);
        }
        if (anchorHandler) {
          document.removeEventListener("click", anchorHandler, true);
        }

        first.inert = false;
        second.inert = false;
        first.removeAttribute("aria-hidden");
        second.removeAttribute("aria-hidden");

        delete host.dataset.storyMode;
        delete host.dataset.storyActive;
        delete host.dataset.storyProgress;
        delete host.dataset.storyTransitioning;

        if (timeline) {
          timeline.scrollTrigger?.kill(true);
          timeline.kill();
        }
        gsap.set([first, second], { clearProps: "all" });
      };
    });

    return () => media.revert();
  }, [panels.length]);

  if (panels.length !== 2) {
    return <div className="story-pair">{children}</div>;
  }

  return (
    <div ref={root} className="story-pair" data-story-pair="precision-solution">
      <div className="story-pair__stage">
        <div className="story-pair__panel story-pair__panel--precision">
          {panels[0]}
        </div>
        <div className="story-pair__panel story-panel--solution">
          {panels[1]}
        </div>
      </div>
    </div>
  );
}
