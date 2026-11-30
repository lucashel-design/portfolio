"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

// Scales its content from 70% to 100% while the visitor scrolls through it
// ("scrub": the animation follows the scrollbar, forwards and backwards).
// Never hides anything, so it needs no visibility fallback.
export function GrowOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          el,
          { scale: 0.7, transformOrigin: "left bottom" },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
