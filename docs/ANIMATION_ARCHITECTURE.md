# Spatial library and Knowledge Book · V13

## One route

[Motion](../src/motion.ts) registers GSAP and calls [walkthrough](../src/camera.ts) via matchMedia. [LibraryStage](../src/components/LibraryStage.tsx) owns one sticky facade, the existing stone entrance, the canvas, the index hit targets and semantic sections. Native scroll sets clock.time in route units. The GSAP timeline hinges the original doors and drives camera and book together with direct scrub. Doorway perspective zoom is confined to the existing facade. There is no independent scale, opacity or translation track for the book.

Edit [library](../src/data/animation.ts) for distances and cues. Travel is 520svh on desktop and 450svh through 800px width, in addition to one stage below the header.

| Time | Event |
| --- | --- |
| 0.12–0.55 | Doors open onto the stationary closed volume |
| 0.36–0.94 | Cross the threshold |
| 0.62–1.68 | Approach, rise and tilt down |
| 1.83–2.20 | Open rigid front cover |
| 2.20–2.77 | Read Vision and Mission, #vision at 2.45 |
| 2.77–3.22 | Turn Mission, expose both index pages |
| 3.22–3.95 | Read the index, #domains at 3.56 |
| 3.95–4.40 | Gather the page and shut the cover |
| 4.40–5 | Pull back before the native scroll handoff to #leadership |

The index buttons are keyboard-accessible, aligned with projected rows in [library.css](../src/components/library.css). Selecting one sets the chapter number, then eases clock.chapter using elapsed animation-frame time so lag smoothing cannot stretch a turn on a slow GPU. The back button, Escape and Domains shortcut reverse the same value. A smooth envelope at either end of the index interval folds the chapter back before scroll can turn another page. Leaving the interval cancels the tween. Anchor links seek scroll only. No timers, queued content swap or per-frame React state.

## Room, binding and ink

[room.ts](../src/library/room.ts) places stone floor, columns, beams, three shelf walls, a lathed-leg table, brass inlay and blurred contact shadows in a shared Y-up scene. In review the walls carry a generated bookshelf texture. Production draws book spines procedurally and tints existing material textures. The camera moves from Z 7.3 toward 0, raises its eye, adjusts FOV for aspect ratio and looks vertically down with negative Z up. The optical centre shifts from the cover centre to the spine. The table surface surrounds the reading view.

[book.ts](../src/library/book.ts) builds the back, striped page block, spine and rigid hinged cover. [print.ts](../src/library/print.ts) draws 900×1200 parchment textures using the existing domain and draft records. The inside cover carries Vision. Sheet one carries Mission and index 1–6. Sheet two carries index 7–11 and the selected title. The description is underneath. Only hidden chapter surfaces are reprinted on selection. Preserve Unicode and check long lines and vertical margins after edits.

[sheet.ts](../src/library/sheet.ts) integrates constant-length tangents along an 80×12 grid. A sinusoidal curl varies by width and row. The edge rises first and the sheet settles onto the lower left stack. Each side uses the same geometry with opposing face culling and reversed horizontal UV sampling for verso. Recompute normals and bounds on deformation. Gutter and moving occlusion use vertex shading and material tint. Individual leaves have negligible thickness. The block and boards carry the visible thickness. This is a geometric approximation without collision or cloth simulation.

## Lifecycle and access

[scene.ts](../src/library/scene.ts) loads separately. Pixel ratio is capped at 1.65 and about 2.1 million pixels. Render on pose or size change within the observer margin only. Dispose replaced maps, scene resources, listeners, observer and renderer on teardown. Reduced motion, unsupported WebGL2, context loss, load failure and undersized windows use the in-flow text. Read text opens a native dialog on the current spread or chapter. Small screens benefit from this larger type.

The approved chessboard retains its own scroll trigger, framed leadership slots and founding gallery. Edit targets in [chess.ts](../src/data/chess.ts). A.S.T.R.Ā and Founders both map to #founders. Ambient courtyard motion remains separate.
