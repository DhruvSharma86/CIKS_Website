# Start here

CIKS is Parul University’s academic centre. A.S.T.R.Ā is its student collective. The single-page V4 review build has a botanical hero, hinged entrance, turning hall, knowledge exhibits and twelve founder mounts.

1. Read [AGENTS.md](../AGENTS.md) then [current state](CURRENT_STATE.md). Verify the checkout of DhruvSharma86/CIKS_Website, remote and latest feature/complete-ciks-website head before editing. Preserve unrelated changes.
2. Check [project context](PROJECT_CONTEXT.md) for constraints. Read [camera reference](ANIMATION_ARCHITECTURE.md) for motion tasks or the [asset register](ASSET_REGISTER.md) and [content register](CONTENT_REGISTER.md) for replacements.
3. Start at [main](../src/main.tsx), [page](../src/sections/Page.tsx), [motion](../src/motion.ts) or [camera](../src/camera.ts). Shared elements live in src/components, records in src/data, textures in src/materials and hero layers in public/assets/hero.

Keep the heritage palette, university hierarchy, native scrolling, reversible route, reduced-motion reading path and twelve visible frames. The teacher and pupils, official marks, portraits and approved institutional text remain pending. Never invent replacements.

Run npm ci, npm run dev, npm run check, npm run lint and npm run build. Start npm run preview and run npm run smoke in a second shell. Record actual [validation](VALIDATION.md). Avoid deployment without authorization.

Next priority is profiling the turn on real midrange phones, especially after orientation changes. The camera simulates depth with layered surfaces. Integrate original art only after clearance.
