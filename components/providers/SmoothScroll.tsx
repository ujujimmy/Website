"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useDeviceProfile } from "@/lib/device";

/**
 * Lenis smooth scrolling, mounted once in the root layout.
 *
 * Disabled entirely for reduced-motion visitors and on touch devices — mobile
 * browsers already have good native inertia, and hijacking it there costs
 * performance while feeling worse.
 */
export function SmoothScroll() {
  const { reducedMotion, ready } = useDeviceProfile();

  useEffect(() => {
    if (!ready || reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({
      // Interpolation rather than a fixed duration: each wheel tick blends
      // into the last instead of restarting a 1.1s ease.
      lerp: 0.11,
      smoothWheel: true,
      // Without this, in-page links jump while everything else glides.
      anchors: { offset: -88 },
    });

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [ready, reducedMotion]);

  return null;
}
