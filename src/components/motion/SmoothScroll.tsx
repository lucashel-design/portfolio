"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

// Smooth, inertial scrolling (Lenis) on top of the browser's native scroll,
// so sticky elements, anchors and the keyboard keep working.
export function SmoothScroll() {
  useEffect(() => {
    // Skipped with reduced motion, and on touch screens: Lenis does not smooth
    // touch scrolling, so there it would only cost CPU (ADR 008).
    if (!window.matchMedia(MOTION_OK).matches || window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({
      anchors: true,
      lerp: 0.07, // default 0.1: lower = glides longer before stopping (more inertia)
      wheelMultiplier: 0.85, // default 1: each wheel tick travels a little less
    });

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
