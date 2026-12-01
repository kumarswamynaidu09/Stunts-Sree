# Sree Stunt — Stunt & Action Portfolio

Cinematic, responsive portfolio for **Sree Stunt** (Stunt Master Sree / Stunts Sree — IMDb `nm9951535`), built with Next.js App Router, React, TypeScript, and CSS Modules according to `product.md`, `requirements.md`, `design.md`, `structure.md`, `tech.md`, and `tasks.md`.

## Routes

- `/` — Homepage (Hero, About, Selected Works, Showreel, Direct Inquiries)
- `/projects` — Scrolling full-page movie showcase of all verified feature film credits
- `/works/[slug]` — Individual movie detail pages (statically generated)
- `/robots.txt` & `/sitemap.xml` — SEO discovery routes

## Commands

```bash
npm install
npm run dev        # Start local development server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler checks
npm run test       # Run Vitest unit tests
npm run build      # Run production build
npm run start      # Serve production build
```

## Editing Owner Content

All owner-editable copy, credits, media paths, and contact details live in typed content modules:

- **Profile, bio, specialties, email, socials, showreel**: `src/content/profile.ts`
- **Portfolio works and verified credits**: `src/content/works.ts`
- **Visual assets**:
  - Hero poster & portrait: `public/images/profile/`
  - Work stills (16:9): `public/images/works/`
  - Brand mark / icon: `public/images/brand/`
  - Optional authorized showreel video & `.vtt` captions: `public/media/`

Before publishing to production, replace the draft sample text, `booking@example.com`, placeholder social URLs, and SVG slot files (`portrait-slot.svg`, `rooftop-rigging.svg`) with owner-approved assets and verified production credits.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SITE_URL`: Production canonical URL (used for Open Graph metadata, `sitemap.xml`, and `robots.txt`).
- `NEXT_PUBLIC_CONTACT_EMAIL`: Optional override for the direct booking email address.

Never place secrets in `NEXT_PUBLIC_*` variables or inside `public/` or `src/content/`.

## Deployment & Rollback

1. Run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` before deploying.
2. Deploy to a Next.js-compatible host (such as Vercel) as a preview first, and review desktop and mobile breakpoints (`320px`, `390px`, `768px`, `1024px`, `1440px`) plus keyboard navigation.
3. Configure custom domain and HTTPS once approved.
4. To roll back a release, promote the previous verified deployment in the hosting provider dashboard or revert the commit in Git and redeploy.
