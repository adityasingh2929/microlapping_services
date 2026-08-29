"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * The page's story-scene system.
 *
 * Sections 03–09 are read as a sequence of visual scenes. A scene is not a
 * thing that fades in and out; it is a composition that arrives, holds the
 * viewport while it is being read, and then gives way to the next one. Three
 * depth planes carry that:
 *
 *   ENVIRONMENT — `[data-scene-env]`. A sticky, decorative, viewport-height
 *     layer sitting behind the copy. Because it is sticky it stays put while
 *     the scene is being read, which is what makes a scene feel as though it
 *     *occupies* the stage rather than sliding past it. Its inner
 *     `[data-scene-glow]` drifts very slowly against the page so the backdrop
 *     is not dead. Decorative only: the section's own background colour is a
 *     plain CSS class and is never touched, so nothing legible depends on this
 *     layer.
 *   STAGE — `[data-scene-stage]`. The whole composition: heading, body, lists,
 *     visual. One transform for the entire scene, so the parts of a scene can
 *     never drift apart from one another.
 *   PLANES — `[data-scene-plane]`. A scene's primary visual (figure, film,
 *     map), given a slightly faster rate than the page so it moves against the
 *     copy beside it. `visual` is the normal rate; `fore` is half again as
 *     strong. Planes are marked only where a section genuinely has one.
 *
 * ── Position, not history ──────────────────────────────────────────────────
 *
 * Every value is a pure function of where the scene's section sits in the
 * viewport *right now*:
 *
 *     section rect → enter / exit phase → translate, scale, opacity
 *
 * `enter` runs from the section's top touching the viewport bottom until it has
 * risen ENTER_SPAN of a viewport; `exit` runs as the section's bottom passes up
 * through the viewport. In between — the whole long middle of a tall section —
 * both are at rest and the scene sits at exactly its stylesheet state. There is
 * no tween, no "has entered" flag, nothing that remembers being passed.
 * Scrolling back up replays the identical relationship because the same scroll
 * position always computes the same numbers, and a scene returned to is always
 * fully readable.
 *
 * The section itself is never transformed, only its children, so the rect read
 * each frame is clean layout and can never feed back into itself.
 *
 * ── How it is driven ───────────────────────────────────────────────────────
 *
 * One gsap.ticker callback for the whole page — no ScrollTrigger per scene, and
 * none created here at all. It reads every rect, then writes every style, in
 * two separate passes, so a frame costs one layout flush rather than one per
 * element, and it returns immediately when neither scroll position nor viewport
 * has changed. ScrollTrigger's refresh event marks it dirty, which catches a
 * late-loading image or a disclosure panel opening underneath.
 *
 * Only transform and opacity are written, and both are dropped back to their
 * stylesheet values the moment a layer is at rest, so resting copy renders
 * uncomposited and crisp.
 *
 * Under `prefers-reduced-motion: reduce` no media branch matches, nothing is
 * ever written, and the stylesheet drops the sticky environment out of the
 * document — leaving plain, static, fully visible layout.
 */

type Tuning = {
  query: string;
  /** Stage: how far below its resting place a scene starts its entry, in px. */
  enterY: number;
  /** Stage: how far it has drifted up by the end of its exit, in px. */
  exitY: number;
  /** Stage: scale at full entry/exit. Deliberately close to 1 — no zooming. */
  scaleFloor: number;
  /** Stage: opacity at full entry/exit. Never a fade to nothing. */
  opacityFloor: number;
  /** Environment: glow travel across the whole scene, in px. */
  envDrift: number;
  /** Environment: how much of the decorative backdrop is given up at the edges. */
  envFade: number;
  /** Plane: speed relative to the page. 0.05 → the 1.05 plane. */
  planeRate: number;
  /** Plane: the most parallax a plane may ever accumulate, in px. */
  planeAmp: number;
};

/**
 * Desktop carries the effect. Touch sizes keep just enough to feel dimensional
 * — mobile in particular stays under 15px of scene travel, so a scene change
 * can never read as the page fighting a finger.
 */
const TUNING: Tuning[] = [
  {
    query: "(min-width: 1024px)",
    enterY: 44,
    exitY: -30,
    scaleFloor: 0.985,
    opacityFloor: 0.9,
    envDrift: 46,
    envFade: 0.4,
    planeRate: 0.05,
    planeAmp: 26,
  },
  {
    query: "(min-width: 640px) and (max-width: 1023.98px)",
    enterY: 26,
    exitY: -18,
    scaleFloor: 0.991,
    opacityFloor: 0.93,
    envDrift: 30,
    envFade: 0.32,
    planeRate: 0.035,
    planeAmp: 15,
  },
  {
    query: "(max-width: 639.98px)",
    enterY: 14,
    exitY: -9,
    scaleFloor: 0.996,
    opacityFloor: 0.96,
    envDrift: 16,
    envFade: 0.22,
    planeRate: 0.02,
    planeAmp: 7,
  },
];

/** Entry completes once the scene's top has risen this far up the viewport. */
const ENTER_SPAN = 0.55;
/** Exit begins as the scene's bottom passes this height, and ends near the top. */
const EXIT_START = 0.9;
const EXIT_SPAN = 0.8;
/** A `fore` plane travels half again as far as a `visual` one. */
const FORE_FACTOR = 1.5;
/** Below this, a layer is treated as resting and its inline styles are dropped. */
const REST = 0.05;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Smoothstep — no kink where a phase starts or finishes. */
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function StoryScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    for (const tuning of TUNING) {
      mm.add(`(prefers-reduced-motion: no-preference) and ${tuning.query}`, () => {
        const {
          enterY,
          exitY,
          scaleFloor,
          opacityFloor,
          envDrift,
          envFade,
          planeRate,
          planeAmp,
        } = tuning;

        const scenes = gsap.utils
          .toArray<HTMLElement>("[data-scene]")
          .map((section) => {
            const planes = Array.from(
              section.querySelectorAll<HTMLElement>("[data-scene-plane]")
            );
            return {
              section,
              env: section.querySelector<HTMLElement>("[data-scene-env]"),
              glow: section.querySelector<HTMLElement>("[data-scene-glow]"),
              stage: section.querySelector<HTMLElement>("[data-scene-stage]"),
              planes,
              /** Doubles as the record of what is written on each plane. */
              planeOffset: new Float64Array(planes.length),
              factor: planes.map((el) =>
                el.dataset.scenePlane === "fore" ? FORE_FACTOR : 1
              ),
              // Filled in the read pass, applied in the write pass.
              stageY: 0,
              stageScale: 1,
              stageOpacity: 1,
              envY: 0,
              envOpacity: 1,
            };
          })
          .filter((scene) => scene.stage !== null);

        if (scenes.length === 0) return;

        let lastScroll = -1;
        let lastHeight = -1;
        let dirty = true;
        const invalidate = () => {
          dirty = true;
        };

        const frame = () => {
          const scroll = window.scrollY;
          const height = window.innerHeight;
          if (!dirty && scroll === lastScroll && height === lastHeight) return;
          lastScroll = scroll;
          lastHeight = height;
          dirty = false;
          const centre = height / 2;

          // ── Read ────────────────────────────────────────────────────────
          for (const scene of scenes) {
            const rect = scene.section.getBoundingClientRect();

            // Where the scene is in its arrival, and in its departure. Both are
            // read straight off the untransformed section rect.
            const enter = smooth(
              clamp01((height - rect.top) / (height * ENTER_SPAN))
            );
            const exit = smooth(
              clamp01((EXIT_START * height - rect.bottom) / (height * EXIT_SPAN))
            );
            // How far the scene is from holding the stage, either side of rest.
            const away = Math.min(1 - enter + exit, 1);

            scene.stageY = (1 - enter) * enterY + exit * exitY;
            scene.stageScale = 1 - (1 - scaleFloor) * away;
            scene.stageOpacity = 1 - (1 - opacityFloor) * away;

            if (scene.env) {
              // One monotonic pass of the scene through the viewport, so the
              // backdrop drifts once from end to end rather than reacting to
              // the entry and exit phases separately.
              const passed = clamp01(
                (height - rect.top) / (height + rect.height)
              );
              scene.envY = -envDrift * passed;
              scene.envOpacity = 1 - envFade * away;
            }

            for (let i = 0; i < scene.planes.length; i++) {
              const plane = scene.planes[i].getBoundingClientRect();
              // The measured rect already carries the offset written last
              // frame; taking it back off measures where the plane belongs, so
              // the result is an exact function of scroll position rather than
              // one that settles over a frame or two of feedback.
              const settled = scene.planeOffset[i];
              const travelled =
                centre - (plane.top + plane.bottom) / 2 + settled;
              const factor = scene.factor[i];
              const amp = planeAmp * factor;
              // Constant-rate parallax near the centre, easing onto a hard
              // ceiling further out so a tall plane never drifts absurdly far.
              scene.planeOffset[i] =
                -amp * Math.tanh((planeRate * factor * travelled) / amp);
            }
          }

          // ── Write ───────────────────────────────────────────────────────
          for (const scene of scenes) {
            const stage = scene.stage;
            if (stage) {
              const y = scene.stageY;
              const scale = scene.stageScale;
              stage.style.transform =
                Math.abs(y) < REST && 1 - scale < 0.0005
                  ? ""
                  : `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(
                      4
                    )})`;
              stage.style.opacity =
                scene.stageOpacity > 0.999 ? "" : scene.stageOpacity.toFixed(3);
            }

            if (scene.env) {
              scene.env.style.opacity =
                scene.envOpacity > 0.999 ? "" : scene.envOpacity.toFixed(3);
            }
            if (scene.glow) {
              scene.glow.style.transform =
                Math.abs(scene.envY) < REST
                  ? ""
                  : `translate3d(0, ${scene.envY.toFixed(2)}px, 0)`;
            }

            for (let i = 0; i < scene.planes.length; i++) {
              const offset = scene.planeOffset[i];
              scene.planes[i].style.transform =
                Math.abs(offset) < REST
                  ? ""
                  : `translate3d(0, ${offset.toFixed(2)}px, 0)`;
            }
          }
        };

        gsap.ticker.add(frame);
        ScrollTrigger.addEventListener("refresh", invalidate);
        frame();

        return () => {
          gsap.ticker.remove(frame);
          ScrollTrigger.removeEventListener("refresh", invalidate);
          for (const scene of scenes) {
            const layers = [scene.stage, scene.env, scene.glow, ...scene.planes];
            for (const el of layers) {
              if (!el) continue;
              el.style.transform = "";
              el.style.opacity = "";
            }
          }
        };
      });
    }

    return () => mm.revert();
  }, []);

  return null;
}
