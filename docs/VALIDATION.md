# Validation

## Phase 00 audit

The clean local branch `work` matched fetched `origin/main` at `e99e052` in `DhruvSharma86/CIKS_Website`. GitHub advertised `main` as default. The sole tracked file was the project heading in README.md. No existing agent instructions, application configuration or branding files were found. Work began on `phase/00-project-foundation`. See the [asset register](ASSET_REGISTER.md) for outstanding files.

Phase 00 review passed for all eleven intended documents and 30 local links. Terminology and supplied facts matched the brief. Proposals and outstanding approvals were identified. Diff and whitespace checks found no unintended changes or credentials. No original assets were present to modify. The feature branch was verified before commit.

No application exists at this phase. Build, browser, accessibility, performance, motion and deployment results are unavailable.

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
