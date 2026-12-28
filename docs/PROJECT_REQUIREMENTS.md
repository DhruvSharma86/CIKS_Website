# Project requirements

## Confirmed by the project brief

The Centre for Indian Knowledge Systems (CIKS) is an academic centre and department of Parul University, Vadodara, Gujarat, India. Its official website will connect Indian knowledge traditions with contemporary education, research and innovation. A.S.T.R.Ā is the associated student collective and working lab. See the [content register](CONTENT_REGISTER.md) for supplied wording and outstanding approvals.

Deliver one continuous, vertically scrolling English page for desktop, tablet and mobile. Support native scrolling and accessible section anchors with meaningful labels, reliable focus and unobscured destinations. Present all twelve founders directly, without requiring a carousel.

## Proposed sequence

1. Institutional navigation
2. Animated gurukul hero
3. Introduction to CIKS
4. Vision and mission
5. Indian knowledge domains
6. Vadodara cultural heritage
7. Director profile and message
8. Faculty and staff
9. A.S.T.R.Ā student collective and working lab
10. Twelve founding members
11. Contact information
12. Institutional footer

Section order and [layout proposals](DESIGN_SYSTEM.md) await review. The [IIT Delhi reference](https://iks-iitd.in/) may inform institutional organization and presentation only. Create an independent identity without copying layout, branding, artwork or code.

## Permanent acceptance criteria

- Target WCAG 2.2 AA. Use semantic HTML, logical headings, accessible navigation, keyboard operation, visible focus, meaningful alternatives for informative images and appropriate colour contrast.
- Reflow at narrow widths and zoom without horizontal overflow. Respect reduced motion. Preserve reading and navigation without animation and, where practical, without JavaScript.
- Optimize image delivery, reserve dimensions and lazy-load below-the-fold imagery. Avoid blocking content with motion, scroll hijacking, autoplay audio and mandatory loading screens.
- Aim for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 in production. These are provisional targets. See [validation](VALIDATION.md) for measurement.

## Institutional boundaries and exclusions

University-managed hosting is required. URL, infrastructure and approvals remain open. Prefer static delivery as proposed in [architecture](ARCHITECTURE.md). Exclude backend services, databases, authentication, runtime servers, heavy 3D and custom scrolling from current scope.

Use only verified content and authorized assets. Never invent historical claims, affiliations, certification or government endorsement. Track permissions in the [asset register](ASSET_REGISTER.md). Phase 00 covers documentation and audit only. Application setup, design execution, artwork and release belong to later phases.
