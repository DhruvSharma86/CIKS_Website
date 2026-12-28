# Camera and animation reference · V7

[Settings](../src/data/animation.ts) own the scroll cues, room distance, ambient speed and density. [motion.ts](../src/motion.ts) registers GSAP matchMedia. Native scroll owns position. The sticky facade reserves 240svh clamped to 1140–2300px and 170svh at phone widths, with 0.36 seconds of scrub. Short windows below 540px high need at least 540px width and 320px height to guide the camera. Smaller windows and reduced motion leave the HTML exhibit in normal flow. Reduced motion also omits the decorative book and moving vegetation. All eleven entries remain available.

## Single entrance and book timeline

[Architecture.tsx](../src/components/Architecture.tsx) separates the door assembly from the hall. [camera.ts](../src/camera.ts) samples a continuous Hermite path. The porch and entrance move with inverse distance until the camera clears them. The hall scale moves from the reciprocal of the approach setting to unity. The wall surface extends past the stage by half the extra approach on each side. The chamber, architecture and HTML exhibits share the parent transform. Never animate the boards independently.

| Scroll coordinate | Effect |
| --- | --- |
| 0–0.35 | Approach the entrance |
| 0.35–0.65 | Rotate the two exterior panels to ±91° about their outer hinges |
| 0.65–0.99 | Clear threshold and approach the complete room |
| 0.99–1.16 | Hold for reading. The Vision anchor targets 1.05 |
| 1.16–1.24 | Dissolve into the academic arcade before introducing page text |
| 1.24–1.34 | Lift the open manuscript |
| 1.34–1.39 | Hold open |
| 1.39–1.63 | Turn the left folio through 180° and reveal the domain heading |
| 1.63–1.68 | Rest before the normal-flow index |

[BookTransition](../src/components/BookTransition.tsx) supplies decorative geometry. [Book styles](../src/components/book.css) define perspective, the right-edge hinge of the left page, two backface-hidden surfaces, cover depth and paper shadows. The spine remains centred during rotation. No screen-sized gate, adjacent panoramas or second book controller. V4–V6 turns and wipes are obsolete.

## Ambient motion and cleanup

[CourtyardLife](../src/components/CourtyardLife.tsx) uses a fixed pool of four broad elliptical leaf paths, two on phones, and one staggered bird group. Lanes are matched to the review painting. The leaf and wrapper have separate rotations and descent. Both hold after touchdown. Motion finishes within five seconds and pauses offscreen. The OS reduced-motion setting removes automatic flight and falling leaves.

connectRooms pairs each lintel in [Page](../src/sections/Page.tsx) with the immediately following chapter. Each boundary uses one native-flow trigger. MatchMedia reverts GSAP timelines. The walkthrough disconnects its intersection observer and clears manually assigned transforms and hidden states. The hero disconnects its own observer. Recheck cold anchors, resize, reversal and preference changes using [validation](VALIDATION.md).
