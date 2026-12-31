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

## V4 camera and handoff

npm run check, npm run lint, npm run build and npm run smoke against the root preview passed. Chromium 156 checked the previous six widths, overflow, both navigation layouts, assets, errors, automated accessibility scans, twelve mounts, settled leaves, the door sequence, camera turn midpoint and endpoints in both directions, reduced-motion cleanup and mobile fragment loads. Inspected captures of the opening, reading position, desktop and phone turns, corridor, heritage, leadership, collective, founder frames and contact.

An early headless Chromium sample showed long rendering tasks. Replaced changing shadow paints with opacity layers, removed moving blur filters and scoped compositor hints to the stage vicinity. A local 1280 × 800 development probe stepped through three equal travel intervals, 12 animation callbacks each. Mean callback gaps by interval were approximately 209/318/265 ms before those changes and 35/33/56 ms afterwards. The latter sample spent about 1 ms in layout via CDP Performance metrics. This short comparison includes browser scheduling and variable machine load. It cannot establish device performance. The turn remains the most expensive phase in that sample. Repeat on hardware, Safari and Firefox. Nested hosting was not retested in V4.

## V5 visual review on feature/complete-ciks-website

Based on be69318. TypeScript, ESLint, production and review builds passed. Run npm run build, serve dist with npm run preview and run npm run smoke. Repeat after npm run build:review. Check the output directory after a clean production build for absence of gurukul, gate, hall, corridor and garden studies. An earlier shared conditional left unused images in dist. The inline import condition fixed this.

Chromium 156 passed the suite in both modes at widths 320, 360, 390, 768, 1024 and 1440 with zero horizontal overflow. Checks include keyboard and anchor navigation, reduced motion, forward and reverse door travel and turn, persistent leaves, twelve portrait mounts, seven entries, axe samples, asset decoding, console and HTTP errors.

Inspected 1440 × 900 and 390 × 844 review captures. Counted one guru and twelve students in three groups of four. Checked closed and opening gate, interior, turn, knowledge corridor, heritage guide, leadership, complete gallery and contact. Corrected dark gaps behind the moving exhibit and rechecked the crossing. Twelve frames still use placeholders.

Remaining checks include real phone performance, non-Chromium engines, precise perspective, artwork approval and editorial verification. The district and Gujarat Tourism websites were inaccessible from this workspace. The text describes design inspirations and avoids dates or detailed historical claims.

## V6 continuity review

Based on b098e22. TypeScript, ESLint, production and review builds passed. Chromium 156 passed npm run smoke on both builds, including no horizontal overflow at the six V5 widths, keyboard navigation, cold anchors, motion preference changes, doors, forward and reverse coverage checks, twelve founder frames and browser error checks.

Inspected review frames at 0, 25, 40, 50, 60, 65, 75, 90 and 100 percent of the turn on 1440 × 900 and 390 × 844. For a frame at fraction u, scroll from the sticky start by (0.99 + 0.69 × u) / 1.68 of travel and wait for scrub to settle. The hall stayed still through 25%. No exposed join or double post appeared at the switch. Inspected the other chapter thresholds. Replaced a mismatched strip of pavement below Knowledge with a painted beam.

The first 568 × 320 trial clipped Mission. Compact side-by-side panels now fit from y 106 to 286. Measured the complete exhibit at ten viewport sizes. Added resize and reading bounds assertions to the smoke suite. A 10-second Chromium recording at 1100 × 700 captured continuous forward and reverse scrolling. The partition bounds covered the stage at both changes. Device frame rates remain unverified. Timber detail softens up close. Test on real phones and other engines before release.

## V7 manuscript and artistic review

Feature branch based on 23da6bd. Run the [guide](MANUAL_EDITING_GUIDE.md) checks in both modes. TypeScript, ESLint, Vite production and local artwork review builds passed. Chromium 156 passed both builds. The suite exercises 320, 360, 390, 768, 1024 and 1440px widths, direct anchors, keyboard and touch navigation, reduced motion, forward and reverse hinge states, console and HTTP errors, image decoding, heading overflow and axe samples. The reading bounds test includes 568 × 320 landscape.

Inspected desktop and phone captures of the AI-assisted Gurukul, open and closing book, index, director and founder gallery. Counted one teacher at left and three rows of four learners. Checked the bird in open sky, elliptical leaf silhouettes and leaves on clear ground. The landing test now waits for every staggered descent and rotation to finish before comparing resting positions. Audit the visual paths again whenever the painting changes.

The hall and both exhibits move as one plane, followed by a reading hold. The first recording exposed a text overlap. Separating the arcade dissolve from the book lift cleared it. A Chromium recording at 1100 × 780 showed the hinge at x 550 in both directions. The scholarly chamber stays separate from the text, with shelves, daylight and a low seat. All twelve founder mounts remain placeholders. The former heritage list, navigation item and partition are absent. Compared all 33 fields of the eleven records against the uploaded brief, ignoring indentation.

The production axe scan initially reported the oversized fallback floor behind the first domain labels. Bounded the floor to its chamber and provided an ivory background under the paper texture. Retest passed. Real-device performance, cross-browser rendering, final accessibility review and institutional approvals remain outstanding.

## V8 cinematic knowledge book & leadership refinement

Branch `feature/ciks-v8-knowledge-book` based on `e46ad67` (PR #8).

- **Static checks & builds**: `npm run check` (`tsc --noEmit`), `npm run lint` (`eslint src`), `npm run build` (production), and `npm run build:review` all passed with exit code 0.
- **Asset gate verified**: Clean production `dist/assets/` contains zero AI-assisted review artwork (`gurukul`, `gate`, `hall`, `corridor`, `study`, `garden`). Review build includes all six WebP studies.
- **Browser validation (`1280×712` desktop & `390×844` mobile on `vite preview`)**:
  - Gurukul hero preserves 1 teacher and 12 students (3 rows of 4).
  - Entrance doors open (`±91°`), camera approaches and holds on the Vision & Mission boards, retreats smoothly to reveal the full room before closing, frames the room as an open book spread, closes to the heritage-maroon/gold CIKS cover, and reopens to the Index preview. Follow-up polish centered the closed cover (`xPercent: -25` during cover hold, returning to `0` on reopen) and deepened the book-stage vignette.
  - `#domains` Knowledge Book defaults to the two-page Index (6 left / 6 right = 12 slots: 11 approved reference entries + 1 clearly marked pending 12th slot). Selecting Chapter 03 (`Gaṇita`) opens only Chapter 03 with `Return to Index`, `Previous`, and `Next` controls; `Return to Index` restores the Index cleanly. Mobile stacks to a single vertical column with zero horizontal overflow.
  - `#leadership` preserves the approved `study.webp` room and transparent dark-wall right column with `UNDER THE GUIDANCE OF` hierarchy and pending portrait/message/bio states.
  - Separate `Faculty` and `Staff` corridor sections render cleanly without unnecessary pinning while empty.
  - `#founders` retains exactly 12 founder frames.
  - No horizontal overflow on desktop (`1265px` in `1280px`) or mobile (`375px` in `390px`).
  - Note: headless browser reported a single `403` on favicon `assets/hero/leaf.svg`; direct HTTP check (`curl`) confirmed `dist/assets/hero/leaf.svg` serves `200 OK` with mode `0644`.
- **Open items**: Official logos, authoritative 12th domain, approved Director name/portrait/quote/bio, approved Faculty/Staff rosters & portraits, confirmed 12 founder identities, release approval for the six AI-assisted studies, and real-device/cross-browser performance review.

## V9 unified Knowledge Book & Chessboard Experience

Branch `feature/ciks-v8-knowledge-book` (V9 on top of V8 `1b105d0`).

- **Static checks & builds**: `npm run check`, `npm run lint`, `npm run build` (production), and `npm run build:review` all passed with exit code 0.
- **Asset gate verified**: Production `dist/assets/` cleanly excludes all seven AI-assisted review assets (`gurukul`, `gate`, `hall`, `corridor`, `study`, `garden`, `chessboard`). Review build includes all seven WebP files.
- **Targeted browser validation (`1280×712` desktop & `390×844` mobile on `vite preview`)**:
  - Gurukul hero preserves 1 teacher and 12 students (3 rows of 4).
  - Unified Knowledge Book: Vision & Mission → retreat → closed maroon/gold CIKS cover → opens **the same physical book** directly to the real interactive **11-domain Index** (6 left / 5 right + restrained lotus ornament). Zero dummy index lines, zero duplicate `#domains` section, zero 12th placeholder. Clicking `03 Gaṇita` opens only Chapter 03 (`3 / 11`) and `Return to Index` restores the Index cleanly.
  - Chessboard Leadership (`#leadership`): `chessboard.webp` loads cleanly with book-on-table → full board → `King` (`UNDER THE GUIDANCE OF` / `Name pending` / `Director, Centre for Indian Knowledge Systems` / `Parul University`) → `Queen` → `Bishop` → `Knight` → `Rook`. Clamped camera pan eliminated the left-edge brown gap on entry.
  - Founding A.S.T.R.Ā Pawns (`#founders`): **exactly 8 founding pawns (`01`–`08`)** render cleanly at full card width (`256px` desktop, mobile swipe corridor with Prev/Next controls), dark-brown framing, gold brass plaques, crisp pawn silhouettes, zero text overflow or clipping, and zero duplicate 12-slot gallery.
  - Separate `Faculty` and `Staff` corridors, `A.S.T.R.Ā`, `Contact`, and `Footer` render cleanly with zero horizontal document overflow.
  - Post-inspection CSS fixes removed legacy `#domains { width: min(88%, 1340px) }` so the book-stage dark scrim spans 100% viewport width, and neutralized global `article` / `article:before` rules so opened Chapters match the Index spread edge-to-edge.
- **Open items**: Official logos, approved Director name/portrait/quote/bio (`King`), identities/portraits for `Queen`/`Bishop`/`Knight`/`Rook`, confirmed names/portraits for the **8** founding A.S.T.R.Ā pawns, Faculty/Staff rosters & portraits, visual/usage clearance for the 7 AI-assisted review studies, and real-device/cross-browser review.

## V10 targeted corrections validation

Branch `feature/ciks-v8-knowledge-book` (on top of `f21563e`).

- **Static checks & builds**: `npm run check`, `npm run lint`, `npm run build` (production), and `npm run build:review` all passed with exit code `0`.
- **Asset gate verified**: Production `dist/assets/` cleanly excludes all seven AI-assisted review studies (`gurukul`, `gate`, `hall`, `corridor`, `study`, `garden`, `chessboard`). Review build includes all seven.
- **Browser validation (`1280×712` desktop & `390×844` mobile on `vite preview`)**:
  - Header logos (`CIKS.webp` circular + `pu_logo1.webp` horizontal transparent) render crisply with zero distortion or overflow on desktop and mobile.
  - Book backdrop is a clean opaque warm ivory/parchment studio gradient — no Vision/Mission boards, pillars, doors, or palace walls remain visible.
  - **Closed book**: centered maroon/gold cover with crisp circular `CIKS.webp` logo, zero exposed left page outside the cover.
  - **~50% open**: clean inner parchment left, Chapters `07–11` right.
  - **~75% open**: explicit face visibility swap at `-90°` plus `translateZ(1px)` eliminated all mirrored `"SKIC"` / logo / `"ytisrevinU luraP"` bleed-through.
  - **Note on ~25% open**: the browser validator observed a thin parchment/text edge (`IN... 0...`) near the lifting cover at `scrollY ≈ 2560–2620`; the right page begins uncovering as the cover swings open (`rotateY(-45deg)`). Further real-device frame-by-frame tuning of the right page inset can be done on request.
  - **100% open Index**: clean 11-domain spread (6 left `01–06`, 5 right `07–11` + lotus ornament). Reverse scrolling smoothly closes and reopens the book. Chapter `03` (`Gaṇita`) opens cleanly and `Return to Index` restores the Index.
  - **Removed sections**: `#faculty`, `#staff`, and `#astra` are absent from the DOM. Both `A.S.T.R.Ā` and `Founders` nav links resolve to `#founders` and scroll directly to the 8 founding pawns.
  - **Preserved**: `#leadership` Chessboard, `#founders` 8 pawns (desktop & mobile swipe), Contact, Footer, and zero horizontal document overflow.

## V11 final visual refinements validation

Branch `feature/ciks-v8-knowledge-book` (on top of V10 `a910870`).

- **Static checks & builds**: `npm run check`, `npm run lint`, `npm run build` (production), and `npm run build:review` all passed (exit code `0`). Production `dist/assets/` excludes all seven AI-assisted review studies.
- **Browser validation (`1280×712` desktop & `390×844` mobile on `vite preview`)**:
  - **Knowledge Book**: clean warm ivory backdrop, hardcover thickness, stacked gilt paper edges, binding curvature, 11 domains (6 left / 5 right), curved 4-segment page-turn leaf (`03 Gaṇita` -> `Return to Index`), and moving cover cast shadow — **PASS**.
  - **Leadership (`#leadership`)**: exact V11 King order (`King / Rājā` badge → `Under the Guidance of` → 3:4 antique-gold frame with `"Director's Portrait"` → name → designation → `Parul University` → quote → bio). Queen, Bishop, Knight, and Rook all render with 3:4 portrait frames (`132×176` desktop, `104×138.66` mobile, exact `0.75` aspect ratio) — **PASS**.
  - **Founders (`#founders`)**: all 8 founding pawns (`Founder 01`–`08`) render with 3:4 portrait frames (`226×301.33`, exact `0.75` aspect ratio) — **PASS**.
  - **Zero horizontal overflow** on desktop (`1265px`) and mobile (`375px`); `#faculty`, `#staff`, and `#astra` absent (`count = 0`) — **PASS**.
  - Non-blocking note: headless browser reported `403` on favicon `assets/hero/leaf.svg` (earlier direct HTTP `curl` returned `200 OK`).

## V12 continuous cinematic library experience validation

Branch `feature/ciks-v8-knowledge-book` (on top of V11 `52bf7a2`).

- **Static checks & builds**: `npm run check`, `npm run lint`, `npm run build` (production), and `npm run build:review` all passed (exit code `0`). Production `dist/assets/` cleanly excludes all seven AI-assisted review studies.
- **Browser validation (`1280×712` desktop & `390×844` mobile on `vite preview`)**:
  - **Gurukul & header logos**: 1 teacher, 12 students, `CIKS.webp` + `pu_logo1.webp` crisp — **PASS**.
  - **Doors → Library (`study.webp`)**: palace doors swing open straight into the Library (zero Vision/Mission wall boards, zero Director info) — **PASS**.
  - **Persistent CIKS hardcover**: burgundy/gold cover with official circular `CIKS.webp` logo, zero exposed left page when closed, zero mirrored text across `0° → -180°` — **PASS**.
  - **Vision & Mission introductory spread**: Left = Vision (`I`), Right = Mission (`II`), decorative corner borders, ribbon tabs (`Vision & Mission` / `Index (11 Domains)`) — **PASS**.
  - **11-domain Index & chapter interaction**: 6 left (`01–06`) + 5 right (`07–11` + lotus ornament); clicking `03 Gaṇita` opens only Chapter 03 and `Return to Index` restores the Index — **PASS**.
  - **Book close → Chessboard (`#leadership`) & Founders (`#founders`)**: enlarged King card (`Rājā · Leadership`, 3:4 `DIRECTOR'S PORTRAIT`), Queen/Bishop/Knight/Rook, and 8 founding pawns — **PASS**.
  - **Navigation shortcuts & reverse scrolling**: `Vision`, `Domains`, `Leadership`, `A.S.T.R.Ā`, and `Founders` all land accurately; reverse scrolling restores Vision/Mission, closed cover, and opening doors cleanly — **PASS**.
  - **Mobile (`390×844`) & overflow**: zero horizontal overflow; `#faculty`, `#staff`, `#astra` absent — **PASS**.
  - **Post-inspection polish**: clipped `.scroll-turn-wrapper` strictly inside the book's paper area (`inset: 58px 20px 20px; overflow: hidden`), overlapped 8-segment `CurvedPageSheet` strips without vertical border seams (`left: 90%; width: 108%`) and softened per-segment bend (`-7°` max), tightened closed cover sizing (`min(88vw, 108svh, 1040px)`) so the bottom gold border fits cleanly in `1280×712`, and sped table book fade-in.

## V13 spatial library and physical paper

Use Node 24 and npm ci. Run npm run lint, npm run check, npm run build and npm run preview. Run npm run smoke -- http://localhost:4173/ against the preview. For review run npm run build:review -- --outDir /tmp/ciks-review followed by npm run preview -- --outDir /tmp/ciks-review --port 4193 and point smoke at that URL. Confirm the release assets omit library, wood, study and the review module. Keep review materials local.

The old Chromium test stopped at its obsolete twelve-founder assertion. The updated smoke suite checks eight pawns, five leadership slots, thirteen frames, eleven entries, navigation, focus, skip links, axe in reduced motion at 390 and 1440, deep links, explicit selection, Escape, interruptions, resizing, preference changes and simulated missing WebGL2. The draft label contrast finding was corrected. Software rendering under load extended the original chapter tween. Chapter time now uses elapsed animation-frame time.

For visual QA, start at the passage top minus the sticky header. Multiply passage height less facade height by route time divided by five. Sample each cue at 0, 10, 25, 50, 75, 90 and 100 percent. Include the reading holds, both sheet directions and one additional facade height after withdrawal for the chessboard transition. Sample chapter time separately on click and return. Verify a single opaque binding in the doorway, floor depth, disappearance of the shelf before reading, visible page margins, readable verso, a stable index and untouched portrait frames. Repeat direct navigation during motion and inspect narrow layouts.

Chromium 156 with software WebGL was used for desktop review, 390×844 phone and 768×1024 tablet emulation. The desktop sweep and separate chapter samples cover fourteen intervals. A continuous browser capture was encoded at fixed playback speed. These checks cannot establish smooth hardware frame rates or physical touchscreen behavior. Test iOS Safari, Android and hardware GPUs before release. The review scene module is about 125 kB gzip and the two review textures total about 961 kB transferred before caching.

V13 results at handoff — lint, TypeScript, production and review builds passed. Chromium smoke passed against dev review art and production preview. All eleven chapter buttons were exercised individually with a comparison between reader and source paragraphs, page captures and a return to the index. Review and production differ deliberately in shelf and desk detail. The original WebP studies remain excluded from release.

## V14 illustrated study

Run npm run check, npm run lint, npm run build and npm run build:review. Preview each output in its own directory. Both should include the same study.webp and exclude the archived V13 shelf and desk images. Run npm run smoke -- followed by the local URL. The script checks cold #vision and repeated navigation, Escape, wheel lock, focus return, Mission keyboard and touch access, wall placement, chapter selection, interruption, viewport changes, reduced motion, accessibility scans and missing WebGL2. Run against a stable server without hot reloading during the checks.

Inspect the door at 0.34, 0.54 and 0.72, wall at 1.45, approach at 2.18 through 2.8, hinge at 2.98 through 3.16, index at 3.66, withdrawal through 5 and handoff one stage later. Test both wall buttons, dialog close and re-entry. Inspect the desk lip, brass lamp, adjacent book spines and former painted folio area in close-up. Sample the chapter turn at 0%, 10%, 25%, 50%, 75%, 90% and 100% in both directions. The review uses Chromium software WebGL with 1200×790, 768×1024 and 390×844 CSS pixel viewports. Repeat on physical mobile devices before release.

V14 handoff results — lint, TypeScript and both builds passed. Chromium 156 smoke passed on the development server and production preview. All six reflow sizes from 320 to 1440 CSS pixels passed. At the three visual test sizes both frames grew by approximately 4.16% on hover. The study file in each build matched the repository SHA-256. The original deformation module and profile data are unchanged.

## V15 book and tabletop

TypeScript, ESLint, production and review builds passed. Chromium 156 smoke passed on the production preview, including six reflow widths, Domains highlighting, pointer feedback, keyboard chapter access and resizing across the mobile breakpoint with the index and a chapter open.

Additional browser checks covered incremental and rapid scrolling, reversing within opening and closing, interrupted chapter turns, the Domains shortcut and repeated index returns. Opened each of the eleven entries and matched the enlarged paragraph to its source. Inspected the illustrated desk approach, 0%, 25%, 50%, 75% and 100% of opening and closing, and seven samples in each direction of the chapter turn. Checked 390×844 and 768×1024 layouts alongside desktop.

A separate browser geometry check sampled 101 cover angles followed by 100 sheet positions. The bound vertices on both printed stacks and the shared leaf stayed within 0.000001 scene units of the hinge. Both open boards touched the desk and extended equally from the spine. These checks used software WebGL. Physical phones, Safari and sustained GPU performance remain unverified.

## V16 continuous route

Run the production and review builds separately. Run the Chromium smoke suite against each preview. In addition to the V15 checks it now follows all six shortcuts, checks the active location and scroll target, tabs across all eight portraits, opens and closes each dialog and compares the name to its plaque. The static path checks all 13 portrait frames and all eleven domain records.

For the visual sweep use the time table in [animation architecture](ANIMATION_ARCHITECTURE.md). Sample every 0.1 unit from 0 to 20 and back. Compare the view through each opening before and after crossing the threshold. Check the target room while the arch still fills the foreground. Check the book, five leadership positions, both end windows, portrait plaques and Contact on phones as well as desktops. Exercise changes of direction and interrupt each turn.

V16 verification used Chromium 156 with software WebGL. TypeScript, ESLint, release and review builds and both smoke runs passed. Six static widths from 320 to 1440 passed reflow checks. A separate cold #founders load and touch test at 390×844 opened all eight profiles. Resizing through 1260×800, 768×1024 and 390×844 at 6.91, 14.39, 17.24 and 19.32 retained the same visible rooms with less than 0.002 unit of timing drift. Rapid direction changes returned the board to the same transform.

The final production Contact background uses the existing courtyard, canopy and garden layers. A targeted desktop and phone pass after that adjustment checked Leadership, Founders, the exit and Contact. The browser issued no additional requests on this part of the route after Leadership had settled. The review garden remains separate. The fixed-rate capture shows scroll positions, and cannot establish hardware frame rate. Test physical touch devices and Safari before release.

## V17 walkthrough

Compared ddf658d with V17 in Chromium 156 using the same viewport and document scrollHeight minus innerHeight after guided setup. The 1280×800 route fell from 17,286 to 11,788 pixels (31.8%). At 390×844 it fell from 19,296 to 12,965 pixels (32.8%). Measurements include all twelve student positions.

- ESLint, TypeScript, production and review builds passed. Chromium smoke checks covered 320, 360, 390, 768, 1024 and 1440px widths, fragment navigation, dialogs, keyboard access, reduced motion, missing WebGL2, axe checks, overflow, console errors and failed responses.
- Additional browser checks sampled forward and rapid reverse travel. Both curtains covered the stage at 7.10 and 14.15. Rope rotation changed sign on reversal. All twelve profiles opened by keyboard. At phone width all twelve also opened using direct touchscreen coordinates. Locator-based tapping timed out on a moving target, so the phone pass tapped the visible frame centres.
- Matched the Vision and seven Objectives against the supplied PDF after whitespace normalization. Browser-only fixtures verified event sorting, secondary photo opening, Escape and focus restoration. The shipped event list stays empty.
- Compared production assets using gzip level 6. Combined JS and CSS fell from 268,913 to 267,284 bytes. Canvas instrumentation counted 24 draws over 800ms in view and zero over 800ms after leaving the garden.
- These checks used software WebGL. Physical phone performance, Safari, assistive technology testing and final image crops with approved content remain open. Recheck mobile rope alignment, dialog return focus and water motion on hardware before release.

## V18 targeted checks

- The first curtain interval decreased from 2.11 to 1.24 route units (41.2%). Each moving half decreased from 0.971 to 0.62 (36.1%). The scene changes at peak closure without a hold. Later anchors moved earlier by 0.87 units, preserving the full student journey.
- Chromium with software WebGL at 1280×800, 390×844 and 844×550 verified logo order and aspect ratios, curtain coverage on both sides of 6.66, chess copy during reopening, title clearance throughout all twelve positions and opposite swing directions after reversal. Screenshots confirmed the uninterrupted garden. Desktop and phone scroll distances were 11,348 and 12,484 pixels respectively.
- ESLint, TypeScript, production and review builds passed. Browser emulation does not establish physical device performance.
- Both builds passed the Chromium 156 smoke suite at six widths from 320 to 1440px, including the new branding and fixed-title assertions.

## V19 targeted checks

The A.S.T.R.Ā anchor to stage exit decreased from 5.09 to 3.16 units (37.9%). The moving rope interval decreased from 4.59 to 2.73 units (40.5%). The final position holds for 0.15 units. Earlier sections retain their scroll rate within rounding.

Chromium 156 with software WebGL at 1280×800, 390×844 and 844×550 verified hit targets during approach and reverse travel, touch dialogs, full open spreads and page turns, pendulum reversal and the last portrait. Three browser-only event records across two years, including two in the same month, verified descending order, derived image paths and opening a secondary photograph with Enter. No test records ship. Real event photographs and physical device performance remain unverified.

The smoke suite checks the frame centres and separation because hover and focus change their outer edges. It traverses all twelve display-only portraits and verifies the fixed heading. ESLint, TypeScript, both builds and both smoke runs passed at six widths from 320 to 1440px.

## V20 event albums

The repository has no approved event folders. The empty state remains in place. Use the [editing guide](MANUAL_EDITING_GUIDE.md) for folder maintenance.

A separate production build at /CIKS_Website/ used eight temporary folders across two months with solid colour test images. Chromium 156 at 390px and 1280px verified newest-first order, horizontal scrolling without page overflow, keyboard and touch opening, vertical scrolling, image aspect ratios and numeric photo order. Back, outside click and Escape restored both scroll positions. Background scrolling was locked. The phone test used reduced motion. The build emitted original files and smaller WebP variants. Removing a photo or event updated discovery and a missing cover raised a validation error. No fixtures ship.

ESLint, TypeScript, production and review builds, and both six-width smoke runs passed.

## V21 parchment and Saptotsav

Compared the six uploaded JPEGs with both their imported files and ordered production originals byte for byte. Photo 1 is the album cover and the first of six gallery images. The production build at /CIKS_Website/ emitted two additional WebP sizes per photo. Smoke tests now decode lazy album covers before checking assets and verify the final objective fits inside the scrolled reader.

Chromium checks compared both statement texts with their source DOM, sampled the roller animation, scrolled to the end of each statement and compared scroll position and painting transform before and after closing. Gallery tests used direct taps, Back, outside clicks and Escape. Date and description remain unconfirmed.

ESLint, TypeScript, production and review builds passed. Both six-width smoke suites passed. The review suite needed one unchanged rerun after a timeout navigating from Contact to Syllabus. Direct gallery taps restored both scroll positions at 1280×800, 390×844 and 844×550.

## Responsive stabilization on ANTIGRAVITY

Chromium 156 with Playwright and SwiftShader. Check the review build with npm run smoke, including reduced motion, keyboard and touch controls, section geometry, the mobile menu, fragment navigation, guide, dialogs, albums, reverse travel, all twelve portraits and disabled WebGL. The geometry matrix covers 320, 360, 390, 412, 430, 768, 1024, 1440 and 1920 px widths. Automated axe checks cover the static path at 390 and 1440 px.

At 390 × 844 the old static About and Vision both began at y=795. After the fix About ends where Vision begins at y=1132, and Syllabus follows at y=3011. Touch emulation verified a height change from 844 to 787, animated roller separation and return, all six gallery decodes, Back, Escape and outside dismissal with scroll restoration. At 320 × 640 the curtain gather reached 0.999996 and 1 at the respective switches, with full visual coverage from the overlapping panels.

### Local review profile

Compare 2733685 to the optimized rendering pass. Use a fresh Chromium context at DPR 1, wait for network idle and the guided ready state plus 800 ms, then sum image resource encodedBodySize entries including repeat requests. Sample CDP Performance metrics across 60 equally spaced instant scroll positions on successive animation frames from passage start to end, then allow 450 ms for settling. Single runs in the cloud vary with software rendering and host load.

| Width | Initial image bytes | Script time | Style recalculations | Layout count | Scroll sample elapsed |
| --- | --- | --- | --- | --- | --- |
| 390 | 4,391,066 → 1,880,536 | 1.644 → 0.647 s | 151 → 136 | 10 → 14 | 4.433 → 6.817 s |
| 1440 | 4,391,066 → 2,149,484 | 4.886 → 2.600 s | 147 → 125 | 10 → 12 | 11.566 → 9.833 s |

The native rail remained 9579 and 9828 px respectively. The mobile elapsed time increased despite lower scripting cost. Recheck frame pacing and address-bar resizing on physical Android Chrome and Safari with hardware acceleration before making an FPS claim.

An isolated 390 px repeat measured 3.650 → 5.383 s elapsed, 1.162 → 0.689 s script time and 155 → 137 style recalculations. The slower wall time reproduced. Production and review Chromium smoke runs passed. After adjusting the guide clearance, a 320 px visual retest confirmed the About panel, board introduction and all five leadership captions clear the arrow.

## Direct interaction checks

Chromium 156 with touch emulation and mouse input. On the review build, tapping each front-rank button at 320, 390 and 768 px showed its own profile. Repeated the check with a mouse at 1024 and 1440 px. At 390 × 844 a native horizontal swipe advanced from member two to three with the page still at 8527 px. A vertical swipe then moved the page to 8742 px while retaining member three. The source order remains Vision followed by twelve members. After resizing between 320 × 540, 390 × 844 and 768 × 1024, verified all five pieces were in view and the last nameplate cleared the controls at each size.

The smoke suite checks immediate piece selection and Escape, arrow travel, mouse drag, horizontal navigation through all twelve members, independent vertical travel to Events and back, stationary heading, reverse scrolling, keyboard navigation, dialogs, albums and the static fallback. Retest native momentum and safe areas on physical Android Chrome and iOS Safari.

Both smoke runs passed. In a 390 × 844 review run using the same 60-position protocol, the rail was 7934 px and initial image entries totaled 1,482,692 bytes. Elapsed time was 4.933 s. The shorter route samples different scenes. Script duration increased to 1.765 s and layout count to 24, so the elapsed result alone cannot establish smoother frame pacing.

## CODEX browser and performance checks

### Compatibility and manual release checks

The target is the current stable release and previous two major versions where practical. Automated coverage here uses Linux Chromium 156 with software WebGL, simulated touch, viewport resizing and reduced motion. These are browser tests, not physical device certification. The Playwright Firefox and WebKit binary hosts returned HTTP 403. External Instagram and LinkedIn URLs also need a check outside the restricted network.

| Platform | Browsers to verify manually |
| --- | --- |
| Windows 10 and 11 | Chrome, Edge, Firefox |
| macOS | Safari, Chrome, Edge, Firefox |
| Linux | Chrome, Edge, Firefox and hardware accelerated Chromium |
| Android | Chrome, Samsung Internet, Firefox, Edge |
| iOS and iPadOS | Safari, Chrome, Firefox, Edge |
| ChromeOS | Chrome |

Run the [README commands](../README.md#3-build-check--test) for standard and review builds. For a Pages preview run `VITE_BASE=/CIKS_Website/ npm run build:review`, start `npm run preview` and pass its full URL including /CIKS_Website/ to `npm run smoke --`. Run these checks on each platform before release.

1. Cold-load and deep-link on a slow connection. Confirm the correct hero, marks, menu and focus at 200% zoom. Check for HTTP failures and console errors.
2. Scroll in both directions using touch, wheel and trackpad. Resize, rotate and toggle reduced motion. Open each frame during approach and withdrawal, scroll to the final objective, close and check restoration.
3. Open the syllabus index, check chapter links and return, reverse through the curtain reveal and select each chess piece. Swipe or drag through all twelve portraits and exit vertically.
4. Open Upcoming and Organized by keyboard and touch. Verify date order, horizontal album swiping and numeric photo order. Exercise Back, outside and Escape on event dialogs. Check the opener regains focus. Open the garden chest, follow a link, scroll away and verify Contact stays active. Reverse both hinges with Close chest.
5. Verify external destinations and compare any downloaded PDFs. Check Contact and both social destinations. Collect field INP and hardware frame timing on real devices.

### Performance

Single cold Lighthouse 13 runs on local review builds at /CIKS_Website/ under headless Linux Chromium with SwiftShader, before (61ccea2) and after. Desktop preset and default simulated mobile throttling. Results vary with host load. Initial bytes below are uncompressed network resource sizes excluding data URLs, not the total deployment or a complete visit.

| Metric | Desktop before → after | Mobile before → after |
| --- | --- | --- |
| Performance | 61 → 75 | 35 → 43 |
| Largest Contentful Paint | 1.7 → 1.4 s | 7.0 → 5.1 s |
| Total Blocking Time | 1510 → 380 ms | 5780 → 1660 ms |
| CLS (rounded) | 0.003 → 0 | 0.004 → 0.004 |
| Initial images | 1,914,898 → 1,123,924 B | 1,482,516 → 691,542 B |
| Initial JavaScript | 872,246 → 386,267 B | 872,246 → 386,267 B |
| Stylesheets | 55,467 → 62,517 B | 55,467 → 62,517 B |

Accessibility scored 100 before and after. Final Best Practices and SEO scored 100 on both profiles. These automated scores do not establish WCAG compliance. The performance goal of 90 and mobile LCP goal of 2.5 s remain unmet. Startup scripting, rendering and raster delivery on slow networks remain concerns. The entry bundle grew from 131.85 to 133.05 kB gzip. The 124.95 kB gzip scene now loads on navigation and the 1.30 kB album module on request. CSS increased with the new sections. Real-device frame rate and field INP are unknown.

### Interaction results

Both the production build at the root and the review build under /CIKS_Website/ passed Chromium smoke checks. The static layout sweep used widths 320, 360, 375, 390, 412, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560, 3440 and 3840 px. It checked logo proportions, page overflow, heading clipping, section flow and responsive navigation. The suite runs axe at 390 and 1440. Cinematic checks cover selected sizes, including resizing between 768, 390 and 1440 px.

Separate checks confirmed the first wheel loads the deferred scene, the two-core emulation selects light mode, the chest reverses during opening, and Back, outside and Escape restore page position and focus. Checked the chest at 320×640, 390×844, 844×390 and 1440×900. Confirmed Saptotsav cover 1 and gallery order 1–6, queue sorting and expiry at midnight in India. An isolated preview with a temporary PDF verified the download name and bytes, and excluded a missing file and an unapproved file. Neither real build contains a PDF.

## Integrated garden and event artwork

Linux Chromium 156 checked the two event views and inline Resources interaction at 320, 390, 768, 844 (landscape), 1024 and 1440 px. Verified the 480 and 960 px WebP choices, opposite hinge rotations, no modal, Contact access, scrolling and keyboard closure. A separate 320 px fixture included 11 visible items, a missing PDF and an unapproved file. The long list expanded above Contact without horizontal overflow. The approved test PDF downloaded with its original name and bytes. Only the demo link ships. Verified its new tab and exact URL with a stubbed response because the network proxy denied the live domain. Firefox and WebKit downloads returned HTTP 403. Safari and physical devices still need validation.

Both root production and repository-base review builds passed Chromium smoke tests, lint and type checking. The resize test now samples both wall frames in one browser frame to avoid comparing different camera poses.

## Library and syllabus index on CODEX

Run the smoke test against both the root production preview and the review build served under `/CIKS_Website/`. Use Chromium with software WebGL for reproducibility. Check About from both the navigation and Explore CIKS. Confirm all three statements during forward and reverse travel, including dismissal and a reduced-motion change while open. Sample the cover at 2.56 and 2.73, the index at 2.95 and 3.40, closing at 3.87, then return to 3.28. Swipe vertically over a link before trying a tap. Verify the full list in static mode and test keyboard entry, refresh, browser history, end buttons and Back to Index.

An isolated copy with the README sixth chapter example passed at 320 px with a test image, approved-manifest test PDF, external reference and navigation. The repository retains only five samples. Chromium network checks at 390 and 1440 px verified one appropriate Gurukul preload on the review homepage and none on the chapter page. The direct reading page fetched only its chosen chapter payload and skipped the 3D scene. Desktop full quality used 12 px blur. Mobile and simulated low-power desktop used the opaque fallback.

Production build sizes against CODEX `5ef95ec` after integration with PR #40, in gzip kB reported by Vite.

| Resource | Before | After |
| --- | ---: | ---: |
| Entry JS | 132.96 | 133.27 |
| Entry CSS | 16.31 | 16.28 |
| Deferred 3D scene JS | 124.96 | 124.46 |

The new transparent stack costs 53,076 WebP bytes on guided library load. Chapter JS and CSS cost 1.02 and 0.92 gzip kB on demand plus the selected content. These are artifact sizes. Actual network, GPU performance and physical-device frame rates vary. The test environment lacked Safari, Firefox and WebKit. Playwright browser downloads returned HTTP 403. Check real iOS and Android devices before publication.
