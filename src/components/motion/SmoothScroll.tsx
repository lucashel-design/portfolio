"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

// Smooth, inertial scrolling (Lenis) on top of the browser's native scroll,
// so sticky elements, anchors and the keyboard keep working.
// Skipped entirely for visitors who prefer reduced motion.
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ anchors: true });

    // Keep ScrollTrigger in sync and drive Lenis from GSAP's clock,
    // so both use one animation loop instead of two.
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
