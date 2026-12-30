"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroVisual } from "@/content/visuals";

/**
 * The five glass stars along the bottom of the hero.
 *
 * The still is in the server HTML. The film is an upgrade, fetched only once
 * the browser is idle, and never for visitors who asked for reduced motion or
 * data saving. The loop opens on the same frame as the still, so the
 * crossfade is invisible. It pauses whenever the hero is off screen.
 */
export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || /2g|3g/.test(conn?.effectiveType ?? "")) return;

    const load = () =>
      setSrc(window.innerWidth < 768 ? heroVisual.loopMobile : heroVisual.loop);

    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(load, { timeout: 2500 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(load, 1500);
    return () => window.clearTimeout(handle);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!src || !video) return;
    const io = new IntersectionObserver(([entry]) => {
      // play() rejects in low-power mode. The still is already showing.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <div aria-hidden="true" className="hero-film">
      <Image
        src={heroVisual.still}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 768px) 1100px, 120vw"
        className="object-cover"
      />
      {src && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
