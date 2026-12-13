"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "./motion";
import { gsap } from "@/lib/gsap";
import MachineViewer from "./MachineViewer";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { useQuoteList } from "./quote-store";
import "./machine-detail.css";

type Box = { left: number; top: number; width: number; height: number };
const PRODUCT_TRANSITION = {
  open: 2, close: 1.7, reduced: .18,
  liftScale: 1.09, lift: .35, backgroundScale: .96, blur: 3, recede: .76,
  pageStart: .2, expansion: 1.1, surfaceFade: .28, radius: 22, pageEase: "power1.inOut",
  travelStart: .3, travel: 1.4, ease: "power2.inOut",
  revealStart: 1.05, stagger: .08, textDuration: .42, rowDuration: .23, actionDuration: .24,
};
const historyKey = "amardeepMachineDetail";

// Fit the image itself, not its container: a constant aspect ratio prevents crop changes.
function fit(element: HTMLElement, image: HTMLElement): Box {
  const box = element.getBoundingClientRect();
  const photo = image.querySelector("img[data-product-photo]");
  const ratio = photo instanceof HTMLImageElement && photo.naturalWidth
    ? photo.naturalWidth / photo.naturalHeight : 1;
  const width = Math.min(box.width, box.height * ratio), height = width / ratio;
  return { left: box.left + (box.width - width) / 2, top: box.top + (box.height - height) / 2, width, height };
}
function frame(box: Box) {
  return { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` };
}

/** One image node is borrowed by the native top-layer dialog, then returned to its slot.
 * React never changes this leaf while borrowed. Cleanup returns it before unmount.
 * No clone, portal-key change, second image, or model-viewer remount is involved.
 */
export default function MachineDetailDemo({ product, hold, disabled }: {
  product: Product; hold: (active: boolean) => boolean; disabled: boolean;
}) {
  const source = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const [retry, setRetry] = useState(0);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const live = product.machine?.model ? product.machine : undefined;
  const titleId = "detail-" + product.id;
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const destination = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const closeControl = useRef<HTMLButtonElement>(null);
  const session = useRef<{ close: () => void; dispose: () => void } | null>(null);
  const { items, add } = useQuoteList();
  const added = items.some(item => item.id === product.id);
  useEffect(() => () => session.current?.dispose(), []);

  function open() {
    const image = picture.current!, home = source.current!, modal = dialog.current!;
    if (session.current || disabled || !hold(true)) return;
    const card = home.closest<HTMLElement>(".product-card")!;
    const catalogue = home.closest<HTMLElement>(".product-range")!;
    let cardBox = card.getBoundingClientRect(), origin = fit(home, image);
    const scroll = { x: window.scrollX, y: window.scrollY };
    const html = document.documentElement;
    const savedHtml = html.getAttribute("style"), savedCatalogue = catalogue.getAttribute("style");
    const savedImage = image.getAttribute("style");
    const reduced = reducedMotion();
    const token = `${product.id}:${Date.now()}`;
    let closing = false, closeRequested = false, disposed = false;
    const restore = (node: HTMLElement, value: string | null) => {
      if (value === null) node.removeAttribute("style"); else node.setAttribute("style", value);
    };
    // Keep native scroll coordinates and the existing scrollbar gutter.
    window.scrollTo({ left: scroll.x, top: scroll.y, behavior: "instant" });
    if (innerWidth > html.clientWidth) html.style.scrollbarGutter = "stable";
    html.style.overflow = "hidden";
    modal.showModal();
    content.current!.scrollTop = 0;
    modal.dataset.phase = "opening";
    // A state-preserving move keeps the live model and its camera intact.
    function transfer(parent: HTMLElement & { moveBefore?: (child: Node, before: Node | null) => void }) {
      const viewer = image.querySelector<HTMLElement & {
        loaded: boolean;
        getCameraOrbit(): { theta: number; phi: number; radius: number };
        getCameraTarget(): { x: number; y: number; z: number };
        getFieldOfView(): number;
        jumpCameraToGoal(): void;
      }>("model-viewer");
      // model-viewer re-reads its declarative camera when reconnected. Persist
      // the user's actual orbit, zoom and pan before changing its container.
      if (viewer?.loaded) {
        const { theta, phi, radius } = viewer.getCameraOrbit();
        const { x, y, z } = viewer.getCameraTarget();
        viewer.setAttribute("camera-orbit", `${theta}rad ${phi}rad ${radius}m`);
        viewer.setAttribute("camera-target", `${x}m ${y}m ${z}m`);
        viewer.setAttribute("field-of-view", `${viewer.getFieldOfView()}deg`);
      }
      if (typeof parent.moveBefore === "function" && parent.isConnected && image.isConnected) parent.moveBefore(image, null);
      else parent.append(image);
      if (viewer?.loaded) viewer.jumpCameraToGoal();
    }
    transfer(modal);
    Object.assign(image.style, { position: "fixed", margin: "0", padding: "0", maxWidth: "none", objectFit: "contain", zIndex: "2", pointerEvents: live ? "auto" : "none", transformOrigin: "center" });
    history.pushState({ ...history.state, [historyKey]: token }, "");
    closeControl.current?.focus({ preventScroll: true });

    const surface = modal.querySelector<HTMLElement>(".machine-detail-surface")!;
    const panel = content.current!, control = closeControl.current!;
    const config = PRODUCT_TRANSITION;
    const duration = reduced ? config.reduced : config.open;
    const state = { lift: 0, journey: 0, page: 0, depth: 0 };
    let target: Box;
    let startFrame = 0;
    let timeline!: gsap.core.Timeline;
    const mix = gsap.utils.interpolate;

    // Only read layout on entry and when the responsive slots change size.
    // The surface can stretch independently. The visual always scales uniformly.
    function render() {
      const { page, lift, journey, depth } = state;
      const sx = mix(cardBox.width / modalWidth, 1, page);
      const sy = mix(cardBox.height / modalHeight, 1, page);
      surface.style.transform = `translate3d(${cardBox.left*(1-page)}px,${cardBox.top*(1-page)}px,0) scale(${sx},${sy})`;
      const radius = config.radius * (1-page);
      surface.style.borderRadius = `${radius/sx}px / ${radius/sy}px`;
      const scale = mix(origin.width * (1 + lift*(config.liftScale-1)) / target.width, 1, journey);
      const x = (origin.left + origin.width/2 - target.left - target.width/2)*(1-journey);
      const arc = Math.min(38, Math.abs(x) * .1) * Math.sin(Math.PI * journey);
      const y = (origin.top + origin.height/2 - target.top - target.height/2)*(1-journey) - arc;
      image.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
      if (!reduced) {
        catalogue.style.scale = String(mix(1, config.backgroundScale, depth));
        catalogue.style.opacity = String(1 - depth*.32);
        catalogue.style.filter = `blur(${depth*config.blur}px)`;
      }
    }
    let modalWidth = modal.clientWidth, modalHeight = modal.clientHeight;
    function measure(initial = false) {
      catalogue.style.scale = "none";
      if (!initial) {
        cardBox = card.getBoundingClientRect();
        origin = fit(home, image);
      }
      modalWidth = modal.clientWidth;
      modalHeight = modal.clientHeight;
      catalogue.style.transformOrigin = `50% ${modalHeight/2 - catalogue.getBoundingClientRect().top}px`;
      target = fit(destination.current!, image);
      Object.assign(image.style, frame(target));
      render();
    }
    function settled() {
      modal.dataset.phase = "open";
      image.inert = false;
      panel.inert = false;
    }
    image.inert = panel.inert = true;
    if (reduced) state.page = state.journey = 1;
    measure(true);
    const context = gsap.context(() => {
      timeline = gsap.timeline({ paused: true, onUpdate: render, onComplete: settled, onReverseComplete: dispose });
      if (reduced) {
        timeline.fromTo([surface, panel, control], { opacity: 0 }, { opacity: 1, duration });
        return;
      }
      timeline.to(state, { lift: 1, duration: config.lift, ease: "power2.out" }, 0)
        .to(state, { depth: 1, duration: config.recede, ease: "power1.inOut" }, 0)
        .fromTo(surface, { opacity: 0 }, { opacity: 1, duration: config.surfaceFade }, 0)
        .to(state, { page: 1, duration: config.expansion, ease: config.pageEase }, config.pageStart)
        .to(state, { journey: 1, duration: config.travel, ease: config.ease }, config.travelStart);

      const reveal = (elements: gsap.TweenTarget, at: number, length: number, masked = false) => {
        timeline.fromTo(elements, { opacity: 0, y: masked ? 24 : 12, ...(masked && { clipPath: "inset(100% 0% 0% 0%)" }) },
          { opacity: 1, y: 0, ...(masked && { clipPath: "inset(0% 0% 0% 0%)" }), duration: length, ease: "power3.out" }, at);
      };
      const { revealStart, stagger, textDuration, actionDuration } = config;
      reveal(panel.querySelector(".eyebrow")!, revealStart, textDuration);
      reveal(panel.querySelector("h2")!, revealStart + stagger, textDuration, true);
      reveal(panel.querySelector("h2 + p")!, revealStart + 2*stagger, textDuration, true);
      const rows = panel.querySelectorAll("dl div");
      if (rows.length) {
        reveal(panel.querySelectorAll("h3, h3 + p"), revealStart + 3*stagger, textDuration);
        const first = revealStart + 4*stagger;
        const interval = Math.min(stagger, (duration - config.rowDuration - first) / Math.max(1, rows.length-1));
        rows.forEach((row, i) => {
          const at = first + i*interval;
          reveal(row, at, config.rowDuration);
          timeline.fromTo(row.querySelector("span"), { scaleX: 0 }, { scaleX: 1, duration: config.rowDuration }, at);
        });
      }
      reveal(control, duration - actionDuration - stagger, actionDuration);
      reveal(panel.querySelectorAll(".machine-detail-quote, [role=status]"), duration - actionDuration, actionDuration);
    });
    const observer = new ResizeObserver(() => measure());
    [modal, home, destination.current!].forEach(node => observer.observe(node));
    const photo = image.querySelector("img[data-product-photo]");
    const loaded = () => measure();
    photo?.addEventListener("load", loaded);
    // Commit the card-sized first frame before advancing GSAP's clock.
    startFrame = requestAnimationFrame(() => {
      startFrame = requestAnimationFrame(() => timeline.play());
    });

    function sourceAvailable() {
      const card = home.closest(".product-card");
      const box = home.getBoundingClientRect();
      return home.isConnected && card?.getAttribute("aria-hidden") !== "true" && box.width > 0 && box.bottom > 0 && box.top < innerHeight;
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(startFrame);
      observer.disconnect();
      photo?.removeEventListener("load", loaded);
      context.revert();
      if (process.env.NODE_ENV === "development") Reflect.deleteProperty(modal, "productTimeline");
      window.removeEventListener("popstate", back);
      image.inert = panel.inert = false;
      restore(catalogue, savedCatalogue);
      transfer(home); restore(image, savedImage);
      modal.close(); delete modal.dataset.phase;
      restore(html, savedHtml);
      // Explicit instant scroll overrides the site's smooth-scroll stylesheet.
      window.scrollTo({ left: scroll.x, top: scroll.y, behavior: "instant" });
      hold(false); session.current = null;
      if (trigger.current?.isConnected && sourceAvailable()) trigger.current.focus({ preventScroll: true });
      else document.querySelector<HTMLElement>(".quote-list-control")?.focus({ preventScroll: true });
      if (history.state?.[historyKey] === token) {
        const state = { ...history.state }; delete state[historyKey]; history.replaceState(state, "");
      }
    }
    function close() {
      if (closing || disposed) return;
      closing = true;
      modal.dataset.phase = "closing";
      cancelAnimationFrame(startFrame);
      image.inert = panel.inert = true;
      if (!timeline.time()) return dispose();
      timeline.timeScale(reduced ? 1 : duration / config.close).reverse();
    }
    function back() { close(); }
    session.current = { close: () => {
      if (closing || closeRequested) return;
      closeRequested = true;
      // Consume only our own entry. Browser Back and Escape share the same close path.
      if (history.state?.[historyKey] === token) history.back();
      else close();
    }, dispose };
    window.addEventListener("popstate", back);
    if (process.env.NODE_ENV === "development") {
      Object.assign(modal, { productTimeline: timeline });
    }
  }

  return <div className="product-interaction"
    onPointerDownCapture={event => {
      if (!event.isPrimary && drag.current) { drag.current.moved = true; return; }
      drag.current = { x: event.clientX, y: event.clientY, moved: false };
    }}
    onPointerMoveCapture={event => {
      const start = drag.current;
      if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7) start.moved = true;
    }}
    onPointerCancelCapture={() => { if (drag.current) drag.current.moved = true; }}
    onClick={event => {
      if ((event.target as Element).closest("button,dialog,a,input") || (event.detail && drag.current?.moved)) return;
      open();
    }}>
    <div className="product-media">
      <div className="machine-demo-source" ref={source} data-live={!!live}>
        <div ref={picture} className="product-visual">
          {live ? <MachineViewer machine={live} retry={retry} onRetry={() => setRetry(n => n + 1)} compact /> :
            <Image unoptimized data-product-photo="" src={product.image ?? "/showcase/" + product.machine!.poster}
              alt={product.name} width={640} height={800} draggable={false} />}
        </div>
      </div>
    </div>
    <div className="product-copy">
      <p className="product-kind">{live ? "Interactive 3D" : product.machine ? "Machine preview" : product.kind === "machine" ? "Machine category" : "Process essentials"}</p>
      <h4><button className="machine-demo-trigger" ref={trigger} type="button" disabled={disabled}
        onClick={event => { if (!event.detail || !drag.current?.moved) open(); }} aria-haspopup="dialog">{product.name}</button></h4>
      <p>{product.description}</p>
      {product.machine && <p className="product-fact">{product.machine.key === "original" ? "415 V · 50 Hz · 3 phase" : "3 working stations · Pneumatic controls"}</p>}
      <button type="button" className="product-add" onClick={() => add(product.id)} aria-disabled={added}>{added ? "Added to Quote ✓" : "Add to Quote"}</button>
    </div>
    <dialog ref={dialog} className="machine-detail" aria-labelledby={titleId}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]')];
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}
      onCancel={event => { event.preventDefault(); session.current?.close(); }}>
      <div className="machine-detail-surface" aria-hidden="true" />
      <button ref={closeControl} type="button" className="machine-detail-close" onClick={() => session.current?.close()} aria-label="Close product details">Close <span aria-hidden="true">×</span></button>
      <div className="machine-detail-layout">
        <div className="machine-detail-visual" ref={destination} aria-hidden="true" />
        <div className="machine-detail-content" ref={content}>
          <p className="eyebrow">{product.kind === "machine" ? "MACHINE DETAILS" : "ACCESSORIES & CONSUMABLES"}</p>
          <h2 id={titleId}>{product.name}</h2>
          <p>{product.description}</p>
          {product.machine && <div><h3>Specifications</h3><p className="machine-detail-note">{product.machine.note}</p>
            <dl>{product.machine.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd><span aria-hidden="true" /></div>)}</dl>
          </div>}
          <button type="button" className="machine-detail-quote" aria-disabled={added} onClick={() => add(product.id)}>{added ? "Added to Quote ✓" : "Add to Quote"}</button>
          <p className="machine-detail-note" role="status">{added ? "Saved to your quote list. Close this view to continue to the enquiry form." : "Add this product to your existing enquiry list."}</p>
        </div>
      </div>
    </dialog>
  </div>;
}
