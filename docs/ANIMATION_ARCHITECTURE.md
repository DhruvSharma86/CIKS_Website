# V17 motion reference

Native scrolling drives one sticky stage. src/motion.ts enables the guided route at heights of 540px or more when motion is allowed. src/camera.ts binds GSAP ScrollTrigger to the route clock, wall dialogs and WebGL scene. Reduced motion, small heights or missing WebGL2 leave readable sections in flow. Preserve keyboard access and fragment alignment on resize.

Use src/data/animation.ts for timing and original study coordinates. Desktop travel is 1270svh and mobile travel is 1320svh. Route units are positions, independent of elapsed time.

| Position | Action |
| --- | --- |
| 0–1.49 | Enter doors and show About at 1.24 |
| 1.49–2.96 | Approach Vision and Objectives. #vision opens the reader at 2.25 |
| 2.67–6.04 | Approach the desk. Covers open at 3.69–4.07. The sheet bends at 4.07–4.32 and returns at 4.61–4.86 around #syllabus at 4.46. Close and withdraw |
| 6.04–8.15 | Close both curtains, switch to chess at 7.095 and reveal |
| 8.38–13.65 | #leadership establishes the board, then follows five targets |
| 13.65–14.66 | Switch at 14.155 under full cover. Leave 17% of each panel visible |
| 14.91–20 | #astra introduction, then pull the rope from 15.35 to 19.94 |

src/route.ts places anchors outside transformed layers, disables obscured controls and uses the same timing in reverse. Each switch falls within the middle 8% of its transition. The student camera stays fixed. One translated carriage carries the rope, pivots and frames. Changes in support velocity excite a damped pendulum with integration steps no longer than 1/120 second. Large jumps skip the impulse. Keyboard focus brings offscreen portraits into view.

src/library/room.ts projects the study. scene.ts coordinates book.ts, sheet.ts and print.ts. Preserve the hinge, desk anchor, double-sided paper and semantic reader. The garden fountain uses a separate canvas loop with visibility and reduced-motion guards.
