# 008 — Mobile performance

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

After the first deploy, Lighthouse scored the live site 100 on desktop in every category,
but **73 for mobile performance** (4× slower CPU, slow 4G, simulated). The measurements
pointed at two separate causes:

1. **LCP (Largest Contentful Paint) 2.6 s**, almost all of it *render delay*: the hero text
   arrived fast but was hidden until the JavaScript reveal animation ran.
2. **TBT (Total Blocking Time) ~1,100 ms**: the largest script was three.js (926 KB
   uncompressed), and the longest main-thread tasks came from it and the animation loop.

## Needs

| #  | Need                                                               |
| -- | ------------------------------------------------------------------ |
| N1 | Show the hero content immediately, without waiting for JavaScript   |
| N2 | Keep the sphere's look on phones without the cost of live 3D        |
| N3 | Do not degrade desktop (100 in every category)                     |

## Options considered

| Need | Option | Verdict |
| ---- | ------ | ------- |
| N1 | Keep the JS line-by-line reveal in the hero | Rejected: the text waits for JS |
| N1 | **CSS-only entrance for the hero** | **Chosen** |
| N2 | Lighter live 3D on phones (fewer points, 30 fps, idle loading) | Rejected: three.js is still downloaded and parsed |
| N2 | Load the 3D on first touch/scroll | Rejected: optimises the score, not the visitor (empty hero) |
| N2 | **Still render of the sphere on phones, live 3D on desktop** | **Chosen** |

## Decisions

- **Hero → `hero-rise` (pure CSS keyframes).** The headline and subtitle are painted with the
  first frame and slide 0.6 em into place using the same tokens (`--duration-slow`,
  `--ease-out-expo`). Only `transform` changes, never opacity, so the text counts as painted
  immediately. The line-by-line SplitText effect remains for the headings further down the page,
  which do not affect LCP. Reduced motion makes the entrance instant (global rule).
- **Phones (< 768 px, Tailwind `md`) → `SpherePoster`.** `public/hero/sphere.webp` is a 748 px
  render of the real particle scene (38 KB, captured from the live scene with the text hidden).
  It turns slowly with a CSS animation and disperses on scroll with GSAP, which the page loads
  anyway. `HeroScene` does not mount the canvas below 768 px, so **three.js is never downloaded
  on phones**.
- **Desktops never download the poster:** a `<picture>` source matching `(min-width: 768px)`
  points to a valid 1×1 inline GIF. (A first version used `data:,`, an invalid URL that logged a
  console error and cost desktop *Best practices* 4 points.)
- **The poster is the mobile LCP element**, so it loads eagerly with `fetchPriority="high"` and
  without `decoding="async"`, which had delayed its first paint.
- **Lenis is not started on touch screens** (`pointer: coarse`): it does not smooth touch
  scrolling, so there it only cost CPU.

## Results

Local production build, Lighthouse 12, mobile preset, **median of 5 runs**:

| Metric | Before | After |
| ------ | ------ | ----- |
| Performance | 71–78 | **91** |
| TBT | ~1,100 ms | **228 ms** |
| LCP | 2.7–3.0 s | 2.9 s |
| JavaScript transferred | 439 KiB | **200 KiB** |
| CLS | 0 | 0 |

Desktop: 100 / 100 / 100 / 100. Phones: no canvas, no Lenis, no console errors, in both
motion modes.

Lesson: single Lighthouse runs vary a lot (one run showed an LCP of 1.6 s); decisions are based
on the median of several runs.

## Consequences

- ✅ Phones download less than half the JavaScript and stay responsive.
- ✅ The hero reads immediately on every device.
- ⚠️ Phones see a still image, not the live sphere (no pointer tilt, no particle dispersion;
  the scroll effect is approximated by scaling and fading the image).
- ⚠️ If the scene's look changes, `sphere.webp` must be re-rendered.
- ⚠️ Mobile LCP (~2.9 s simulated) is still above the 2.5 s "good" threshold; the next
  candidates are a smaller poster and less JavaScript before the first paint.
