# 002 — Design system

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The portfolio follows a **black-and-white "creative agency" style**: huge headings,
alternating dark and light sections, small monospaced labels and very few colors.
Later steps will add scroll animations (GSAP) and a 3D scene, which must use the same
colors and motion values as the rest of the site.

The project uses Tailwind CSS v4.

## Needs

| #  | Need                                                                  |
| -- | --------------------------------------------------------------------- |
| N1 | A color palette                                                       |
| N2 | A way to combine dark and light                                      |
| N3 | Fonts                                                                 |
| N4 | A type scale that works from mobile to large screens                  |
| N5 | A single place for all design tokens, readable by CSS, GSAP and 3D    |
| N6 | Shared motion values, respecting users who prefer reduced motion      |
| N7 | Reusable base components                                              |
| N8 | Accessibility: contrast and keyboard focus                            |
| N9 | A way to see the whole system at once                                 |

## Decisions per need

### N1 — Color palette

- **Options:** pure black and white · black and white + one accent · full palette.
- **Decision:** near-black `ink` (`#0a0a0a`), near-white `paper` (`#f4f4f0`) and one
  **electric blue accent**, used only for details (links, hover, focus, selection).
- **Why:** pure `#000`/`#fff` is harsh on screens. A single accent keeps the agency look
  while giving interactive elements a clear signal. Blue connects with the blue clouds
  planned for the 3D scene.

### N2 — Dark and light

- **Options:** dark-mode toggle · follow the OS setting · art-directed sections.
- **Decision:** art-directed sections. `<Section theme="dark" | "light">` sets
  `data-theme`, and semantic colors (`surface`, `fg`, `muted`, `line`, `accent`) switch
  automatically inside it.
- **Why:** the design decides the mood of each section, like in agency sites. A global
  toggle would double the design work and break the composition.

### N3 — Fonts

- **Options:** Geist only · Geist + a display font · paid agency fonts (e.g. Neue Montreal).
- **Decision:** **Geist** for everything and **Geist Mono** for labels, loaded with `next/font`.
- **Why:** the agency feel comes mainly from size, weight and letter spacing. Geist is free
  and already installed. `next/font` self-hosts the files (no request to Google) and prevents
  layout shift while the font loads. A display font can be added later in one line.

### N4 — Type scale

- **Options:** fixed sizes per breakpoint · fluid sizes with `clamp()`.
- **Decision:** fluid scale: `display`, `h1`, `h2`, `lead`, `label`, each with its own line
  height and letter spacing.
- **Why:** huge headings scale smoothly with the viewport instead of jumping at breakpoints.

### N5 — Where tokens live

- **Options:** `@theme` in CSS (Tailwind v4 native) · `tailwind.config.js` (Tailwind v3 style)
  · plain CSS variables.
- **Decision:** `@theme` in `src/app/globals.css`. Values Tailwind has no namespace for
  (section spacing, durations) are plain CSS variables in `:root`, used with the
  `py-(--space-section)` syntax.
- **Why:** `@theme` generates Tailwind utilities **and** CSS variables at the same time, so
  GSAP and the 3D scene can read exactly the same values.

### N6 — Motion

- **Decision:** easing curves in `@theme` (`ease-out-expo`, `ease-in-out-quart`) and
  durations as variables (`--duration-fast | base | slow`). A global
  `prefers-reduced-motion` rule disables animations and transitions for users who asked for it.
- **Why:** consistent motion across CSS, GSAP and 3D, and respect for users who get
  nauseous from animation.

### N7 — Base components

- **Options:** component library (shadcn/ui, MUI) · custom components.
- **Decision:** custom `Container`, `Section`, `Label` and `Button` in `src/components/ui/`.
- **Why:** few components are needed, and the look must be unique. Libraries bring a
  generic look and code we don't need. (shadcn/ui is worth learning in a future project.)

### N8 — Accessibility

- **Decision:** every text/background pair meets **WCAG AA** (≥ 4.5:1). The accent needs
  two shades for this reason. A visible `:focus-visible` outline uses the accent color.

| Pair                              | Ratio   |
| --------------------------------- | ------- |
| ink on paper                      | 17.96:1 |
| muted-on-paper (`#5f5f5a`)        | 5.82:1  |
| accent-on-paper (`#2348ff`)       | 5.53:1  |
| muted-on-ink (`#a1a19c`)          | 7.63:1  |
| accent-on-ink (`#6b8cff`)         | 6.43:1  |

### N9 — Seeing the system

- **Options:** Storybook · a styleguide page · nothing.
- **Decision:** an internal page at `/[lang]/styleguide`, in English only and hidden from
  search engines (`robots: noindex`).
- **Why:** cheap to build and easy to show in an interview. Storybook is too heavy for a
  site this size.

## Revisions

- **2026-11-30 — after the Figma review (ADR 003):** added `surface-2` (`#e6e6e0` on paper,
  `#1a1a1a` on ink) for covers and cards, and the `animate-marquee` animation token.
- **2026-11-30 — marquee removed (ADR 003):** the `animate-marquee` token and its keyframes
  were deleted together with the marquee band.
  The design now lives in Figma ("Portfolio — Lucas Helfensteller"), with the same
  tokens as Figma variables and text styles.

## Consequences

- ✅ Components never hard-code colors: `bg-surface text-fg` works in any section.
- ✅ One file (`globals.css`) controls the entire look.
- ✅ GSAP and the 3D scene will reuse the same tokens through CSS variables.
- ⚠️ No dark-mode toggle for visitors (deliberate trade-off of art direction).
- ⚠️ A new background color would need its own accent/muted shades to keep AA contrast.

## File map

```
src/
├─ app/globals.css                 N1–N6, N8 — all tokens, themes and base styles
├─ app/[lang]/layout.tsx           N3 — loads Geist and Geist Mono with next/font
├─ app/[lang]/styleguide/page.tsx  N9
└─ components/ui/                  N7 — Container, Section, Label, Button
```
