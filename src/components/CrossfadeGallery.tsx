"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function CrossfadeGallery({ images, className = "", caption, neutral = false }: {
  images: readonly { src: string; alt: string; caption?: string; position?: string; fit: "cover" | "contain" }[];
  className?: string; caption: string; neutral?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (!element || images.length < 2) return;
    const layers = Array.from(element.querySelectorAll<HTMLElement>("[data-slide]"));
    const backing = element.querySelector<HTMLElement>("[data-backing]")!;
    let disposed = false;
    let visible = false;
    let current = 0;
    let incoming: number | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let animations: Animation[] = [];
    let generation = 0;
    const active = () => visible && !document.hidden && !disposed;
    const decode = (index: number) => Promise.all(
      Array.from(layers[index].querySelectorAll("img")).map((image) => image.decode())
    );
    const prepared = layers.map((_, index) => decode(index).then(() => true, () => false));
    const setBacking = () => {
      // An opaque copy of the incoming photograph prevents a brightness dip
      // while the two foreground layers animate complementary opacities.
      backing.replaceChildren(layers[current].cloneNode(true));
      const copy = backing.firstElementChild as HTMLElement;
      copy.style.opacity = "1";
      copy.removeAttribute("data-slide");
      copy.setAttribute("aria-hidden", "true");
    };
    const hold = () => {
      clearTimeout(timer);
      element.dataset.phase = "hold";
      if (active()) timer = setTimeout(advance, 3000);
    };
    const finish = () => {
      if (incoming === null) return;
      layers[current].style.opacity = "0";
      layers[current].setAttribute("aria-hidden", "true");
      current = incoming;
      incoming = null;
      layers[current].style.opacity = "1";
      layers[current].style.zIndex = "1";
      layers[current].removeAttribute("aria-hidden");
      animations.forEach((animation) => animation.cancel());
      animations = [];
      element.dataset.current = String(current);
      setBacking();
      hold();
    };
    async function advance() {
      if (!active() || incoming !== null) return;
      const token = generation;
      const next = (current + 1) % layers.length;
      const ready = await prepared[next] || await decode(next).then(() => true, () => false);
      if (disposed || token !== generation || !active()) return;
      if (!ready) { hold(); return; }
      incoming = next;
      element!.dataset.phase = "transition";
      layers[current].style.zIndex = "2";
      layers[next].style.zIndex = "1";
      // Back the complementary fades with the incoming image: the composite
      // always remains opaque, including where contain framing is necessary.
      backing.replaceChildren(layers[next].cloneNode(true));
      const copy = backing.firstElementChild as HTMLElement;
      copy.style.opacity = "1";
      copy.removeAttribute("data-slide");
      copy.setAttribute("aria-hidden", "true");
      // Explicitly requested opacity-only animation. WAAPI timing is independent
      // of global reduced-motion CSS animation/transition-duration overrides.
      const timing = { duration: 1000, easing: "ease-in-out", fill: "forwards" as const };
      animations = [
        layers[current].animate([{ opacity: 1 }, { opacity: 0 }], timing),
        layers[next].animate([{ opacity: 0 }, { opacity: 1 }], timing),
      ];
      element!.dataset.blendDuration = String(animations[0].effect!.getComputedTiming().duration);
      animations[0].onfinish = finish;
    }
    const sync = () => {
      generation++;
      clearTimeout(timer);
      if (!active()) {
        // Settle only while hidden/offscreen; returning always starts a fresh hold.
        if (incoming !== null) finish();

      } else {
        hold();
      }
    };
    setBacking();
    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      generation++;
      clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [images]);

  return (
    <figure className={`${className} min-w-0 w-full ${neutral ? "self-start" : ""}`}>
      <div ref={frame} data-current="0" data-phase="hold" className="relative aspect-[4/5] w-full overflow-hidden bg-[#e8e7e3]">
        <div data-backing aria-hidden="true" className="absolute inset-0 z-0" />
        {images.map((photo, index) => (
          <div key={photo.src} data-slide={index} aria-hidden={index === 0 ? undefined : true}
            className="absolute inset-0 z-[1] bg-[#e8e7e3]" style={{ opacity: index === 0 ? 1 : 0 }}>
            {!neutral && photo.fit === "contain" && (
              <Image src={photo.src} alt="" aria-hidden fill unoptimized loading="eager"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover blur-xl" style={{ objectPosition: photo.position }} />
            )}
            <Image src={photo.src} alt={photo.alt} title={photo.caption} fill unoptimized loading="eager"
              sizes="(min-width: 1024px) 560px, 100vw" style={{ objectFit: photo.fit, objectPosition: photo.position }} />
          </div>
        ))}
      </div>
      <figcaption className="min-h-[72px] border-b border-line py-3.5">
        <p className="mono-label text-[11.5px] tracking-[0.15em] text-dim">
          {caption}
        </p>
      </figcaption>
    </figure>
  );
}


