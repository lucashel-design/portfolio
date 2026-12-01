# 009 — Cinematic scroll story

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The reference videos behave differently from the first version of the site: while the
visitor scrolls, the screen stays on the opening ("pinned"), the 3D background changes shape
and the statements change like scenes of a film. Only then does the page scroll on. The
first version only dispersed the sphere as the hero scrolled away.

## Needs

| #  | Need                                                                    |
| -- | ----------------------------------------------------------------------- |
| N1 | Hold the screen while the scroll advances through chapters              |
| N2 | The 3D background changes shape with every chapter                      |
| N3 | Chapter texts in three languages                                        |
| N4 | Keep what was achieved: mobile performance, accessibility 100, SEO      |

## Options

| Option | Verdict |
| ------ | ------- |
| **A. A pinned opening on the home page, then normal sections** | **Chosen**: the film effect where it matters (first impression); projects one scroll away |
| B. The 3D scene as a fixed background behind the whole site | Rejected: the scene would run all the time (cost), much more work |
| C. The whole site as one pinned screen | Rejected: recruiters want the projects in seconds; worse for SEO and accessibility |

## Decisions

- **`StoryPin`** (`src/components/sections/StoryPin.tsx`) pins the hero with ScrollTrigger for
  1.5 screens of scroll per chapter change (`end: +=450%` for 4 chapters; see Revisions) and drives one GSAP
  timeline with `scrub` (it follows the scrollbar with a smoothing delay). In each step the
  old chapter leaves upwards, the new one arrives from below, and the 3D shape changes.
- **Four shapes, one number.** Every particle has four target positions (attributes): sphere
  (`position`), ring (`aRing`), wave (`aWave`) and cloud (`aCloud`). The timeline tweens a ref
  from 0 to 3, `useFrame` copies it into the `uMorph` uniform, and the vertex shader blends the
  positions on the GPU. A small per-point delay (`aRandom`) makes the change look like a flock.
  No React re-render happens while scrolling.
- **Chapters are server-rendered HTML** (`[data-chapter]`) passed as children to the client
  component: all statements are in the page for search engines and screen readers. Chapter 1
  is the existing hero (`<h1>`, CSS-only entrance from ADR 008); chapters 2–4 come from the
  dictionaries (`story`), the last one links to the projects.
- **Layout decided in CSS, before any script** (`.story-stage` in `globals.css`): by default
  the chapters are stacked blocks; with scripting enabled and motion allowed they share one
  grid cell and chapters 2–4 start hidden. No layout shift when the script runs (CLS 0).
- **Phones** keep the still poster (no three.js, ADR 008): the same timeline rotates, scales
  and fades it (`[data-poster]`) with the chapters.
- **Reduced motion or no JavaScript:** no pin; the four chapters read as normal text blocks.
- **`HeroScene` and `SpherePoster`** no longer own ScrollTriggers: the story timeline is the
  single source of scroll animation for the opening.

## Revisions

- **2026-12-01 — a last chapter that invites, and a real scroll cue.** "Selected work ↓" only
  described what comes next, and the arrow was a text character. The last chapter now says
  *"Talk is cheap. Let me show you."* (label "04 / The proof"; ES *"Hablar es fácil. Déjame
  enseñártelo."*, PT *"Falar é fácil. Deixa eu te mostrar."*). Under it, a round button with an
  SVG chevron (`[data-scroll-cue]`, a link to `#work` with a translated `aria-label`) rises in
  just after the statement, driven by the same timeline, and its inner chevron bobs gently in
  CSS (on an inner span, because GSAP owns the button's transform). Hidden in chapters 1–3,
  visible without the story (no JS / reduced motion), stopped by the reduced-motion rule.
  Verified: opacity 0 → 0.77 → 1 across the last step; a click lands exactly on the projects.

- **2026-12-01 — quieter chapters, slower and smoother scroll.** The "02 / …" labels on
  chapters 2–4 were removed (each chapter is now only its statement; the `story` dictionary
  entries hold just `text`). The story felt fast and not smooth enough, so three settings
  changed together:
  - **More scroll per chapter:** `end: +=150%` per chapter change (was 100%): the same
    wheel movement moves the story less.
  - **More smoothing:** `scrub: 1.8` (was 1): the timeline catches up with the scrollbar over
    1.8 s, which reads as a camera move instead of a jump.
  - **More inertia in Lenis:** `lerp: 0.07` (default 0.1) and `wheelMultiplier: 0.85`
    (default 1). Chapter transitions use `sine` easing and a shorter travel (60 px).
  Touch screens keep native scrolling (Lenis is off there, ADR 008); they still get the
  longer pin and the scrub smoothing.

## Fixes found while testing

- **Navbar contrast while pinned.** With the hero pinned, Lighthouse measured the navbar links
  against the light page background (2.35:1) instead of the dark hero, and desktop
  accessibility dropped to 96. The `body` background is now ink: every section paints its own
  surface, so this only shows at the edges, and the navbar has a real dark background in every
  state. Back to 100.
- **Project page `<dl>`** (from ADR 003): the action links were inside the definition list,
  which may only hold `<dt>`/`<dd>` groups. They now sit next to it. Project pages: 100.

## Verification

Production build, headless Chrome with WebGL:
- Desktop: the section stays at `top: 0` for 3 screens of scroll; chapter opacity goes
  1 0 0 0 → 0 1 0 0 → 0 0 1 0 → 0 0 0 1; shapes sphere → ring → wave → cloud; then the page
  releases and reaches the projects. No console errors.
- Phone (390 px): same chapters, poster animated, no canvas.
- Reduced motion and JavaScript disabled: no pin spacer, all four chapters visible.
- Lighthouse desktop: 100 / 100 / 100 / 100 on the home and project pages. Mobile performance
  median of 3 runs: 89 (91 before; within run-to-run variation), CLS 0.

## Consequences

- ✅ The opening now tells a short story, like the reference sites.
- ✅ All text stays real HTML; nothing depends on the 3D to be read.
- ⚠️ The home page is 3 screens of scroll longer before the projects.
- ⚠️ If the JavaScript fails after the CSS decided the story layout, only chapter 1 shows
  (the rest of the site is unaffected).
