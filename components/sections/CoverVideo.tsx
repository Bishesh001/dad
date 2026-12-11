"use client";

import { useEffect, useRef } from "react";

/** The poster paints first; the video is fetched only after the page loads, and never for visitors who ask for less motion or data. */
export function CoverVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      const video = ref.current;
      if (!video) return;
      video.src = matchMedia("(min-width: 640px)").matches ? "/videos/cover.mp4" : "/videos/cover-mobile.mp4";
      video.play().catch(() => {}); // autoplay blocked: the poster stays
    };
    if (document.readyState === "complete") return start();
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster="/images/cover-poster.jpg"
      aria-label="A wheat seed is covered with soil, sprouts roots and leaves, and grows into a golden field ready for harvest"
      className="absolute inset-0 size-full object-cover object-[0%_100%] sm:object-[24%_100%]"
    />
  );
}
