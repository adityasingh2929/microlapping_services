"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { Observer } from "gsap/Observer";
import {
  holdPresentationScroll,
  scrollPresentationTo,
  setPresentationScroll,
} from "./SmoothScroll";
import "./story-scroll.css";

const INTERACTIVE_TARGETS =
  'a,button,input,textarea,select,summary,dialog,[contenteditable],model-viewer,canvas,iframe,[data-story-ignore],[role="slider"]';
const QUIET_PERIOD = 650;
const TOUCH_SWIPE_THRESHOLD = 52;

type ScrollSnapshot = {
  element: HTMLElement;
  scrollTop: number;
  canScrollUp: boolean;
  canScrollDown: boolean;
};

type TouchStart = {
  x: number;
  y: number;
  target: EventTarget | null;
  panelIndex: number;
  scrollables: ScrollSnapshot[];
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getTouchPoint(event: Event, ending: boolean) {
  const touchEvent = event as TouchEvent;
  const touch = ending
    ? touchEvent.changedTouches?.[0] ?? touchEvent.touches?.[0]
    : touchEvent.touches?.[0] ?? touchEvent.changedTouches?.[0];

  if (touch) return { x: touch.clientX, y: touch.clientY };

  const pointerEvent = event as PointerEvent;
  if (Number.isFinite(pointerEvent.clientX) && Number.isFinite(pointerEvent.clientY)) {
    return { x: pointerEvent.clientX, y: pointerEvent.clientY };
  }

  return null;
}

function getScrollableAncestors(target: EventTarget | null, panel: HTMLElement) {
  const result: ScrollSnapshot[] = [];
  const targetElement = target instanceof Element ? target : null;
  if (targetElement && !panel.contains(targetElement)) return result;

  let node: HTMLElement | null = targetElement instanceof HTMLElement
    ? targetElement
    : targetElement?.parentElement ?? panel;

  while (node instanceof HTMLElement && panel.contains(node)) {
    const style = getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") &&
      node.scrollHeight > node.clientHeight + 2;

    if (isScrollable) {
      const max = Math.max(0, node.scrollHeight - node.clientHeight);
      result.push({
        element: node,
        scrollTop: node.scrollTop,
        canScrollUp: node.scrollTop > 2,
        canScrollDown: max - node.scrollTop > 2,
      });
    }

    if (node === panel) break;
    node = node.parentElement;
  }

  return result;
}

function canScrollInDirection(scrollables: ScrollSnapshot[], direction: number) {
  return scrollables.some(item => direction > 0 ? item.canScrollDown : item.canScrollUp);
}

function hasMovedSinceTouchStart(scrollables: ScrollSnapshot[]) {
  return scrollables.some(item => Math.abs(item.element.scrollTop - item.scrollTop) > 2);
}

/**
 * Three pinned story screens. The outer deck is three viewport-heights tall;
 * the inner stage stays sticky while the document scroll position represents
 * screens 1, 2 and 3. This also makes the native browser scrollbar meaningful.
 */
export default function StoryScroll({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const motion = useRef(true);
  const motionPreference = useRef<"on" | "off" | null>(null);
  const [animated, setAnimated] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(Observer);

    const hostElement = root.current;
    const stageElement = stage.current;
    if (!hostElement || !stageElement) return;
    const host: HTMLDivElement = hostElement;

    const panels = Array.from(stageElement.querySelectorAll<HTMLElement>(":scope > section"));
    if (panels.length !== 3) {
      host.dataset.storyError = `Expected 3 direct section panels; found ${panels.length}`;
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let savedMotion: string | null = null;
    try {
      savedMotion = localStorage.getItem("amardeep-story-motion");
    } catch {
      // Storage is optional.
    }

    motionPreference.current = savedMotion === "on" || savedMotion === "off" ? savedMotion : null;
    motion.current = !media.matches && (motionPreference.current === null || motionPreference.current === "on");
    setAnimated(motion.current);

    const originalPanelState = panels.map(panel => ({
      style: panel.getAttribute("style"),
      inert: panel.inert,
      ariaHidden: panel.getAttribute("aria-hidden"),
    }));

    let active = 0;
    let busy = false;
    let consumed = false;
    let gestureMode: "none" | "content" | "transition" | "protected" | "touch" | "keyboard" = "none";
    let timeline: gsap.core.Timeline | undefined;
    let resumeLenis: (() => void) | undefined;
    let quietTimer: ReturnType<typeof setTimeout> | undefined;
    let lastInputAt = 0;
    let lastQuietDuration = QUIET_PERIOD;
    let resizeFrame = 0;
    let touchStart: TouchStart | null = null;
    const heldKeys = new Set<string>();

    const viewportHeight = () => stageElement.getBoundingClientRect().height || window.innerHeight;
    const deckTop = () => host.getBoundingClientRect().top + window.scrollY;
    const pinned = () => {
      const rect = host.getBoundingClientRect();
      return rect.top <= 1 && rect.bottom >= viewportHeight() - 1;
    };
    const currentProgress = () => (window.scrollY - deckTop()) / Math.max(1, viewportHeight());
    const protectedTarget = (target: EventTarget | null) =>
      target instanceof Element && !!target.closest(INTERACTIVE_TARGETS);

    function updateMetadata() {
      host.dataset.storyIndex = String(active);
      host.dataset.storyActive = panels[active].id || String(active + 1);
    }

    function settle() {
      panels.forEach((panel, index) => {
        gsap.set(panel, {
          yPercent: 0,
          opacity: index === active ? 1 : 0,
          visibility: index === active ? "visible" : "hidden",
        });
        panel.inert = index !== active;
        panel.setAttribute("aria-hidden", String(index !== active));
      });

      updateMetadata();
      host.dataset.storyPhase = "idle";
      delete document.documentElement.dataset.storyTransition;
      busy = false;
      resumeLenis?.();
      resumeLenis = undefined;
    }

    function scheduleQuietUnlock() {
      clearTimeout(quietTimer);
      const remaining = Math.max(0, lastQuietDuration - (Date.now() - lastInputAt));
      quietTimer = setTimeout(() => {
        if (!busy) {
          consumed = false;
          gestureMode = "none";
        }
      }, remaining);
    }

    function noteInput(duration = QUIET_PERIOD) {
      lastInputAt = Date.now();
      lastQuietDuration = duration;
      scheduleQuietUnlock();
    }

    function setDeckPosition(index: number) {
      const top = deckTop() + clamp(index, 0, panels.length - 1) * viewportHeight();
      setPresentationScroll(top);
    }

    function cancelTransition() {
      timeline?.kill();
      timeline = undefined;
      settle();
    }

    function go(nextIndex: number) {
      if (busy || nextIndex === active || nextIndex < 0 || nextIndex >= panels.length) return;

      const from = panels[active];
      const to = panels[nextIndex];
      const direction = Math.sign(nextIndex - active);

      active = nextIndex;
      to.scrollTop = direction > 0 ? 0 : to.scrollHeight;
      updateMetadata();

      if (!pinned()) {
        setDeckPosition(active);
        settle();
        return;
      }

      if (!motion.current) {
        setDeckPosition(active);
        settle();
        return;
      }

      busy = true;
      resumeLenis = holdPresentationScroll();
      setDeckPosition(active);
      document.documentElement.dataset.storyTransition = "true";
      host.dataset.storyPhase = "animating";
      from.inert = true;
      to.inert = true;

      gsap.set(to, { visibility: "visible", yPercent: direction * 100, opacity: 0 });
      timeline = gsap.timeline({
        defaults: { duration: 1, ease: "power2.inOut" },
        onComplete: () => {
          timeline = undefined;
          settle();
          scheduleQuietUnlock();
        },
      })
        .to(from, { yPercent: -direction * 100, opacity: 0 }, 0)
        .to(to, { yPercent: 0, opacity: 1 }, 0);
    }

    function selectFromScrollbar(nextIndex: number) {
      if (nextIndex === active) return;
      const direction = Math.sign(nextIndex - active);
      timeline?.kill();
      timeline = undefined;
      active = nextIndex;
      panels[active].scrollTop = direction > 0 ? 0 : panels[active].scrollHeight;
      settle();
    }

    function syncFromDocumentScroll() {
      if (!pinned()) {
        // A manual scrollbar drag can leave the pinned range mid-transition.
        if (busy) cancelTransition();
        return;
      }

      const progress = currentProgress();
      if (progress < -0.02 || progress > panels.length - 1 + 0.02) return;

      const nextIndex = clamp(Math.round(progress), 0, panels.length - 1);
      if (busy) {
        // A real scrollbar drag can take control even while a transition is running.
        if (Math.abs(progress - active) > 0.45) selectFromScrollbar(nextIndex);
        return;
      }

      selectFromScrollbar(nextIndex);
    }

    function scrollablesFor(target: EventTarget | null, panel = panels[active]) {
      return getScrollableAncestors(target, panel);
    }

    function onWheel(event: WheelEvent) {
      if (!pinned() || event.defaultPrevented) return;
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportHeight() : 1);
      if (Math.abs(delta) < 2) return;
      const direction = Math.sign(delta);
      const panel = panels[active];
      const scrollables = scrollablesFor(event.target, panel);
      const canScroll = canScrollInDirection(scrollables, direction);
      const isProtected = protectedTarget(event.target);

      if (busy || (consumed && gestureMode !== "content")) {
        event.preventDefault();
        noteInput();
        return;
      }

      if (consumed && gestureMode === "content") {
        if (canScroll) {
          noteInput();
          return;
        }
        event.preventDefault();
        noteInput();
        return;
      }

      if (isProtected) {
        if (canScroll) {
          consumed = true;
          gestureMode = "content";
          noteInput();
          return;
        }
        consumed = true;
        gestureMode = "protected";
        event.preventDefault();
        noteInput();
        return;
      }

      if (canScroll) {
        // Keep native scrolling inside the current panel. Its overscroll boundary
        // prevents the browser from chaining this same gesture to the document.
        consumed = true;
        gestureMode = "content";
        noteInput();
        return;
      }

      // At the final panel, let Lenis resume ordinary document scrolling.
      if (direction > 0 && active === panels.length - 1) return;

      event.preventDefault();
      consumed = true;
      gestureMode = "transition";
      noteInput();

      if (direction < 0 && active === 0) {
        setDeckPosition(0);
        return;
      }

      go(active + direction);
    }

    function onTouchPress(event: Event) {
      if (!pinned()) {
        touchStart = null;
        return;
      }

      const touchEvent = event as TouchEvent;
      if (touchEvent.touches && touchEvent.touches.length > 1) {
        touchStart = null;
        return;
      }

      const point = getTouchPoint(event, false);
      if (!point) return;

      const panel = panels[active];
      touchStart = {
        ...point,
        target: event.target,
        panelIndex: active,
        scrollables: scrollablesFor(event.target, panel),
      };
    }

    function onTouchRelease(event: Event) {
      const start = touchStart;
      touchStart = null;
      if (!start || busy || consumed || start.panelIndex !== active || !pinned()) return;

      const point = getTouchPoint(event, true);
      if (!point) return;

      const deltaY = start.y - point.y;
      const deltaX = start.x - point.x;
      if (Math.abs(deltaY) < TOUCH_SWIPE_THRESHOLD || Math.abs(deltaY) <= Math.abs(deltaX) * 1.2) return;
      if (protectedTarget(start.target)) return;

      const direction = Math.sign(deltaY);
      if (hasMovedSinceTouchStart(start.scrollables) || canScrollInDirection(start.scrollables, direction)) return;

      consumed = true;
      gestureMode = "touch";
      noteInput(320);

      if (direction > 0 && active === panels.length - 1) {
        scrollPresentationTo(deckTop() + host.offsetHeight);
        return;
      }
      if (direction < 0 && active === 0) return;

      go(active + direction);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (!pinned() || protectedTarget(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;

      const direction = ["ArrowDown", "PageDown", " "].includes(event.key)
        ? (event.shiftKey ? -1 : 1)
        : ["ArrowUp", "PageUp"].includes(event.key)
          ? -1
          : 0;
      if (!direction) {
        if (event.key === "Escape" && busy) cancelTransition();
        return;
      }

      event.preventDefault();
      if (heldKeys.has(event.key) || busy) return;
      heldKeys.add(event.key);

      const panel = panels[active];
      const scrollables = scrollablesFor(document.activeElement, panel);
      const panelFallback = scrollablesFor(panel, panel);
      const scrollable = [...scrollables, ...panelFallback].find(item => direction > 0 ? item.canScrollDown : item.canScrollUp);
      if (scrollable) {
        const element = scrollable.element;
        element.scrollTop = clamp(
          element.scrollTop + direction * element.clientHeight * 0.8,
          0,
          element.scrollHeight - element.clientHeight,
        );
        return;
      }

      consumed = true;
      gestureMode = "keyboard";
      noteInput(260);
      if (direction > 0 && active === panels.length - 1) {
        scrollPresentationTo(deckTop() + host.offsetHeight);
      } else if (direction < 0 && active === 0) {
        setDeckPosition(0);
      } else {
        go(active + direction);
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      heldKeys.delete(event.key);
    }

    function onAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || !link.hash) return;

      const targetIndex = panels.findIndex(panel => `#${panel.id}` === link.hash);
      if (targetIndex < 0) return;

      event.preventDefault();
      event.stopPropagation();
      history.replaceState(null, "", link.hash);

      if (pinned() && Math.abs(targetIndex - active) === 1) {
        consumed = true;
        gestureMode = "transition";
        noteInput();
        go(targetIndex);
      } else {
        timeline?.kill();
        timeline = undefined;
        active = targetIndex;
        panels[active].scrollTop = 0;
        setDeckPosition(active);
        settle();
      }
    }

    function onHashChange() {
      const targetIndex = panels.findIndex(panel => `#${panel.id}` === window.location.hash);
      if (targetIndex < 0) return;

      timeline?.kill();
      timeline = undefined;
      active = targetIndex;
      panels[active].scrollTop = 0;
      setDeckPosition(active);
      settle();
    }

    function onResize() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (busy) cancelTransition();
        if (pinned()) setDeckPosition(active);
      });
    }

    function onPreferenceChange() {
      motion.current = !media.matches && (motionPreference.current === null || motionPreference.current === "on");
      setAnimated(motion.current);
      if (busy) cancelTransition();
    }

    host.dataset.storyReady = "true";
    host.dataset.storyController = "pinned-stage-v3";

    const initialHashIndex = panels.findIndex(panel => `#${panel.id}` === window.location.hash);
    if (initialHashIndex >= 0) {
      active = initialHashIndex;
      setDeckPosition(active);
    } else {
      const progress = currentProgress();
      if (progress >= -0.02 && progress <= panels.length - 1 + 0.02) {
        active = clamp(Math.round(progress), 0, panels.length - 1);
      }
    }
    settle();

    const touchObserver = Observer.create({
      id: "amardeep-story-touch",
      target: window,
      type: "touch",
      preventDefault: false,
      debounce: false,
      onPress: self => onTouchPress(self.event),
      onRelease: self => onTouchRelease(self.event),
    });

    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    window.addEventListener("scroll", syncFromDocumentScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    document.addEventListener("click", onAnchorClick, true);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    window.addEventListener("amardeep:quote-machine", cancelTransition);
    media.addEventListener("change", onPreferenceChange);

    return () => {
      touchObserver.kill();
      timeline?.kill();
      resumeLenis?.();
      clearTimeout(quietTimer);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("scroll", syncFromDocumentScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("click", onAnchorClick, true);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("amardeep:quote-machine", cancelTransition);
      media.removeEventListener("change", onPreferenceChange);

      panels.forEach((panel, index) => {
        panel.inert = originalPanelState[index].inert;
        if (originalPanelState[index].ariaHidden === null) panel.removeAttribute("aria-hidden");
        else panel.setAttribute("aria-hidden", originalPanelState[index].ariaHidden!);
        if (originalPanelState[index].style === null) panel.removeAttribute("style");
        else panel.setAttribute("style", originalPanelState[index].style!);
      });

      delete host.dataset.storyReady;
      delete host.dataset.storyController;
      delete host.dataset.storyIndex;
      delete host.dataset.storyActive;
      delete host.dataset.storyPhase;
      delete host.dataset.storyError;
      delete document.documentElement.dataset.storyTransition;
    };
  }, []);

  return (
    <div ref={root} className="story-deck" data-story-layout="pinned">
      <div ref={stage} className="story-deck__stage">
        {children}
        <button
          type="button"
          className="story-motion"
          aria-pressed={animated}
          onClick={() => {
            motion.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !motion.current;
            motionPreference.current = motion.current ? "on" : "off";
            setAnimated(motion.current);
            try {
              localStorage.setItem("amardeep-story-motion", motionPreference.current);
            } catch {
              // The preference is optional.
            }
          }}
        >
          {animated ? "Reduce motion" : "Enable story animations"}
        </button>
      </div>
    </div>
  );
}
