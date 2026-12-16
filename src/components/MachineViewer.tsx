"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ShowcaseMachine } from "@/lib/showcase";

const presets = {
  overview: { label: "Full machine", orbit: "-25deg 72deg 105%", target: "auto auto auto" },
  working: { label: "Working assembly", orbit: "-30deg 38deg 2.8m", target: "0m 1.02m 0.05m" },
  console: { label: "Control console", orbit: "-8deg 55deg 2.5m", target: "0m 0.64m 0.96m" },
} as const;
type View = keyof typeof presets;
type Viewer = HTMLElement & {
  jumpCameraToGoal(): void;
  dismissPoster(): void;
};

let runtime: Promise<void> | undefined;
function loadRuntime() {
  if (!runtime) {
    runtime = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "/showcase/model-viewer.min.js";
      script.onload = () => {
        const modelViewer = customElements.get("model-viewer") as CustomElementConstructor & { dracoDecoderLocation: string };
        modelViewer.dracoDecoderLocation = "/showcase/draco/";
        resolve();
      };
      script.onerror = () => {
        script.remove();
        runtime = undefined;
        reject(new Error("Viewer runtime unavailable"));
      };
      document.head.append(script);
    });
  }
  return runtime;
}

export default function MachineViewer({ machine, retry, onRetry, onReady, displayOnly = false, compact = false }: {
  machine: ShowcaseMachine;
  retry: number;
  onReady?: () => void;
  onRetry: () => void;
  displayOnly?: boolean;
  compact?: boolean;
}) {
  const element = useRef<Viewer>(null);
  const [view, setView] = useState<View>("overview");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const viewer = element.current!;
    let active = true;
    const onProgress = (event: Event) => setProgress(Math.round((event as CustomEvent<{ totalProgress: number }>).detail.totalProgress * 100));
    const loaded = () => { setStatus("ready"); if (compact) viewer.dismissPoster?.(); onReady?.(); };
    const failed = () => setStatus("error");
    viewer.addEventListener("load", loaded);
    viewer.addEventListener("error", failed);
    viewer.addEventListener("progress", onProgress);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadRuntime().then(() => {
        if (active) viewer.setAttribute("src", "/showcase/" + machine.model + (retry ? "&retry=" + retry : ""));
      }).catch(() => { if (active) failed(); });
    }, { rootMargin: "300px" });
    observer.observe(viewer);
    return () => {
      active = false;
      observer.disconnect();
      viewer.removeEventListener("load", loaded);
      viewer.removeEventListener("error", failed);
      viewer.removeEventListener("progress", onProgress);
    };
  }, [machine, retry, onReady, compact]);

  function chooseView(key: View) {
    const viewer = element.current!;
    // Set properties even when the preset is already active, to undo a manual orbit.
    viewer.setAttribute("camera-orbit", presets[key].orbit);
    viewer.setAttribute("camera-target", presets[key].target);
    viewer.setAttribute("field-of-view", "30deg");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) viewer.jumpCameraToGoal?.();
    setView(key);
  }

  return <>
    {displayOnly && status !== "ready" && <Image className="hero-machine-fallback" unoptimized src={"/showcase/" + machine.poster} alt="" fill sizes="(max-width: 900px) 100vw, 52vw" />}
    {createElement("model-viewer", {
      "data-status": displayOnly ? status : undefined,
      ref: element, poster: displayOnly ? undefined : "/showcase/" + machine.poster,
      alt: displayOnly ? machine.name : machine.name + ". Drag or use arrow keys to rotate; scroll or pinch to zoom.",
      ...(displayOnly ? { tabIndex: -1 } : { "camera-controls": "", "touch-action": compact ? "none" : "pan-y", "data-lenis-prevent-wheel": "", ...(compact ? { "data-lenis-prevent-touch": "" } : {}) }),
      "camera-orbit": displayOnly ? "-25deg 72deg 100%" : presets.overview.orbit, "min-camera-orbit": "auto 15deg 38%",
      "max-camera-orbit": "auto 90deg 180%", "field-of-view": "30deg",
      "environment-image": "neutral", exposure: "1", "shadow-intensity": "0.7",
      "shadow-softness": "0.8", "tone-mapping": "neutral", "interaction-prompt": "none",
      loading: "eager",
    },
      <div slot="progress-bar" className="loading" role="status" hidden={displayOnly || status !== "loading"}>
        <span className="loader-track"><span style={{ width: progress + "%" }} /></span>
        {progress === 100 ? "Preparing your 3D view…" : "Loading machine · " + progress + "%"}
      </div>,
      !displayOnly && <button slot="poster" className="poster-button" aria-label={"Load " + machine.name + " in 3D"} onClick={() => element.current?.dismissPoster?.()}>
        <Image unoptimized src={"/showcase/" + machine.poster} alt={machine.name} width={640} height={800} />
        <span>Explore in 3D <b aria-hidden>↗</b></span>
      </button>
    )}
    {!displayOnly && status === "error" && <div className="viewer-error" role="alert">
      <p>The 3D view couldn’t load. You can still explore the machine details below.</p>
      <button onClick={onRetry}>Try again</button>
    </div>}
    {!displayOnly && <><div className="viewer-bottom"><p><span aria-hidden>⟲</span> Drag to rotate <span>·</span> Scroll to zoom</p>
      <button onClick={() => chooseView("overview")} aria-label="Reset 3D camera" title="Reset 3D camera">↺</button>
    </div>
    {!compact && <div className="view-tabs" role="group" aria-label="Choose a machine view">
      {(Object.keys(presets) as View[]).map(key => <button key={key} aria-pressed={view === key}
        className={view === key ? "active" : ""} onClick={() => chooseView(key)}>{presets[key].label}</button>)}
    </div>}</>}
  </>;
}
