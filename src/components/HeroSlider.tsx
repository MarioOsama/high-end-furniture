"use client";

import { useEffect, useState } from "react";

export type Slide = { src: string; alt: string; tag: string };

/* Home hero image carousel: cross-fades every 5.5s, dots jump to a slide. */
export default function HeroSlider({ slides, dotLabel }: { slides: Slide[]; dotLabel: string[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(timer);
  }, [slides.length, idx]);

  if (!slides.length) return <div className="hero-media" />;

  return (
    <div className="hero-media">
      {slides.map((s, i) => (
        <div key={s.src + i} className={`hero-slide ${i === idx ? "on" : ""}`} aria-hidden={i !== idx}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.alt} fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div className="hero-tag">{slides[idx].tag}</div>
      <div className="hero-dots">
        {slides.map((s, i) => (
          <button key={i} className={`hero-dot ${i === idx ? "on" : ""}`} type="button" aria-label={dotLabel[i]} aria-current={i === idx} onClick={() => setIdx(i)}>
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}
