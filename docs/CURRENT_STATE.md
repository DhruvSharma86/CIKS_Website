# Current implementation · V8

Branch `feature/ciks-v8-knowledge-book` builds on `e46ad67` (merged PR #8). Check `git rev-parse HEAD` for the current revision. The React 19, Vite 7, TypeScript, Tailwind CSS 4, and GSAP site preserves native scrolling and all approved V7 artwork.

## What V8 implements

- **Vision & Mission Camera (`src/camera.ts`, `src/components/VisionCamera.tsx`, `src/components/VisionMission.tsx`)**: Single rigid Hermite camera path that approaches the heritage entrance, opens the doors (`±91°`), enters the chamber, approaches the stationary wall-mounted boards, holds for reading (`#vision`), **smoothly retreats backwards to reveal the full room**, and transitions into the CIKS Book.
- **CIKS Book Transition (`src/components/BookTransition.tsx`, `src/components/book.css`)**: After camera retreat, frames the room as an open book spread with spine and page edges, closes naturally around the spine (`0° -> 180°`), holds the rich heritage-maroon & antique-gold CIKS cover (typographic until official logo arrives), and reopens to reveal the Index preview.
- **Interactive Knowledge Book (`src/components/KnowledgeBook.tsx`, `src/components/BookIndex.tsx`, `src/components/BookChapter.tsx`, `src/components/knowledge-book.css`)**: Replaces the card grid in `#domains`. Default view is a two-page academic Table of Contents (6 left / 6 right on desktop; stacked single-column on mobile). Contains the 11 approved reference entries plus a clearly marked **pending 12th slot**. Selecting a chapter animates a page turn, opens only that chapter with focus management, Return to Index, and Prev/Next controls. Interaction state is separate from scroll; scrolling past is never blocked.
- **Director's Scholarly Chamber (`src/components/DirectorChamber.tsx`, `src/components/DirectorPortrait.tsx`)**: Preserves the approved `study.webp` room and transparent dark-wall right layout. Updated hierarchy: `UNDER THE GUIDANCE OF` -> Director name -> `Director, Centre for Indian Knowledge Systems` -> `Parul University` -> quote/message -> bio. Configurable `directorPortrait` supports `seated` (with optional foreground occlusion mask), `framed`, and `standing`. Empty room preserved while no approved photograph exists.
- **Faculty & Staff Horizontal Galleries (`src/components/HorizontalGallery.tsx`, `src/components/FacultyGallery.tsx`, `src/components/StaffGallery.tsx`, `src/components/gallery.css`)**: Separate editable `faculty` and `staff` corridors. Desktop pins and translates horizontally via native vertical scroll **only when overflowing**. Mobile and reduced-motion use native horizontal swipe with accessible Prev/Next buttons.
- **Preserved**: Gurukul hero (1 teacher, 12 students, banyan leaves, birds), A.S.T.R.Ā, **12 founding member slots** (independent of the 12 domains), Contact garden, Footer, and inline `main.tsx` review artwork gate.

## Pending approvals & blockers

- Official logo files (`CIKS.webp`, `PU_Logo.webp`, `pu_logo1.webp`, `ASTRA.webp`) — typographic marks remain active.
- Authoritative 12th knowledge domain title/description.
- Approved Director name, photograph, quotation/message, and biography.
- Approved Faculty and Staff rosters and consented portraits.
- Confirmed 12 Founding Member names, designations, and portraits.
- Release clearance for the six AI-assisted studies in `src/art/`.
- Final contact details and institutional copy approval.
