# Motion reference

Native scrolling drives one sticky stage. src/motion.ts enables the guided route at heights of 540px or more when motion is allowed. src/camera.ts binds GSAP ScrollTrigger to the route clock, wall dialogs and WebGL scene. Reduced motion, small heights or missing WebGL2 leave readable sections in flow. Preserve keyboard access and fragment alignment on resize.

Use src/data/animation.ts for timing and original study coordinates. Desktop travel is 721.9svh and mobile travel is 696svh through 800 px. Route units are positions, independent of elapsed time.

| Position | Action |
| --- | --- |
| 0–0.47 | Enter through the doors directly into the study |
| 0.45–0.96 | Pan to the three frames. #about and #vision open their respective readers at 0.68 and 0.79 |
| 0.96–3.37 | Approach the desk. Open at 1.83–2.21. Hold the interactive index until 3.00 with #syllabus at 2.60. Close at 3.37 and keep the camera at the desk |
| 3.37–4.61 | Close both curtains, switch at full coverage at 3.99 and immediately reveal chess with its heading and description |
| 4.84–10.11 | #leadership establishes the board, then follows five targets |
| 10.11–11.12 | Switch at 10.615 under full cover. Leave 17% of each panel visible |
| 11.37 | #astra ends the pinned journey on all screens. Events follows in document flow |

src/route.ts places anchors outside transformed layers, disables obscured controls and uses the same timing in reverse. The first curtain has no closed hold. The second retains its middle 8% cover. The portrait hall, camera and A.S.T.R.Ā title stay fixed outside the carriage. One native horizontal scroller carries the rope, pivots and frames. Changes in support velocity excite a damped pendulum with integration steps no longer than 1/120 second. Large jumps skip the impulse. Portraits have no controls. Vertical scrolling leaves the chosen member in place.

src/library/room.ts pans horizontally at a fixed height before approaching the desk directly. Frame buttons share the painting transform. IntersectionObserver adjusts Tab order only. Keep hit testing independent of route time. layout.ts fits the open spread against both dimensions, with a 960 CSS pixel per unit limit in layout.ts. scene.ts coordinates book.ts and print.ts. The cover and page stack turn about the binding. Only the parchment texture is printed. The index uses native buttons over the fully open spread. Its width uses the same readingScale and paperWidth as the camera. Route teardown restores the same controls in flow. A 640 ms GSAP tween drives the arc-length bend in `src/library/sheet.ts` on chapter selection. Previous and Back reverse the turn. The renderer reuses the existing camera and desk. Scrolling out of the open hold or hiding the document stops the turn. Static mode skips it. The registered desk cutout, beveled edge, shadows and leather stack share the study coordinates. Keep the original study artwork intact.

## Statement reader

The native dialog in [LibraryStage.tsx](../src/components/LibraryStage.tsx) uses [parchment.css](../src/components/parchment.css) for About CIKS, Vision and Objectives. Real DOM `.scroll-roller-top` and `.scroll-roller-bottom` wooden rollers replace `::before`/`::after` pseudo-elements so both rollers always move reliably across browsers. One synchronized GSAP timeline (`scrollState.p`, `0 ↔ 1`, `720ms`, `power3.inOut`) in [camera.ts](../src/camera.ts) drives:

- Upper roller downward and lower roller upward simultaneously to meet flush at the vertical centre.
- Parchment `clip-path: inset(closedOffset 0)` connected to both rollers (text stays full size, never squashes, and scrolls independently inside `.reader-copy`).
- Opposite wood-grain shifts on both rollers for realistic rolling motion.
- Background blur (`::backdrop`) stays active until the rollers finish closing and `dialog.close()` executes.
- Consistent dismissal via close button (`submit`), `Escape` (`cancel`), and outside click (`event.target === dialog`), reversing smoothly from the current position even mid-opening and regardless of internal `reader-copy.scrollTop`.
- `camera.ts` captures route time, page scroll position, and container height (`wall`) before opening, restoring exact scroll position (or equivalent route time after resizing) without jumping.
- Closing and changing motion preference both clear the temporary reader copy. Reduced motion displays the original statements and the index inline.

## Responsive route

The sticky stage follows 100dvh minus the safe-area-adjusted header, with svh and vh fallbacks. ResizeObserver measures the actual stage when Safari changes its toolbar height without a window resize. The guide clears the bottom inset. Native browser controls stay enabled. The travel spacer uses svh so mobile browser controls can change height independently. Scroll motion stays native while `scrollTiming` in `src/data/animation.ts` makes downward travel slower/scenic and upward travel brisker — both for ScrollTrigger catch-up lag (`0.36/0.42 s` down vs. `0.09/0.12 s` up on desktop/mobile) and scripted anchor link glides (up to `3.8/4.4 s` down with `sine.inOut` vs. `1.5/1.65 s` up with `power2.out`, with `0.08 s` scrub during link travel). Scroll, wheel and touchstart listeners are explicitly `passive: true`, `ScrollTrigger.config({ ignoreMobileResize: true })` avoids mobile URL-bar jitter, transforms use `translate3d` with cached style writes in `route.ts` and `room.ts`, and `.chess-profile` drops `backdrop-filter` on narrow/coarse/light-quality devices. Hero movement is local to its own height and capped at 8 px on desktop or 2 px on mobile. Scroll input cancels scripted link travel.

Only guided mode positions the statement and syllabus anchors absolutely. The fallback orders About, statements, syllabus and leadership in flow. Closed readers clear cloned text. Roller travel is measured at open and resize. Coarse pointers use a tinted backdrop without blur.

Header.tsx measures fragment positions on resize. The header updates React state only when the active section changes. Menus and open dialogs hide the guide. At the end it targets #top.

The renderer caps backing pixels at 680k on mobile and 1.55M on desktop. The desk pass shades the visible cutout before tilt, then the full tabletop. Keep its bounds in room.ts aligned with .study-rear and .study-apron. The fully open hold reuses the last rendered frame. Suspend WebGL draws outside the passage and stop the pendulum outside the portrait scene.

## Direct exploration

- Each chess button shares the painting’s 16:9 coordinate system. Edit anchors as percentages of the original image in src/data/chess.ts. The focused camera coordinates are separate. A selection shows the matching existing profile until another selection, Escape, a second activation or renewed camera travel. Static mode links directly to the readable profile.
- src/portraits.ts listens to native horizontal scroll. Touch uses browser momentum and mobile CSS snapping. Mouse dragging captures only the mouse pointer and projects release velocity to a bounded destination. Arrows use the same spacing. The swing is driven by actual horizontal displacement. Vertical movement never calls preventDefault.
- Only horizontal gestures and the member arrows move the rope. Vertical scrolling reveals Events immediately from the hall at every width. The arrows, counter and swipe prompt stay outside the moving carriage. Keep member nodes non-interactive. Reduced motion retains the static gallery and readable profiles.
- Header.tsx renders the floating guide for A.S.T.R.Ā, Events, Resources and Contact. The chess pieces remain directly selectable. In the hall, horizontal controls provide the prompt and the compact downward arrow exits to Events.

## Quality and Resources

The normal route starts importing the Three.js scene on first scroll, wheel, key, pointer or hash input. Restored scroll positions and deep links load immediately. Closed doors conceal the surfaces until decoding finishes. Slow connections can delay the first reveal. Do not add an unconditional preload for the scene.

On Save-Data, up to four logical cores or at most 2 GB reported device memory, quality.ts selects lighter parallax, fewer ambient effects, smaller material maps, a 600k render budget and 60 Hz pendulum substeps instead of 120 Hz. Width independently controls image selection. Reduced motion, short screens and unavailable WebGL use the in-flow reading route. Reduced motion also skips the chest timeline.

On phones, `src/components/Deck.tsx` shares circular indexing and swipe handling between Events and Resources. The desktop palace is unmounted and an observer loads albums within 600 px of the viewport. Only the front item is interactive. Vertical gestures remain native. Mobile resources use one grid cell regardless of item count.

The five paths in `src/data/chess.ts` trace the front rank at 2000 × 1125 with local origin (790, 510). Keep the SVG inside the chess world so it inherits the same transform. The profile opacity drives its light. Recheck paths and anchors if the board artwork changes.

On desktop, Closing.tsx mounts Albums on first activation. In closing.css the palace moves left, then a shared easing curve drives the woven surface clip and travelling roll. The palace toggles both directions and stays level with the carpet. Albums overlap in manifest order, with the newest in front. The roll uses moving weave and rotating end caps. The album row appears after the roll clears, then scrolls horizontally. ResizeObserver exposes arrows when that row overflows. Reduced motion skips the transitions.

Only individual photo albums use Overlay.tsx for modal focus, Back, Escape, outside dismissal and scroll restoration. Resources.tsx renders a disclosure in the garden. The button controls #documents and its inert state. Three slices of the same responsive image share one registration. In resources.css the upper seam is 120 px and the foot hinges are 365 px down the 960 px version. The lid rotates 132 degrees around its rear edge and the front folds down 115 degrees. The base stays below the expandable list. A grid row opens to intrinsic height. useResourceStack.ts sticks the panel below the header. Travel is one step per additional card, compressed when the footer limits available scroll. Only the intersecting track listens for scroll. A queued frame translates the incoming link and scales the five preceding layers. Keyboard opening uses ordinary flow. Use overflow: clip on the garden and inner list so the page remains the scroll container. A single link, reduced motion or a short screen uses ordinary flow. CSS transitions reverse on close and reduced motion uses the final poses directly. No camera, scroll lock or animation loop is involved.
