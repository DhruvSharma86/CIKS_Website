# Current implementation · V9

Branch `feature/ciks-v8-knowledge-book` builds on `e46ad67` (PR #8) and V8 (`1b105d0`). Check `git rev-parse HEAD` for the current revision.

## Authoritative V9 changes

- **One Unified Interactive Knowledge Book** (`src/components/BookTransition.tsx`, `src/components/KnowledgeBook.tsx`, `src/components/BookIndex.tsx`, `src/components/BookChapter.tsx`, `src/camera.ts`):
  - Removed dummy index preview lines, duplicate book rendering, separate cream `#domains` section, and the 12th domain placeholder.
  - **Official domain count: EXACTLY ELEVEN (11)** — arranged 6 entries left (`01–06`) and 5 entries right (`07–11`) plus a restrained decorative manuscript ornament.
  - After the Vision & Mission reading hold and **mandatory camera retreat**, the room transforms into an open manuscript, closes around its spine to the deep heritage-maroon/gold CIKS cover, and **THE SAME physical book opens directly to the real interactive Index**.
- **Cinematic Chessboard Experience** (`src/data/chess.ts`, `src/components/ChessboardScene.tsx`, `src/components/BookToChessTransition.tsx`, `src/components/ChessPiece.tsx`, `src/components/LeadershipProfile.tsx`, `src/components/FoundingPawnGallery.tsx`, `src/components/chess.css`):
  - Replaced the empty Director's scholarly chamber and the previous 12-slot `#founders` grid in active rendering.
  - New review-only gouache painting `src/art/chessboard.webp` (carved teak table, sandalwood/rosewood chess pieces, closed maroon book beside board, Vadodara courtyard veranda). Production builds fall back to a procedural wood/board surface.
  - Continuous camera sequence: closed book beside board → full chessboard → **King** (Director, `UNDER THE GUIDANCE OF`) → **Queen** → **Bishop** → **Knight** → **Rook** → slight retreat toward the row of **EXACTLY EIGHT founding A.S.T.R.Ā pawns** with horizontal scroll travel.
- **Preserved**: Gurukul hero (1 teacher, 12 students, banyan leaves, birds), heritage entrance, Vision & Mission chamber, separate **Faculty** and **Staff** horizontal corridors, A.S.T.R.Ā overview, Contact garden, Footer, and the inline `main.tsx` review artwork gate.

## Pending approvals & blockers

- Official logo files (`CIKS.webp`, `PU_Logo.webp`, `pu_logo1.webp`, `ASTRA.webp`).
- Director official name, photograph, approved quotation/message, and biography (`King`).
- Official identities, designations, portraits, and messages for `Queen`, `Bishop`, `Knight`, and `Rook`.
- Confirmed names, designations, and portraits for the **eight** founding A.S.T.R.Ā representatives.
- Approved Faculty and Staff rosters and consented portraits.
- Visual & usage clearance for the seven AI-assisted review studies in `src/art/` (six V7 + `chessboard.webp`).
- Final contact details and institutional review of supplied domain text.
