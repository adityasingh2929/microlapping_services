"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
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
    const source = anchor.querySelector<HTMLImageElement>(".credential-mount img");
    const thumbnail = source?.getBoundingClientRect();
    const target = modal.querySelector<HTMLElement>(".paper");
    const surface = modal.querySelector<HTMLElement>(".detail-surface")!;
    const box = modal.querySelector<HTMLElement>(".detail-box")!;
    if (innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    modal.showModal();
    const control = modal.querySelector<HTMLButtonElement>(".panel-close")!;
    control.focus({ preventScroll: true });

    // Animate the loaded thumbnail above the scrollable reader until the paper lands.
    const preview = source?.cloneNode(false) as HTMLImageElement | undefined;
    if (preview) {
      preview.className = "paper-flight";
      preview.loading = "eager";
      preview.alt = "";
      modal.append(preview);
    }
    const state = { page: 0 };
    function delta(a: DOMRect, b: DOMRect) {
      return { x: a.left-b.left+(a.width-b.width)/2, y: a.top-b.top+(a.height-b.height)/2,
        sx: a.width/b.width, sy: a.height/b.height };
    }
    function positionPreview(from?: DOMRect) {
      if (!preview || !target || !from) return;
      const dest = target.getBoundingClientRect();
      const bounds = modal.getBoundingClientRect();
      Object.assign(preview.style, {
        left: dest.left - bounds.left + "px", top: dest.top - bounds.top + "px",
        width: dest.width + "px", height: dest.height + "px",
      });
      // Use the button if most of the thumbnail is outside the viewport.
      if (origin.matches(".view-paper") && (from.bottom < from.height/2 || from.top > innerHeight-from.height/2)) {
        const button = origin.getBoundingClientRect();
        const width = button.height * dest.width / dest.height;
        from = new DOMRect(button.left + (button.width-width)/2, button.top, width, button.height);
      }
      return delta(from, dest);
    }
    let page = delta(anchor.getBoundingClientRect(), box.getBoundingClientRect());
    let paper = positionPreview(thumbnail);
    function render() {
      const p = 1-state.page;
      surface.style.transform = `translate(${page.x*p}px,${page.y*p}px) scale(${1+(page.sx-1)*p},${1+(page.sy-1)*p})`;
      surface.style.borderRadius = motion.radius*p+"px";
      if (preview && paper) {
        preview.style.transform = `translate(${paper.x*p}px,${paper.y*p}px) scale(${1+(paper.sx-1)*p},${1+(paper.sy-1)*p})`;
      }
    }
    const timeline = gsap.timeline({ paused: true, onReverseComplete: dismiss });
    const context = gsap.context(() => {
      if (source && target) gsap.set([source, target], { visibility: "hidden" });
      const bounds = section.getBoundingClientRect();
      gsap.set(section, { transformOrigin: `50% ${innerHeight/2-bounds.top}px` });
      timeline.eventCallback("onUpdate", render);
      render();
      timeline.to(section, { scale: motion.backgroundScale, duration: motion.recede, ease: "power1.inOut" }, 0)
        .to(modal, { "--shade": 1, duration: motion.recede, ease: "power1.inOut" }, 0)
        .fromTo(surface, { opacity: 0 }, { opacity: 1, duration: motion.surfaceFade }, 0)
        .to(state, { page: 1, duration: documentView ? 1.2 : motion.expansion, ease: motion.pageEase }, documentView ? 0 : motion.pageStart);
      const rows = modal.querySelectorAll("[data-detail]");
      timeline.fromTo(rows, { opacity: 0, y: 16 }, { opacity: 1, y: 0, ease: "power3.out",
        duration: motion.textDuration, stagger: Math.min(motion.stagger,
          (motion.open-motion.revealStart-motion.textDuration)/Math.max(1,rows.length-1)) }, motion.revealStart)
        .fromTo(control, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: motion.actionDuration }, motion.open-motion.actionDuration);
    });
    const desk = modal.querySelector<HTMLElement>(".paper-window");
    const settle = () => {
      if (preview && target) {
        target.style.visibility = "visible";
        preview.style.visibility = "hidden";
      }
      if (desk) desk.style.overflow = "auto";
      box.dataset.ready = "true";
    };
    timeline.eventCallback("onComplete", settle);
    if (documentView) timeline.timeScale(timeline.duration() / 1.2);
    timeline.play();
    reverse.current = () => {
      if (timeline.reversed()) return;
      if (!timeline.time()) return dismiss();
      const settled = timeline.progress() === 1;
      box.scrollTop = 0;
      if (desk) {
        desk.style.overflow = "visible";
        desk.scrollTop = desk.scrollLeft = 0;
        target?.style.setProperty("--zoom", "1");
      }
      delete box.dataset.ready;
      if (settled && preview && target) {
        resize();
        target.style.visibility = "hidden";
        preview.style.visibility = "visible";
      }
      timeline.timeScale(timeline.duration() / (documentView ? .85 : motion.close)).reverse();
    };
    // Refresh endpoints after orientation changes while the panel is settled.
    const resize = () => {
      if (timeline.progress() !== 1) return;
      const transform = section.style.transform;
      section.style.transform = "none";
      page = delta(anchor.getBoundingClientRect(), box.getBoundingClientRect());
      if (source && target) {
        const zoom = target.style.getPropertyValue("--zoom");
        target.style.setProperty("--zoom", "1");
        paper = positionPreview(source.getBoundingClientRect());
        target.style.setProperty("--zoom", zoom);
      }
      section.style.transform = transform;
    };
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      timeline.kill();
      preview?.remove();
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
