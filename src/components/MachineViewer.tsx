"use client";

import {
  Component,
  Suspense,
  useCallback,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentRef, ErrorInfo, ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";

/** Opening three-quarter view, slightly above the machine. The user orbits from here. */
const VIEW_DIR = new THREE.Vector3(0.62, 0.3, 1).normalize();
/** Breathing room around the framed bounding sphere. */
const FIT_PADDING = 1.08;
/** Long lens: enough to read the depth of the machine without wide-angle distortion. */
const FOV = 30;
/** If the model has not committed by now, say so rather than spinning forever. */
const LOAD_TIMEOUT_MS = 10_000;
/** Keep the camera above the floor plane and out of a top-down flip. */
const MIN_POLAR = Math.PI * 0.12;
const MAX_POLAR = Math.PI * 0.49;
/** Cross-fade half-cycle when swapping machines. Matches the section's 700ms image feel. */
const SWAP_FADE_MS = 220;

type StageKey =
  | "mount"
  | "webgl"
  | "canvas"
  | "request"
  | "response"
  | "gltf"
  | "commit"
  | "ready";

type StageState = "ok" | "fail";

const STAGE_LABELS: Record<StageKey, string> = {
  mount: "COMPONENT MOUNTED",
  webgl: "WEBGL AVAILABLE",
  canvas: "CANVAS MOUNTED",
  request: "GLB REQUEST STARTED",
  response: "GLB REQUEST COMPLETED",
  gltf: "GLTF SCENE RESOLVED",
  commit: "MACHINE SCENE COMMITTED",
  ready: "VIEWER READY",
};

/** Console-only instrumentation — none of this is ever painted over the machine. */
type Report = (key: StageKey, state: StageState, detail?: string) => void;

type MachineViewerProps = {
  src: string;
  /** glTF node, mesh or material names to hide at runtime — the GLB itself is never modified. */
  hiddenNodes?: string[];
  /** Other GLBs to warm in the background once this one is up, so swaps are instant. */
  preload?: string[];
  className?: string;
};

function isHidden(mesh: THREE.Mesh, names: string[]) {
  if (names.includes(mesh.name) || names.includes(mesh.geometry.name)) return true;
  const material = mesh.material;
  return Array.isArray(material)
    ? material.some((m) => names.includes(m.name))
    : names.includes(material.name);
}

/**
 * Errors inside the Canvas subtree must not be swallowed by Suspense — surface and log them.
 */
class ViewerErrorBoundary extends Component<
  { onError: (message: string) => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[MachineViewer] scene error:", error);
    console.error("[MachineViewer] component stack:", info.componentStack);
    this.props.onError(error.message || "Unknown renderer error");
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function MachineScene({
  src,
  hiddenNodes,
  enableZoom,
  onReady,
  report,
}: {
  src: string;
  hiddenNodes: string[];
  enableZoom: boolean;
  onReady: () => void;
  report: Report;
}) {
  const { scene } = useGLTF(src);
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const viewport = useThree((state) => state.size);
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);

  // Keyed by content, so a fresh array literal from the caller does not re-clone the model.
  const hiddenKey = hiddenNodes.join("|");

  // Clone so the cached GLTF stays pristine and the viewer can be mounted more than once.
  const { model, height, radius, stats } = useMemo(() => {
    const names = hiddenKey ? hiddenKey.split("|") : [];
    const root = scene.clone(true);
    root.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh && isHidden(mesh, names)) mesh.visible = false;
    });

    // Measure only what stays visible, so the baked studio floor never drives the framing.
    root.updateWorldMatrix(true, true);
    const box = new THREE.Box3();
    let visible = 0;
    let hidden = 0;
    root.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      if (!mesh.visible) {
        hidden++;
        return;
      }
      visible++;
      mesh.geometry.computeBoundingBox();
      const bounds = mesh.geometry.boundingBox;
      if (bounds) box.union(bounds.clone().applyMatrix4(mesh.matrixWorld));
    });

    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // Centre on X/Z and rest the machine on y = 0.
    root.position.set(-center.x, -box.min.y, -center.z);

    return {
      model: root,
      height: size.y,
      radius: size.length() / 2,
      stats: `${visible} visible / ${hidden} hidden meshes`,
    };
  }, [scene, hiddenKey]);

  // The model resolved and committed — this instance is genuinely ready.
  useEffect(() => {
    report("gltf", "ok", `${src} — ${stats}`);
    report("commit", "ok");
    onReady();
  }, [report, src, stats, onReady]);

  const fit = useMemo(() => {
    const aspect = viewport.width / Math.max(1, viewport.height);
    const vFov = THREE.MathUtils.degToRad(FOV);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    // Fit the bounding sphere against whichever axis is tighter — never crops, portrait included.
    const distance = (radius / Math.sin(Math.min(vFov, hFov) / 2)) * FIT_PADDING;
    return {
      distance,
      // Orbit about the middle of the machine so it stays centred at every angle.
      target: new THREE.Vector3(0, height * 0.5, 0),
      // Never inside the bounding sphere — the camera cannot enter the machine.
      min: radius * 1.15,
      max: distance * 2.2,
    };
  }, [viewport.width, viewport.height, radius, height]);

  // Frame once per machine. A resize only refreshes the clip planes, so it never yanks the
  // camera away from wherever the user has orbited to. A machine swap keeps the user's
  // current orbit direction and just re-fits the distance, so the change reads as continuous.
  const framedFor = useRef<string | null>(null);
  const lastTarget = useRef(new THREE.Vector3());
  useLayoutEffect(() => {
    camera.fov = FOV;
    camera.near = Math.max(0.01, fit.min * 0.05);
    camera.far = fit.max * 4;
    camera.updateProjectionMatrix();

    if (framedFor.current === src) return;
    const first = framedFor.current === null;
    framedFor.current = src;

    const direction = first
      ? VIEW_DIR.clone()
      : camera.position.clone().sub(lastTarget.current).normalize();
    lastTarget.current.copy(fit.target);

    camera.position.copy(direction).multiplyScalar(fit.distance).add(fit.target);
    camera.lookAt(fit.target);
    controls.current?.update();
  }, [camera, fit, src]);

  return (
    <>
      <primitive object={model} />

      <OrbitControls
        ref={controls}
        makeDefault
        target={fit.target}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.55}
        zoomSpeed={0.6}
        enablePan={false}
        autoRotate={false}
        enableZoom={enableZoom}
        minDistance={fit.min}
        maxDistance={fit.max}
        minPolarAngle={MIN_POLAR}
        maxPolarAngle={MAX_POLAR}
        // One finger orbits, two fingers pinch-zoom. Panning stays off on touch too.
        touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
      />

      {/* Re-keyed per machine so the single-frame bake matches the model on screen. */}
      <ContactShadows
        key={src}
        position={[0, 0.002, 0]}
        scale={radius * 2.8}
        far={height * 0.55}
        blur={2.8}
        opacity={0.5}
        resolution={512}
        color="#05060a"
        frames={1}
      />

      <ambientLight intensity={0.35} color="#8ea6bf" />
      <directionalLight position={[3.2, 5, 2.4]} intensity={2.2} color="#f4f1ea" />
      <directionalLight position={[-4, 2, -1]} intensity={0.5} color="#5f7f9c" />
      <directionalLight position={[-1.5, 1.6, -3.5]} intensity={0.55} color="#d98a3d" />

      {/* Local light probe — no HDR fetch, so the metals read as graphite rather than black. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#0e0f11"]} />
        <Lightformer intensity={2.4} position={[3, 4, 3]} scale={[6, 6, 1]} color="#eef2f7" />
        <Lightformer intensity={0.9} position={[-5, 2, -2]} scale={[8, 6, 1]} color="#7c9ec4" />
        <Lightformer intensity={0.5} position={[-2, 1.2, -5]} scale={[5, 3, 1]} color="#d98a3d" />
        <Lightformer
          intensity={0.35}
          position={[0, -3, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
          color="#16171a"
        />
      </Environment>
    </>
  );
}

export default function MachineViewer({
  src,
  hiddenNodes = [],
  preload = [],
  className,
}: MachineViewerProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  /** `src: null` means the whole viewer is unusable (no WebGL), not one bad model. */
  const [failure, setFailure] = useState<{ src: string | null; message: string } | null>(null);

  // Wheel zoom is armed only once the user has actually grabbed the machine, and is
  // disarmed when the pointer leaves. Scrolling the page past the viewer therefore
  // scrolls the page — it never gets captured as a zoom.
  const [engaged, setEngaged] = useState(false);

  // Cross-fade: fade out, swap the model, fade back in. `useDeferredValue` keeps the
  // previous scene committed if the incoming GLB has not been cached yet, so a swap
  // never flashes an empty canvas.
  const [shown, setShown] = useState(src);
  const fading = shown !== src;
  const sceneSrc = useDeferredValue(shown);
  const settled = sceneSrc === shown && !fading;

  const report = useCallback<Report>((key, state, detail) => {
    const line = `[MachineViewer] ${STAGE_LABELS[key]}: ${state.toUpperCase()}${
      detail ? ` — ${detail}` : ""
    }`;
    if (state === "fail") console.error(line);
    else if (process.env.NODE_ENV !== "production") console.log(line);
  }, []);

  const onReady = useCallback(() => {
    report("ready", "ok");
    setStatus("ready");
    setFailure((prev) => (prev && prev.src !== null ? null : prev));
  }, [report]);

  // Hold the outgoing machine for one fade before committing the new one.
  useEffect(() => {
    if (src === shown) return;
    const timer = window.setTimeout(() => setShown(src), SWAP_FADE_MS);
    return () => window.clearTimeout(timer);
  }, [src, shown]);

  // Component mount and WebGL capability (incl. the real GPU renderer string).
  useEffect(() => {
    report("mount", "ok");

    const probe = document.createElement("canvas");
    const gl = (probe.getContext("webgl2") || probe.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) {
      report("webgl", "fail", "no webgl/webgl2 context");
      setFailure({ src: null, message: "WEBGL UNAVAILABLE IN THIS BROWSER" });
      return;
    }
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "renderer hidden";
    report("webgl", "ok", renderer);
    setStatus("loading");
  }, [report]);

  // What THREE's loading manager actually does with the URL.
  useEffect(() => {
    const manager = THREE.DefaultLoadingManager;
    const prevStart = manager.onStart;
    const prevLoad = manager.onLoad;
    const prevError = manager.onError;

    manager.onStart = (url, loaded, total) => {
      report("request", "ok", `${url} (${loaded}/${total})`);
      prevStart?.(url, loaded, total);
    };
    manager.onLoad = () => {
      report("response", "ok");
      prevLoad?.();
    };
    manager.onError = (url) => {
      report("response", "fail", url);
      console.error("[MachineViewer] loading manager error for:", url);
      prevError?.(url);
    };

    return () => {
      manager.onStart = prevStart;
      manager.onLoad = prevLoad;
      manager.onError = prevError;
    };
  }, [report]);

  // Warm the other machines once this one is up, so switching is instant.
  const preloadKey = preload.join("|");
  useEffect(() => {
    if (status !== "ready" || !preloadKey) return;
    const urls = preloadKey.split("|");
    const idle =
      window.requestIdleCallback ?? ((cb: IdleRequestCallback) => window.setTimeout(cb, 400));
    const handle = idle(() => urls.forEach((url) => useGLTF.preload(url)));
    return () => {
      window.cancelIdleCallback?.(handle as number);
    };
  }, [status, preloadKey]);

  // Guard against a load that neither resolves nor throws.
  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => {
      const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const hit = entries.find((e) => e.name.includes(src));
      console.error(
        "[MachineViewer] MODEL LOAD TIMEOUT after",
        LOAD_TIMEOUT_MS,
        "ms for",
        src,
        hit
          ? `— browser did request it: transferSize=${hit.transferSize}, duration=${Math.round(
              hit.duration
            )}ms, initiator=${hit.initiatorType}`
          : "— browser never requested this URL"
      );
      setFailure({ src, message: `MODEL LOAD TIMEOUT — ${src}` });
    }, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [status, src]);

  const dead = failure !== null && failure.src === null;
  const failed = failure !== null && (failure.src === null || failure.src === src);
  const visible = status === "ready" && settled && !failed;

  return (
    <div
      className={`machine-viewer ${className ?? ""}`}
      onPointerDown={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
    >
      {status !== "idle" && !dead && (
        <ViewerErrorBoundary
          onError={(text) => setFailure({ src: null, message: text.toUpperCase() })}
        >
          <div className="machine-viewer-stage" data-visible={visible}>
            <Canvas
              dpr={[1, 1.75]}
              camera={{ fov: FOV, position: [0, 1, 6] }}
              onCreated={(state) => {
                report(
                  "canvas",
                  "ok",
                  `drawing buffer ${state.gl.domElement.width}×${state.gl.domElement.height}`
                );
              }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.95,
              }}
            >
              <Suspense fallback={null}>
                <MachineScene
                  src={sceneSrc}
                  hiddenNodes={hiddenNodes}
                  enableZoom={engaged}
                  onReady={onReady}
                  report={report}
                />
              </Suspense>
            </Canvas>
          </div>
        </ViewerErrorBoundary>
      )}

      {/* Nothing overlays the machine once it is up: the loader unmounts on ready,
          and the message renders only on a genuine failure. */}
      {failed && (
        <p className="viewer-message mono-label text-[9px] tracking-[0.16em]">{failure.message}</p>
      )}

      {!failed && status !== "ready" && (
        <div className="viewer-loader">
          <span className="mono-label text-[9px] tracking-[0.18em] text-dim">LOADING</span>
          <span className="viewer-loader-track">
            <span />
          </span>
        </div>
      )}
    </div>
  );
}
