"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { reducedMotion } from "./motion";
import { PRODUCT_TRANSITION as motion } from "./productTransition";
import "./detail-panel.css";

export function DetailPanel({ origin, dismiss, children, documentView = false }: {
  origin: HTMLElement;
  dismiss: () => void;
  children: ReactNode;
  documentView?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reverse = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    const modal = dialog.current!;
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    const section = origin.closest<HTMLElement>(".story-scene__stage")!;
    const anchor = documentView ? origin.closest("li")! : origin;
    const source = anchor.querySelector("img");
    const target = modal.querySelector<HTMLElement>(".paper");
    const surface = modal.querySelector<HTMLElement>(".detail-surface")!;
    const box = modal.querySelector<HTMLElement>(".detail-box")!;
    const quiet = reducedMotion();
    if (innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    modal.showModal();
    const control = modal.querySelector<HTMLButtonElement>(".panel-close")!;
    control.focus({ preventScroll: true });

    // Keep the paper independent from the expanding surface, as in machine detail.
    const state = { page: 0, journey: 0, lift: 0 };
    function delta(from: Element, to: Element) {
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      return { x: a.left-b.left+(a.width-b.width)/2, y: a.top-b.top+(a.height-b.height)/2,
        sx: a.width/b.width, sy: a.height/b.height };
    }
    let page = delta(anchor, box);
    let paper = source && target ? delta(source, target) : null;
    function render() {
      const p = 1-state.page, t = 1-state.journey;
      surface.style.transform = `translate(${page.x*p}px,${page.y*p}px) scale(${1+(page.sx-1)*p},${1+(page.sy-1)*p})`;
      surface.style.borderRadius = motion.radius*p+"px";
      if (target && paper) {
        const scale = (1+(paper.sx-1)*t)*(1+(motion.liftScale-1)*state.lift*t);
        target.style.transform = `translate(${paper.x*t}px,${paper.y*t}px) scale(${scale})`;
      }
    }
    const timeline = gsap.timeline({ paused: true, onReverseComplete: dismiss });
    const context = gsap.context(() => {
      if (quiet) {
        modal.style.setProperty("--shade", "1");
        timeline.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: motion.reduced });
        return;
      }
      if (source) gsap.set(source, { visibility: "hidden" });
      const bounds = section.getBoundingClientRect();
      gsap.set(section, { transformOrigin: `50% ${innerHeight/2-bounds.top}px` });
      timeline.eventCallback("onUpdate", render);
      render();
      timeline.to(section, { scale: motion.backgroundScale, duration: motion.recede, ease: "power1.inOut" }, 0)
        .to(modal, { "--shade": 1, duration: motion.recede, ease: "power1.inOut" }, 0)
        .to(state, { lift: 1, duration: motion.lift, ease: "power2.out" }, 0)
        .fromTo(surface, { opacity: 0 }, { opacity: 1, duration: motion.surfaceFade }, 0)
        .to(state, { page: 1, duration: motion.expansion, ease: motion.pageEase }, motion.pageStart)
        .to(state, { journey: 1, duration: motion.travel, ease: motion.ease }, motion.travelStart);
      const rows = modal.querySelectorAll("[data-detail]");
      timeline.fromTo(rows, { opacity: 0, y: 16 }, { opacity: 1, y: 0, ease: "power3.out",
        duration: motion.textDuration, stagger: Math.min(motion.stagger,
          (motion.open-motion.revealStart-motion.textDuration)/Math.max(1,rows.length-1)) }, motion.revealStart)
        .fromTo(control, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: motion.actionDuration }, motion.open-motion.actionDuration);
    });
    const desk = modal.querySelector<HTMLElement>(".paper-window");
    const settle = () => {
      if (desk) desk.style.overflow = "auto";
      box.dataset.ready = "true";
    };
    timeline.eventCallback("onComplete", settle);
    timeline.play();
    reverse.current = () => {
      if (timeline.reversed()) return;
      if (!timeline.time()) return dismiss();
      box.scrollTop = 0;
      if (desk) {
        desk.style.overflow = "visible";
        desk.scrollTop = desk.scrollLeft = 0;
        target?.style.setProperty("--zoom", "1");
      }
      delete box.dataset.ready;
      timeline.timeScale(quiet ? 1 : motion.open/motion.close).reverse();
    };
    // Refresh endpoints after orientation changes while the panel is settled.
    const resize = () => {
      if (quiet || timeline.progress() !== 1) return;
      const transform = section.style.transform;
      section.style.transform = "none";
      page = delta(anchor, box);
      if (source && target) {
        const zoom = target.style.getPropertyValue("--zoom");
        target.style.setProperty("--zoom", "1");
        paper = delta(source, target);
        target.style.setProperty("--zoom", zoom);
      }
      section.style.transform = transform;
    };
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      timeline.kill();
      context.revert();
      modal.close();
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
      origin.focus({ preventScroll: true });
    };
  }, [origin, dismiss, documentView]);

  return (
    <dialog ref={dialog} className="detail-panel" aria-labelledby="detail-heading"
      onCancel={event => { event.preventDefault(); reverse.current(); }}
      onClick={event => { if (event.target === event.currentTarget) reverse.current(); }}>
      <div className={documentView ? "detail-box document-view" : "detail-box"}>
        <div className="detail-surface" />
        <button className="panel-close" aria-label="Close" onClick={() => reverse.current()}><X size={21}/></button>
        {children}
      </div>
    </dialog>
  );
}

export function MoreLocations({ places, domestic = false }: {
  places: readonly { name: string }[]; domestic?: boolean;
}) {
  const [origin, setOrigin] = useState<HTMLButtonElement | null>(null);
  return (
    <li className="flex items-center border-b border-line">
      <button className="more-markets" aria-haspopup="dialog" onClick={e => setOrigin(e.currentTarget)}>
        And many more <ArrowUpRight size={16} aria-hidden/>
      </button>
      {origin && <DetailPanel origin={origin} dismiss={() => setOrigin(null)}>
        <div className="market-list">
          <p data-detail className="panel-label">{domestic ? "Domestic presence" : "Global presence"}</p>
          <h2 data-detail id="detail-heading">{domestic ? "Across India" : "International Markets"}</h2>
          <p data-detail>Explore more {domestic ? "cities" : "countries"} served by Amardeep Enterprise.</p>
          <ol>{places.map(({name}, i) => <li data-detail key={name}>
            <span aria-hidden>{String(i+1).padStart(2,"0")}</span>{name}
          </li>)}</ol>
        </div>
      </DetailPanel>}
    </li>
  );
}
