# Asset register

Phase 00 searched the repository and available workspace. The owner identified these filenames as supplied, but no matching originals were available for inspection. Usage is tentative.

| Original | Provenance | Availability | Approval | Intended use |
| --- | --- | --- | --- | --- |
| CIKS.webp | Owner brief | Pending | Pending | Department identity |
| PU_Logo.webp | Owner brief | Pending | Pending | Parent institution candidate |
| pu_logo1.webp | Owner brief | Pending | Pending | Parent institution candidate |
| ASTRA.webp | Owner brief | Pending | Pending | Collective identity |

On receipt, preserve each original unchanged. Record source, checksum, actual format, dimensions, bytes, transparency, small-screen legibility and responsive suitability. Compare the university files for duplicates and different lockups before requesting variant approval. Never redesign, recolour, distort or substitute official marks.

| Future material | Expected source | Availability and clearance | Use |
| --- | --- | --- | --- |
| Hero master, layers and still | Commission or licensed source to confirm | Pending rights and art review | [Hero](ART_DIRECTION.md) |
| Director portrait | Authorized institutional or personal source pending | Pending publication consent | Director profile |
| Faculty, staff and founder portraits | Approved contributors pending | Pending consent per person | People sections |
| Heritage imagery | Licensed or original source pending | Pending provenance and permission | Vadodara section |

For each asset record creator, rights holder, licence or consent scope, attribution, reviewer, approval date and derived files before publication. Keep private references out of public assets.

## MVP integration

The sprint found no originals in `public/assets/branding/`. Plain text identifies CIKS, Parul University and A.S.T.R.Ā. Both university variants await visual review on the light header.

[Scene manifest](../src/data/assets.ts) lists the original, code-generated botanical study. The layered WebPs depict morning light, a stylized arcade, steps, trunk, canopy and garden. The falling leaf SVG doubles as a temporary favicon. The jali and root SVGs are original decorative patterns. These are temporary visuals for review, without photographic or commissioned art claims. Lucide supplies UI icons and Fontsource supplies locally bundled type.

Place approved WebPs in `public/assets/hero/` using a shared 9:8 transparent canvas. Change the manifest filenames and populate the empty people layer. Register the elevated symbolic guru on the left and twelve students within the central safe area, away from feathered edges. Keep figures, otla and trunk stationary. Check layer registration, contrast, portrait layouts and reduced motion before accepting artwork. Document permission and provenance first.

## V2 assets

No approved group painting, otla reference, person photographs or brand originals were available. The current scene uses the earlier botanical assets with original sky and rounded otla SVGs replacing morning.webp and steps.webp. The latter two remain archived in place. On the 900 × 800 design grid reserve the left seat around (145, 540) for the teacher and the ground between x 310–680 and y 580–680 for twelve seated learners. Deliver a coordinated set of full-frame layers with contact shadows and identical registration, then inspect the mobile crop. The people slot disables fallback-only tree sizing.

The portal and arcade in [Architecture](../src/components/Architecture.tsx), retired door surfaces in door.svg (removed in V7), CSS alcove, cornices and mounts in journey.css and procedural grain.svg are original design studies. Replace each decorative surface independently while retaining the HTML and door hinges. All founder frames use neutral placeholders until approved photographs arrive.

## V3 surfaces

The local WebPs in src/materials are original procedural studies created for the walkthrough. They use drawn profiles, seeded texture variation and simulated light. The front elevation has a transparent opening. The pillar, teak, plaster and block textures are reused in the entry, hall, corridor and gallery. They depict an imagined setting. No landmark photograph, commissioned painting or new institutional asset was supplied. Visual approval remains pending.

V4 reuses the V3 pillar for the turning corner and leadership chamber, existing courtyard and masonry for the side wall, and the jali pattern for the gallery. No new art sources or approvals. Official marks, personal photographs and the teacher and students remain pending.

## V5 review inventory (historical)

OpenAI image generation produced the following five AI-assisted studies for this brief. Each is restricted to project review pending explicit visual and usage clearance. No institutional approval or documentary accuracy is claimed. Source PNGs remain unchanged in the originating workspace under generated_images/exec-<id>.png. Archive them with the rights record before release. WebP derivatives in src/art use quality 84.

| File | Source ID | Intended chapter |
| --- | --- | --- |
| gurukul.webp | e6bb2911-1289-4b18-927f-9a627e128d54 | Symbolic teaching scene |
| gate.webp | 7185b85a-b89d-47aa-9129-281c99a4f0e5 | Entrance and heritage |
| hall.webp | 9d5ad540-26dd-40b6-8447-52c675e74769 | Vision, turn, leadership and gallery plaster |
| corridor.webp | 5065f450-6559-4ddf-a3ed-c4293120cd24 | Knowledge |
| garden.webp | 6481f663-fb49-4112-b180-c6edca924960 | Contact |

Institutional branding, approved photographs and licensed architectural textures remain unavailable. Keep those records distinct from original SVG illustrations (leaf, roots and jali) and temporary procedural renders (V3 materials and botanical layers). No member likenesses were generated.

For an approved complete composition, replace the 9:8 study, update its record and the hero description and review the masks in [review.css](../src/art/review.css). Clear each work separately before changing the build gate. Preserve production fallback assets until replacement approval.

## V6 reuse (partition obsolete)

No new source images or permissions. The foreground partition samples wood panels from gate.webp, with teak.webp at its edges and in the production fallback. Sills use the gate paving. Lintels use hall.webp beams and the painted frieze, with local material and jali fallbacks. Close cropping softens the timber detail. Check these crops again if replacing either study. The five studies still require approval. All twelve founder mounts await authorized photographs.

## V7 review changes

OpenAI image generation supplied two new studies for local review only. Visual approval, rights clearance and institutional review remain pending. Originals remain in the originating workspace under generated_images. No reference-site art or branding was imported.

| Derivative | Original | Use |
| --- | --- | --- |
| src/art/gurukul.webp | exec-75977f73-0ff3-4bc4-a5ca-33ca5fe535ee.png | Gouache-style reinterpretation of the V5 lesson using its preview, quality 87. Supersedes the V5 derivative |
| src/art/study.webp | exec-6b3810a7-1eed-4b24-a9cc-c33e87829f91.png | Unoccupied scholarly chamber, quality 85. No director likeness |

Review CSS maps six image paths, including the four retained V5 gate, hall, corridor and garden studies. The manuscript uses original SVG rosettes, grain and the existing procedural plaster texture tinted as paper. Bird and banyan leaf vectors are original decorative illustrations. The legacy leaf file remains the favicon only. The unused door SVG was removed. Text marks remain until authorized logo files arrive.

## V8 asset status

No new images were generated in V8; all six V7 AI-assisted studies (`src/art/*.webp`) and V3 procedural fallbacks are preserved unchanged. Still pending official delivery & approval:
- Official logos (`CIKS.webp`, `PU_Logo.webp`, `pu_logo1.webp`, `ASTRA.webp`). The closed CIKS Book cover uses a typographic cover until `logos.centre` is configured in `src/data/assets.ts`.
- Approved Director photograph for `directorPortrait.src` in `src/data/people.ts` (supports `seated`, `framed`, or `standing` modes).
- Approved Faculty and Staff portraits for the horizontal heritage galleries.
- Approved Founding Twelve member portraits.

## V9 review asset addition

- `src/art/chessboard.webp` (1344×756 WebP, quality 84, ~229 KB): AI-assisted gouache study of a carved teak table, sandalwood/rosewood chessboard, closed heritage-maroon book beside the board, and sunlit Gujarati courtyard veranda. Active in both builds since V16 (`src/components/chess.css`); external publication rights remain pending.
- `src/art/study.webp` remains active as the reading-room background; the former `src/components/DirectorChamber.tsx` was removed in V17.

## Official brand logos received (`public/assets/branding/`)

All four originals supplied by the project owner are preserved unchanged under `public/assets/branding/`:

| File | Format / Mode | Dimensions | Bytes | SHA-256 (prefix) | Status & placement |
| --- | --- | --- | --- | --- | --- |
| `CIKS.webp` | WebP / RGB | 2000×2000 | 218,338 | `06c570e845c67059` | Source for `CIKS-512.webp` in header and book cover |
| `ASTRA.webp` | WebP / RGB | 2000×2000 | 141,780 | `4ddc1c94ec02000c` | Preserved official original (`logos.astra` unused entry removed from `src/data/assets.ts` during cleanup) |
| `pu_logo1.webp` | WebP / RGBA (transparent) | 1536×206 | 11,964 | `95d09c6d36d8a300` | Wired (`logos.university`): horizontal lockup on light sticky header |
| `PU_Logo.webp` | WebP / RGBA (transparent) | 1182×552 | 16,596 | `7331527dea8b2654` | Preserved original stacked variant |

Director details (name, portrait, message, bio) remain intentionally blank placeholders in `src/data/chess.ts` (`piece: "king"`) for the owner to fill in directly when ready.

## V13 spatial library

Two AI-generated studies created for local review with OpenAI image generation. Both are unapproved. Keep the loader in src/library/review.ts behind the inline review gate. The old study.webp remains archival because its open book conflicts with the binding geometry.

| Study | Source PNG in cloud generated_images | WebP |
| --- | --- | --- |
| Heritage shelving, textured walls | exec-d87acc23-2eef-4c68-8c38-8779949537c1.png | src/art/library.webp, 620 kB |
| Clear wood grain, unoccupied table | exec-a8840654-e1ea-4df8-9bde-580038e5ab4a.png | src/art/wood.webp, 341 kB |

The existing logo, stone and plaster are reused. All book print and edge textures are drawn locally. No portrait or institutional mark was generated.

## V14 illustrated study restoration

The owner selected `src/art/study.webp` (1672×941) as the approved environment for this revision. Both builds use the original bytes. CSS in src/components/library.css reconstructs the painted folio area using the vacant wood panel, adjacent book spines and shading. The wall text is live HTML. The existing plaster texture supplies parchment. No new raster assets were added. The V13 shelf and wood studies remain archived and their loader was removed. Other review artwork remains gated.

## V15 tabletop

Three original, procedurally generated WebP maps in `src/materials/` replace the enlarged wall sample. The sRGB colour map `walnut.webp` (2560×1600) uses warped grain, pores and fine rays. The same grain field supplies tangent normals in `walnut-normal.webp` (1280×800) and gloss variation in `walnut-roughness.webp` (1024×640). Both data maps use linear values. The surface has no displacement. No external photographs or artwork were used to make these maps. The approved illustration and logos remain unchanged.

## V16 continuous route

The brief identifies the existing chessboard scene as approved. This supersedes its earlier visual review status for this implementation. Both builds now use the original AI-assisted `src/art/chessboard.webp` alongside the approved `src/art/study.webp`. The other review illustrations retain the existing build gate. Visual approval alone does not establish external publication rights.

The new architectural elements use a hand-traced SVG arch aperture and layered CSS samples of the two existing illustrations and walnut. The carved timber, stone, jali, cornice and gallery windows reference the existing files directly. No new raster art, portraits, text records or stock imagery were added.

## V17 inventory changes

Reused the approved study and chessboard across both builds. Preserved source artwork, the Gurukul, university and centre marks, and review-only garden art. Curtains and rope use CSS and SVG. The fountain is drawn in canvas. No proposal, photographs or external media added. Moved the empty portrait directory marker to public/images/portraits/students/.

Removed unused Architecture, DirectorChamber, DirectorPortrait, FoundingPawnGallery, Passage and Profile components and obsolete domains.ts and people.ts data after checking references. No dependency changes.

## V18 portrait hall and garden

src/art/portrait-hall.webp is a new AI-generated illustration of a sandstone and teak hall, encoded as WebP for the guided student background. It depicts an imagined space. Institutional review is pending. The library retains study.webp. Both header marks are the original files. Removed Fountain.tsx, its canvas loop and styles. No dedicated water image files existed. The garden retains its existing review and production layers.

## V21 Saptotsav and parchment

The owner supplied Pics.zip. The six original 1170×779 JPEGs were copied without re-encoding into events/pending/saptotsav. The build generates 480px and 960px WebP variants. The parchment uses existing plaster and teak textures. No archive is shipped.

## Responsive derivatives

The header and book use the proportional CIKS-512.webp derivative. The review hero and garden use gurukul-820.webp and garden-1200.webp through 1024 px. Shared textures use plaster-540.webp and walnut-1600.webp. Preserve their full-size sources and walnut normal and roughness maps. Regenerate matching WebP derivatives with Sharp when replacing artwork, keeping aspect ratios and logo transparency. Hero and library resources load immediately. The hall is requested during leadership and garden artwork within 1200 px of contact.

Additional responsive WebP copies use gate-1220.webp through 1024 px in review mode and portrait-hall-1152.webp through 800 px. The originals remain available for wider screens. The board is requested on book approach or when near the static leadership section.

## Code pollution cleanup

Removed six unreferenced legacy image files (`src/art/library.webp`, `src/art/wood.webp`, `src/art/corridor.webp`, `src/art/hall.webp`, `public/assets/hero/morning.webp`, `public/assets/hero/steps.webp`). All official brand originals (`CIKS.webp`, `PU_Logo.webp`, `ASTRA.webp`), `CIKS-512.webp`, `pu_logo1.webp`, full-size source masters (`src/materials/plaster.webp`, `src/materials/walnut.webp`, normal/roughness maps), active hero fallbacks, active review studies, and `events/pending/saptotsav/` remain preserved unchanged.

## CODEX responsive derivatives

Existing art remains the source. The four 820 px WebP hero layers total 234,502 bytes versus 690,640 bytes for the full stack. Use these layers in the standard build. The review build preloads only the matching Gurukul image. The 1200 px study is 154,132 bytes versus 318,662. The two 768 px walnut material maps total 71,986 bytes versus 202,182. Preserve registration and alpha when regenerating from originals. Match the existing width with Sharp resize and encode WebP, then compare crops and transparency at both breakpoints.

The battlefield and Lakshmi Vilas Palace entry images replace the two former navigation crops. These AI-generated illustrations are separate from event photographs. The palace follows the supplied Vadodara reference photograph. The teak chest is a generated transparent illustration with existing teak grain on the interior. Confirm artwork approval and reference rights before public release. Original generated PNGs remain outside the build.

| WebP in src/art | 480 px bytes | 960 px bytes |
| --- | ---: | ---: |
| battlefield | 35,706 | 137,580 |
| vadodara | 29,282 | 118,898 |
| manuscript-chest | 45,334 | 175,998 |

All use native lazy loading and responsive selection. The three chest slices reuse the same URL. Preserve the 960×409 registration when replacing chest artwork. See the [motion guide](ANIMATION_ARCHITECTURE.md#quality-and-resources).

*Update (ANTIGRAVITY):* `src/art/battlefield-480.webp` and `src/art/battlefield-960.webp` were removed when Upcoming Events was removed per owner direction. `vadodara-*.webp` (Organized Events) and `manuscript-chest-*.webp` (Resources) remain active.

## Library desk refinement

`src/art/leather-volumes.webp` is an AI-assisted transparent cutout generated for this study and optimized with Sharp at 540 × 270, WebP quality 85, 53,076 bytes. It replaces repeated strips of painted spines in both builds. It loads with the guided study. The owner should review the new asset before publication. The original study and responsive image are unchanged. Chapter pages reuse the existing plaster texture and roots.svg.
