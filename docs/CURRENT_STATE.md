# Current implementation · V12

Branch `feature/ciks-v8-knowledge-book` builds on V11 (`52bf7a2`). Check `git rev-parse HEAD` for the current revision.

## V12 Continuous Cinematic Library Experience

**Authoritative journey:**
`Gurukul → About CIKS → Heritage entrance → Library → CIKS Book → Vision & Mission spread → Index (11 knowledge domains) → Chessboard → Leadership (King → Rook) → Eight founding pawns → Contact`

- **Standalone Vision & Mission room removed**: Relocated existing `draft.vision` and `draft.mission` text into introductory pages (`i` / `ii`) inside the **single persistent Knowledge Book** (`src/components/BookIntroSpread.tsx`).
- **Library reused directly through doorway** (`src/components/LibraryStage.tsx`, `src/components/library.css`, `src/art/study.webp`): Former Director's library artwork is now the dedicated Knowledge Book room with **zero Director info** inside it. Carved palace entrance doors (`gate.webp`) open straight into the Library.
- **Persistent Physical CIKS Knowledge Book** (`src/components/KnowledgeBook.tsx`, `src/components/CurvedPageSheet.tsx`, `src/components/BookIntroSpread.tsx`, `src/components/BookIndex.tsx`, `src/components/BookChapter.tsx`):
  - Burgundy leather rigid hardcover with official circular `CIKS.webp` logo, gold border, stacked gilt paper edges, and moving cast shadow.
  - Strict front/inside visibility swap at `-90°` (`translateZ(1.5px)`) and left-half clipping while closed eliminate mirrored text and exposed left pages.
  - **Flexible 8-segment nested curved paper sheet** (`CurvedPageSheet.tsx`) drives both the scroll transition (`Vision & Mission → Index`) and interactive chapter turns (`Index ↔ Chapter`).
  - Ribbon tabs let visitors flip directly between `Vision & Mission` and `Index (11 Domains)`.
  - Preserves **exactly 11 knowledge domains** (6 left `01–06`, 5 right `07–11` + lotus ornament).
- **Navigation synchronized** (`src/components/LibraryStage.tsx`, `src/camera.ts`): `#vision` lands inside the Vision & Mission reading hold; `#domains` lands inside the interactive 11-domain Index hold; `#leadership` targets the Chessboard; `A.S.T.R.Ā` and `Founders` both target `#founders` (8 founding pawns).
- **Preserved**: Approved Gurukul hero (1 teacher, 12 students), official logos, Chessboard artwork & enlarged leadership cards, all **13 reusable 3:4 portrait frames** (`public/images/portraits/`), 8 founding pawns, Contact garden, Footer, and inline `main.tsx` review art gate.

## Remaining blockers & known limitations

- Official Director details (`name`, `portrait`, `message`, `bio`) in `src/data/chess.ts` (`piece: "king"`).
- Identities, designations, portraits, and messages for `Queen`, `Bishop`, `Knight`, `Rook`, and the **8** founding A.S.T.R.Ā pawns.
- Visual & rights clearance for the 7 AI-assisted review studies in `src/art/`.
- Final contact details and institutional review of supplied Vision/Mission and domain copy.
- Technical note: paper deformation uses lightweight 8-segment CSS 3D nested geometry (zero WebGL/Three.js bundle overhead, live crisp accessible HTML text, instant reduced-motion fallback).
