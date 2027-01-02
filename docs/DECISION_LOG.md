# Decision log

| Decision | Rationale | Status | Open dependency |
| --- | --- | --- | --- |
| Lead with university and departmental identity, place the collective within CIKS | Preserve institutional context | Confirmed | Official brand rules and originals |
| Use Living Heritage and a stationary teaching group | Connect Vadodara with learning while keeping attention on the lesson | Direction approved | Artwork, permissions and crop review |
| Keep one document, native scrolling and all founders directly visible | Support direct links and predictable reading | Confirmed | Final labels and layout |
| Target WCAG 2.2 AA and motion fallbacks | Keep content usable across input modes | Required | Manual and automated evidence after implementation |
| Prefer a static build and typed local content | Fit flexible university paths with little operational overhead | Proposed | Hosting details and stack review |
| Start with CSS and reserve GSAP for coordinated effects | Limit script cost and preserve the static frame | Proposed | Motion prototype and profiling |
| Defer palette roles and university logo selection | Source variants and contrast remain unverified | Pending | Original marks and Phase 01 review |
| Keep Phase 00 documentation-only | Agree on requirements before implementation | Confirmed | Separate authorization for later phases |

The authorized MVP sprint implemented the static stack and motion proposal in [architecture](ARCHITECTURE.md). Missing original marks and unapproved figurative art led to text branding and a replaceable botanical scene. Hosting and release decisions remain open.

V2 supersedes the female guru and director resemblance requirement. The teacher symbolizes mentorship. A finite environmental sequence replaces looping motion and the pause button. Native scroll drives reversible hinged panels with no wheel interception. The gallery replaces founder cards while retaining the twelve structured records. Institutional artwork and content remain pending.

V4 supersedes V3’s separate post-hall corridor trigger and piecewise camera speeds. Use one reversible route with shared velocity at depth knots, a reading interval and two adjoining walls. Local moves support later chapters without additional sticky stages. Native scrolling and the static accessible path remain mandatory. See [animation architecture](ANIMATION_ARCHITECTURE.md).

V5 uses AI-assisted studies in local review while preserving a production fallback pending explicit approval. Use one registered lesson composition to prevent figure drift. Replace repetitive metallic pillars in review with complete architectural scenes. Keep the existing camera and put the domain heading in the reading section. See [asset register](ASSET_REGISTER.md) and [art direction](ART_DIRECTION.md).

V6 retires V4’s adjacent angled walls and the narrow joining pillar. The source perspectives cannot form one floor. Switch full views under a near timber partition, derive both directions from the same scroll position and reserve a stationary reading interval. Native-flow lintels replace lateral background shifts between other chapters. The [camera reference](ANIMATION_ARCHITECTURE.md) specifies timing and limits.

V7 supersedes the V4–V6 turn, covered cut and separate heritage directory. One camera moves the room. A stationary reading interval precedes the hinged manuscript and eleven owner-supplied domains. Keep the gouache-style lesson, bounded banyan leaves, birds, scholarly study with transparent text placement and twelve founder mounts. Editable settings, people, subjects and artwork paths are indexed in the [manual guide](MANUAL_EDITING_GUIDE.md).

V8 supersedes the direct post-Vision fold and the conventional `#domains` card grid. The camera must smoothly retreat backwards after the stationary Vision & Mission reading hold before framing the room as an open book spread, closing around the spine to a heritage-maroon/gold CIKS cover, holding briefly, and reopening to the Index. `#domains` renders an interactive two-page Knowledge Book defaulting to the Table of Contents (11 supplied entries + 1 pending 12th slot), with optional chapter page turns kept separate from scroll. The Director's chamber adopts the `UNDER THE GUIDANCE OF` hierarchy and configurable `seated`/`framed`/`standing` portrait modes while keeping the empty approved room when no photo exists. Faculty and Staff use separate horizontal heritage portrait corridors that pin on desktop only when overflowing.

V9 supersedes V8's separate `#domains` section, 12th pending domain slot, Director's scholarly chamber, and 12-slot founders gallery. Official counts are **eleven (11) Indian Knowledge Domains** inside one unified physical Knowledge Book (cover opens directly onto the real interactive Index with zero dummy lines) and **eight (8) founding A.S.T.R.Ā representatives** represented as one row of eight pawns. The Director (`King`) and four leadership representatives (`Wazir`, `Bishop`, `Knight`, `Rook`) are presented along one coordinated Chaturaṅga-inspired chessboard camera timeline. Faculty and Staff horizontal corridors remain preserved separately.

## V10 corrections

V10 fixes the Knowledge Book cover/page-block alignment by mounting one spine-hinged `.front-cover-leaf` over the single real `<KnowledgeBook>` page block and clipping the left half while closed (`0deg` to `-90deg`). The Vision & Mission chamber fades out cleanly to an opaque warm ivory backdrop before the closed book opens (`0 -> -180deg`) and closes back (`-180 -> 0deg`) ahead of the Chessboard. Standalone Faculty, Staff, and A.S.T.R.Ā promotional sections are removed; the `A.S.T.R.Ā` and `Founders` navigation links both target the eight founding pawns (`#founders`).

## V12 Library journey decision

Supersedes the standalone Vision & Mission room. Palace entrance doors now open directly into the approved Library (`src/art/study.webp`, former Director's chamber with all Director content removed). Vision and Mission live as introductory pages (`i` / `ii`) inside the single persistent physical Knowledge Book, followed by a flexible 8-segment curved paper turn directly into the real interactive 11-domain Index. No duplicate books, crossfades over an old room, or heavy full-site Three.js migration.

## V13 shared scene

Use an isolated dynamic Three.js module for the library and physical book. Flat image scaling could not reconcile a frontal wall and an overhead table. CSS strips and midpoint swaps failed to preserve ink across a curved two-sided leaf. Keep the existing React content, GSAP scroll infrastructure and chessboard. Accept the separate WebGL download and keep a semantic fallback. See [geometry and lifecycle](ANIMATION_ARCHITECTURE.md).

## V14 wall statements and direct index

Restore the approved illustrated study and retain the V13 physical volume. Register the perspective camera to the painted desk and split the picture along its carved lip. Use real scene-relative buttons and a native reading dialog for Vision and Mission. Remove the introductory sheet and its scroll interval. Start with the eleven-domain index and reserve the flexible leaf for explicit chapter turns.

## Responsive stabilization

Retire the legacy palace overlays that took Vision out of document flow. Keep one native scroll rail with separate mobile and desktop interpolation. Use measured guide destinations, resize-only chess dimensions and bounded WebGL work. Keep source art and derive delivery sizes during asset preparation or the album build.

## Direct interaction

Use the existing chess profile panels for immediate piece selection. Keep the mobile portrait rail horizontal with native inertia and snapping. Remove the vertical member traversal from mobile and keep desktop cinematic travel alongside manual controls. No additional libraries are required.

## CODEX · Event views and public documents

Separate upcoming announcements from the existing photo archive so expired workshops cannot imply coverage or approval. Require explicit PDF approval and build-time file checks. Reuse native dialogs and an interruptible GSAP timeline for the chest. Load the album manifest on demand and defer the library until navigation begins. No new packages, branch, service or deployment changes.

## CODEX · Integrated garden

The garden now contains both panels. The previous chest dialog and zoom timeline were removed. The lid and front use independent CSS hinges controlled by one button. Event viewers retain native dialogs. Approved HTTPS links share the existing PDF manifest. The sample link is explicitly marked as a demo.

## Organized Events only and directional scroll smoothness

Per owner direction on `ANTIGRAVITY`, remove the Upcoming Events entry, queue logic, `src/data/upcoming-events.json`, and `battlefield-*.webp` illustrations so `#events` presents only Organized Events. Keep scrolling 100% native while introducing `scrollTiming` in `src/data/animation.ts` so downward travel is slower/scenic and upward travel is brisker for both ScrollTrigger scrub lag and scripted anchor glides. Add explicit passive listeners, `ignoreMobileResize`, `translate3d` transforms, cached DOM writes in `route.ts`/`room.ts`, and mobile/light-quality `backdrop-filter` fallback on `.chess-profile`.
