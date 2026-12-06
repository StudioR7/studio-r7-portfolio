"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: string; width: number; height: number; label: string };

/**
 * A silent screen recording that plays only while it is on screen. With "reduce motion" set on the device it does
 * not start by itself: the first frame shows, with the player's controls, so the visitor chooses.
 */
export function LoopVideo({ src, poster, width, height, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    if (query.matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      controls={reduced}
      aria-label={label}
      className="block h-auto w-full bg-white"
    />
  );
}
