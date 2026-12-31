# University editing guide · V21

Work in the existing repository. Keep a copy of supplied originals and obtain clearance for names and images. Only the content files below and public images need editing. Save text in UTF-8.

## Resources and files

Follow [Upgradability](../README.md#upgradability) for exact examples. Only add public PDFs under resources/ with corresponding src/data/resources.json entries. Rebuild and redeploy after edits.

## Event albums

Each album lives in its own folder under `events/YYYY/MM/event-name/` at the repository root. Use a two-digit month and a distinct lowercase folder name with hyphens. For example, the folder for December 2026 would start with `events/2026/12/`. Keep the root .gitkeep file.

1. Create the folder. Put only approved public images directly inside it. Use WebP, JPEG, PNG or AVIF. Name the cover `cover.webp` or specify its exact filename below. Number the remaining photos in viewing order, such as `photo-01.webp` and `photo-02.webp`. Remove private metadata before upload. The build keeps smaller originals as the largest candidate and fits oversized photographs inside 1920 × 2560 as WebP. It generates 480, 960 and 1600 px WebP widths where smaller than the delivery file. Source files stay untouched. Verify the built site because development serves the sources.
2. Save `event.json` in that same folder. Replace the template values with approved text. Use double quotes and no trailing commas.

```json
{
  "title": "Approved title",
  "date": "YYYY-MM-DD",
  "description": "Approved description",
  "cover": "cover.webp",
  "alt": {
    "cover.webp": "Describe the cover",
    "photo-01.webp": "Describe the first photograph"
  }
}
```

3. Use a real date matching the year and month folders. The optional alt entries improve accessibility. They do not control inclusion. All supported photographs appear automatically, cover first, then by filename in numeric order. Albums sort newest first, with folder names breaking date ties.
4. To update an album, edit its JSON or add, replace, rename or remove images. Keep the cover filename and alt keys current. Move the entire folder if the month changes. To remove an album, delete its entire folder and commit the deletion.
5. Check the local preview. Scroll the row sideways, open the album, check all pictures, then try Back, Escape and a click outside. Run the production build to check dates, covers and optimized images. Commit the folder changes together. **Every album change requires a rebuild and redeployment**, including replacing an image under the same name. The approved Pages workflow handles both on release. No list, count, UI or animation edits are needed.

### Pending metadata and Saptotsav

If the date is unconfirmed, use `events/pending/event-name/` and set `"date": null`. Set `"description": null` when the description needs confirmation. The site labels these fields and places undated albums after dated ones. Keep the title and cover populated.

Saptotsav uses `events/pending/saptotsav/`. The six JPEGs are named 1.jpg through 6.jpg. Keep `"cover": "1.jpg"`. This shows photo 1 on the stack and again at the start of the gallery without duplicating the file. Add further numbered images directly to this folder. When the date is confirmed, move the folder to `events/YYYY/MM/saptotsav/` and update its date in the same change. Replace the description when approved. Rebuild and redeploy.

## Profiles and text

- For a student, place a portrait under `public/images/portraits/students/`. In `src/data/students.ts` edit the corresponding row, e.g. `{ name: "Approved name", portrait: "images/portraits/students/01.webp", designation: "Approved role", objectPosition: "50% 20%" }`. Use a 3:4 crop and adjust the second percentage to frame the face. Leave portrait empty if missing. Keep twelve rows in display order. Edit studentVision above them. Profiles are display-only.
- In `src/data/chess.ts` edit the leaders list only. Set name, designation, organization, message, bio, portrait, portraitAlt and objectPosition. Leave the piece keys and positions unchanged.
- In `src/data/site.ts` edit draft.heading and draft.intro for About CIKS. Update vision and the ordered objectives list only from approved sources. Keep one quoted item per objective. Use [the syllabus editing instructions and complete sixth chapter example](../README.md#syllabus-index-and-chapters). Move entries in `src/data/syllabus/index.json` and edit matching files in `src/data/syllabus/chapters/`. Rebuild and redeploy after edits. Set contact.email to a verified address without a mailto prefix, or leave blank. Use full HTTPS URLs for contact.instagram and contact.linkedin.

## Preview and publish

Run `npm ci` after checkout and `npm run dev` to preview. Follow the [handoff checks](AI_HANDOFF.md). All edits to src/data and events require a new production build and redeployment. Public images must also reach the host. For non-event public files, a same-path image replacement alone needs only a file upload if the host supports it, plus cache invalidation. For this repository's Pages workflow, commit both images and content together and use the authorized release process to rebuild and deploy. Documentation alone requires no website rebuild. Never edit generated dist files.

## Leadership portrait paths

| Profile | Path relative to `public/` | File location |
| --- | --- | --- |
| Director (`king`) | `"images/portraits/leadership/director.webp"` | `public/images/portraits/leadership/director.webp` |
| Queen (`queen`) | `"images/portraits/leadership/queen.webp"` | `public/images/portraits/leadership/queen.webp` |
| Bishop (`bishop`) | `"images/portraits/leadership/bishop.webp"` | `public/images/portraits/leadership/bishop.webp` |
| Knight (`knight`) | `"images/portraits/leadership/knight.webp"` | `public/images/portraits/leadership/knight.webp` |
| Rook (`rook`) | `"images/portraits/leadership/rook.webp"` | `public/images/portraits/leadership/rook.webp` |
