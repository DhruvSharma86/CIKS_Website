# Start here

CIKS is Parul University’s academic centre. A.S.T.R.Ā is its student collective and working lab. The V8 review build features a Gurukul lesson, hinged entrance, Vision camera with mandatory retreat, CIKS Book cover transition, interactive 12-slot Knowledge Book Index, Director’s scholarly chamber with configurable portrait modes, horizontal Faculty & Staff galleries, and twelve founder mounts.

1. Read [AGENTS.md](../AGENTS.md) then [current state](CURRENT_STATE.md). Verify repository `DhruvSharma86/CIKS_Website`, remote, and active branch (`feature/ciks-v8-knowledge-book`). Preserve unrelated changes.
2. Check [project context](PROJECT_CONTEXT.md) for constraints. Read [camera reference](ANIMATION_ARCHITECTURE.md) for motion tasks, or the [asset register](ASSET_REGISTER.md) and [content register](CONTENT_REGISTER.md) for replacements.
3. Key entry points:
   - Entry & art gate: [main.tsx](../src/main.tsx), [review.css](../src/art/review.css), [assets.ts](../src/data/assets.ts)
   - Settings: [animation.ts](../src/data/animation.ts), [domains.ts](../src/data/domains.ts), [people.ts](../src/data/people.ts), [site.ts](../src/data/site.ts)
   - Vision camera & book transition: [camera.ts](../src/camera.ts), [VisionCamera.tsx](../src/components/VisionCamera.tsx), [VisionMission.tsx](../src/components/VisionMission.tsx), [BookTransition.tsx](../src/components/BookTransition.tsx)
   - Interactive Knowledge Book: [Domains.tsx](../src/sections/Domains.tsx), [KnowledgeBook.tsx](../src/components/KnowledgeBook.tsx), [BookIndex.tsx](../src/components/BookIndex.tsx), [BookChapter.tsx](../src/components/BookChapter.tsx)
   - Leadership & galleries: [Leadership.tsx](../src/sections/Leadership.tsx), [DirectorChamber.tsx](../src/components/DirectorChamber.tsx), [DirectorPortrait.tsx](../src/components/DirectorPortrait.tsx), [HorizontalGallery.tsx](../src/components/HorizontalGallery.tsx), [FacultyGallery.tsx](../src/components/FacultyGallery.tsx), [StaffGallery.tsx](../src/components/StaffGallery.tsx)

Keep the heritage palette, university hierarchy, native scrolling, reversible route, reduced-motion reading path, and twelve founder frames (independent of the twelve knowledge domains). Never invent institutional copy, likenesses, or an official twelfth domain.

Run `npm ci`, `npm run dev`, `npm run check`, `npm run lint`, and `npm run build`. Use `npm run build:review` followed by `npm run preview` to inspect the six AI-assisted works. The default production build deliberately retains procedural fallback artwork pending approval. Keep the inline mode check in `src/main.tsx` aligned with `reviewArt` in `src/data/assets.ts`.

Start edits with the [manual guide](MANUAL_EDITING_GUIDE.md). Record actual results in [validation](VALIDATION.md). Do not merge to `main` or deploy without explicit authorization.
