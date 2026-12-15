"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, Video } from "lucide-react";
import "./factory-film.css";

// Add local paths here, e.g. precision: "/videos/precision.mp4".
// Product IDs override the shared machine or accessory clip.
const clips: Record<string, string> = {};
const products: Record<string, string> = {};

function Player({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      const modal = document.querySelector("dialog[open]");
      if (!visible || document.hidden || (modal && !modal.contains(video)) ||
          manualPause.current || motion.matches) {
        video.pause();
      } else {
        video.play().catch(() => {}); // Manual play remains available.
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, { threshold: [0, 0.001] });
    observer.observe(video);
    const dialogs = new MutationObserver(sync);
    dialogs.observe(document.body, { subtree: true, attributeFilter: ["open"] });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      dialogs.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src]);

  return <>
    <video ref={ref} src={src} aria-label={label} muted loop playsInline preload="none"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setFailed(true)} />
    {failed ? <span>Video unavailable</span> :
      <button type="button" className="film-control" aria-label={playing ? "Pause video" : "Play video"}
        onClick={() => {
          const video = ref.current!;
          manualPause.current = !video.paused;
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        }}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>}
  </>;
}

export default function FactoryFilm({ slot, label, productId, children, alternate = "Photos", className = "" }: {
  slot: "precision" | "process" | "company" | "machine" | "accessory";
  label: string; productId?: string; children?: ReactNode; alternate?: string; className?: string;
}) {
  const [showOther, setShowOther] = useState(false);
  const src = (productId && products[productId]) || clips[slot];
  return <div className="factory-film" data-film={slot}>
    {showOther ? children : <figure className={className}>
      <div className="film-screen">
        {src ? <Player src={src} label={label} /> : <Video aria-hidden size={25} strokeWidth={1.25} />}
      </div>
      <figcaption>{label}</figcaption>
    </figure>}
    {children && <button className="film-switch" type="button" onClick={() => setShowOther(!showOther)}>
      {showOther ? "Factory video" : alternate}
    </button>}
  </div>;
}
