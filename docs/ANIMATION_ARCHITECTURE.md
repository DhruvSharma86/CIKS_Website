# Continuous architectural journey · V16

## One route

[Motion](../src/motion.ts) registers GSAP and calls [walkthrough](../src/camera.ts) via matchMedia. [LibraryStage](../src/components/LibraryStage.tsx) owns one sticky facade, the existing stone entrance, the canvas, the index hit targets and semantic sections. Native scroll sets clock.time in route units. The GSAP timeline hinges the original doors and drives camera and book together with direct scrub. Doorway perspective zoom is confined to the existing facade. There is no independent scale, opacity or translation track for the book.

Edit [library](../src/data/animation.ts) for distances and cues. Travel is 2070svh on desktop and 2180svh through 800px width, in addition to one stage below the header.

| Time | Event |
| --- | --- |
| 0.12–0.55 | Doors open onto the stationary closed volume |
| 0.36–0.94 | Cross the threshold |
| 0.91–1.65 | About text in the library, #about at 1.24 |
| 1.49–1.96 | Pan to the right wall where needed |
| 1.96–2.57 | Hold the frames, #vision at 2.25 |
| 2.57–2.96 | Recenter on the reading table |
| 2.67–3.59 | Approach and tilt to the overhead view |
| 3.69–4.07 | Open the hardcover onto the index |
| 4.07–4.86 | Eleven domains with optional chapters, #domains at 4.46 |
| 4.86–5.23 | Shut the cover |
| 5.23–6.04 | Withdraw to the study |
| 6.16–8.15 | Turn right past timber and stone, approach the courtyard |
| 8.15–8.70 | Chessboard introduction, #leadership at 8.38 |
| 8.70–13.65 | Five leadership views followed by withdrawal |
| 13.65–15.42 | Turn and approach the first portrait |
| 15.56–18.62 | #founders at 15.56, track from 15.72 to 18.42 |
| 18.62–20 | Exit to the garden, #contact at 20 |

The Vision shortcut waits for a visible, ready scene at the wall anchor, then opens the upper statement. Ordinary scroll leaves both frames available. Mouse, keyboard and touch operate native buttons. A modal dialog clones just the chosen draft from the semantic reading content. The document locks scrolling and the camera holds the wall time until Escape or Close returns focus. Changing the destination cancels pending navigation. In reduced motion or without WebGL2, the anchors lead to readable in-flow text.

The index buttons are keyboard-accessible, aligned with projected rows in [library.css](../src/components/library.css). Selecting one sets the chapter number, then eases clock.chapter using elapsed animation-frame time so lag smoothing cannot stretch a turn on a slow GPU. The back button, Escape and Domains shortcut reverse the same value. A smooth envelope at either end of the index interval folds the chapter back before scroll can close the cover. Leaving the interval cancels the chapter animation. No timers, queued content swap or per-frame React state.

## Room, binding and ink

[room.ts](../src/library/room.ts) maps one study.webp coordinate system to the sticky stage. [LibraryStage](../src/components/LibraryStage.tsx) mounts both real buttons inside the wall. The rear illustration and carved table apron share a transform. As the view tilts, the rear recedes and the apron widens toward the viewer. The original scene cutouts reveal a flat walnut plane from [table.ts](../src/library/table.ts). The renderer draws this plane with the book camera, then copies it to the canvas beneath the illustration. The desk pass is cached while the camera is stationary. Local spine samples and contact shadows continue the hidden edges. Keep these masks registered to the original source.

The WebGL canvas has a clear background. Its book is opaque. The perspective camera uses an off-axis view offset to register the fixed book to the projected desk point (670, 674). The pitch rises from about 16 degrees to vertical, and the centre shifts to the spine on opening. Zoom, tilt and separation use the same reversible scroll progress. The scenery has finite depth and resolution, so large changes of viewpoint require new registration.

[layout.ts](../src/library/layout.ts) sets board width, binding height, paper dimensions and camera fit. [book.ts](../src/library/book.ts) anchors two equal stacks at the same local Z axis. The back remains fixed. The front board, stack and endpaper turn together through π radians. At full extension both boards rest on the desk and both printed faces meet at the same height. [print.ts](../src/library/print.ts) draws 900×1200 textures from the eleven domain records. The inside cover carries entries 1–6. The turning sheet carries entries 7–11 and the selected title on the reverse. The description is underneath. Only hidden chapter surfaces are reprinted on selection. The inside cover receives the moving shadow via vertex shading.

[sheet.ts](../src/library/sheet.ts) integrates constant-length tangents along an 80×12 grid. A sinusoidal curl varies by width and row. The edge rises first and the sheet settles onto the left stack. Each side uses the same geometry with opposing face culling and reversed horizontal UV sampling for verso. Recompute normals and bounds on deformation. Gutter and moving occlusion use vertex shading and material tint. Individual leaves have negligible thickness. The block and boards carry the visible thickness. This is a geometric approximation without collision or cloth simulation.

## Lifecycle and access

[scene.ts](../src/library/scene.ts) loads separately. Pixel ratio is capped at 1.65 and about 2.1 million pixels. Render on pose or size change within the observer margin only. Dispose replaced maps, scene resources, listeners, observer and renderer on teardown. Reduced motion, unsupported WebGL2, context loss, load failure and undersized windows use the in-flow text. The magnifier opens a native dialog on the current spread or chapter. Small screens benefit from this larger type.

Domains becomes current halfway through the approach. Its link still lands on the settled index. On resize at the desk, camera.ts retains the route time while refreshing the ScrollTrigger geometry and moves the native scroll position to that same fraction of the new range. Repaint after the refresh to skip the temporary timeline reset.

## Beyond the book

[route.ts](../src/route.ts) samples the same clock as the book. The outgoing and incoming views pivot around their common vertical edge. Two independently projected foreground planes cover the incoming view. The open timber frame leaves the viewport first, then the scalloped stone arch. The courtyard, gallery and garden remain visible through the actual openings. Only fully obscured or offscreen rooms stop painting. The camera uses layered illustrations with fixed sightlines.

[Passage.tsx](../src/components/Passage.tsx) traces the aperture in a 510×564 reference rectangle. [passage.css](../src/components/passage.css) registers those coordinates against the chessboard artwork and samples timber from the study. Check the floor, arch and opening on tall phones as well as wide screens after any change. For leadership moves keep the five targets in [chess.ts](../src/data/chess.ts) in original painting coordinates.

The gallery moves a single wall with the floor, cornice, lighting, plaques and eight portraits. The scroll travel across the wall is seven bay widths. Half a viewport of clearance to the centre of each end portrait ensures equal access. Focusing a portrait outside the view seeks its position on the native route. The buttons open native dialogs with the existing records. A.S.T.R.Ā and Founders share #founders.

While guided, About, Leadership, Founders and Contact use fragment targets outside the transformed planes. Teardown returns their IDs to the in-flow sections. Vision and Domains keep their semantic anchors. The header measures active section thresholds independently of the settled shortcuts. Reduced motion, screens under 540px tall and unavailable WebGL use normal document flow, including a wrapping founder list.
