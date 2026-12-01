# Technical architecture

> Reference status: The supplied Emergent preview exposes the title “Stunt Master Sree — Make Impact” and a JavaScript/Resume Preview gate. The supplied URL includes #works. Actual layout, media, colors, animation and behavior could not be inspected. All design and implementation details below are proposed, not verified reference observations. Replace placeholders with your own authorized content.

## Proposed stack
Next.js App Router, React, TypeScript, CSS Modules or existing Tailwind setup, static typed content, optional Motion library only if CSS is insufficient. Use maintained stable versions compatible with the repository; lock dependencies. No database required for MVP.
## Rendering
Server-render or statically generate home and work detail pages. Use client components only for mobile navigation, media controls and optional interactive features. Generate work routes from validated slugs; unknown slugs return 404.
## Media
Next Image or equivalent responsive image pipeline; WebP/AVIF where supported; explicit dimensions; prioritize hero poster only. Lazy-load offscreen assets. Do not load full showreel on initial render; use poster and deliberate playback.
## Contact
Default direct email. If form approved, use server-side validation, rate limiting, honeypot and transactional email provider. Keep provider key server-side. Return safe errors; avoid logging private message contents. If fully static export is required, use direct email or approved external form service instead of server routes.
## SEO and security
Generate metadata, OG assets, sitemap and robots; validate production canonical URL. Add appropriate CSP and security headers, HTTPS, dependency checks and safe external links. Never commit secrets; only public variables may use NEXT_PUBLIC_. Avoid raw HTML rendering of untrusted content.
## Testing
Unit tests for content validation and helpers; Playwright for navigation, project routes and mobile menu; axe accessibility checks; manual keyboard and video tests. Lighthouse mobile performance targets in requirements.md are goals, not verified results.
## Deployment
Use a Next-compatible host, e.g. Vercel, or existing infrastructure. CI runs lint, typecheck, tests and build. Preview before production. Maintain lockfile, environment example and rollback through prior deployment or commit.
