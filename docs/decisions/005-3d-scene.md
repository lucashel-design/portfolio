# 005 — 3D scene

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The reference site has a 3D object behind huge typography. The portfolio's hero is the
natural place for it: first impression, already dark. The 3D must stay decorative: the
headline is the content, the scene is atmosphere.

## Needs

| #  | Need                                                                 |
| -- | -------------------------------------------------------------------- |
| N1 | What object, and where                                               |
| N2 | Motion: idle rotation, pointer reaction, linked to scroll            |
| N3 | Colors from the design system                                        |
| N4 | Performance: load after the text, render only when visible, lighter on mobile |
| N5 | Accessibility and fallback (reduced motion, no WebGL)                |

## Options

| Option | Pros | Cons |
| ------ | ---- | ---- |
| Plain three.js | Full control | Manual lifecycle inside React (create, update, dispose) |
| **React Three Fiber + three.js** | Scene as React components; v9 pairs with React 19; no overhead over three.js | Learning curve; three.js is a large dependency |
| Spline | Visual editor, no shader code | Heavy hosted runtime and scene file; little code to show |
| Pre-rendered video | Cheap to play | No pointer or scroll reaction; a good video is heavy too |

Objects considered: a rock "monolith" (closest to the reference), a glass blob (heaviest on
mobile), a **particle sphere** (light and technical). The particle sphere was chosen.

## Decisions

- **N1 → particle sphere** in the hero, generated in code (no downloaded model). Points are
  placed with the *Fibonacci sphere* method, so they are evenly spread with no clusters at
  the poles. On wide screens it sits to the right of the headline; on narrow screens it is
  centred above it.
- **Rendering → React Three Fiber** with a custom `ShaderMaterial` (`particles.glsl.ts`):
  the vertex shader moves every point on the GPU (breathing, dispersion), the fragment
  shader draws soft round dots. One draw call for all points.
- **N2 → motion:** slow idle rotation and a smoothed tilt towards the pointer (in
  `useFrame`). A ScrollTrigger (`scrub`) writes the hero's scroll progress into a uniform,
  and the sphere disperses as the hero scrolls away: the same GSAP system as ADR 004.
- **N3 → colors** are read from the hero's CSS custom properties (`--fg`, `--accent`), so the
  scene follows the design tokens. About 6% of the points use the accent blue.
- **N4 → performance:**
  - The scene is a separate chunk loaded with `next/dynamic` (`ssr: false`), one frame after
    the text is painted. Measured size: ~238 kB gzipped (mostly three.js), not part of the
    initial page JavaScript.
  - `frameloop="never"` when the hero is off screen (IntersectionObserver).
  - Device pixel ratio capped at 1.5; 6,000 points on desktop, 2,500 on mobile.
  - Points are dimmed (alpha × 0.75) so the headline always reads first.
- **N5 → accessibility:** the container is `aria-hidden` and ignores pointer events. With
  reduced motion, the sphere renders once and stays still (`frameloop="demand"`), and no
  dispersion runs. Without WebGL nothing is mounted and the hero keeps its dark background.

## Verification

Production build in a headless browser (SwiftShader WebGL): canvas mounted, sphere
rendered on desktop and mobile, dispersion visible after scrolling, no console errors, and
a still sphere with reduced motion.

## Alternative tested: the rock monolith

Before committing, option A was built and compared in the browser: a rock generated in code
(an icosahedron displaced with fractal value noise, `flatShading` for a chipped look), lit by
a top key light and two blue rim lights, with a CSS radial "haze" behind it. Both scenes
shared the same `HeroScene` wrapper (lazy loading, pause off screen, scroll, accessibility);
only the scene component changed, which confirmed that the wrapper is reusable.

The first render was almost invisible (too dark against ink) and needed stronger lighting.
In the end the **particle sphere was kept**: it is lighter, more technical, and reads better
next to the black-and-white typography. The monolith code was removed rather than left
unused; it remains in this record and can be rebuilt from the description above.

## Consequences

- ✅ A distinctive hero that reuses the motion system and tokens.
- ✅ The page stays readable and usable before, and without, the 3D.
- ⚠️ ~238 kB gzipped of extra JavaScript on the home page (loaded after first paint).
- ⚠️ The project pages do not use the scene, so they do not pay that cost.
