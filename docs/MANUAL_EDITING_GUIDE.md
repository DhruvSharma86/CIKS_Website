# Editing the CIKS site (V9)

## Run and check

Use Node 22.12+ or 24. Run `npm ci` once, then `npm run dev`.
Validate with `npm run check`, `npm run lint`, `npm run build` (production fallback), and `npm run build:review` (local AI-assisted artwork review).

## Edit content, domains, chessboard leadership, and founding pawns

| What to change | File & instructions |
| --- | --- |
| Institutional copy, nav, contact | [site.ts](../src/data/site.ts) |
| **11 Indian Knowledge Domains** | [domains.ts](../src/data/domains.ts) — keep exactly 11 entries (6 left / 5 right in the unified Knowledge Book). |
| **King / Queen / Bishop / Knight / Rook** | [chess.ts](../src/data/chess.ts) → `chessLeadership` array. Set `name`, `designation`, `organization`, `message`, `bio`, and `portrait` (relative to `public/`, e.g. `"people/director.webp"`). |
| **8 Founding A.S.T.R.Ā Pawns** | [chess.ts](../src/data/chess.ts) → `foundingPawns` array. Keep exactly 8 entries; replace `name`, `designation`, and `portrait` once confirmed. |
| **Chessboard camera targets** | [chess.ts](../src/data/chess.ts) → `chessScene` (`bookOnTable`, `establish`, `pawnsOverview`, `travel`, `pawnGap`, `pawnCardWidth`) and each leader's `camera: { x, y, scale }` + `anchor: { x, y }`. |
| **Faculty & Staff corridors** | [people.ts](../src/data/people.ts) → `faculty` and `staff` arrays. |
| **Official logos** | [assets.ts](../src/data/assets.ts) → `logos.centre`, `logos.university`, `logos.astra`. Setting `logos.centre` replaces the typographic rosette on the closed CIKS Book cover automatically. |
| **Book & Vision camera timing** | [animation.ts](../src/data/animation.ts) → `camera.*` and `book.pageTurnSeconds`. |
| **Review artwork** | [review.css](../src/art/review.css) maps all seven AI-assisted WebP files (`gurukul`, `gate`, `hall`, `garden`, `study`, `corridor`, `chessboard`). Keep the inline mode check in `src/main.tsx` intact. |

## V10 note

- Standalone Faculty, Staff, and A.S.T.R.Ā promotional sections have been removed. `A.S.T.R.Ā` and `Founders` navigation links both point to `#founders` (`FoundingPawnGallery`) via `navTargets` in [site.ts](../src/data/site.ts).
- The Knowledge Book renders against a clean opaque warm ivory stage in [book.css](../src/components/book.css) with a single spine-hinged `.front-cover-leaf` in [BookTransition.tsx](../src/components/BookTransition.tsx) and [camera.ts](../src/camera.ts).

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
| Founder 01–08 | `"images/portraits/founders/founder-01.webp"` … `"founder-08.webp"` | `public/images/portraits/founders/founder-01.webp` … `founder-08.webp` |

### Configurable fields per profile

- `name` — full name
- `designation` — official title/role
- `portrait` — path relative to `public/` (no leading slash)
- `portraitAlt` — accessible description
- `objectPosition` — crop focus (default `"50% 20%"` to keep faces framed cleanly)
- `placeholder` — text shown when no image is set (e.g. `"Director's Portrait"`)
- `message` / `quote` — approved quotation or short statement
- `bio` — optional biography

### Book animation source files & adjustable parameters

- [animation.ts](../src/data/animation.ts): `book.pageTurnSeconds` (interactive curved page-turn duration, default `0.52s`), `camera.openBookStart` / `openBookEnd` / `readIndexHold` / `closeExitStart` / `closeExitEnd`.
- [BookTransition.tsx](../src/components/BookTransition.tsx) & [book.css](../src/components/book.css): rigid hardcover, spine hinge, moving cast shadow, and warm ivory backdrop.
- [KnowledgeBook.tsx](../src/components/KnowledgeBook.tsx) & [knowledge-book.css](../src/components/knowledge-book.css): leather bevel, stacked gilt paper edges, binding gutter curvature, and 4-segment curved paper turning leaf.
