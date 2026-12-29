# V18 motion reference

Native scrolling drives one sticky stage. src/motion.ts enables the guided route at heights of 540px or more when motion is allowed. src/camera.ts binds GSAP ScrollTrigger to the route clock, wall dialogs and WebGL scene. Reduced motion, small heights or missing WebGL2 leave readable sections in flow. Preserve keyboard access and fragment alignment on resize.

Use src/data/animation.ts for timing and original study coordinates. Desktop travel is 1215svh and mobile travel is 1263svh. Route units are positions, independent of elapsed time.

| Position | Action |
| --- | --- |
| 0–1.49 | Enter doors and show About at 1.24 |
| 1.49–2.96 | Approach Vision and Objectives. #vision opens the reader at 2.25 |
| 2.67–6.04 | Approach the desk. Covers open at 3.69–4.07. The sheet bends at 4.07–4.32 and returns at 4.61–4.86 around #syllabus at 4.46. Close and withdraw |
| 6.04–7.28 | Close both curtains, switch at full coverage at 6.66 and immediately reveal chess with its heading and description |
| 7.51–12.78 | #leadership establishes the board, then follows five targets |
| 12.78–13.79 | Switch at 13.285 under full cover. Leave 17% of each panel visible |
| 14.04–19.13 | #astra introduction, then pull the rope from 14.48 to 19.07 |

src/route.ts places anchors outside transformed layers, disables obscured controls and uses the same timing in reverse. The first curtain has no closed hold. The second retains its middle 8% cover. The portrait hall, camera and A.S.T.R.Ā title stay fixed outside the carriage. One translated carriage carries the rope, pivots and frames. Changes in support velocity excite a damped pendulum with integration steps no longer than 1/120 second. Large jumps skip the impulse. Keyboard focus brings offscreen portraits into view.

src/library/room.ts projects the study. scene.ts coordinates book.ts, sheet.ts and print.ts. Preserve the hinge, desk anchor, double-sided paper and semantic reader.
