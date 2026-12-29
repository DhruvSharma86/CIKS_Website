# Antigravity handoff · V21

1. Read [AGENTS.md](../AGENTS.md) and [current state](CURRENT_STATE.md). Check git status and fetch origin. Use the existing CODEX or ANTIGRAVITY branch. Preserve local work. Avoid new branches, main merges and deployment.
2. Use Node 22.12+ or 24. Run npm ci and npm run dev. Consult [architecture](ARCHITECTURE.md) and the [camera reference](ANIMATION_ARCHITECTURE.md) before changing motion.
3. Collect the pending inputs in [content](CONTENT_REGISTER.md). Follow [editing](MANUAL_EDITING_GUIDE.md) and record rights in [assets](ASSET_REGISTER.md). Verify crops, names, photo descriptions and accessible reading views against supplied originals.
4. Run npm run lint, npm run check, npm run build, npm run preview and npm run smoke in a second terminal. Repeat on the review build using npm run build:review. Follow [validation](VALIDATION.md) for device checks. Request institutional review before publication.
5. For visual review, check the university mark first, reverse through the chess reveal, and inspect the fixed title above all twelve portraits at short landscape heights. Confirm the new hall artwork with the owner before release.
6. Give university editors the [editing guide](MANUAL_EDITING_GUIDE.md). Check wall controls during both directions of travel, full spread framing, the final student and two same-month events before handing over updates.
7. For Events, eventAlbums.ts discovers folders and creates responsive WebP sizes with Sharp at build time. The virtual module provides the Album shape in src/data/events.ts to Closing.tsx. Keep that boundary for any future CMS. Verify changes at the deployment base path.
8. Confirm the Saptotsav date and description before moving its folder. Follow the [pending metadata instructions](MANUAL_EDITING_GUIDE.md#pending-metadata-and-saptotsav). Test the full-screen statement reader during approach and withdrawal, including the last objective and restoration of camera position.
