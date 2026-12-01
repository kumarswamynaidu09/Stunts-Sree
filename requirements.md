# Requirements

> Reference status: The supplied Emergent preview exposes the title “Stunt Master Sree — Make Impact” and a JavaScript/Resume Preview gate. The supplied URL includes #works. Actual layout, media, colors, animation and behavior could not be inspected. All design and implementation details below are proposed, not verified reference observations. Replace placeholders with your own authorized content.

## Scope
Build a cinematic, responsive stunt/action professional portfolio with original branding. The reference is inspiration, not permission to copy its assets or code.
## Functional requirements
| ID | Requirement | Acceptance criterion |
|---|---|---|
| R01 | Header and navigation | Logo and links to Home, About, Works and Contact; keyboard-accessible mobile menu; #works deep link works. |
| R02 | Hero | Name, role, original poster or showreel, short statement, View Works and Contact actions. Static poster works without video. |
| R03 | About | Editable biography, specialties and verified achievements; no invented credits. |
| R04 | Works | Responsive portfolio cards with title, role, year, poster and optional video. Empty list has a useful message. |
| R05 | Work details | Accessible dialog or dedicated detail page with credits and media; escape and focus restoration for dialogs. |
| R06 | Contact | Email and approved social links; optional validated contact form with success and failure states. |
| R07 | Responsive layout | No unintended horizontal overflow at 320, 390, 768, 1024 and 1440 px. |
| R08 | Accessibility | WCAG 2.2 AA target; visible focus, semantic structure, reduced-motion support, captions for meaningful video. |
| R09 | SEO | Unique title, description, social preview, canonical URL, sitemap and robots configuration. |
| R10 | Performance | Target LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms at 75th percentile when real data becomes available. |
## Content inputs
Owner name, logo, tagline, biography, verified credits, photos, authorized showreel, project metadata, email, socials and domain. Do not publish placeholder contact details.
## Out of scope
Authentication, payments, CMS and analytics until explicitly approved. No copied footage or fabricated awards.
## Definition of done
All R01–R10 checked, production build passes, links and contact tested, content approved and real-device review completed. Reference fidelity requires an accessible preview or screenshots before sign-off.
