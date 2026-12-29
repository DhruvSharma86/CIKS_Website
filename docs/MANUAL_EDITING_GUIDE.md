# Editing the CIKS site (V16)

## Run and check

Use Node 22.12+ or 24. Run `npm ci` once, then `npm run dev`.
Validate with `npm run check`, `npm run lint`, `npm run build` (production fallback), and `npm run build:review` (local AI-assisted artwork review).

## Edit content, domains, chessboard leadership, and founding pawns

| What to change | File & instructions |
| --- | --- |
| Institutional copy, nav, contact | [site.ts](../src/data/site.ts) |
| **11 Indian Knowledge Domains** | [domains.ts](../src/data/domains.ts) — keep exactly 11 entries (6 left / 5 right in the unified Knowledge Book). |
| **King / Queen / Bishop / Knight / Rook** | [chess.ts](../src/data/chess.ts) → `chessLeadership` array. Set `name`, `designation`, `organization`, `message`, `bio`, and `portrait` (relative to `public/`, e.g. `"images/portraits/leadership/director.webp"`). |
| **8 Founding A.S.T.R.Ā Pawns** | [chess.ts](../src/data/chess.ts) → `foundingPawns` array. Keep exactly 8 entries; replace `name`, `designation`, and `portrait` once confirmed. |
| **Chessboard camera targets** | [chess.ts](../src/data/chess.ts) → `chessScene` (`establish`, `pawnsOverview`) and each leader's `camera: { x, y, scale }` + `anchor: { x, y }`. |
| Official marks | [assets.ts](../src/data/assets.ts) supplies the approved centre logo for the binding and header. |
| Library | [animation.ts](../src/data/animation.ts) contains the library settings. [Architecture](ANIMATION_ARCHITECTURE.md) explains the camera, geometry, print and control model. |
| Review artwork | Keep the mode guard in src/main.tsx for the other review illustrations. Both builds use the approved study.webp and chessboard.webp. |

## Library wall and print

Edit the two paragraphs in `draft.vision` and `draft.mission` in [site.ts](../src/data/site.ts). Preserve draft status in LibraryStage until approval. Edit the frame titles, centres and dimensions in `study` in [animation.ts](../src/data/animation.ts). Coordinates are pixels of the original 1672×941 study. Keep Vision above Mission. The controls inherit the wall transform. If the composition changes, recalibrate the desk anchor and masks in [library.css](../src/components/library.css) and check the approach in both directions.

The closed book opens straight to the 6+5 index. Keep the domain ordering in domains.ts. Check row targets against the print layout and verify longer subtitles and paragraphs fit. Use [layout.ts](../src/library/layout.ts) for physical dimensions and camera fit. Keep the printed grid in print.ts aligned with the button positions in library.css. Use the magnifier to check the large-text reading view.

## Passage and gallery

Edit the scroll stops in [animation.ts](../src/data/animation.ts) and check their timing against [route.ts](../src/route.ts). All eight portraits are mounted on one wall in [gallery.css](../src/components/gallery.css). Keep their relative positions fixed. Each name button covers its frame and opens the corresponding profile. Add approved quotations or biographies to the optional quote and bio fields.

## How to Replace Portraits

All thirteen editable portrait slots share one reusable vertical 3:4 heritage frame component: [PortraitFrame.tsx](../src/components/PortraitFrame.tsx). When a portrait path is blank or fails to load, the antique-gold placeholder renders automatically—no animation or component edits are required.

- **Portrait directories**:
  - `public/images/portraits/leadership/`
  - `public/images/portraits/founders/`
- **Content configuration file**: [chess.ts](../src/data/chess.ts) (`chessLeadership` and `foundingPawns`)
- **Recommended image specs**: WebP (or PNG/JPEG), vertical **3:4 aspect ratio**, minimum **600 × 800 px** (optimized under ~150 KB).

### Exact portrait paths

| Profile | Path relative to `public/` | File location |
| --- | --- | --- |
| Director (`king`) | `"images/portraits/leadership/director.webp"` | `public/images/portraits/leadership/director.webp` |
| Queen (`queen`) | `"images/portraits/leadership/queen.webp"` | `public/images/portraits/leadership/queen.webp` |
| Bishop (`bishop`) | `"images/portraits/leadership/bishop.webp"` | `public/images/portraits/leadership/bishop.webp` |
| Knight (`knight`) | `"images/portraits/leadership/knight.webp"` | `public/images/portraits/leadership/knight.webp` |
| Rook (`rook`) | `"images/portraits/leadership/rook.webp"` | `public/images/portraits/leadership/rook.webp` |
| Founder 01 | `images/portraits/founders/founder-01.webp` | `public/images/portraits/founders/founder-01.webp` |
| Founder 02 | `images/portraits/founders/founder-02.webp` | `public/images/portraits/founders/founder-02.webp` |
| Founder 03 | `images/portraits/founders/founder-03.webp` | `public/images/portraits/founders/founder-03.webp` |
| Founder 04 | `images/portraits/founders/founder-04.webp` | `public/images/portraits/founders/founder-04.webp` |
| Founder 05 | `images/portraits/founders/founder-05.webp` | `public/images/portraits/founders/founder-05.webp` |
| Founder 06 | `images/portraits/founders/founder-06.webp` | `public/images/portraits/founders/founder-06.webp` |
| Founder 07 | `images/portraits/founders/founder-07.webp` | `public/images/portraits/founders/founder-07.webp` |
| Founder 08 | `images/portraits/founders/founder-08.webp` | `public/images/portraits/founders/founder-08.webp` |

### Configurable fields per profile

- `name` — full name
- `designation` — official title/role
- `portrait` — path relative to `public/` (no leading slash)
- `portraitAlt` — accessible description
- `objectPosition` — crop focus (default `"50% 20%"` to keep faces framed cleanly)
- `placeholder` — text shown when no image is set (e.g. `"Director's Portrait"`)
- `message` / `quote` — approved quotation or short statement
- `bio` — optional biography
