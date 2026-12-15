import { useLayoutEffect, useRef } from "react";
import { reducedMotion, subscribeMotion } from "./motion";
import { gsap } from "@/lib/gsap";

type Point = { code: string; x: number; y: number };

function routeCurve(origin: Point, end: Point) {
  const dx = end.x - origin.x;
  const dy = end.y - origin.y;
  const bend = dx < 0 ? 0.2 : -0.2;
  const cx = origin.x + dx / 2 - dy * bend;
  const cy = origin.y + dy / 2 + dx * bend;
  return `M ${origin.x} ${origin.y} Q ${cx} ${cy} ${end.x} ${end.y}`;
}

export default function ExportRoutes({ points, originCode }: {
  points: Point[];
  originCode: string;
}) {
  const layer = useRef<SVGGElement>(null);
  const origin = points.find((point) => point.code === originCode);

  useLayoutEffect(() => {
    const group = layer.current;
    const svg = group?.ownerSVGElement;
    if (!group || !svg || !origin) return;

    const context = gsap.context(() => {
      const markers = new Map(Array.from(svg.querySelectorAll<SVGGElement>("[data-marker]"),
        (marker) => [marker.dataset.marker, marker] as const));
      const routes = group.querySelectorAll<SVGPathElement>("[data-destination]");
      const timeline = gsap.timeline({ paused: true });
      const drawDuration = 1.45;
      // Keep marker hit targets available throughout the route animation.

      const reveal = (code: string, time: number) => {
        const marker = markers.get(code);
        const dot = marker?.querySelector(".map-marker-dot");
        if (dot) timeline.fromTo(dot, { opacity: 0.35 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, time);
      };
      reveal(origin.code, 0);
      timeline.fromTo(group.querySelector("circle"),
        { attr: { r: 3 }, opacity: 0.55 },
        { attr: { r: 7 }, opacity: 0, duration: 0.65, ease: "power1.out" }, 0.12);

      routes.forEach((route, index) => {
        const start = 0.5 + Math.floor(index / 3) * 0.55 + (index % 3) * 0.12;
        const tip = route.nextElementSibling;
        timeline.fromTo(route, { attr: { "stroke-dashoffset": 1 } }, {
          attr: { "stroke-dashoffset": 0 }, duration: drawDuration, ease: "sine.inOut",
        }, start);
        // A short, brighter segment follows the advancing end of the same curve.
        timeline.fromTo(tip, { attr: { "stroke-dashoffset": 0.075 }, opacity: 0 }, {
          attr: { "stroke-dashoffset": -0.925 }, opacity: 1,
          duration: drawDuration, ease: "sine.inOut",
        }, start);
        timeline.to(tip, { opacity: 0, duration: 0.18 }, start + drawDuration);
        reveal(route.dataset.destination!, start + drawDuration);
      });

      let playing = false;
      function syncMotion() {
        if (reducedMotion()) timeline.progress(1).pause();
        else if (playing) timeline.restart();
        else timeline.pause(0);
      }
      syncMotion();
      const unsubscribe = subscribeMotion(syncMotion);
      const observer = new IntersectionObserver(([entry]) => {
        if (!playing && entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          playing = true;
          syncMotion();
        } else if (playing && !entry.isIntersecting) {
          playing = false;
          syncMotion();
        }
      }, { threshold: [0, 0.25] });
      observer.observe(svg);
      return () => { observer.disconnect(); unsubscribe(); };
    });
    return () => context.revert();
  }, [origin, points]);

  if (!origin) return null;
  return (
    <g ref={layer} aria-hidden="true" pointerEvents="none" fill="none" stroke="currentColor" className="text-amber">
      {points.filter((point) => point.code !== originCode).map((point) => {
        const curve = routeCurve(origin, point);
        return (
          <g key={point.code}>
            <path data-destination={point.code} d={curve} pathLength="1"
              strokeDasharray="1 1" strokeDashoffset="1"
              strokeWidth="0.65" strokeOpacity="0.55" />
            <path d={curve} pathLength="1" strokeDasharray="0.075 2" strokeDashoffset="0.075"
              strokeWidth="1" opacity="0" />
          </g>
        );
      })}
      <circle cx={origin.x} cy={origin.y} r="3" strokeWidth="0.55" opacity="0" />
    </g>
  );
}
