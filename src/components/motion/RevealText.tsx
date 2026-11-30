"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, duration, ensureEases, MOTION_OK } from "@/lib/gsap";

type RevealTextProps = {
  children: ReactNode;
  as?: ElementType; // h1, h2, p...: keeps the right semantics
  className?: string;
  trigger?: "load" | "scroll"; // hero animates on load, the rest when scrolled into view
  delay?: number;
};

// Splits a heading into lines and slides each line up from behind a mask.
// Screen readers still read the original text (SplitText adds aria-label).
export function RevealText({ children, as: Tag = "h2", className = "", trigger = "scroll", delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        ensureEases();
        gsap.set(el, { visibility: "visible" });
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true, // re-splits when fonts load or the width changes
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: duration("slow"),
              ease: "ease-out-expo",
              stagger: 0.08,
              delay,
              scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 85%" } : undefined,
            }),
        });
      });

      // Reduced motion: no animation, just make sure the text is visible.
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
