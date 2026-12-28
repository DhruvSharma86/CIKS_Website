# Current implementation · V10

Branch `feature/ciks-v8-knowledge-book` builds on V9 (`6fd3e7f`) and official logos (`f21563e`). Check `git rev-parse HEAD` for the current revision.

## V10 targeted corrections

- **Fixed Knowledge Book Geometry & Spine Physics** (`src/components/BookTransition.tsx`, `src/components/book.css`, `src/camera.ts`):
  - Single physical book container holding BOTH the real interactive 11-domain `<KnowledgeBook>` page block and the spine-hinged `.front-cover-leaf` (mounted on the right half `inset: 0 0 0 50%`, `transform-origin: left center`).
  - Left index half is clipped (`clip-path: inset(0 0 0 50%)`) whenever closed or before the cover rotates past `-90deg`. **Zero exposed pages outside the closed cover.**
  - Opening rotates `0deg -> -180deg` around the central spine, revealing the real right Index (`07–11`) immediately and the left Index (`01–06`) smoothly as the cover settles flat. Closes cleanly back to `0deg` before transitioning to the Chessboard.
  - Preserves the heritage-maroon/gold cover and official circular `CIKS.webp` logo.
- **Clean Warm Ivory Book Environment** (`src/components/book.css`):
  - Replaced the translucent room scrim with an opaque warm ivory/parchment studio backdrop (`#fdf8ec -> #f1e3c7 -> #e2cca4`). No Vision/Mission boards, pillars, doors, or palace walls remain visible behind the book.
- **Removed Redundant Standalone Sections**:
  - Removed standalone **Faculty** and **Staff** sections and unused gallery components (`FacultyGallery.tsx`, `StaffGallery.tsx`, `HorizontalGallery.tsx`).
  - Removed standalone **A.S.T.R.Ā** promotional section from `src/sections/Page.tsx`. Preserved `public/assets/branding/ASTRA.webp`, `lab` copy in `src/data/site.ts`, and all **eight founding A.S.T.R.Ā pawns** (`#founders`).
  - Redirected `A.S.T.R.Ā` and `Founders` nav links to `#founders` via `navTargets` in `src/data/site.ts` and `src/components/Header.tsx`.
- **Preserved**: Official logos (`CIKS.webp`, `pu_logo1.webp`, `PU_Logo.webp`, `ASTRA.webp`), Gurukul hero (1 teacher, 12 students), heritage entrance, Vision & Mission chamber, **11 Knowledge Domains** (6 left / 5 right), Chessboard leadership (`King` -> `Queen` -> `Bishop` -> `Knight` -> `Rook`), **8 founding pawns**, Contact garden, and Footer.

## Remaining blockers

- Official Director details (`name`, `portrait`, `message`, `bio`) in `src/data/chess.ts` (`piece: "king"`).
- Official identities/portraits/messages for `Queen`, `Bishop`, `Knight`, and `Rook`.
- Confirmed names/designations/portraits for the **8** founding A.S.T.R.Ā pawns.
- Visual & usage clearance for the 7 AI-assisted review studies in `src/art/`.
- Final contact details and institutional review of supplied domain text.

## V11 visual refinements

- **Realistic Knowledge Book**: Added leather bevel texture, stacked gilt paper edges, binding gutter curvature, moving hardcover cast shadow synchronized with cover lift (`src/camera.ts`), and a lightweight 4-segment curved paper leaf overlay with moving shadow during interactive chapter/index turns (`src/components/KnowledgeBook.tsx`, `src/components/knowledge-book.css`).
- **Editable 3:4 Portrait Frames**: Added reusable `src/components/PortraitFrame.tsx` across all 13 profiles (King/Director + Queen/Bishop/Knight/Rook + 8 founding A.S.T.R.Ā pawns) backed by `public/images/portraits/leadership/` and `public/images/portraits/founders/`. See **How to Replace Portraits** in `docs/MANUAL_EDITING_GUIDE.md`.
