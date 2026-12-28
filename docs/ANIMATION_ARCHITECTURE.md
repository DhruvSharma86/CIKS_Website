# Camera and animation reference

[main.tsx](../src/main.tsx) initializes [startMotion](../src/motion.ts) in a layout effect before fragment alignment. GSAP matchMedia owns the no-preference branch. [camera.ts](../src/camera.ts) owns the sticky route and later room approaches. [Architecture.tsx](../src/components/Architecture.tsx) provides the stage and real HTML exhibit. [palace.css](../src/palace.css) defines the geometry.

## Route coordinates

Native scroll between the sticky header offset and the end of the passage maps to 1.68 timeline units with a 0.65 second scrub. The timeline clock drives one projection pass. The camera starts at depth zero and the threshold is one unit away. Adjust the time, position and shared velocity triples in path to tune the Hermite curve. Keep time increasing and finish at depth 1.2. Plane scale equals reference distance divided by remaining distance. Cull approaching planes only after their geometry clears the view. The frame compensates for its parent’s scale.

| Label | Time | Action |
| --- | --- | --- |
| establish / approach | 0 / .20 | Start at rest and advance toward closed panels |
| open / cross | .35 / .65 | Rotate about outer hinges to ±91° with sine easing and deepen shading before crossing |
| arrive / read | .85 / .99 | Pass the threshold and settle at the hall exhibit |
| turn / knowledge | 1.12 / 1.68 | Smoothly yaw toward the corridor and advance the arch bays |

Vision targets 62.5% of travel (time 1.05). Keep that fraction inside the stationary interval if changing labels. The stage reserves 222svh clamped to 1140–2300px, or 138svh at phone widths. No JS pin or input interception. Width is measured at refresh. Focal length derives from half the wall width and half the turn angle (46° desktop, 35° tablet, 26° through 800px). The two wall centers share a viewpoint. The column covers the join. The camera pose supports pixel offsets and depth, pitch and yaw in degrees and uniform scale. World travel and the turn use different units.

[Page.tsx](../src/sections/Page.tsx) returns to normal flow for the domain grid. connectRooms uses local 0.6 second approaches with shallower phone movement, opposing directions for heritage and leadership, a jali screen at A.S.T.R.Ā, a single mounted gallery pan and a courtyard exit. These are 2.5D projections of authored surfaces, without free navigation. Keep one owner per transform.

## Lifecycle

[Hero](../src/sections/Hero.tsx) and [styles](../src/style.css) use bounded CSS animations. Birds flap and glide out. Leaves detach, drift, rotate, touch down, settle and hold. Phones show fewer elements. Intersection observers suspend the hero and limit compositor hints around the passage. Revert matchMedia on unmount. Dispose manual transforms, hidden flags, observers and sticky classes on preference changes. Reduced motion leaves the exhibit and all later sections in flow without camera work. Repeat [smoke checks](../tests/smoke.mjs) in both directions after changes.

## V5 scene registration

[Review styles](../src/art/review.css) reuse the original clock. The masonry aperture and two door crops share the gate aspect ratio and hinge coordinates. Recalibrate all three together if the gate changes. The chamber moves the exhibits while the wall spans the viewport to avoid gaps during crossing. The corner uses a timber crop. One moving bay carries the complete corridor perspective. Hidden procedural layers retain their camera hooks. Reduced motion shows the hall and corridor in reading order. The hero moves only masked canopy and ground details over the registered group plus the existing bird and leaf elements.
