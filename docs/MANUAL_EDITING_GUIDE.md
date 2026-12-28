# Editing the CIKS site

## Run and check your changes

Use Node 22.12+ or 24. From the repository root run `npm ci` once, then `npm run dev`. Save edits and check the local URL printed by Vite. Use the real file names below. Keep quotes, commas and Sanskrit diacritics intact.

Run `npm run check` and `npm run lint`. For local artwork review run `npm run build:review`, then `npm run preview`. In a second terminal run `npm run smoke`. Repeat with `npm run build` to verify the production fallback. Both builds write dist, so finish reviewing one before building the other. No deployment step is included.

## Change copy and people

| Change | File and steps |
| --- | --- |
| Institution, navigation, contact | Edit titleLines, motto, university, nav, contact and location in [site.ts](../src/data/site.ts). Each nav key must match a section ID. Keep three title lines for [Hero.tsx](../src/sections/Hero.tsx). |
| Vision and Mission | Change draft.vision and draft.mission in site.ts. Keep the paragraphs short. Review #vision on a phone in both orientations. Change the review label in [Architecture.tsx](../src/components/Architecture.tsx) only after approval. |
| Subjects | Edit name, field and description in [domains.ts](../src/data/domains.ts). Keep eleven records in the supplied order. [Domains.tsx](../src/sections/Domains.tsx) adds numbers. |
| Director | Update director in [people.ts](../src/data/people.ts). Add message and portrait fields. For public/people/director.webp enter `portrait: "people/director.webp"`. Use a consented transparent image when available. The room is separate in [Leadership.tsx](../src/sections/Leadership.tsx). |
| Faculty and staff | Add objects to staff in people.ts, for example `{ name: "Approved name", designation: "Role", portrait: "people/photo.webp" }`. Optional fields include department, program, bio and link. |
| Collective and founders | Edit lab and draft.lab in site.ts. Replace the name, designation and portrait values in each of the twelve founders records in people.ts. Keep slot order. Remove the pending notice in [Page.tsx](../src/sections/Page.tsx) once confirmed. |

## Replace images

Record rights and approval in the [register](ASSET_REGISTER.md) first. Preserve originals and export optimized derivatives. Use paths relative to public without a leading slash for portraits and logos.

- Add authorized logos to public/branding. Set logos.centre, logos.university and logos.astra in [assets.ts](../src/data/assets.ts), for example `"branding/CIKS.webp"`. Empty values retain text. Check header width at 320px.
- The six review images are mapped at the top of [review.css](../src/art/review.css). Change the URL for a single image or replace the matching WebP in src/art. Keep gurukul.webp at 9:8 with one teacher and twelve students. Check the edge masks, leaves and sky after replacement. Production fallback files are under public/assets/hero and registered in assets.ts.
- Keep gate.webp aligned with the aperture and both hinge crops. Hall artwork includes wall, ceiling and floor together. Corridor art sits behind the manuscript. Study artwork must leave the right side dark and clear for live text. Garden art backs Contact. Check beam crops whenever changing the gate or hall.
- The review gate in [main.tsx](../src/main.tsx) and reviewArt in assets.ts protect unapproved work. Do not enable the whole set for release on approval of one asset.

## Tune movement and typography

Edit [animation.ts](../src/data/animation.ts). Increase fallSeconds or birdSeconds for slower movement. Set leaves between zero and four, mobileLeaves at most that count. Keep all automatic animation including delays within five seconds. Adjust lanes in [CourtyardLife.tsx](../src/components/CourtyardLife.tsx) and sky paths in [style.css](../src/style.css) to avoid people and buildings.

Increase travel or mobileTravel to spread the same route over more scroll distance. Approach factors control room depth. Adjust scrub in seconds. Preserve the order of the reading and book cues in the [camera reference](ANIMATION_ARCHITECTURE.md). Keep rotation at 180 degrees for full closure. Artwork and folding faces live in [BookTransition.tsx](../src/components/BookTransition.tsx) and [book.css](../src/components/book.css).

Change theme colours and font families in style.css. Match font imports in main.tsx. Chapter spacing and study styles live in [journey.css](../src/journey.css). [palace.css](../src/palace.css) owns the entrance and reading layout. Check focus, contrast, line wrapping and reduced motion after every change.
