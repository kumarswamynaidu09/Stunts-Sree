# Repository structure

> Reference status: The supplied Emergent preview exposes the title “Stunt Master Sree — Make Impact” and a JavaScript/Resume Preview gate. The supplied URL includes #works. Actual layout, media, colors, animation and behavior could not be inspected. All design and implementation details below are proposed, not verified reference observations. Replace placeholders with your own authorized content.

Proposed for a new Next.js App Router project. Adapt to existing repository conventions instead of moving files unnecessarily.
```text
project/
  docs/
    requirements.md
    design.md
    tasks.md
    product.md
    tech.md
    structure.md
  public/
    images/
      brand/
      profile/
      works/
    media/
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
      not-found.tsx
      robots.ts
      sitemap.ts
      works/
        [slug]/page.tsx
      api/contact/route.ts  # optional, only if form approved
    components/
      layout/Header.tsx
      layout/Footer.tsx
      sections/Hero.tsx
      sections/About.tsx
      sections/Works.tsx
      sections/Contact.tsx
      works/WorkCard.tsx
      media/Showreel.tsx
      ui/Button.tsx
      ui/Container.tsx
    content/
      profile.ts
      works.ts
    lib/
      content.ts
      metadata.ts
    types/
      portfolio.ts
  tests/
    unit/
    e2e/
  .env.example
  package.json
  README.md
```
## Ownership
app routes compose sections; components own presentation; content files hold owner-editable copy and data; lib holds pure reusable logic; types define data contracts. Keep secrets outside public and content directories.
## Routes
/ contains home, #about, #works and #contact. /works/[slug] contains project detail and link back to /#works. Optional POST /api/contact validates messages server-side.
## Conventions
PascalCase components, kebab-case slugs, typed props, stable IDs, accessible labels, no duplicated content constants. Use original descriptive filenames and consistent case. README documents commands, owner content editing, environment variables, deployment and tests.
