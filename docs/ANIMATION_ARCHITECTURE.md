# Camera and animation reference

[main.tsx](../src/main.tsx) initializes [startMotion](../src/motion.ts) in a layout effect before fragment alignment. GSAP matchMedia owns the no-preference branch. [camera.ts](../src/camera.ts) owns the sticky route and later room approaches. [Architecture.tsx](../src/components/Architecture.tsx) provides the stage and real HTML exhibit. [palace.css](../src/palace.css) defines the geometry.

## Route coordinates

Native scroll between the sticky header offset and the end of the passage maps to 1.68 timeline units with a 0.38 second scrub. The timeline clock drives one projection pass. The camera starts at depth zero and the threshold is one unit away. Adjust the time, position and shared velocity triples in path to tune the Hermite curve. Keep time increasing and finish at depth 1.2. Plane scale equals reference distance divided by remaining distance. Cull approaching planes only after their geometry clears the view. The frame compensates for its parent’s scale.

| Label | Time | Action |
| --- | --- | --- |
| establish / approach | 0 / .20 | Start at rest and advance toward closed panels |
| open / cross | .35 / .65 | Rotate about outer hinges to ±91° with sine easing and deepen shading before crossing |
| arrive / read | .85 / .99 | Pass the threshold and settle at the hall exhibit |
| turn / occluded / knowledge | 1.1625 / 1.4385 / 1.68 | Turn, switch behind timber, settle in the corridor |

## V6 covered turn

Normalize time from .99 to 1.68. Vision targets 62.5% of total travel (time 1.05), inside the 0–25% hold. The hall remains still and both HTML panels are readable. From 25% a smooth cubic ramps the yaw and overscan about 56% eye height. The foreground partition follows a cosine arc from 33% to 97%, entering view near 45%. Its width is 180% of the stage. At 65% it covers the viewport and the paint callback switches visible environments in one frame. The corridor turns to rest at 100%. The same progress drives reverse travel. Keep only one environment visible. Check coverage if changing the width, origin, offsets or timing.

The stage reserves 222svh clamped to 1140–2300px, or 138svh on phones. The maximum yaw drops from 10° to 5° at 800px. Compact panels fit short landscape screens. Below 540px tall the guided path requires at least 540px width and 320px height. Otherwise the exhibit stays in normal flow. Reduced motion always uses the reading layout.

[Page.tsx](../src/sections/Page.tsx) pairs each lintel with its following chapter. connectRooms drives each boundary with a single scrubbed timeline. The beam grows over both adjoining edges while the next background or gallery settles. This avoids translating full backgrounds beyond their containers. Keep these transitions in native flow with no additional sticky sections.

## Lifecycle

[Hero](../src/sections/Hero.tsx) and [styles](../src/style.css) use bounded CSS animations. Birds flap and glide out. Leaves detach, drift, rotate, touch down, settle and hold. Phones show fewer elements. Intersection observers suspend the hero and limit compositor hints around the passage. Revert matchMedia on unmount. Dispose manual transforms, hidden flags, observers and sticky classes on preference changes. Reduced motion leaves the exhibit and all later sections in flow without camera work. Repeat [smoke checks](../tests/smoke.mjs) in both directions after changes.

## Scene registration

[Review styles](../src/art/review.css) reuse the original clock. The masonry aperture and two door crops share the gate aspect ratio and hinge coordinates. Recalibrate all three together if the gate changes. The chamber moves the exhibits while the wall spans the viewport to avoid gaps during crossing. The corner samples the gate timber. One bay carries the complete corridor perspective. Hidden procedural layers retain their camera hooks. Reduced motion shows the hall and corridor in reading order. The hero moves only masked canopy and ground details over the registered group plus the existing bird and leaf elements.
