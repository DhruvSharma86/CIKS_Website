# Motion reference

Native scrolling drives one sticky stage. src/motion.ts enables the guided route at heights of 540px or more when motion is allowed. src/camera.ts binds GSAP ScrollTrigger to the route clock, wall dialogs and WebGL scene. Reduced motion, small heights or missing WebGL2 leave readable sections in flow. Preserve keyboard access and fragment alignment on resize.

Use src/data/animation.ts for timing and original study coordinates. Desktop travel is 1092svh and mobile travel is 940svh through 800 px. Route units are positions, independent of elapsed time.

| Position | Action |
| --- | --- |
| 0–1.49 | Enter doors and show About at 1.24 |
| 1.49–2.57 | Approach Vision and Objectives. #vision opens the reader at 2.25 |
| 2.57–6.04 | Approach the desk. Covers open at 3.69–4.07. The sheet bends at 4.07–4.32 and returns at 4.61–4.86 around #syllabus at 4.46. Close and withdraw |
| 6.04–7.28 | Close both curtains, switch at full coverage at 6.66 and immediately reveal chess with its heading and description |
| 7.51–12.78 | #leadership establishes the board, then follows five targets |
| 12.78–13.79 | Switch at 13.285 under full cover. Leave 17% of each panel visible |
| 14.04–17.20 | Desktop #astra introduction, then pull the rope from 14.32 to 17.05. Mobile ends at 14.24, with Vision above member one |

src/route.ts places anchors outside transformed layers, disables obscured controls and uses the same timing in reverse. The first curtain has no closed hold. The second retains its middle 8% cover. The portrait hall, camera and A.S.T.R.Ā title stay fixed outside the carriage. One native horizontal scroller carries the rope, pivots and frames. Changes in support velocity excite a damped pendulum with integration steps no longer than 1/120 second. Large jumps skip the impulse. Portraits have no controls. The last frame settles before the stage releases.

src/library/room.ts pans horizontally at a fixed height before approaching the desk directly. Frame buttons share the painting transform. IntersectionObserver adjusts Tab order only. Keep hit testing independent of route time. layout.ts fits the open spread against both dimensions, with a 960 CSS pixel per unit limit in room.ts. scene.ts coordinates book.ts, sheet.ts and print.ts. Preserve the hinge, desk anchor, double-sided paper and semantic reader.

## Statement reader

The native dialog in [LibraryStage.tsx](../src/components/LibraryStage.tsx) uses [parchment.css](../src/components/parchment.css) only for Vision and Objectives statements. Real DOM `.scroll-roller-top` and `.scroll-roller-bottom` wooden rollers replace `::before`/`::after` pseudo-elements so both rollers always move reliably across browsers. One synchronized GSAP timeline (`scrollState.p`, `0 ↔ 1`, `720ms`, `power3.inOut`) in [camera.ts](../src/camera.ts) drives:

- Upper roller downward and lower roller upward simultaneously to meet flush at the vertical centre.
- Parchment `clip-path: inset(closedOffset 0)` connected to both rollers (text stays full size, never squashes, and scrolls independently inside `.reader-copy`).
- Opposite wood-grain shifts on both rollers for realistic rolling motion.
- Background blur (`::backdrop`) stays active until the rollers finish closing and `dialog.close()` executes.
- Consistent dismissal via close button (`submit`), `Escape` (`cancel`), and outside click (`event.target === dialog`), reversing smoothly from the current position even mid-opening and regardless of internal `reader-copy.scrollTop`.
- `camera.ts` captures route time, page scroll position, and container height (`wall`) before opening, restoring exact scroll position (or equivalent route time after resizing) without jumping.
- Keeps keyboard `tabIndex`, the compact syllabus layout, and instant reduced-motion open/close intact.

## Responsive route

The sticky stage follows 100dvh minus the header. The travel spacer uses svh so mobile browser controls can change height independently. The route follows native scroll with 0.16 s interpolation on desktop and 0.26 s through 800 px. Hero movement is local to its own height and capped at 8 px on desktop or 2 px on mobile. Scroll input cancels scripted link travel.

Only guided mode positions the statement and syllabus anchors absolutely. The fallback orders About, statements, syllabus and leadership in flow. Closed readers clear cloned text. Roller travel is measured at open and resize. Coarse pointers use a tinted backdrop without blur.

Header.tsx measures fragment positions on resize and inserts guide stops for each leader using the same timing data as route.ts. The header updates React state only when the active section changes. Menus and open dialogs hide the guide. At the end it targets #top.

The renderer caps backing pixels at 680k on mobile and 1.55M on desktop. The desk pass shades the visible cutout before tilt, then the full tabletop. Keep its bounds in room.ts aligned with .study-rear and .study-apron. Identical chapter positions reuse the sheet geometry. Suspend WebGL draws outside the passage and stop the pendulum outside the portrait scene.

## Direct exploration

- Each chess button shares the painting’s 16:9 coordinate system. Edit anchors as percentages of the original image in src/data/chess.ts. The focused camera coordinates are separate. A selection shows the matching existing profile until another selection, Escape, a second activation or renewed camera travel. Static mode links directly to the readable profile.
- src/portraits.ts listens to native horizontal scroll. Touch uses browser momentum and mobile CSS snapping. Mouse dragging captures only the mouse pointer and projects release velocity to a bounded destination. Arrows use the same spacing. The swing is driven by actual horizontal displacement. Vertical movement never calls preventDefault.
- At 800 px and below the mobile scroll rail ends after the introduction. Above that width the vertical camera also drives the scroller, continuing from any manually chosen position. The arrows, counter and swipe prompt stay outside the moving carriage. Keep member nodes non-interactive. Reduced motion retains the static gallery and readable profiles.
- Header.tsx switches between the general hint, piece guidance, album guidance and back-to-top. In the hall, horizontal controls provide the prompt and the compact downward arrow exits to Events.
