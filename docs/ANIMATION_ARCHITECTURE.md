# Camera and animation reference · V8

[Settings](../src/data/animation.ts) own all scroll cues, approach/retreat distances, book timing, page-turn duration, gallery spacing/speed, and ambient speeds. [motion.ts](../src/motion.ts) registers GSAP `matchMedia`. Native scroll owns position.

The sticky facade reserves `310svh` clamped to `1600–2900px` (`220svh` on phones), with `0.36s` scrub. Reduced motion and very small windows leave the HTML Vision & Mission exhibit in normal flow, omit the decorative book transition, and keep all twelve Knowledge Book index slots immediately accessible.

## Single entrance, retreat, and CIKS Book timeline

[VisionCamera.tsx](../src/components/VisionCamera.tsx) separates the door assembly from the hall. [camera.ts](../src/camera.ts) samples a continuous Hermite path so the room, ceiling, floor, pillars, and wall-mounted [VisionMission](../src/components/VisionMission.tsx) boards share one rigid transform. Boards never scale independently.

| Scroll coordinate | Effect |
| --- | --- |
| `0–0.20` | Establish heritage entrance |
| `0.20–0.35` | Approach the entrance |
| `0.35–0.65` | Rotate the two exterior doors to `±91°` about outer hinges |
| `0.65–0.85` | Cross threshold and enter full Vision & Mission chamber (`scale 1.0`) |
| `0.85–0.96` | Move smoothly toward wall-mounted boards (`scale 1.15` desktop / `1.08` mobile) |
| `0.96–1.20` | Stationary reading hold. The `#vision` anchor targets `1.08` |
| `1.20–1.42` | **Mandatory smooth retreat** back to `scale 1.0`, revealing full surrounding room |
| `1.42–1.56` | Gently tuck the room (`bookFrameScale`) and reveal it as an open book spread with spine & page edges |
| `1.58–1.80` | Close the book naturally around the central spine (`0° -> 180°`) |
| `1.80–1.94` | Briefly hold the closed maroon/gold CIKS cover |
| `1.94–2.14` | Reopen cover (`180° -> 0°`) revealing the miniature Index preview spread |
| `2.14–2.20` | Rest before entering the interactive `#domains` Knowledge Book |

## Interactive Knowledge Book

[KnowledgeBook.tsx](../src/components/KnowledgeBook.tsx) manages chapter selection in local React state completely separate from ScrollTrigger. Selecting a domain triggers a subtle CSS 3D page turn (`book.pageTurnSeconds`, instant under reduced motion), opens only that chapter, focuses the chapter heading, and provides Return to Index plus Previous/Next controls. Visitors may scroll straight past `#domains` without interacting.

## Horizontal Faculty & Staff Galleries

[HorizontalGallery.tsx](../src/components/HorizontalGallery.tsx) uses GSAP `ScrollTrigger` pinning on desktop (`> 800px`, motion allowed) **only when the portrait track overflows the viewport**. Empty lists or lists that fit without overflow introduce zero pinning or empty scroll distance. Mobile and reduced-motion modes provide native horizontal scrolling with accessible Previous/Next buttons.

## Ambient motion and cleanup

[CourtyardLife.tsx](../src/components/CourtyardLife.tsx) keeps a fixed pool of broad elliptical banyan leaf paths (4 desktop, 2 mobile) and one staggered bird group. Both respect `prefers-reduced-motion` and pause offscreen. `matchMedia.revert()` cleans up all GSAP timelines on breakpoint/preference changes and unmount.

## V9 unified Knowledge Book & Chessboard camera

- **Unified Knowledge Book**: `BookTransition` now contains the **single real interactive `KnowledgeBook`** directly underneath its closing/reopening CIKS cover. No dummy preview lines and no duplicate `#domains` section exist. Once the cover reopens (`reopenBookEnd`), `pointer-events` enable immediately so visitors can click any of the **11 domains** (6 left / 5 right + decorative ornament) or scroll onward directly to the chessboard.
- **Chessboard Camera (`src/components/ChessboardScene.tsx`, `src/data/chess.ts`)**: One coordinated sticky GSAP `ScrollTrigger` timeline (`chessScene.travel = 460svh`, desktop `> 800px`) interpolates a single world container across the chessboard:
  1. Closed book resting beside the board (`bookOnTable`)
  2. Smooth retreat to establish the full chessboard (`establish`)
  3. Sequential piece zoom & transparent profile hold: `King` (Director) → `Queen` → `Bishop` → `Knight` → `Rook`
  4. Slight retreat toward the founding pawns row (`pawnsOverview`)
- **Eight Founding Pawns (`src/components/FoundingPawnGallery.tsx`)**: Desktop pins and translates horizontally along all **eight** pawns via native vertical scroll. Mobile and reduced-motion use a swipeable horizontal corridor with accessible Previous/Next controls.

## V10 book geometry & ivory backdrop

- **Timeline (`src/data/animation.ts`, `src/camera.ts`)**: `1.42–1.56` fades smoothly from the retreated Vision room onto the opaque warm ivory book stage; `1.56–1.68` holds the closed book centered (`translate3d(-25%, 0, 0)`); `1.68–2.02` rotates `.front-cover-leaf` from `0deg` to `-180deg` around its left spine edge while rigidly shifting `.book` from `-25%` to `0%` and unveiling the left half of `.book-real-index` strictly after `-90deg`; `2.02–2.24` holds the interactive 11-domain Index; `2.24–2.48` closes smoothly back to `0deg` before handing off to `ChessboardScene`.
- **Removed timelines**: Standalone Faculty and Staff horizontal gallery ScrollTriggers removed along with those sections.

## V12 Continuous Library Timeline

Replaced the standalone Vision & Mission hall with direct doorway entry into the reused Library (`src/art/study.webp`) via [LibraryStage.tsx](../src/components/LibraryStage.tsx), [library.css](../src/components/library.css), [camera.ts](../src/camera.ts), and [animation.ts](../src/data/animation.ts) (`library` config object):

| Coordinate | Effect |
| --- | --- |
| `0.00–0.24` | Establish heritage entrance & approach doors |
| `0.24–0.56` | Open carved double doors (`±91°`) revealing Library directly through doorway |
| `0.56–0.86` | Clear doorway, enter full Library (`enterScale: 1.0`) |
| `0.86–1.24` | Glide camera onto carved reading table (`x: 40%, y: 71%`, `scale: 1.72`); physical burgundy CIKS book rises into reading perspective |
| `1.24–1.42` | Hold closed burgundy CIKS hardcover |
| `1.42–1.76` | Rigid hardcover swings `0° → -180°` (moving cast shadow, strict `-90°` face swap) revealing **Vision & Mission spread** |
| `1.76–2.12` | Reading hold (`#vision` targets `1.90`) |
| `2.12–2.52` | Flexible **8-segment curved paper sheet** sweeps Vision/Mission → **real interactive 11-domain Index** |
| `2.52–3.00` | Interactive Index reading hold (`#domains` targets `2.66`) |
| `3.00–3.34` | Rigid hardcover closes cleanly (`-180° → 0°`) |
| `3.34–3.56` | Gentle pullback over Library reading table into Chessboard |

Paper deformation uses [CurvedPageSheet.tsx](../src/components/CurvedPageSheet.tsx) (8 nested CSS 3D segments, zero WebGL overhead). Reduced motion displays the Library header, Vision & Mission, and interactive 11-domain Index in normal flow.
