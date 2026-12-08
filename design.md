---
name: Sree Stunt
description: Action. Precision. Cinema. — Cinematic editorial portfolio for Stunt Director & Action Choreographer Sree Stunt.
colors:
  bg: "#0b0b0c"
  surface: "#18181b"
  surface-hover: "#222226"
  text: "#f5f5f5"
  text-muted: "#b4b4b8"
  accent: "#f5b942"
  accent-hover: "#f8c967"
  accent-ink: "#0b0b0c"
  border: "rgba(245, 245, 245, 0.12)"
  border-strong: "rgba(245, 245, 245, 0.24)"
  danger: "#f87171"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 13vw, 8rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.08
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: "4px"
  md: "8px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "16px"
  space-4: "24px"
  space-5: "32px"
  space-6: "48px"
  space-7: "64px"
  space-8: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  work-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: Sree Stunt

## Overview

**Creative North Star: "The Soundstage Title Sequence"**

Sree Stunt is a cinematic dark-surface editorial portfolio built around practical action footage, theatrical movie posters, and real on-set photography. The interface recedes into matte charcoal surfaces so amber highlights, condensed display headlines, and real film frames carry the visual weight.

No glassmorphism, no neon glows, no decorative cards-inside-cards, and no unverified filler copy. Every surface has a clear production job: introduce the stunt director, showcase on-set craft, verify filmography credits, and route inquiries directly to email or IMDb.

**Key Characteristics:**
- High-contrast matte black (`#0b0b0c`) and dark zinc (`#18181b`) tonal surfaces with hairline borders.
- Warm tungsten amber (`#f5b942`) reserved strictly for primary CTAs, role accents, year callouts, and focus rings.
- Tall condensed display typography (`Barlow Condensed`) paired with crisp neutral body copy (`Inter`).
- Orientation-honest media framing (`16:9` widescreen video, `2:3` theatrical posters, `1:1` square posters, `9:16` mobile hero).

## Colors

Dark soundstage palette anchored by matte black, subtle zinc elevation, and a single warm tungsten-gold signal.

### Primary
- **Tungsten Amber** (`#f5b942`, `--color-accent`): Primary CTA fill, role callouts, active focus rings, hero scroll progress bar, and year highlights.
- **Tungsten Amber Hover** (`#f8c967`, `--color-accent-hover`): Hover state for primary buttons.
- **Amber Ink** (`#0b0b0c`, `--color-accent-ink`): High-contrast text on `#f5b942` buttons (WCAG AAA).

### Neutral
- **Soundstage Black** (`#0b0b0c`, `--color-bg`): Page background and media letterbox canvas.
- **Stage Surface** (`#18181b`, `--color-surface`): Cards, alternating `/projects` bands, secondary buttons, and contact panel.
- **Stage Surface Hover** (`#222226`, `--color-surface-hover`): Hover elevation for interactive surfaces.
- **Screen White** (`#f5f5f5`, `--color-text`): Primary headings and copy.
- **Slate Muted** (`#b4b4b8`, `--color-text-muted`): Supporting descriptions, metadata labels, and footer text.
- **Hairline Border** (`rgba(245, 245, 245, 0.12)`, `--color-border`) & **Strong Border** (`rgba(245, 245, 245, 0.24)`, `--color-border-strong`): Structural separation without drop shadows.
- **Error Signal** (`#f87171`, `--color-danger`): Media fallback/error status text.

## Typography

Two Google Fonts self-hosted via `next/font/google` in `src/app/layout.tsx`, wired through CSS custom properties in `src/app/globals.css`:

- **Display / Headings (`--font-display`)**: `Barlow Condensed` (weights `600`, `700`), tight leading (`0.9`–`1.08`), fluid `clamp()` sizing from `1.75rem` card titles up to `8rem` hero wordmark.
- **Body / UI (`--font-body`)**: `Inter` (weights `400`, `500`, `600`, `700`), `16px` base size, `1.6` line height, sentence-case untracked navigation and labels.

## Layout

- **Container**: Centered `1280px` max width (`--container-max`), `20px` mobile gutter / `48px` desktop gutter (`>= 1024px`).
- **Spacing Scale**: `4, 8, 16, 24, 32, 48, 64, 96px` (`--space-1` through `--space-8`).
- **Breakpoints**: Mobile-first (`640px`, `768px`, `1024px`, `1280px`). `overflow-x: clip` on `html` and `body`; `minmax(0, 1fr)` on all image-bearing grids.
- **Section Rhythm**: Sticky `72px` header → Full-viewport Hero (`300vh` GSAP pinned scrub on desktop, native `9:16` full-screen on mobile) → About (2-column portrait + bio) → Gallery (continuous horizontal filmstrip slideshow) → Selected Works (3/2/1 responsive poster grid + dual-video crossfading Showreel) → Direct Inquiries → Footer + SCYTE Product Credit.

## Elevation & Depth

Flat tonal layering with `1px` hairline borders rather than drop shadows. Scrims (`--color-overlay-strong`, `--color-overlay-mid`, `--color-overlay-soft`) provide text contrast over video backgrounds. Desktop sticky header uses `backdrop-filter: blur(10px)`; mobile header stays solid `#0b0b0c` for zero repaint lag.

## Shapes

Restrained cinema framing: `4px` (`--radius-sm`) for buttons, chips, and inline badges; `8px` (`--radius-md`) for cards, poster frames, gallery slides, and the contact panel. No pill badges or oversized rounded corners.

## Components

- **Button (`src/components/ui/Button.tsx`)**: `primary` (amber fill, black ink), `secondary` (zinc surface, strong border), `ghost` (transparent, hairline border). Minimum `48px` height, `180ms` hover transition, `:focus-visible` amber outline.
- **Header (`src/components/layout/Header.tsx`)**: Sticky `72px` bar with `/ SREE STUNT` wordmark left, desktop links right, and an always-mounted GPU-composited mobile drawer (`translate3d` + `opacity`, `Escape` focus restoration).
- **Hero (`src/components/sections/Hero.tsx`)**: Desktop `300vh` GSAP ScrollTrigger scrub synced to all-intra `hero-sequence.mp4` via demand-driven `requestAnimationFrame`; mobile `9:16` `hero-mobile.mp4` full-bleed loop; `prefers-reduced-motion` static poster fallback.
- **WorkCard (`src/components/works/WorkCard.tsx`)**: Orientation-aware `2:3` theatrical poster or `16:9` still frame (`object-position: center top`), role, amber year, condensed title, summary.
- **Showreel (`src/components/media/Showreel.tsx`)**: Stacked dual-video crossfade (`650ms` opacity blend) looping `showreel-1.mp4` and `showreel-2.mp4` muted with zero control chrome.
- **Gallery (`src/components/sections/Gallery.tsx`)**: Uniform-height horizontal marquee (`translate3d(-50%, 0, 0)`) with edge fade masks, hover/focus pause, and manual Pause/Resume button.
- **ScyteProductCredit (`src/components/layout/ScyteProductCredit.tsx`)**: Exact SCYTE SVG wordmark (`#c2b897` / `#e6d5b8`) anchored at the bottom-right of `Footer`.

## Do's and Don'ts

- **Do** route all colors, fonts, spacing, and radii through `:root` tokens in `src/app/globals.css`.
- **Do** preserve portrait (`2:3`), square (`1:1`), and widescreen (`16:9`) aspect ratios so faces and titles are never cropped.
- **Do** guard every motion feature with `prefers-reduced-motion: reduce` and visible `:focus-visible` states.
- **Don't** use `transition: all`, `100vw` widths, `backdrop-filter` on mobile headers, or invented credits/metrics.
