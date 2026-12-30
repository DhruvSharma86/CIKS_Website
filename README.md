# Centre for Indian Knowledge Systems (CIKS) — Website

Official single-page departmental website for the **Centre for Indian Knowledge Systems (CIKS)** at **Parul University**, Vadodara, Gujarat, India. It introduces the centre, its institutional vision and objectives, its syllabus, leadership, the **A.S.T.R.Ā** student collective, and departmental events.

- **Live site (GitHub Pages):** https://dhruvsharma86.github.io/CIKS_Website/
- **Walkthrough journey:** Gurukul Hero → About CIKS → Carved entrance doors → Study room (`Vision` & `Objectives` wall frames opening animated wooden-roller parchment dialogs) → Interactive 3D Syllabus book → Chessboard Leadership (5 pieces: King, Queen, Bishop, Knight, Rook) → A.S.T.R.Ā student representative hall (12 display-only hanging portrait frames) → Upcoming and Organized Events → Garden with Resources and Contact → Footer.
- **Accessibility & resilience:** Native scrolling, direct section anchors, keyboard navigation, reduced-motion static layout, WCAG 2.2 AA target, WebGL2 fallback, and client-side content protection (`src/contentProtection.ts`, `src/content-protection.css`).

> **Review vs. production builds:** Default `npm run build` excludes AI-assisted review artwork behind the `reviewArt` gate in `src/main.tsx` and `src/data/assets.ts`. Per owner direction (PR #30), `.github/workflows/pages.yml` currently runs `npm run build:review`, keeping the `AI-assisted artwork awaiting approval` notice visible in the footer.

---

## Languages, Frameworks & Tooling

| Layer | Technology | Purpose |
| --- | --- | --- |
| Language | **TypeScript** (`~5.9.3`), **HTML5**, **CSS3**, **JavaScript (ESM)** | Strict typing across UI, data, motion, and 3D modules |
| UI Framework | **React 19** (`react`, `react-dom`) | Component-based single-page app |
| Build Tool | **Vite 7** (`@vitejs/plugin-react`) | Fast local dev server, static bundle, custom `eventAlbums` plugin |
| Styling | **Tailwind CSS 4** (`@tailwindcss/vite`) + scoped native CSS | Preflight reset, tokens, responsive layouts, container queries |
| 3D Rendering | **Three.js** (`three`, `@types/three`) | WebGL2 library desk, walnut tabletop, rigid hardcover book & curved turning sheet |
| Scroll & Motion | **GSAP 3** (`gsap` + `ScrollTrigger`) | Coordinated scroll route, parchment rollers, hero parallax, smooth anchor glide |
| Icons & Fonts | **Lucide React**, **Cormorant Garamond** & **DM Sans** (`@fontsource*`) | Locally bundled UI icons and serif/sans typography |
| Image Pipeline | **Sharp** (`sharp`) | Build-time auto-orientation and responsive WebP resizing for event albums |
| Testing & QA | **Playwright** (`tests/smoke.mjs`), **axe-core** | Multi-viewport (`320`–`1920 px`), interaction, reduced-motion, fallback & WCAG checks |
| Linting & Format | **ESLint 9** (`typescript-eslint`, `eslint-plugin-react-hooks`), **Prettier 3** | Code quality and React Hooks rules |
| Deployment | **GitHub Actions** + **GitHub Pages** | Automated build & deploy from `main` via `.github/workflows/pages.yml` |

---

## Project Structure

```text
CIKS_Website/
├── .github/workflows/pages.yml   # GitHub Pages build & deploy workflow
├── eventAlbums.ts                # Vite plugin that turns events/ folders into optimized albums
├── resources.ts                  # Vite plugin for approved PDFs and HTTPS links
├── resources/                    # Publicly approved PDF source files only
├── events/                       # Event album folders (one folder + event.json per event)
│   └── pending/saptotsav/        # Current Saptotsav album awaiting confirmed date/description
├── public/
│   ├── assets/branding/          # Official brand marks (keep originals untouched)
│   ├── assets/hero/              # Production fallback hero layers & leaf.svg favicon
│   └── images/portraits/
│       ├── leadership/           # Drop approved 3:4 leadership portraits here
│       └── students/             # Drop approved 3:4 A.S.T.R.Ā student portraits here
├── src/
│   ├── art/                      # Active study, chessboard, portrait-hall & review-mode artwork
│   ├── components/               # Header, LibraryStage, ChessboardScene, Students, PortraitFrame, etc.
│   ├── data/                     # Editable text, profiles, upcoming-events.json and resources.json
│   ├── library/                  # Isolated Three.js scene, book, curved sheet, print & walnut desk
│   ├── materials/                # Stone/wood/plaster textures and source masters
│   ├── sections/                 # Hero, Leadership, Page, Closing, Albums, Resources
│   ├── camera.ts                 # ScrollTrigger route, parchment scroll tween & anchor glide
│   ├── route.ts                  # Chess camera cues, curtain transitions & section anchors
│   ├── portraits.ts              # Horizontal portrait gallery dragging, momentum & pendulum swing
│   ├── motion.ts                 # MatchMedia entry point & hero parallax
│   ├── contentProtection.ts      # Blocks copy/cut/select/contextmenu/drag/save outside inputs
│   └── main.tsx                  # App mount & review artwork mode gate
├── tests/smoke.mjs               # End-to-end Playwright + axe-core smoke suite
└── docs/                         # Detailed registers, art direction, architecture & editing guide
```

---

## How to Install & Run Locally

### Prerequisites
- **Node.js 22.12+** (or Node 24) and **npm**
- **Git**

### 1. Clone and install
```bash
git clone https://github.com/DhruvSharma86/CIKS_Website.git
cd CIKS_Website
npm ci
```
*(Use `npm install` only if you intentionally update dependencies.)*

### 2. Start the local dev server
```bash
npm run dev
```
Open the local URL printed in the terminal (usually `http://localhost:5173/`). Development mode automatically includes the painted review artwork (`review.css`).

### 3. Build, check & test
```bash
npm run check         # TypeScript type-check (tsc --noEmit)
npm run lint          # ESLint checks on src/
npm run build         # Production build (excludes review-only art) -> dist/
npm run build:review  # Review build (includes painted artwork, matches GitHub Pages) -> dist/
npm run preview       # Serve dist/ locally (defaults to port 4173)
```

To test under a nested hosting path (such as GitHub Pages):
```bash
VITE_BASE=/CIKS_Website/ npm run build:review
VITE_BASE=/CIKS_Website/ npm run preview -- --port 4173
```

Run the automated Playwright smoke suite against a running preview server (in a second terminal):
```bash
npm run smoke
# Or specify a custom URL / Chromium path:
CHROME_PATH=/usr/bin/google-chrome npm run smoke -- http://localhost:4173/CIKS_Website/
```

---

## Upgradability

All everyday content updates only require editing files in `resources/`, `events/`, `public/images/portraits/`, or `src/data/` — **never edit `dist/` directly**. Every change requires rebuilding and redeploying (the GitHub Pages workflow does this automatically when merged to `main`).

### Adding an upcoming event

In `src/data/upcoming-events.json`, add an object inside the array. Separate objects with commas. All three fields are required. Use the approved title and ISO calendar dates (`YYYY-MM-DD`). For a one-day event use identical dates. This example is already present.

```json
{
  "title": "Indian Knowledge Systems and the Philosophy of Education: Curriculum Development, Multidisciplinary Learning and Innovative Pedagogies in Higher Education",
  "start": "2027-01-22",
  "end": "2027-01-23"
}
```

Open Events → Upcoming Events to verify the title and dates. Entries sort by earliest start and remain visible through their end date in India. The queue refreshes when opened, every minute while open and when the tab becomes visible. Expiry needs no deployment. Create an organized album separately once photographs are approved.

### Adding a downloadable PDF

The chest shares the Contact garden. Open it using the chest or its button. The only initial item is a demonstration link. Delete that object from `src/data/resources.json` to remove it. Use `[]` to show the empty state. Confirm public distribution rights and check the actual PDF for confidential details **before committing any file**. A repository may expose files through source history even when the website omits them. Keep drafts and internal proposals off the repository.

1. Create the relevant folder at the repository root. Use `resources/brochures/`, `resources/proposals/`, `resources/reports/`, `resources/syllabus/`, `resources/events/` or `resources/other/`. Never put documents in `public/`, which bypasses the approval check.
2. Copy the approved PDF unchanged. Use a simple lowercase filename with hyphens, for example `resources/brochures/workshop.pdf`.
3. Edit `src/data/resources.json`. Add only the matching object below, replacing the example values. The required `filename` is relative to `resources/` with forward slashes and exact case. Set `title`, `category` and `approved`. Omit `description` and `published` (YYYY-MM-DD) if unknown. These examples are disabled. **Change `false` to `true` only for an approved, present file**. Use a comma between entries.

```json
[
  {
    "title": "Workshop brochure",
    "category": "Workshop brochures",
    "filename": "brochures/workshop.pdf",
    "description": "Official workshop information",
    "approved": false
  },
  {
    "title": "CIKS proposal",
    "category": "Official proposals",
    "filename": "proposals/ciks.pdf",
    "approved": false
  }
]
```

4. Run `VITE_BASE=/CIKS_Website/ npm run build:review` in Bash, then `npm run preview`. Open the printed URL with the `/CIKS_Website/` path. Choose Resources, then click or tap the chest. Click the download icon or title, open the saved file and verify its name, contents and version. Missing or invalid PDFs produce build warnings and no link. Fix warnings before release.
5. Commit the PDF and JSON together on `CODEX`. Request publication through the university release process. Recheck the download on Pages after deployment.
6. To replace a document, replace the approved PDF and update its entry. To retire one, remove the entry and obsolete file. Rebuild and redeploy after either change. Removing a link cannot recall already distributed copies.

### Adding an external resource

Edit the same `src/data/resources.json` array. Each entry needs exactly one of `external` (a public HTTPS address) or `filename` (a local PDF). The build derives the action and file type. A link opens in a new tab. No file upload is required for a link. Entries appear in array order.

```json
{
  "title": "Sample Resource — Demo Link",
  "category": "Demo",
  "external": "https://paruluniversity.ac.in/",
  "approved": true
}
```

To replace the demo, edit its title, category and URL or remove `external` and add `filename` following the PDF instructions. Optional fields are `description` and `published`. Only set `approved` to true after review. To remove an entry delete its entire object and any redundant comma. Preview the link in a new tab and check the destination. Rebuild and redeploy through [GitHub Pages](#deployment-github-pages) for every file or metadata edit.

### 1. Adding an organized event or updating photos

Albums are discovered automatically at build time by `eventAlbums.ts` — no React or list changes are needed.

- **Confirmed date:** create `events/YYYY/MM/event-name/` (two-digit month, lowercase hyphenated slug), e.g. `events/2026/12/annual-symposium/`.
- **Unconfirmed date:** create `events/pending/event-name/` and set `"date": null` (currently used by `events/pending/saptotsav/`).

**Steps:**
1. Copy approved images directly into the event folder (`.webp`, `.jpg`/`.jpeg`, `.png`, or `.avif`). Name them in viewing order (e.g. `1.jpg`, `2.jpg` then `3.jpg` through `10.jpg` and onward).
   - Sharp automatically keeps smaller originals as the top size, caps oversized files inside `1920 × 2560` WebP, and generates `480`, `960`, and `1600` px WebP variants during `npm run build` / `build:review`.
   - Keep `events/.gitkeep` in place.
2. Add an `event.json` file inside the same folder (double quotes, no trailing commas):

```json
{
  "title": "Approved Event Title",
  "date": "2026-12-15",
  "description": "Short approved description of the event.",
  "cover": "1.jpg",
  "alt": {
    "1.jpg": "Description of the cover photograph",
    "2.jpg": "Description of the second gallery photograph"
  }
}
```

- Set `"date": null` for folders under `events/pending/`, and `"description": null` if awaiting copy approval.
- The `cover` filename must exist in the folder; it appears on the album stack and first in the opened gallery without duplicating the file.
- Remaining photos display in numeric filename order; albums sort newest-first (undated `pending/` albums appear after dated ones).
- **Updating Saptotsav:** add numbered JPEGs to `events/pending/saptotsav/`. Once its date is confirmed, move the folder to `events/YYYY/MM/saptotsav/` and set `"date"` and `"description"` in `event.json`.
- **Removing an album:** delete its folder and commit the deletion.

### 2. Updating Website Text & Links

Edit **`src/data/site.ts`**:

- **Hero & Identity:** `titleLines`, `motto`, `university`, `location`.
- **Navigation labels:** `nav` (`about`, `vision`, `syllabus`, `leadership`, `astra`, `events`, `contact`).
- **About introduction:** `draft.intro`.
- **Vision & Objectives parchment dialogs:** `vision` (single string) and `objectives` (ordered array of quoted strings — one per objective).
- **Syllabus book & reader:**
  - `syllabus.title` — printed on the left page of the 3D book.
  - `syllabus.summary` — short text printed on the right page (keep concise so it fits nicely on the page).
  - `syllabus.paragraphs` — array of full-text paragraphs shown in the enlarged magnifier modal and static reading fallback.
- **Contact & social links:** `contact.email` (plain address without `mailto:`, or `""` to show `Email pending.`), `contact.instagram`, `contact.linkedin` (full `https://` URLs).

**Optional motion & timing tweaks:**
- Camera stops, scroll travel distance (`travel`, `mobileTravel`), leaf/bird counts & durations: **`src/data/animation.ts`**.
- Smooth anchor link click glide duration (`About`, `Vision`, `Syllabus`, `Leadership`, `A.S.T.R.Ā`, `Events`, `Resources`, `Contact`): **`src/camera.ts`** (inside the `document.addEventListener("click", ...)` handler, lines `289–293`).

### 3. Adding or Updating the 12 A.S.T.R.Ā Student Members

The `#astra` portrait hall renders **12 display-only hanging 3:4 portrait frames**.

1. Place approved vertical **3:4** portraits (WebP recommended) inside:
   `public/images/portraits/students/` (for example `01.webp` through `12.webp`).
2. Open **`src/data/students.ts`**.
   - Update `studentVision` (the Vision plaque beside the first portrait).
   - Edit each of the 12 entries in `students` in display order:

```ts
{
  name: "Student Full Name",
  portrait: "images/portraits/students/01.webp", // relative to public/ (leave "" if missing)
  designation: "Approved Role",                  // optional
  objectPosition: "50% 20%",                     // optional CSS crop; lower 2nd % raises the face
}
```

- Missing or broken image paths automatically fall back to the numbered heritage placeholder frame (`01`–`12`).
- Keep all **12 rows** in `students` so the gallery layout and smoke assertions stay aligned.

### 4. Adding or Updating Leadership (Chessboard — 5 Pieces)

The `#leadership` chessboard maps five pieces to institutional leaders.

1. Place approved vertical **3:4** portraits (WebP recommended) in `public/images/portraits/leadership/`:

| Piece (`piece`) | Role | File path | Config `portrait` value |
| --- | --- | --- | --- |
| `king` | Director of CIKS | `public/images/portraits/leadership/director.webp` | `"images/portraits/leadership/director.webp"` |
| `queen` | Leadership Representative | `public/images/portraits/leadership/queen.webp` | `"images/portraits/leadership/queen.webp"` |
| `bishop` | Leadership Representative | `public/images/portraits/leadership/bishop.webp` | `"images/portraits/leadership/bishop.webp"` |
| `knight` | Leadership Representative | `public/images/portraits/leadership/knight.webp` | `"images/portraits/leadership/knight.webp"` |
| `rook` | Leadership Representative | `public/images/portraits/leadership/rook.webp` | `"images/portraits/leadership/rook.webp"` |

2. Open **`src/data/chess.ts`** and edit the **`leaders`** array only:
   - `name` — official full name
   - `designation` — official title
   - `organization` — e.g. `"Parul University"`
   - `message` — approved quote or message (optional)
   - `bio` — short approved biography (optional)
   - `portrait` — path relative to `public/` (leave `""` to show the framed placeholder)
   - `portraitAlt` — accessible alt text
   - `objectPosition` — CSS framing (default `"50% 20%"`)
   - `eyebrow` / `placeholder` — optional label tweaks

> **Important:** Leave the `piece` keys and `positions` anchors/camera targets in `src/data/chess.ts` unchanged unless you replace `src/art/chessboard.webp` and recalibrate all five button coordinates.

### 5. Brand Marks & Artwork Originals

- Official brand originals live untouched in `public/assets/branding/` (`CIKS.webp`, `PU_Logo.webp`, `ASTRA.webp`). The sticky header and 3D book cover load `CIKS-512.webp` and `pu_logo1.webp` via `logos` in `src/data/assets.ts`.
- Full-size texture masters live in `src/materials/` (`plaster.webp`, `walnut.webp`, `walnut-normal.webp`, `walnut-roughness.webp`). Regenerate responsive copies (`plaster-540.webp`, `walnut-1600.webp`) with Sharp if replacing masters.

---

## Deployment (GitHub Pages)

1. Use only the existing `CODEX` branch for this work. Leave `main` and `ANTIGRAVITY` untouched.
2. Run `npm run check`, `npm run lint`, and `npm run build:review`.
3. Send the tested commit to the authorized release maintainer. A CODEX push alone does not publish the site.
4. `.github/workflows/pages.yml` automatically installs with `npm ci`, builds with `VITE_BASE=/CIKS_Website/ npm run build:review`, and deploys `./dist` to https://dhruvsharma86.github.io/CIKS_Website/.

*(If GitHub Pages ever stops serving updates, confirm repository Settings → Pages → Source is set to **GitHub Actions**.)*

---

## Browser and performance checks

See [compatibility and measured results](docs/VALIDATION.md#codex-browser-and-performance-checks) for target browsers, test coverage and release checks. [Motion settings](docs/ANIMATION_ARCHITECTURE.md#quality-and-resources) explain how the site adapts to device capacity and reduced motion.

## Documentation Index

| Document | Scope |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Repository rules and contributor constraints |
| [AI handoff](docs/AI_HANDOFF.md) | Continuation checklist and verification steps |
| [Manual editing guide](docs/MANUAL_EDITING_GUIDE.md) | Detailed institutional editing instructions |
| [Current state](docs/CURRENT_STATE.md) | Summary of active features and pending approvals |
| [Animation architecture](docs/ANIMATION_ARCHITECTURE.md) | Shared camera route, parchment rollers, WebGL & direct interaction |
| [Architecture](docs/ARCHITECTURE.md) | Stack overview and repository layout |
| [Project context](docs/PROJECT_CONTEXT.md) | Institutional identity and living walkthrough scope |
| [Project requirements](docs/PROJECT_REQUIREMENTS.md) | Accessibility, reflow, and performance criteria |
| [Art direction](docs/ART_DIRECTION.md) | Living Heritage composition, materials and motion guidance |
| [Design system](docs/DESIGN_SYSTEM.md) | Brand hierarchy and palette tokens |
| [Development roadmap](docs/DEVELOPMENT_ROADMAP.md) | Phase plan and exit criteria |
| [Asset register](docs/ASSET_REGISTER.md) | Artwork provenance, derivatives, cleanup log & approvals |
| [Content register](docs/CONTENT_REGISTER.md) | Copy status, data map & historical records |
| [Decision log](docs/DECISION_LOG.md) | Architectural decision history |
| [Validation](docs/VALIDATION.md) | Test runs, profiling evidence & open device checks |
