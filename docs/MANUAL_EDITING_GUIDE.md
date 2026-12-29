# University editing guide · V19

Work in the existing repository. Keep a copy of supplied originals and obtain clearance for names and images. Only the content files below and public images need editing. Save text in UTF-8.

## Monthly event update

1. Put approved, compressed WebP or JPEG files in `public/images/events/YYYY/MM/`. Create missing folders. Use the event year and two-digit month. Choose distinct filenames for each event in the same month.
2. Open `src/data/events.json`. Insert one object for each event inside the outer square brackets. Separate objects with commas. The following template uses placeholders. Replace every value before saving.

```json
[
  {
    "title": "Approved title",
    "date": "YYYY-MM-DD",
    "description": "Approved description",
    "cover": { "src": "event-cover.webp", "alt": "Describe the cover" },
    "gallery": [
      { "src": "event-01.webp", "alt": "Describe the first photo" },
      { "src": "event-02.webp", "alt": "Describe the second photo" }
    ]
  }
]
```

3. Use a real ISO date and filenames only, including exact capitalization. The date supplies the folder path. Move images if the month changes. Give events held on the same day distinct titles. Add or remove gallery objects as needed. Use `[]` for a cover alone. Keep the cover out of the gallery.
4. Verify newest-first order, every thumbnail, the lightbox and Escape. An empty manifest is `[]`. No timeline or animation edits are required.

## Profiles and text

- For a student, place a portrait under `public/images/portraits/students/`. In `src/data/students.ts` edit the corresponding row, e.g. `{ name: "Approved name", portrait: "images/portraits/students/01.webp", designation: "Approved role", objectPosition: "50% 20%" }`. Use a 3:4 crop and adjust the second percentage to frame the face. Leave portrait empty if missing. Keep twelve rows in display order. Edit studentVision above them. Profiles are display-only.
- In `src/data/chess.ts` edit the leaders list only. Set name, designation, organization, message, bio, portrait, portraitAlt and objectPosition. Leave the piece keys and positions unchanged.
- In `src/data/site.ts` edit draft.intro, vision and the ordered objectives list only from approved sources. Keep one quoted item per objective. Edit syllabus.title and syllabus.summary for the printed spread. Keep the summary short. Add full text as quoted strings in syllabus.paragraphs for the magnifier and static reader. Set contact.email to a verified address without a mailto prefix, or leave blank. Use full HTTPS URLs for contact.instagram and contact.linkedin.

## Preview and publish

Run `npm ci` after checkout and `npm run dev` to preview. Follow the [handoff checks](AI_HANDOFF.md). All edits to src/data, including the JSON manifest, require a new production build and redeployment. Public images must also reach the host. A same-path image replacement alone needs only a file upload if the host supports it, plus cache invalidation. For this repository's Pages workflow, commit both images and content together and use the authorized release process to rebuild and deploy. Documentation alone requires no website rebuild. Never edit generated dist files.

## Leadership portrait paths

| Profile | Path relative to `public/` | File location |
| --- | --- | --- |
| Director (`king`) | `"images/portraits/leadership/director.webp"` | `public/images/portraits/leadership/director.webp` |
| Queen (`queen`) | `"images/portraits/leadership/queen.webp"` | `public/images/portraits/leadership/queen.webp` |
| Bishop (`bishop`) | `"images/portraits/leadership/bishop.webp"` | `public/images/portraits/leadership/bishop.webp` |
| Knight (`knight`) | `"images/portraits/leadership/knight.webp"` | `public/images/portraits/leadership/knight.webp` |
| Rook (`rook`) | `"images/portraits/leadership/rook.webp"` | `public/images/portraits/leadership/rook.webp` |
