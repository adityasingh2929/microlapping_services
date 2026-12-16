"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "lucide-react";
import { VIDEO } from "@/lib/data";
import "./factory-film.css";

const clips: Record<string, string> = {
  precision: "/videos/precision.mp4",
  process: "/videos/process.mp4",
  company: "/videos/company.mp4",
};
const products: Record<string, string> = {};

function observePlayback(element: HTMLElement, onChange: (active: boolean) => void) {
  let visible = false;
  let active = false;
  const sync = () => {
    const modal = document.querySelector("dialog[open]");
    const inView = visible && !document.hidden && (!modal || modal.contains(element));
    if (active === inView) return;
    active = inView;
    onChange(active);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.4;
    sync();
  }, { threshold: 0.4 });
  observer.observe(element);
  const dialogs = new MutationObserver(sync);
  dialogs.observe(document.body, { subtree: true, attributeFilter: ["open"] });
  document.addEventListener("visibilitychange", sync);
  return () => {
    observer.disconnect();
    dialogs.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}

type YouTubePlayer = {
  mute(): void;
  playVideo(): void;
  pauseVideo(): void;
  getPlayerState(): number;
  destroy(): void;
};
type YouTubeAPI = {
  Player: new (frame: HTMLIFrameElement, options: {
    events: { onReady(): void; onError(): void };
  }) => YouTubePlayer;
};

let apiPromise: Promise<YouTubeAPI> | undefined;
function loadYouTube() {
  const host = window as Window & { YT?: YouTubeAPI; onYouTubeIframeAPIReady?: () => void };
  if (host.YT?.Player) return Promise.resolve(host.YT);
  return apiPromise ??= new Promise<YouTubeAPI>((resolve, reject) => {
    host.onYouTubeIframeAPIReady = () => resolve(host.YT!);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function WorksPlayer({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const container = ref.current;
    if (!container || failed) return;
    let disposed = false;
    let started = false;
    let active = false;
    let ready = false;
    let resume = true;
    let player: YouTubePlayer | undefined;
    const onError = () => { if (!disposed) setFailed(true); };
    const disconnect = observePlayback(container, inView => {
      active = inView;
      if (ready && player) {
        if (!active) {
          // Preserve a manual pause when the viewer scrolls back.
          resume = player.getPlayerState() !== 2;
          player.pauseVideo();
        } else if (resume) player.playVideo();
        return;
      }
      if (!active || started) return;
      started = true;
      loadYouTube().then(api => {
        if (disposed) return;
        const frame = document.createElement("iframe");
        const params = new URLSearchParams({
          enablejsapi: "1", origin: window.location.origin, playsinline: "1",
          loop: "1", playlist: VIDEO.youtubeId, rel: "0",
        });
        frame.src = "https://www.youtube-nocookie.com/embed/" + VIDEO.youtubeId + "?" + params;
        frame.title = label;
        frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        frame.allowFullscreen = true;
        container.appendChild(frame);
        player = new api.Player(frame, { events: {
          onReady() {
            if (disposed || !player) return;
            ready = true;
            player.mute();
            if (active) player.playVideo();
          },
          onError,
        } });
      }).catch(onError);
    });
    return () => {
      disposed = true;
      disconnect();
      player?.destroy();
      container.replaceChildren();
    };
  }, [label, failed]);

  return failed
    ? <a href={VIDEO.url} className="text-white underline">Watch on YouTube</a>
    : <div className="absolute inset-0" ref={ref} />;
}

function Player({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let resume = true;
    const disconnect = observePlayback(video, active => {
      if (active) {
        if (resume) video.play().catch(() => {}); // Native play remains available.
      } else {
        resume = !video.paused;
        video.pause();
      }
    });
    return () => {
      disconnect();
      video.pause();
    };
  }, [src]);

  if (failed) return <span>Video unavailable</span>;
  return (
    <video ref={ref} src={src} poster={src.replace(/\.mp4$/, ".webp")}
      aria-label={label} controls muted loop playsInline preload="none"
      onError={() => setFailed(true)} />
  );
}

export default function FactoryFilm({ slot, label, productId, className = "" }: {
  slot: "works" | "precision" | "process" | "company" | "machine" | "accessory";
  label: string; productId?: string; className?: string;
}) {
  const src = (productId && products[productId]) || clips[slot];
  return <div className="factory-film" data-film={slot} data-portrait={slot === "works" || !!clips[slot]}>
    <figure className={className}>
      <div className="film-screen">
        {slot === "works" ? <WorksPlayer label={label} /> : src ? <Player src={src} label={label} /> : <Video aria-hidden size={25} strokeWidth={1.25} />}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  </div>;
}
