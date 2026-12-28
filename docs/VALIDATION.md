# Validation

## Phase 00 audit

The clean local branch `work` matched fetched `origin/main` at `e99e052` in `DhruvSharma86/CIKS_Website`. GitHub advertised `main` as default. The sole tracked file was the project heading in README.md. No existing agent instructions, application configuration or branding files were found. Work began on `phase/00-project-foundation`. See the [asset register](ASSET_REGISTER.md) for outstanding files.

Phase 00 review passed for all eleven intended documents and 30 local links. Terminology and supplied facts matched the brief. Proposals and outstanding approvals were identified. Diff and whitespace checks found no unintended changes or credentials. No original assets were present to modify. The feature branch was verified before commit.

Phase 00 preceded implementation. Build, browser, accessibility, performance, motion and deployment results are unavailable.

## Future validation procedures

Record revision, environment, tools, steps, expected and observed results, defects and retest evidence. Compare against [project requirements](PROJECT_REQUIREMENTS.md).

| Area | Procedure |
| --- | --- |
| Build integrity | From a clean checkout install from the frozen lockfile. Run formatting, lint, type checks and production build in CI. Serve the output statically and inspect console and asset errors. |
| Browser compatibility | Exercise direct anchors, reload, history, links and media with Playwright in Chromium, Firefox and WebKit. Confirm on real iOS Safari and Android Chrome. |
| Responsive layouts | Check 320 CSS px through wide desktops, intermediate breakpoints, rotation, zoom and long names. Inspect horizontal overflow, hero crops and all twelve founders. |
| Accessibility | Combine automated scans with keyboard-only and screen reader walkthroughs. Check headings, landmarks, skip links, focus visibility and order, anchor offsets, alternatives, contrast, target sizes and reflow against WCAG 2.2 AA. |
| Performance | Profile cold mobile loads with CPU and network throttling. Inspect hero priority, deferred media, layout shifts and long tasks. Compare real-user 75th percentile LCP, INP and CLS by device class when available. Keep lab diagnostics separate from field results. |
| Animation | Check stationary layers during scroll and resize. Test pause controls where required, reduced motion toggles, script failure, offscreen work and uninterrupted keyboard and touch scrolling. |
| Content accuracy | Compare every published field, spelling, count, link and claim with the approved revision in the [content register](CONTENT_REGISTER.md). Obtain reviewer sign-off. |
| Asset integrity | Compare original checksums, confirm permissions and inspect delivered variants, transparency, aspect ratios, attribution and fallback formats. Exclude private references. |
| Deployment compatibility | Serve the built site at root and nested paths. Check fragment entry, refresh, case-sensitive URLs, MIME types, caching and security policy. Confirm rollback and approval before release, then repeat smoke checks at the authorized URL. |

## MVP sprint results

TypeScript, ESLint and Vite production builds passed. The [Playwright smoke suite](../tests/smoke.mjs) passed on Chromium 156.0.8078.79 for both root and nested `/ciks/` builds. See the [README](../README.md) for commands.

- 320×640, 360×800, 390×844, 768×1024, 1024×768 and 1440×900 showed zero horizontal overflow, no measured heading clipping, visible hero actions and expected founder column counts.
- Verified keyboard skip link, menu activation, Escape, touch navigation, anchor offsets, return to top, twelve founders, leadership and staff placeholders, image loading and console errors.
- Verified pause and resume, parallax and cleanup across two reduced-motion switches. Automated axe WCAG A/AA tag scans reported no violations at 390 and 1440 after correcting the home link name.
- Real-device, Safari, Firefox, screen reader, full manual WCAG review, field performance and university hosting validation remain open. No Core Web Vitals compliance claim.

## V2 heritage refinement

TypeScript, ESLint, root and /ciks/ static builds passed. Chromium 156 Playwright runs on both paths passed the six MVP viewport checks, navigation, direct mobile founders load, axe scans, asset and console checks. Verified reduced-motion static layout, two motion preference cycles with cleanup, absent hero pause control, four desktop leaves reaching and holding ground positions, bird exit and matching door angles forward and backward. A mobile midpoint check gave opposing 45.5 degree angles.

Inspected eleven Chromium captures including both hero sizes, closed, halfway and open doors, Vision and Mission, domains corridor, leadership, A.S.T.R.Ā and both full founder galleries. All twelve mounts use placeholders. The figurative scene, real-device and cross-browser review and field metrics remain pending.

## V3 walkthrough

Passed TypeScript, ESLint, Vite production build and Chromium 156 smoke checks. The suite checks responsive layout at 320, 360, 390, 768, 1024 and 1440px, all twelve founders, assets, console errors, anchors, mobile controls, automated axe scans and reduced motion. The enhanced checks cover camera clearance, both opening angles, reverse travel, cleanup and a mobile cold load to #vision.

Reviewed desktop captures at 0%, 20%, 35%, 50%, 65%, 75%, 85% and 100%, plus mobile entry, opening and arrival. Inspected the corridor, domains, heritage, leadership, collective, gallery, contact and reduced-motion hall. These checks do not establish physical device performance or historical authenticity.
