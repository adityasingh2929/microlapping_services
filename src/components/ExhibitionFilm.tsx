"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import "./exhibition.css";

const chapters = [
  { start: 0, label: "Lapping machine" },
  { start: 4, label: "Diamond grinding pads" },
  { start: 10, label: "Sample components" },
];

export default function ExhibitionFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const video = player.current!;
    let resume = true;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.4;
      if (visible === inView) return;
      visible = inView;
      if (visible) {
        if (resume) video.play().catch(() => {});
      } else {
        resume = !video.paused;
        video.pause();
      }
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="exhibitions" className="story-scene" aria-labelledby="exhibition-title">
      <div className="story-scene__stage mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="exhibition-layout">
          <div className="exhibition-copy">
            <p className="mono-label">14 — Industry exhibitions</p>
            <h2 id="exhibition-title">On the show floor</h2>
            <p>Take a closer look at the machines, abrasives and sample parts on display at our stand.</p>
          </div>
          <video className="exhibition-film" ref={player} controls muted loop playsInline
            preload="metadata" poster="/videos/exhibition.webp" src="/videos/exhibition.mp4"
            width="640" height="362" aria-label="Amardeep exhibition stand walkthrough"
            onTimeUpdate={({ currentTarget }) => {
              const time = currentTarget.currentTime;
              setActive(chapters.reduce((index, chapter, i) => time >= chapter.start ? i : index, 0));
            }} />
          <div className="exhibition-chapters" role="group" aria-label="Jump to a video chapter">
            {chapters.map(({ start, label }, index) => (
              <button type="button" key={start} aria-current={active === index ? "time" : undefined}
                onClick={() => {
                  const video = player.current!;
                  video.currentTime = start;
                  video.play().catch(() => {});
                }}>
                <span className="mono-label">00:{String(start).padStart(2, "0")}</span>
                {label}
                <Play size={14} aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
