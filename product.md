# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Casting directors, film directors, producers, second-unit coordinators, and action cinema audiences evaluating **Sree Stunt** (credited as Stunt Master Sree / Stunts Sree / Sridhar) for feature film and episodic action direction. Primary conversion is a relevant production contact reaching out directly for bookings or stunt coordination.

## Product Purpose

Serve as the official digital portfolio for **Sree Stunt**, turning visits to the hero title sequence, behind-the-scenes gallery, showreel, and verified 22-film projects showcase into direct production inquiries.

Success means visitors can reach selected works, the full scrolling `/projects` filmography, and direct contact in two or fewer primary navigation actions, with zero dead ends, verified credits, and smooth performance across desktop and mobile.

## Positioning

An authentic, cinema-first portfolio anchored in 30 years of Indian film stunt craft (stunt performer since 1995; independent stunt director since 2016) across Telugu, Tamil, Hindi, Gujarati, and Punjabi cinema — verified directly against IMDb (`nm9951535`) and backed by real on-set photography, theatrical posters, and practical action reels rather than generic agency copy.

## Operating Context

- **Desktop review**: Producers and directors scrub through the 300vh cinematic hero title sequence, review the continuous behind-the-scenes gallery, watch the looping two-reel action showreel, and jump through all 22 movies on `/projects` or individual `/works/[slug]` pages.
- **Mobile review**: Casting teams and on-set coordinators open the site on phones (`stuntssree.vercel.app`), watch the native 9:16 vertical hero sequence, scan works via the low-latency mobile navigation drawer, and tap direct email or IMDb links.
- **Content ownership**: Profile copy lives in `src/content/profile.ts`, filmography in `src/content/works.ts`, and gallery photos in `src/content/gallery.ts`.

## Capabilities and Constraints

- **Stack**: Next.js 15 App Router, React 19, TypeScript, CSS Modules, GSAP + ScrollTrigger, Vitest. Static generation (`SSG`) with no database required.
- **Routes**: `/` (Hero, About, Gallery, Selected Works + Showreel, Direct Inquiries), `/projects` (scrolling 22-movie showcase with jump index), `/works/[slug]` (22 statically generated movie detail pages), `/robots.txt`, `/sitemap.xml`, and custom 404.
- **Out of scope unless approved**: Authentication, payments, CMS, third-party analytics tracking, or backend contact form.
- **Open decisions**: Replace `booking@example.com` (or configure `NEXT_PUBLIC_CONTACT_EMAIL`) and placeholder Instagram/Vimeo URLs with final owner-verified handles before final production sign-off.

## Brand Commitments

- **Brand Name**: **Sree Stunt** (`SREE STUNT`), honoring Stunt Master Sree / Stunts Sree / Sridhar.
- **Tagline**: `Action. Precision. Cinema.`
- **Palette**: Dark cinema black (`#0B0B0C` / `#18181B`) with warm golden-amber accent (`#F5B942`).
- **Footer Credit**: Includes the exact SCYTE Product Credit (`https://www.scyte.in/`) at the very bottom of the footer.
- **Integrity**: No fabricated awards, invented metrics, or unverified credits.

## Evidence on Hand

- **Verified IMDb profile**: `https://www.imdb.com/name/nm9951535/`
- **22 verified feature films & official theatrical posters**: `public/images/works/` (*Kuberaa*, *Good Bad & Ugly*, *Karthikeya 2*, *Nayika Devi: The Warrior Queen*, *Love Story*, *Rocky*, *Mirugaa*, *Dear Megha*, *Disco Raja*, *47 Days*, *Marshal*, *Ashwamedham*, *Naa Peru Surya, Naa Illu India*, *Aatagallu*, *Brand Babu*, *Fidaa*, *Nakshatram*, *Mister*, *Next Nuvve*, *Sharabha*, *Dhruva*, *Nandini Nursing Home*).
- **Owner portrait**: `public/images/profile/sree-portrait.jpg`
- **10 real on-set behind-the-scenes photos**: `public/images/gallery/gallery-01.jpg` through `gallery-10.jpg`
- **Hero & Showreel videos**: `public/media/hero-sequence.mp4` (desktop scrub), `public/media/hero-mobile.mp4` (mobile 9:16), `public/media/showreel-1.mp4`, `public/media/showreel-2.mp4`
- **Absences not to fabricate**: Third-party testimonials, press quotes, award counts, or box-office metrics.

## Product Principles

1. **Let the footage and filmography lead** — Every screen prioritizes real stunt video, theatrical posters, and on-set photography over marketing filler.
2. **Verified credits only** — Never invent film roles, awards, quotes, or statistics.
3. **Device-honest media** — Deliver all-intra scroll scrubbing on desktop and native 9:16 playback on mobile without cropping the action.
4. **Zero dead ends to booking** — Direct email and verified IMDb links stay within two actions from any route.

## Accessibility & Inclusion

Target WCAG 2.2 AA: semantic landmarks, skip-to-content link, visible `:focus-visible` outlines, keyboard-accessible mobile drawer and controls, descriptive alt text on every image, `prefers-reduced-motion` fallbacks for GSAP scrubbing and the Gallery slideshow, and zero horizontal overflow across `320px` to `1440px+`.
