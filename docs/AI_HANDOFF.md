# Start here · V16

Read [AGENTS.md](../AGENTS.md), [current state](CURRENT_STATE.md) and [animation architecture](ANIMATION_ARCHITECTURE.md). Verify DhruvSharma86/CIKS_Website and the branch before editing. Preserve the Gurukul, marks, chessboard and thirteen portrait slots.

- Run Node 22.12+ or 24, npm ci, npm run dev. Use [validation](VALIDATION.md) for release and review checks.
- Follow [manual editing](MANUAL_EDITING_GUIDE.md) for institutional copy, chapters, exact portrait locations and camera settings.
- Both builds use the approved study.webp and chessboard.webp. Preserve the separate src/main.tsx gate for other review illustrations. See [asset register](ASSET_REGISTER.md).
- Start with src/components/LibraryStage.tsx and src/camera.ts for interactions, src/route.ts for passages, chess and gallery, then src/library for 3D work. Keep the hinge, paper and projected row targets in sync with src/library/layout.ts. Verify reverse travel and resize with selected chapters. Keep semantic reading available independently of the canvas.
- Preserve #vision (wall and Vision dialog), #domains (direct eleven-entry index), #leadership and the shared #founders target. Leave standalone staff, faculty, Director room and collective promotion removed.
