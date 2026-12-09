"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { PRODUCTS, type Product } from "@/lib/products";
import MachineViewer from "./MachineViewer";
import QuoteItems from "./QuoteItems";
import { useQuoteList } from "./quote-store";
import "./showcase.css";
import "./product-range.css";

function ProductCard({ product }: { product: Product }) {
  const [retry, setRetry] = useState(0);
  const { items, add } = useQuoteList();
  const added = items.some(i => i.id === product.id);
  return <>
    <div className="product-media" data-viewer={product.machine ? "true" : undefined}>
      {product.machine ? <MachineViewer machine={product.machine} retry={retry} onRetry={() => setRetry(n => n + 1)} compact /> : product.kind === "machine" ?
        <div className="preview-pending"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 55h60v30H20zM25 55V30h50v25M35 30V15m30 15V15M30 45h40M30 70h15m18 0h7" /></svg><span>3D preview coming soon</span></div> :
        <Image src={product.image!} alt={product.name} width={480} height={400} sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw" />}
    </div>
    <div className="product-copy"><p className="product-kind">{product.machine ? "Interactive 3D" : product.kind === "machine" ? "Machine category" : "Process essentials"}</p>
      <h4>{product.name}</h4><p>{product.description}</p>
      {product.machine && <p className="product-fact">{product.machine.key === "original" ? "415 V · 50 Hz · 3 phase" : "3 working stations · Pneumatic controls"}</p>}
      <button type="button" className="product-add" onClick={() => add(product.id)} aria-disabled={added}>{added ? "Added to Quote ✓" : "Add to Quote"}</button>
    </div>
  </>;
}
export function ProductRow({ title, products, stagger = 0 }: { title: string; products: Product[]; stagger?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(4);
  const [start, setStart] = useState(0);
  const [phase, setPhase] = useState<"idle" | "prepare" | "move">("idle");
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [stride, setStride] = useState(0);
  const busy = useRef(false);
  const focused = useRef(false);
  const pointers = useRef(new Set<number>());
  const visible = useRef(false);
  const idleUntil = useRef(0);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const canMove = products.length > columns;
  const finish = useCallback((dir: number) => {
    if (!busy.current) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (dir === 1) setStart(s => (s + 1) % products.length);
    setPhase("idle");
    busy.current = false;
    idleUntil.current = Date.now() + 5000;
  }, [products.length]);
  const move = useCallback((dir: number) => {
    if (busy.current || !canMove) return;
    busy.current = true; setDirection(dir);
    // Prepend the previous offscreen card while compensating with the track offset.
    if (dir === -1) setStart(s => (s - 1 + products.length) % products.length);
    setPhase("prepare");
    timers.current.push(setTimeout(() => setPhase("move"), 40));
    // transitionend is authoritative; fallback handles cancellation/hidden tabs.
    timers.current.push(setTimeout(() => finish(dir), 1640));
  }, [canMove, finish, products.length]);
  useEffect(() => {
    const resize = () => {
      const nextColumns = innerWidth >= 1100 ? 4 : innerWidth >= 640 ? 2 : 1;
      setColumns(nextColumns);
      // One card plus the 28px track gap.
      const viewport = root.current?.querySelector<HTMLElement>(".product-window");
      if (viewport) setStride(viewport.getBoundingClientRect().width / nextColumns);
    };
    resize();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(root.current!);
    window.addEventListener("resize", resize);
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; idleUntil.current = Date.now() + 5000 + stagger; }, { threshold: 0.15 });
    observer.observe(root.current!);
    const release = (e: PointerEvent) => { if (!pointers.current.delete(e.pointerId)) return; idleUntil.current = Date.now() + 5000; };
    const visibility = () => { pointers.current.clear(); idleUntil.current = Date.now() + 5000 + stagger; };
    window.addEventListener("pointerup", release); window.addEventListener("pointercancel", release); window.addEventListener("blur", visibility);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); window.removeEventListener("resize", resize); sizeObserver.disconnect(); window.removeEventListener("pointerup", release); window.removeEventListener("pointercancel", release); window.removeEventListener("blur", visibility); document.removeEventListener("visibilitychange", visibility); timers.current.forEach(clearTimeout); };
  }, [stagger]);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!busy.current && !paused && !document.hidden && visible.current && !focused.current && !pointers.current.size && Date.now() >= idleUntil.current) {
        move(1);
      }
    }, 200);
    return () => clearInterval(timer);
  }, [move, paused]);
  function manual(dir: number) { idleUntil.current = Date.now() + 5000; move(dir); }
  return <div ref={root} className="product-row" role="region" aria-roledescription="carousel" aria-label={title}
    onKeyDownCapture={() => { focused.current = true; }}
    onFocusCapture={e => { focused.current = e.target.matches(":focus-visible"); }} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) { focused.current = false; idleUntil.current = Date.now() + 5000; } }}
    onWheelCapture={() => { idleUntil.current = Date.now() + 5000; }}
    onPointerDownCapture={e => { focused.current = false; pointers.current.add(e.pointerId); idleUntil.current = Date.now() + 5000; }}>
    <div className="product-row-heading"><h3>{title}</h3><div className="product-controls">
      <button type="button" onClick={() => manual(-1)} disabled={!canMove || phase !== "idle"} aria-label={`Previous ${title}`}>←</button>
      <button type="button" onClick={() => { setPaused(p => !p); idleUntil.current = Date.now() + 5000; }} disabled={!canMove} aria-label={`${paused ? "Resume" : "Pause"} ${title} automatic scrolling`} aria-pressed={paused}>{!canMove ? "All shown" : paused ? "Resume" : "Pause"}</button>
      <button type="button" onClick={() => manual(1)} disabled={!canMove || phase !== "idle"} aria-label={`Next ${title}`}>→</button>
    </div></div>
    <div className="product-window"
      style={{ "--columns": columns } as CSSProperties}
      onPointerDown={e => { gesture.current = null; if ((e.target as HTMLElement).closest("[data-viewer],button,a,input")) return; gesture.current = { x: e.clientX, y: e.clientY }; }}
      onPointerCancel={() => { gesture.current = null; }}
      onPointerUp={e => { const g = gesture.current; gesture.current = null; if (g && Math.abs(e.clientX - g.x) > 45 && Math.abs(e.clientX - g.x) > Math.abs(e.clientY - g.y) * 1.5) manual(e.clientX < g.x ? 1 : -1); }}>
      <div className="product-track" data-moving={phase === "move"}
        onTransitionEnd={e => { if (e.target === e.currentTarget && phase === "move" && e.propertyName === "transform") finish(direction); }}
        style={{ transform: `translate3d(${(direction === 1 ? phase === "move" : phase === "prepare") ? -stride : 0}px, 0, 0)` }}>
      {products.map((product, index) => {
        const slot = (index - start + products.length) % products.length;
        const shown = slot < columns || (phase !== "idle" && slot === columns);
        // Change layout order only at the invisible reset; never detach a 3D viewer.
        return <article key={product.id} className="product-card" aria-label={product.name} aria-hidden={!shown} inert={!shown}
          style={{ order: slot }}>
          <ProductCard product={product} />
        </article>;
      })}
      </div>
    </div>
    <p className="product-row-hint">{canMove ? "Use the arrows or swipe below the previews to explore." : "All products in this category are shown. Sliding requires at least one additional product beyond the visible columns."} {title === "Machines" && "Drag inside a 3D preview to rotate; pinch or scroll to zoom."}</p>
  </div>;
}
export default function Range() {
  const { items } = useQuoteList();
  const dialog = useRef<HTMLDialogElement>(null);
  return <section id="machines" className="machine-showcase product-range" aria-labelledby="range-title">
    <div className="range-heading"><div><p className="eyebrow">02 / EXPLORE THE RANGE</p><h2 id="range-title">Our Product Range</h2><p>Explore the machines and essentials behind a precision finish.</p></div>
      <button type="button" className="quote-list-control" onClick={() => dialog.current?.showModal()}>Quote list ({items.length})</button></div>
    <ProductRow title="Machines" products={PRODUCTS.filter(p => p.kind === "machine")} />
    <ProductRow title="Accessories & Consumables" products={PRODUCTS.filter(p => p.kind === "accessory")} stagger={700} />
    <div className="range-details"><h3>Machine details & verified specifications</h3>
      {PRODUCTS.filter(p => p.machine).map(product => <details key={product.id}><summary>{product.name}</summary><p>{product.machine!.note}</p><dl>{product.machine!.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="range-detail-images">{product.machine!.details.map(detail => <div key={detail.title}><Image src={`/showcase/${detail.image}`} alt={detail.alt} width={360} height={240} /><h4>{detail.title}</h4><p>{detail.description}</p></div>)}</div>
      </details>)}<a href="/brochure/amardeep-enterprise-brochure.pdf" target="_blank" rel="noreferrer">View the full machine brochure (PDF)</a>
    </div>
    <dialog ref={dialog} className="quote-dialog" aria-labelledby="quote-dialog-title" data-lenis-prevent><h2 id="quote-dialog-title">Your quote list</h2><button type="button" className="quote-close" onClick={() => dialog.current?.close()}>Close</button><QuoteItems /><p>Selections are saved on this browser. Adding a product does not send an enquiry.</p><a href="#quote" onClick={() => dialog.current?.close()}>Continue to enquiry form</a></dialog>
    <span className="sr-only" role="status">{items.length} products in your quote list.</span>
  </section>;
}
