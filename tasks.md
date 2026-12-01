# Implementation tasks

> Reference status: The supplied Emergent preview exposes the title “Stunt Master Sree — Make Impact” and a JavaScript/Resume Preview gate. The supplied URL includes #works. Actual layout, media, colors, animation and behavior could not be inspected. All design and implementation details below are proposed, not verified reference observations. Replace placeholders with your own authorized content.

Execute in order. Update checkboxes only after verification. Requirements IDs are defined in requirements.md.
## T0 — Reference and content
- [ ] Obtain an interactive preview or screenshots; record observed design separately from assumptions.
- [ ] Collect approved brand assets, biography, credits and media rights.
- [ ] Confirm section order, accent color and contact method with owner.
## T1 — Foundation
- [x] Inspect existing repository before changing it; preserve working features.
- [x] Establish Next.js/TypeScript project if starting fresh; configure lint, types and environment example.
- [x] Implement tokens, fonts, global styles, accessible primitives and responsive container.
## T2 — Core UI
- [x] Build header/mobile menu and anchor navigation (R01).
- [x] Build hero with image fallback and media controls (R02).
- [x] Build about section with editable content (R03).
- [x] Build works grid and work detail routes (R04–R05).
- [x] Build contact and footer (R06).
## T3 — Quality
- [ ] Test breakpoints and keyboard navigation (R07–R08).
- [x] Add metadata, social sharing, robots and sitemap (R09).
- [ ] Optimize images, fonts and video; run Lighthouse (R10).
- [ ] Test broken media, empty works, invalid data, contact errors and reduced motion.
- [x] Verify no false claims, third-party assets without permission, or exposed secrets.
## T4 — Release
- [x] Run lint, typecheck, automated tests and production build.
- [ ] Review desktop/mobile screenshots against approved reference.
- [ ] Deploy preview; obtain owner approval.
- [ ] Configure domain, HTTPS and any contact service; smoke-test production.
- [x] Document content editing, deployment and rollback.
## Rule for coding agents
Read all six files first. Implement in small phases; do not replace the existing stack without justification. Report changed files, checks run and blockers at each milestone.
