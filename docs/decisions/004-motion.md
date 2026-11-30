# 004 — Motion and scroll animations

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The reference for this portfolio is a creative-agency site where headlines reveal line by
line, content enters as you scroll and some elements follow the scrollbar. Motion must stay
accessible, never hide content when JavaScript fails, and reuse the motion tokens from
ADR 002 (`--duration-*`, `--ease-*`).

## Needs

| #  | Need                                                         |
| -- | ------------------------------------------------------------ |
| N1 | Headlines that reveal line by line                           |
| N2 | Elements that enter when scrolled into view                  |
| N3 | Scenes linked to the scroll position ("scrub")               |
| N4 | Smooth, inertial scrolling                                   |
| N5 | Micro-interactions (hover, marquee)                          |
| N6 | Accessibility and performance                                |

## Options

| Option | Pros | Cons |
| ------ | ---- | ---- |
| CSS scroll-driven animations | No dependency | Became Baseline only in October 2026 (Firefox 159); hard to orchestrate sequences |
| Motion (ex Framer Motion) | Declarative, React-native API, MIT | Strongest for UI state animations, weaker for long scroll scenes |
| **GSAP + ScrollTrigger + SplitText** | Industry standard for scroll animation; timelines; free for commercial use (incl. all plugins) since 2025 | Imperative API; must be cleaned up in React (`useGSAP`) |
| Lenis vs GSAP ScrollSmoother | Lenis keeps native scroll (sticky, anchors, keyboard work) | ScrollSmoother needs a wrapper around the whole page |

## Decisions

- **N1–N3 → GSAP** with ScrollTrigger, SplitText and CustomEase, through `@gsap/react`'s
  `useGSAP` hook, which reverts every animation and split when a component unmounts.
  All imports go through `src/lib/gsap.ts`, which registers the plugins once.
- **Tokens shared with CSS:** `src/lib/gsap.ts` reads `--duration-*` and `--ease-*` from the
  page and turns the CSS `cubic-bezier()` into a GSAP `CustomEase`. CSS transitions and GSAP
  animations use the same curve. (The parser accepts `ms` and `s`, because the production
  minifier rewrites `1000ms` as `1s`, a bug found while testing the build.)
- **N4 → Lenis**, driven by GSAP's ticker so there is a single animation loop, and kept in
  sync with ScrollTrigger. Native `scroll-behavior: smooth` applies only when Lenis is off.
- **N5 → CSS only** (already in place): hover transitions and the marquee keyframes.
- **N6 → rules:**
  - Every animation runs inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`;
    with reduced motion, no GSAP animation and no Lenis.
  - Content is never hidden by default for everyone: `[data-reveal]` elements start hidden
    only when scripting is enabled **and** motion is allowed (CSS media queries), and a CSS
    animation makes them visible after 2.5 s if the script never runs.
  - Only `transform` and `opacity` are animated.
  - SplitText keeps the original text available to screen readers (`aria-label`).
- **Page transitions:** postponed. View Transitions support in Next.js is still experimental.

## Components

| Component | Use |
| --------- | --- |
| `RevealText` | Splits a heading into lines and slides them up from a mask; `trigger="load"` (hero) or `"scroll"` |
| `Reveal` | Fades and lifts its children in sequence when scrolled into view (cards, timeline) |
| `GrowOnScroll` | Scales its content from 70% to 100% following the scrollbar (contact headline) |
| `SmoothScroll` | Starts Lenis once, in the root layout |

## Verification

Tested on the production build in a headless browser: the hero lines animate over 1 s with
the expo-out curve; project cards go from hidden to visible when scrolled into view; with
`prefers-reduced-motion: reduce` everything is visible immediately and Lenis is off; no
console errors.

## Consequences

- ✅ One motion system, driven by the same tokens as the CSS.
- ✅ Accessible by default and safe without JavaScript.
- ⚠️ About 60 kB of JavaScript (GSAP core + plugins + Lenis) loaded on every page.
- ⚠️ Pinned scenes and the 3D scene (step 6) will need extra care with Lenis.
