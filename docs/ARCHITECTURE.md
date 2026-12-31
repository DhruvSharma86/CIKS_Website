# Frontend architecture

The MVP uses React 19, TypeScript, Vite 7, Tailwind CSS 4, Lucide React, Three.js, GSAP ScrollTrigger and native CSS. See the [README](../README.md) for commands. The static entry uses client rendering with a minimal noscript identity. The repository includes a Pages workflow for main. The server must serve the built directory at the configured base with appropriate static MIME types. No routing rewrites or runtime API are required.

The header owns scroll tracking and disclosure state. Page sections share typed data, headings and profile rendering. CSS handles finite ambient motion with offscreen suspension and reduced-motion support. GSAP matchMedia reverts scroll effects on cleanup and preference changes. The following design rationale and directory plan date from Phase 00.

## Delivery and content

Use Vite for a static production bundle with a configurable base path. Support a university subdomain at the root or a nested directory. Resolve assets through imports or the configured base, avoid hard-coded root paths and use fragments for walkthrough stops and a query parameter for chapters. Test direct anchor loads under both configurations. Confirm university URL, cache policy, security headers and MIME support before release.

React would separate page sections and shared elements. TypeScript would check local data records for profiles, domains and links. Keep stable section IDs and reviewed content separate from presentation. Omit unapproved fields and avoid publishing placeholders. Evaluate build-time HTML prerendering to retain core content before hydration and limit client work. No application server or router is needed for the proposed page.

Tailwind CSS could map verified tokens to responsive utilities. Keep bespoke artwork rules in scoped styles and avoid repeating long utility combinations. Use semantic native elements first.

## Media and motion

Keep source masters and private references outside the public bundle. Publish only approved derivatives. Use sanitized SVG for suitable vector details and responsive AVIF with WebP fallback for raster art. Supply intrinsic dimensions, sizes and source sets. Prioritize the initial hero image and defer lower images.

Start with static content and native CSS for simple transitions. Load GSAP and ScrollTrigger only where coordinated timelines justify their cost. Scope effects to sections, animate transforms and opacity, pause offscreen work and dispose of listeners and timelines on unmount or breakpoint changes. Bypass motion for reduced-motion preferences, including changes during a session. Never intercept scrolling. Follow [art direction](ART_DIRECTION.md) for layer boundaries.

## Tooling and proposed structure

Use ESLint for code issues, Prettier for formatting and Playwright for cross-browser flows. GitHub Actions could run frozen installs, type checks, lint, formatting checks, builds and browser checks on reviewed changes. Keep deployment separate. Select versions and a lockfile during initialization.

Current repository layout (replacing the earlier Phase 00 proposal):

```text
CIKS_Website/
  AGENTS.md
  README.md
  eventAlbums.ts
  docs/
  events/
    pending/saptotsav/
  public/
    assets/
      branding/
      hero/
    images/
      portraits/
        leadership/
        students/
  src/
    art/
    components/
    data/
    library/
    materials/
    sections/
  tests/
  .github/
    workflows/
```

## Walkthrough

src/sections/Page.tsx composes the walkthrough with normal-flow Events, Resources and Contact. See the [motion reference](ANIMATION_ARCHITECTURE.md) for rendering and lifecycle details.

Keep the facade opening centered and align the door pair with the cutout. The visible opening occupies x 1200–1600 and y 120–820 in a 2800 × 1000 elevation. Match any replacement to those coordinates. Verify desktop and phone views, including reverse scrolling, before changing the camera or artwork.

## Responsive navigation and reading

Use Header.tsx for menu disclosure, active link and floating guidance. ResizeObserver refreshes the section positions outside the scroll handler. Follow [the camera reference](ANIMATION_ARCHITECTURE.md#responsive-route) for sticky layout and the static fallback. Keep editable content in src/data, resources and events. [The editing guide](MANUAL_EDITING_GUIDE.md#event-albums) describes the build-time photo limits.

The sticky header in `src/style.css` layers ivory highlights and a fine border over an opaque base. Full-quality displays wider than 800 px with standard or prefixed backdrop filtering use translucent ivory and 12 px blur. Small screens, lower-power devices, reduced transparency and browsers without filter support retain solid ivory. CSS animates the current link only with motion allowed. Chapter pages reuse Header with Syllabus selected and no scroll observer.

## Syllabus reading pages

`SyllabusIndex.tsx` maps `src/data/syllabus/index.json` to native query links. On a normal activation it records `#syllabus` in the current history entry, including after manual scrolling. `src/main.tsx` dispatches `?chapter=<id>` to the lazy `src/sections/Chapter.tsx` template before mounting the walkthrough. The review preload in `vite.config.ts` runs only on the walkthrough. The template selects a single JSON loader from Vite’s glob of `src/data/syllabus/chapters/`. Unknown IDs or missing files show a route back. Native Previous and Next links follow manifest order. The relative Back to Index link clears the query and uses the existing fragment alignment. This works from the root or Pages subdirectory without rewrites.

Images resolve under `public/images/syllabus/` using the configured base. PDFs reuse the approved Resources manifest. See the [complete example](../README.md#syllabus-index-and-chapters).

## Events and documents

Closing.tsx renders a single centered Organized Events entry button that loads Albums.tsx and the virtual album manifest on demand. eventAlbums.ts turns event folders into dated or pending albums. Native horizontal scrolling handles the stack. Opening a cover mounts a separate vertically scrollable viewer with responsive lazy images.

Closing.tsx places the #resources and #contact panels inside #garden. The desktop panels share a row and stack in that order through 740 px. Navigation retains both anchors. Resources.tsx reads virtual:ciks-documents. The resources.ts plugin accepts explicitly approved public HTTPS links or local PDF filenames in src/data/resources.json. It checks the PDF header and emits original bytes at hashed URLs under the configured base. This is a publication filter. Keep private files out of the repository. See [Upgradability](../README.md#upgradability).
