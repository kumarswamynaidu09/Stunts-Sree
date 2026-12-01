# Design specification

> Reference status: The supplied Emergent preview exposes the title “Stunt Master Sree — Make Impact” and a JavaScript/Resume Preview gate. The supplied URL includes #works. Actual layout, media, colors, animation and behavior could not be inspected. All design and implementation details below are proposed, not verified reference observations. Replace placeholders with your own authorized content.

## Proposed visual direction
Cinematic editorial portfolio: dark surfaces, high-impact typography, large action imagery and restrained motion. This is a proposed aesthetic, not a measured replica.
## Tokens
| Token | Proposed value |
|---|---|
| Background | #0B0B0C |
| Surface | #18181B |
| Text | #F5F5F5 |
| Muted text | #B4B4B8 |
| Accent | #F5B942 |
| Container | 1280px max width |
| Gutter | 20px mobile / 48px desktop |
| Spacing | 4, 8, 16, 24, 32, 48, 64, 96px |
Use a licensed condensed display font and neutral sans-serif body font; verify contrast for all states.
## Layout
- Header: wordmark left, navigation right; compact mobile menu.
- Hero: edge-to-edge poster, dark gradient overlay, strong headline, role, two actions. Keep copy readable when media fails.
- About: portrait and biography in two columns, stacked on mobile.
- Works: section heading and editorial grid, three columns desktop, two tablet, one mobile. Cards use consistent 16:9 imagery and visible text.
- Contact: simple closing statement, direct contact links and optional form; footer with copyright and socials.
## Motion
Use 180–300ms hover transitions and modest section reveals. No scroll hijacking. Disable nonessential movement with prefers-reduced-motion. Video is optional, muted if autoplayed, with pause control and static fallback.
## Responsive behavior
Mobile first; suggested breakpoints 640, 768, 1024 and 1280px. Use fluid headings with clamp(), comfortable touch targets, and responsive images. Maintain focus visibility and safe spacing.
## Fidelity review
Before locking visual tokens, obtain reference screenshots at desktop and mobile, capture section order, typography, colors, spacing, interaction states and motion. Compare screenshots side by side; revise this file rather than claiming unverified matching.
