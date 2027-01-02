# Centre for Indian Knowledge Systems (CIKS) — Website

Official departmental website for the **Centre for Indian Knowledge Systems (CIKS)** at **Parul University**, Vadodara, Gujarat, India. It introduces the centre, its institutional vision and objectives, its syllabus, leadership, the **A.S.T.R.Ā** student collective, and departmental events.

- **Live site (GitHub Pages):** https://dhruvsharma86.github.io/CIKS_Website/
- **Walkthrough journey:** Gurukul Hero → Carved entrance doors → Study room (Vision, Objectives and About CIKS open on parchment) → 3D Syllabus index and in-book chapters → Chessboard Leadership (5 pieces: King, Wazir, Bishop, Knight, Rook) → A.S.T.R.Ā student representative hall (12 display-only portraits on one wall) → Organized Events → Garden with Resources and Contact → Footer.
- **Accessibility & resilience:** Native cinematic scrolling, instant section anchors, keyboard navigation, reduced-motion static layout, WCAG 2.2 AA target, WebGL2 fallback, and client-side content protection (`src/contentProtection.ts`, `src/content-protection.css`).

> **Review vs. production builds:** Default `npm run build` excludes AI-assisted review artwork behind the `reviewArt` gate in `src/main.tsx` and `src/data/assets.ts`. Per owner direction (PR #30), `.github/workflows/pages.yml` currently runs `npm run build:review`, keeping the `AI-assisted artwork awaiting approval` notice visible in the footer.

---

## Languages, Frameworks & Tooling

| Layer | Technology | Purpose |
| --- | --- | --- |
| Language | **TypeScript** (`~5.9.3`), **HTML5**, **CSS3**, **JavaScript (ESM)** | Strict typing across UI, data, motion, and 3D modules |
| UI Framework | **React 19** (`react`, `react-dom`) | Shared walkthrough and chapter views |
| Build Tool | **Vite 7** (`@vitejs/plugin-react`) | Fast local dev server, static bundle, custom `eventAlbums` plugin |
| Styling | **Tailwind CSS 4** (`@tailwindcss/vite`) + scoped native CSS | Preflight reset, tokens, responsive layouts, container queries |
| 3D Rendering | **Three.js** (`three`, `@types/three`) | WebGL2 library desk, walnut tabletop, hinged hardcover and two parchment pages |
| Scroll & Motion | **GSAP 3** (`gsap` + `ScrollTrigger`) | Coordinated scroll route, parchment rollers, hero parallax, instant anchors |
| Icons & Fonts | **Lucide React**, **Cormorant Garamond** & **DM Sans** (`@fontsource*`) | Locally bundled UI icons and serif/sans typography |
| Image Pipeline | **Sharp** (`sharp`) | Build-time auto-orientation and responsive WebP resizing for event albums |
| Testing & QA | **Playwright** (`tests/smoke.mjs`), **axe-core** | Multi-viewport (`320`–`3840 px`), interaction, reduced-motion, fallback & WCAG checks |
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
│   ├── data/                     # Editable text, profiles, syllabus/, animation timings and resources.json
│   ├── library/                  # Isolated Three.js scene, hinged book, paper texture and walnut desk
│   ├── materials/                # Stone/wood/plaster textures and source masters
│   ├── sections/                 # Hero, Page, Closing, Albums, Resources
│   ├── camera.ts                 # ScrollTrigger route, parchment scroll tween & instant anchors
│   ├── route.ts                  # Chess camera cues, curtain transitions & section anchors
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
git clone --branch CODEX https://github.com/DhruvSharma86/CIKS_Website.git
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

The examples above use Bash. In PowerShell, set `$env:VITE_BASE = "/CIKS_Website/"` before running the two npm commands and use `Remove-Item Env:VITE_BASE` afterwards. Install a local Chromium browser with `npx playwright install chromium` if needed.

Run the automated Playwright smoke suite against a running preview server (in a second terminal):
```bash
npm run smoke
# Or specify a custom URL / Chromium path:
CHROME_PATH=/usr/bin/google-chrome npm run smoke -- http://localhost:4173/CIKS_Website/
```

---

## Upgradability

For routine updates, edit the source files below. Leave `dist/` and the website code alone. Publish content changes through the [GitHub Pages workflow](#deployment-github-pages). Editing this README alone requires no website rebuild.

| Update | Where to make the change |
| --- | --- |
| About, Vision, Objectives, links, email and social accounts | [src/data/site.ts](src/data/site.ts) |
| Syllabus order, titles and content | [index.json](src/data/syllabus/index.json) and [chapter files](src/data/syllabus/chapters/) |
| Leadership profiles and messages | [src/data/chess.ts](src/data/chess.ts) |
| Student Vision, names, roles and portraits | [src/data/students.ts](src/data/students.ts) |
| Authorized logo changes | [src/data/assets.ts](src/data/assets.ts) and [brand originals](public/assets/branding/) |
| [Organized event album](#1-adding-an-organized-event-or-updating-photos) | A folder under [`events/`](events/) with photographs and `event.json` |
| [Downloadable PDF](#adding-a-downloadable-pdf) | The approved file under [`resources/`](resources/) and an entry in [`src/data/resources.json`](src/data/resources.json) |
| [External link](#adding-an-external-resource) | One entry in [`src/data/resources.json`](src/data/resources.json) |

The approved site has Organized Events only. Upcoming Events was retired and has no active data file. Publish confirmed albums after the event. Keep unapproved names, student photographs, drafts and private PDFs outside this public repository.

For new images use lowercase names with hyphens, exact extensions and no spaces. Use 900 × 1200 px WebP for portraits, with the face near the top centre. Keep event originals at their natural proportions and aim for at least 1600 px on the long edge where available. Avoid enlarging small originals. Preserve existing case-sensitive paths, especially for official logos. For an approved replacement, keep the same proportions and transparency, add the new file and update the matching `logos` value in `src/data/assets.ts`. Check the header in both themes and the seal on the book.

### Managing the Resources chest

Choose **Resources** in the navigation to reach the chest beside Contact, or above it on phones. Open the chest and swipe horizontally, use the wheel or trackpad over the cards, or select Previous and Next. Sustained wheel scrolling returns control to the page. Select **Close chest** when finished.

The chest contains five numbered demonstrations. **Sample Resource — Demo Link** opens the university website. The four other examples open https://example.com/. No brochure or proposal is published. To replace the demo with your first PDF, follow the steps below and replace the demo object in [`src/data/resources.json`](src/data/resources.json).

### Adding a downloadable PDF

1. Confirm the university has approved the exact PDF for public distribution. Keep private files out of the repository, even if their entry is disabled. Git history can retain copies.
2. From the repository root, create a folder under [`resources/`](resources/) if needed. For example, use `resources/brochures/`, `resources/proposals/`, `resources/reports/`, `resources/events/`, `resources/syllabus/` or `resources/other/`. Files in `public/` bypass the approval check.
3. Copy the PDF unchanged. Use simple names without spaces, such as `resources/brochures/workshop.pdf`. Its JSON `filename` is **`brochures/workshop.pdf`**. Match capitalization, use forward slashes and omit the leading `resources/`.
4. Add an object to the single list in `src/data/resources.json`. Keep the outer square brackets, separate objects with commas and omit the final comma. The chest follows the order of the list.

This example shows two disabled entries. Copy only the entries you need, replace the example values and set `approved` to `true` once each approved file is in place.

```json
[
  {
    "id": "workshop-brochure",
    "title": "Workshop brochure",
    "category": "Workshop documents",
    "filename": "brochures/workshop.pdf",
    "description": "Official workshop information",
    "approved": false
  },
  {
    "title": "CIKS proposal",
    "category": "Proposals",
    "filename": "proposals/ciks.pdf",
    "approved": false
  }
]
```

### Adding an external resource

Add one object to the same list. Use `external` for a full HTTPS address. The link opens in a new tab and requires no file upload. This example is the existing demo.

```json
{
  "id": "demo",
  "title": "Sample Resource — Demo Link",
  "category": "Demo",
  "external": "https://paruluniversity.ac.in/",
  "approved": true
}
```

Both types require `title`, `category` and exactly one destination, either `filename` or `external`. Only entries with `"approved": true` appear. You may add `description` and `published` (a date in `YYYY-MM-DD` format). The website supplies the file type, icon and action automatically.

Use a unique stable string `id` for each entry. If omitted, the filename or HTTPS URL serves as its ID. Add optional `size` as display text such as `"1.2 MB"` after checking the file. Reorder whole objects in `src/data/resources.json` to change display order. One item appears alone. Two or more items form a circular deck on all screens. Adding cards leaves the open chest dimensions and page scroll distance unchanged. Zero items show an empty message. To replace all demos, remove the five objects whose category is `Demo` and add only the cleared entries described above.

### Replacing or removing a resource

- **Replace the demo with a PDF** by substituting the PDF object for the demo object. Remove the `external` field when switching to `filename`.
- **Update a PDF** by replacing the file and revising its entry. If its path changes, update `filename` and remove the obsolete file once no other entry uses it.
- **Update a link** by editing `external`, the title and any other changed details.
- **Remove an item** by deleting its object and the adjoining comma. Remove any unused PDF. To leave the chest empty, save `[]`.

### Previewing and publishing resources

1. From the repository root in Git Bash, run the two commands under [Build, check & test](#3-build-check--test) for the nested GitHub Pages path. Use `VITE_BASE=/CIKS_Website/` for **both** the review build and preview.
2. Open the printed preview URL ending in `/CIKS_Website/`, choose **Resources** and open the chest. Check the list order. Download each changed PDF and verify its filename, version and contents. Confirm each external link opens the correct page in a new tab.
3. If an item is missing, check `approved`, spelling and capitalization. A missing PDF or one without a PDF header produces a build warning and no download link. Fix the file or entry and rebuild before previewing again.
4. Commit the JSON and any added, replaced or removed files together on `CODEX`. Follow [Deployment](#deployment-github-pages) for every resource change, including removals. Verify the live chest after the authorized deployment.

### 1. Adding an organized event or updating photos

On desktop, select the palace entrance to unroll the album carpet. When albums overflow, swipe horizontally, use the trackpad or select the arrows. Select the palace again to roll up the carpet. Vertical scrolling continues to Resources and Contact. Only opening an individual album locks the page. Back, Escape or an outside click dismisses its photographs.

At widths through 768 px and on short landscape screens through 940 × 520 px, the albums appear directly on the carpet. Swipe or use the arrows to cycle between entries. Tap the front album for its gallery. The open chest uses the same circular controls for multiple resources. Single entries need no arrows. The controls live in `src/components/Deck.tsx` and `src/mobile.css`. Both layouts use the same folders and JSON.

There is no separate upcoming-events feed. To announce a future event, add an approved notice or PDF to Resources using the instructions above. Edit its title or description if the date changes. After the event, remove the notice and add the dated photo album below.

Albums are discovered automatically at build time by `eventAlbums.ts` — no React or list changes are needed.

- **Confirmed date:** create `events/YYYY/MM/event-name/` (two-digit month, lowercase hyphenated slug), e.g. `events/2026/12/annual-symposium/`.
- **Unconfirmed date:** create `events/pending/event-name/` and set `"date": null` (currently used by `events/pending/saptotsav/`).

**Steps:**
1. Copy approved images directly into the event folder (`.webp`, `.jpg`/`.jpeg`, `.png`, or `.avif`). Name them in viewing order (e.g. `1.jpg`, `2.jpg` then `3.jpg` through `10.jpg` and onward).
   - Sharp automatically keeps smaller originals as the top size, caps oversized files inside `1920 × 2560` WebP, and generates `480`, `960`, and `1600` px WebP variants during `npm run build` / `build:review`.
   - Keep `events/.gitkeep` in place. If you replace the entire `events/` directory while the dev server is running, restart `npm run dev` to refresh its file watcher.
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
- The folder path relative to `events/` is the unique album ID. Edit `title` to rename an event, change `cover` to another image filename in that folder, and update its `alt` entry. Move the folder if the date changes month. The year and month must match `date`.
- Pending entries accept an optional integer `order` (lower first, omitted last). Ties use the folder ID. For example, a minimal pending manifest alongside `1.jpg` is `{"title":"Event title","date":null,"cover":"1.jpg","order":2}`. Confirmed dates always take precedence.
- **Updating Saptotsav:** add numbered JPEGs to `events/pending/saptotsav/`. Once its date is confirmed, move the folder to `events/YYYY/MM/saptotsav/` and set `"date"` and `"description"` in `event.json`.
- **Removing an album:** delete its folder and commit the deletion.

Verify with `npm run dev`. Select the palace once on desktop or go straight to the stack on mobile. Open the front album and check the cover and gallery order. Run `npm run build` and follow [Deployment](#deployment-github-pages). Changes to either manifest or any photos or PDFs require rebuilding and redeploying.

### 2. Updating Website Text & Links

Edit **`src/data/site.ts`**:

- **Hero & Identity:** `titleLines`, `motto`, `university`, `location`.
- **Navigation labels:** `nav` (`about`, `vision`, `syllabus`, `leadership`, `astra`, `events`, `resources`, `contact`).
- Edit `draft.heading` and `draft.intro` for About CIKS. The wall frame, About navigation and Explore CIKS all use the same text. The frame label lives in `study.frames` in `src/data/animation.ts`.
- **Vision & Objectives parchment dialogs:** `vision` (single string) and `objectives` (ordered array of quoted strings — one per objective).
- The book uses the [syllabus index and chapters](#syllabus-index-and-chapters) below.
- **Contact & social links:** `contact.email` (plain address without `mailto:`, or `""` to show `Email pending.`), `contact.instagram`, `contact.linkedin` (full `https://` URLs).

**Optional motion & timing tweaks:**
- Camera stops, scroll travel distance (`travel`, `mobileTravel`), leaf/bird counts & durations: **`src/data/animation.ts`**.
- Section links in `src/camera.ts` jump immediately and synchronize ScrollTrigger. Manual scrolling uses the native scroll position without extra easing. Test rapid links, Back and reverse scrolling after changing the route. Keep the WebGL budget low on integrated GPUs. Mobile Safari controls and safe areas vary by device, so verify both orientations and toolbar states on an iPhone.

#### Syllabus index and chapters

The five sample chapters are temporary. Replace them with approved material before publication. Edit JSON in UTF-8 with double quotes and no trailing commas.

- [src/data/syllabus/index.json](src/data/syllabus/index.json) controls the title and order of each chapter. Move a whole object to reorder it. Use a unique, stable lowercase ID with letters, numbers and hyphens. Renaming a title preserves existing links when the ID stays the same. The book splits the list across both pages, automatically adding pages for extra entries. Chapter numbers and Previous/Next follow the array order.
- [src/data/syllabus/chapters/](src/data/syllabus/chapters/) holds one file named `<id>.json` per chapter. Edit `paragraphs` there. Each string becomes one paragraph. The optional lists below can be omitted. To remove a chapter, remove its index entry and its JSON file. Check for shared files before removing attachments.
- Open Syllabus and select a chapter to turn the sheet within the book. Previous Chapter, Next Chapter and Back to Index keep the current URL and scroll position. Previous on the first chapter and Next on the last turn back to the index. Adding, removing or moving chapters automatically changes these boundaries. Long text flows onto extra pages. Use the numbered page controls to read them without scrolling inside the book. Page breaks adapt to screen size and font loading. The static reader shows the full text in normal page flow. Continue scrolling the site to close the cover and enter Leadership. Reduced motion and unsupported WebGL use the same buttons in a static reader.

**Example procedure for a sixth sample chapter**

1. Add a comma after the fifth object inside `src/data/syllabus/index.json` and append this object before the closing square bracket.

```json
{ "id": "sample-6", "title": "Sample Chapter 6" }
```

2. Create `src/data/syllabus/chapters/sample-6.json`. This example uses illustrative attachment names. Omit any optional list until its files or links are approved.

```json
{
  "paragraphs": ["This is placeholder text for the sixth sample chapter."],
  "images": [{ "file": "sample-6/figure.webp", "alt": "A labelled manuscript illustration" }],
  "pdfs": ["syllabus/sample-6.pdf"],
  "references": [{ "label": "Parul University", "url": "https://paruluniversity.ac.in/" }]
}
```

3. For an image, create `public/images/syllabus/sample-6/`, add `figure.webp` and write alt text describing that specific picture. All files under `public/` ship with the site. Use only cleared images. External references use full HTTPS addresses.
4. For a PDF, put the approved file at `resources/syllabus/sample-6.pdf`. Follow [Adding a downloadable PDF](#adding-a-downloadable-pdf) to add the following object to the array in `src/data/resources.json` once cleared. The exact `filename` must also appear in `pdfs`. This makes the file available in both the chapter and the Resources chest. Missing, invalid or unapproved PDFs are omitted.

```json
{ "filename": "syllabus/sample-6.pdf", "title": "Sample Chapter 6 notes", "category": "Syllabus", "approved": true }
```

5. Run `npm run build`, then `npm run preview`. Check the sixth entry, turn to the sixth chapter, open every attachment, follow Previous and return to the index. Next on chapter six returns to the index until a seventh chapter follows it. Rebuild and redeploy for all text, order and attachment updates. No camera, component, style or route edits are needed.

On Safari the sticky stage follows the dynamic viewport while the scroll distance uses the small viewport. Safe-area insets protect the header and floating guide. The glass header uses native blur and saturation with an opaque fallback on low-power devices, reduced transparency or missing filter support.

The [architecture notes](docs/ARCHITECTURE.md#responsive-navigation-and-reading) describe the glass header and its opaque fallback.

### Automatic appearance

The site follows the browser or system appearance and responds to changes while open. There is no switch or saved preference. Edit the light palette in `src/style.css` and the dark media query in `src/appearance.css`. For example, change `--night-gold` for accents, `--night-ink` for text and `--night-glass` for translucent surfaces (space-separated RGB values). Keep the paper and printed cards readable in both modes.

If changing the page background, match the initial body background and corresponding `theme-color` in `index.html` to avoid a flash during startup. Safari controls its own address bar and may ignore or adjust the tint. Check safe areas and both toolbar states on an iPhone after rebuilding and redeploying.

### Adjusting the visual effects

- In `src/glass.css`, apply `glass` to an ivory UI surface, `glass smoked` for light text on bronze or `glass glaze` for frame inserts. Lower `--glass-alpha` for more transmission. Adjust `--glass-blur` and `--glass-rim` for blur and border colour. The header has a local opacity override. Resource cards use a dense tint to keep earlier text hidden.
- In `src/data/animation.ts`, the guided entrance uses `doors`, `enter` and `wall`. The `about` and `vision` anchors are at 0.68 and 0.79. To lengthen the entrance only, shift all later times from About onward by the same amount and extend `wall` accordingly. Multiply `travel` and `mobileTravel` by the new `astra` endpoint divided by its old value to retain later pacing. Check both directions and update route samples in `tests/smoke.mjs`.
- In `src/sections/closing.css`, adjust `--unroll` (940ms) on `.event-stage` for the roll duration. `--lead` (440ms) allows the palace to move first. The album reveal follows both automatically. Event folders and metadata follow [Adding an organized event](#1-adding-an-organized-event-or-updating-photos).

### 3. Adding or Updating the 12 A.S.T.R.Ā Student Members

The `#astra` portrait hall renders **12 display-only 3:4 portrait frames**. The wall uses four columns from 1024 px, three from 640 px and two below that. Extra rows scroll vertically. Move whole student objects to reorder them. Use 900 × 1200 px WebP copies and keep original photographs separately.

1. Place approved vertical **3:4** portraits (WebP recommended) inside:
   `public/images/portraits/students/` (for example `01.webp` through `12.webp`).
2. Open **`src/data/students.ts`**.
   - Update `studentVision` (the Vision plaque above the portraits).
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
| `wazir` | Leadership Representative | `public/images/portraits/leadership/wazir.webp` | `"images/portraits/leadership/wazir.webp"` |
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

The Events card and the garden chest use lazy-loaded 480 px and 960 px WebP variants in `src/art/`. Lakshmi Vilas Palace, Vadodara (`vadodara-*.webp`), identifies Organized Events. Changing an album cover leaves this illustration unchanged. The lid, front panel and base share `manuscript-chest-*.webp`. Preserve their alignment when replacing the artwork. See the [motion guide](docs/ANIMATION_ARCHITECTURE.md#quality-and-resources).

- Official brand originals live untouched in `public/assets/branding/` (`CIKS.webp`, `PU_Logo.webp`, `ASTRA.webp`). The sticky header and 3D book cover load `CIKS-512.webp` and `pu_logo1.webp` via `logos` in `src/data/assets.ts`.
- Full-size texture masters live in `src/materials/` (`plaster.webp`, `walnut.webp`, `walnut-normal.webp`, `walnut-roughness.webp`). Regenerate responsive copies (`plaster-540.webp`, `walnut-1600.webp`) with Sharp if replacing masters.

---

## Deployment (GitHub Pages)

1. Use only the existing `CODEX` branch for this work. Leave `main` and `ANTIGRAVITY` untouched.
2. Run `npm run check`, `npm run lint`, and `npm run build:review`.
3. Run `git push origin CODEX` and open a pull request from `CODEX` to `main` for owner approval. A CODEX push alone does not publish the site.
4. When the approved changes reach `main`, [`.github/workflows/pages.yml`](.github/workflows/pages.yml) automatically installs with `npm ci`, builds with `VITE_BASE=/CIKS_Website/ npm run build:review`, and deploys `./dist` to https://dhruvsharma86.github.io/CIKS_Website/.

*(If GitHub Pages ever stops serving updates, confirm repository Settings → Pages → Source is set to **GitHub Actions**.)*

---

## Browser and performance checks

See [compatibility and measured results](docs/VALIDATION.md#codex-browser-and-performance-checks) for target browsers, test coverage and release checks. [Motion settings](docs/ANIMATION_ARCHITECTURE.md#quality-and-resources) explain how the site adapts to device capacity and reduced motion.

## Troubleshooting and maintenance

- **A change is missing.** Check the branch, run the build again, then check the commit in the latest successful Pages run. Preview serves the last build. Refresh the browser after deployment.
- **A portrait or album is missing.** Match case and extension exactly. Use a path relative to `public/` for portraits. Check JSON commas, quotes and cover names. Restart the dev server after adding directories.
- **Only the static reading layout appears.** Check reduced motion, viewport height and WebGL2 availability. Short windows below 540 px use normal document flow. Keep this fallback available.
- **A download fails.** Verify approval, the PDF header and exact filename. Do not use a direct link into the source folder.
- **A release check fails.** Keep the change on CODEX. Read the first error in the build log. Compare both theme preferences and test a phone before requesting review. Run `npm audit` before releases, review individual advisories and commit lockfile changes alongside dependency changes. Avoid forced upgrades.
- **Performance.** The camera loads on first interaction or deep link. The static route waits until the board, hall and garden are nearby before fetching their large backgrounds. New UI utilities belong in TSX or `index.html` so Tailwind can discover them. Use `npx prettier --check path/to/file.tsx` to check formatting on edited files.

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
