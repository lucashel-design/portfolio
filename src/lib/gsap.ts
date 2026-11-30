"use client";

// Single entry point for GSAP. Every animated component imports from here,
// so plugins are registered once and motion values come from one place.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

// Reads a token from globals.css, e.g. "--duration-slow" → 1 (seconds).
// The design system stays the single source of truth for motion (ADR 002).
function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// Accepts both units: the production CSS minifier rewrites "1000ms" as "1s".
export function duration(token: "fast" | "base" | "slow") {
  const raw = cssVar(`--duration-${token}`);
  const value = parseFloat(raw);
  if (Number.isNaN(value)) return 0.5;
  return raw.endsWith("ms") ? value / 1000 : value;
}

// Turns "cubic-bezier(0.16, 1, 0.3, 1)" from the CSS token into a GSAP ease,
// so CSS transitions and GSAP animations share exactly the same curve.
let easesReady = false;
export function ensureEases() {
  if (easesReady) return;
  for (const token of ["ease-out-expo", "ease-in-out-quart"]) {
    const numbers = cssVar(`--${token}`).match(/[\d.]+/g);
    if (numbers?.length === 4) CustomEase.create(token, `M0,0 C${numbers.join(",")} 1,1`);
  }
  easesReady = true;
}

// Media query used with gsap.matchMedia(): animations only run when the
// visitor has NOT asked their system to reduce motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
