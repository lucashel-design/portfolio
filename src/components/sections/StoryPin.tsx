"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { HeroScene } from "@/components/three/HeroScene";

// The cinematic opening of the home page (ADR 009).
//
// The section is PINNED (held on screen) for 1.5 screens of scrolling per
// chapter. A GSAP timeline tied to the scrollbar ("scrub") swaps the chapters
// and writes the shape of the 3D scene into `morph`:
// 0 sphere → 1 ring → 2 wave → 3 cloud. Then the page scrolls on normally.
//
// The chapters ([data-chapter]) are server-rendered children. Without
// JavaScript, or with reduced motion, there is no pin: CSS stacks them as
// normal text blocks (see "STORY" in globals.css).
export function StoryPin({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const morph = useRef(0);

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;

      gsap.matchMedia().add(MOTION_OK, () => {
        const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]", section);
        const poster = section.querySelector<HTMLElement>("[data-poster]");
        const cue = section.querySelector<HTMLElement>("[data-scroll-cue]");
        const steps = chapters.length - 1;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${steps * 150}%`, // 1.5 screens of scroll per chapter change: a slower story
            pin: true,
            scrub: 1.8, // follows the scrollbar with 1.8 s of smoothing: the "film" feel
            refreshPriority: 1, // measured before the triggers further down the page
          },
        });

        for (let i = 1; i <= steps; i++) {
          const at = i - 1; // each change takes 1 unit of the timeline
          // The 3D shape changes during the whole unit...
          tl.to(morph, { current: i, duration: 1 }, at);
          // ...while the old chapter leaves and the new one arrives.
          tl.to(chapters[i - 1], { autoAlpha: 0, y: -60, duration: 0.4, ease: "sine.in" }, at + 0.1);
          tl.fromTo(chapters[i], { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "sine.out" }, at + 0.5);
          // Phones (no three.js): the sphere image turns and scales instead.
          if (poster) {
            tl.to(poster, { rotate: i * 45, scale: [1, 1.25, 0.8, 1.7].at(i) ?? 1, autoAlpha: i === steps ? 0.35 : 1, duration: 1 }, at);
          }
        }
        // The scroll cue rises in just after the last statement.
        if (cue) tl.fromTo(cue, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, steps - 1 + 0.85);
        tl.to({}, { duration: 0.3 }); // a short hold on the last chapter before release
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-theme="dark" className="relative flex min-h-svh items-end overflow-hidden bg-surface text-fg">
      <HeroScene morph={morph} />
      <Container className="relative pt-32 pb-16 md:pb-24">
        <div className="story-stage">{children}</div>
      </Container>
    </section>
  );
}
