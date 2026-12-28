# Start here

CIKS is Parul University’s academic centre. A.S.T.R.Ā is its student collective and working lab. The **V9** review build unifies the cinematic Knowledge Book (exactly **11** domains, zero duplicate book) and replaces the Director’s room and 12-slot founders grid with a **Chaturaṅga-inspired Chessboard Experience** (`King` = Director, `Queen/Bishop/Knight/Rook` = configurable leadership, and **exactly 8 founding A.S.T.R.Ā pawns**).

1. Read [AGENTS.md](../AGENTS.md) then [current state](CURRENT_STATE.md). Verify repository `DhruvSharma86/CIKS_Website`, remote, and active branch (`feature/ciks-v8-knowledge-book`).
2. Key entry points:
   - Entry & art gate: [main.tsx](../src/main.tsx), [review.css](../src/art/review.css), [assets.ts](../src/data/assets.ts)
   - Settings & data: [animation.ts](../src/data/animation.ts), [domains.ts](../src/data/domains.ts) (11 entries), [chess.ts](../src/data/chess.ts) (5 leadership pieces + 8 pawns), [people.ts](../src/data/people.ts) (faculty & staff), [site.ts](../src/data/site.ts)
   - Unified Vision → Knowledge Book: [camera.ts](../src/camera.ts), [VisionCamera.tsx](../src/components/VisionCamera.tsx), [VisionMission.tsx](../src/components/VisionMission.tsx), [BookTransition.tsx](../src/components/BookTransition.tsx), [KnowledgeBook.tsx](../src/components/KnowledgeBook.tsx), [BookIndex.tsx](../src/components/BookIndex.tsx), [BookChapter.tsx](../src/components/BookChapter.tsx)
   - Chessboard Leadership & 8 Pawns: [Leadership.tsx](../src/sections/Leadership.tsx), [ChessboardScene.tsx](../src/components/ChessboardScene.tsx), [BookToChessTransition.tsx](../src/components/BookToChessTransition.tsx), [LeadershipProfile.tsx](../src/components/LeadershipProfile.tsx), [ChessPiece.tsx](../src/components/ChessPiece.tsx), [FoundingPawnGallery.tsx](../src/components/FoundingPawnGallery.tsx), [chess.css](../src/components/chess.css)
   - Preserved Faculty & Staff corridors: [HorizontalGallery.tsx](../src/components/HorizontalGallery.tsx), [FacultyGallery.tsx](../src/components/FacultyGallery.tsx), [StaffGallery.tsx](../src/components/StaffGallery.tsx)

Run `npm ci`, `npm run dev`, `npm run check`, `npm run lint`, `npm run build`, and `npm run build:review`. Keep the inline mode check in `src/main.tsx` aligned with `reviewArt` in `src/data/assets.ts` so the seven AI-assisted studies in `src/art/` stay out of default production builds. Do not merge to `main` or deploy without explicit authorization.

> **V10 update**: Knowledge Book now opens on a clean opaque warm ivory backdrop with a single spine-hinged `.front-cover-leaf` (zero exposed left page when closed). Standalone Faculty, Staff, and A.S.T.R.Ā promotional sections are removed; both `A.S.T.R.Ā` and `Founders` nav links target `#founders` (the eight founding pawns).
