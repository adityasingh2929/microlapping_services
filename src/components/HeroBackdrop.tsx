import Image from "next/image";

/** Shared viewport artwork for the stationary page and clipped opaque header. */
export default function HeroBackdrop({ className = "" }: { className?: string }) {
  return <div className={`hero-backdrop ${className}`} aria-hidden="true">
    <div className="hero-photo-blend">
      <div className="hero-photo hero-photo-left"><Image src="/images/workshop/hero-workshop-machine.jpeg" alt="" fill sizes="70vw" preload /></div>
      <div className="hero-photo hero-photo-right"><Image src="/images/workshop/hero-workshop-wide.jpeg" alt="" fill sizes="70vw" preload /></div>
    </div>
    <div className="hero-grid" />
    <div className="tech-grid absolute inset-0" />
  </div>;
}
