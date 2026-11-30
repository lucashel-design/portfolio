"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, duration, ensureEases, MOTION_OK } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: number; // > 0: children appear one after another
  as?: ElementType; // e.g. "ol" when the children are <li>
};

// Fades and lifts its direct children into place when they scroll into view.
export function Reveal({ children, className = "", stagger = 0.12, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        ensureEases();
        gsap.set(el, { visibility: "visible" });
        gsap.from(el.children, {
          y: 48,
          autoAlpha: 0, // opacity + visibility together
          duration: duration("slow"),
          ease: "ease-out-expo",
          stagger,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { visibility: "visible" });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
