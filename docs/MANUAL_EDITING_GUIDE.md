# Editing the CIKS site (V8)

## Run and check your changes

Use Node 22.12+ or 24. From the repository root run `npm ci` once, then `npm run dev`.

Run `npm run check` and `npm run lint`. For local artwork review run `npm run build:review`, then `npm run preview`. For the production fallback run `npm run build`. Both builds write to `dist/`. Do not merge to `main` or deploy without explicit authorization.

## Change copy, domains, and people

| Change | File and steps |
| --- | --- |
| Institution, navigation, contact | Edit `titleLines`, `motto`, `university`, `nav`, `contact`, and `location` in [site.ts](../src/data/site.ts). |
| Vision and Mission | Edit `draft.vision` and `draft.mission` in `site.ts`. Boards live in [VisionMission.tsx](../src/components/VisionMission.tsx). |
| Knowledge Domains (12 slots) | Edit `domains` in [domains.ts](../src/data/domains.ts). Entries 1–11 are supplied reference text; entry 12 is a clearly marked `pending: true` slot. Replace it once CIKS confirms the authoritative 12th domain and remove `pending: true`. |
| Director info & quote | Edit `director` (`name`, `designation`, `quote` or `message`, `bio`) in [people.ts](../src/data/people.ts). |
| Director portrait & mode | Edit `directorPortrait` in [people.ts](../src/data/people.ts): set `src` (relative to `public/`, e.g. `"people/director.webp"`), `mode` (`"seated"`, `"framed"`, or `"standing"`), `left`, `bottom`, `width`, `align`, and `occlusion` (`true` adds a subtle foreground mask for `seated` mode). Leave `src: ""` until approved. |
| Faculty and Staff galleries | Add approved `Profile` objects to `faculty` and/or `staff` arrays in [people.ts](../src/data/people.ts). Desktop pins and scrolls horizontally only when cards overflow the viewport. |
| A.S.T.R.Ā and Founding Twelve | Edit `lab` / `draft.lab` in `site.ts` and the 12 `founders` records in `people.ts`. Founding members are independent of the 12 knowledge domains. |

## Replace images & logos

Record rights and approval in [ASSET_REGISTER.md](ASSET_REGISTER.md) first. Place portraits and logos under `public/` and reference them without a leading slash.

- Official logos: set `logos.centre`, `logos.university`, and `logos.astra` in [assets.ts](../src/data/assets.ts). When `logos.centre` is set, the closed CIKS Book cover in [BookTransition.tsx](../src/components/BookTransition.tsx) displays it automatically.
- Review artwork: the six AI-assisted studies live in `src/art/` and are mapped in [review.css](../src/art/review.css). Keep the inline mode check in [main.tsx](../src/main.tsx) so unapproved art stays out of default production builds.

## Tune animation & layout settings

All timing, distances, and spacing live in [animation.ts](../src/data/animation.ts):
- `camera.approach` / `camera.mobileApproach`: zoom distance onto the Vision & Mission boards.
- `camera.retreat`: retreat distance revealing the full surrounding room (`1.0`).
- `camera.travel` / `camera.mobileTravel` / `camera.scrub`: total scroll travel and smoothing.
- `camera.readStart`, `camera.vision`, `camera.retreatStart`, `camera.retreatEnd`: reading hold and retreat timing.
- `camera.frameBookStart` -> `camera.reopenBookEnd`: open-book framing, cover close, brief cover hold, and reopen to Index preview.
- `book.pageTurnSeconds`: interactive chapter page-turn duration.
- `gallery.speed`, `gallery.cardGap`, `gallery.cardWidth`, `gallery.mobileCardWidth`: horizontal Faculty & Staff gallery sizing and scroll pace.
