"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SpherePoster } from "./SpherePoster";

// Same breakpoint as Tailwind's "md": below it, phones get the still poster.
const WIDE = "(min-width: 768px)";

// The 3D code (three.js + React Three Fiber) is downloaded as a separate
// chunk, only in the browser and only after the page is interactive.
const ParticleSphere = dynamic(() => import("./ParticleSphere"), { ssr: false });


function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// Decorative background of the hero. Everything here is optional: without
// WebGL the hero simply keeps its dark background.
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState<{ colors: { fg: string; accent: string }; animate: boolean } | null>(null);
  const [visible, setVisible] = useState(true);

  // Decide once, in the browser, whether and how to render the scene.
  useEffect(() => {
    const el = ref.current;
    // Small screens: no three.js at all (the poster is shown instead).
    if (!el || !window.matchMedia(WIDE).matches || !hasWebGL()) return;
    // Colors come from the design system tokens of the (dark) hero section.
    const style = getComputedStyle(el);
    const colors = { fg: style.getPropertyValue("--fg").trim(), accent: style.getPropertyValue("--accent").trim() };
    const animate = window.matchMedia(MOTION_OK).matches;
    // Deferred to the next frame so the text is painted first.
    const id = requestAnimationFrame(() => setReady({ colors, animate }));
    return () => cancelAnimationFrame(id);
  }, []);

  // Pause the canvas when the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pointer position, normalised to -1..1.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Scroll: the sphere disperses while the hero scrolls out of view.
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <SpherePoster />
      {ready && (
        <ParticleSphere visible={visible} animate={ready.animate} colors={ready.colors} progress={progress} pointer={pointer} />
      )}
    </div>
  );
}
