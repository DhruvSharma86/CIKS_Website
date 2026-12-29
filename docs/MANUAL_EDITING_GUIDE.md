# Editing the CIKS site · V17

Use the [README](../README.md) for commands. Paths in image records are relative to public/ without a leading slash. Test under the deployment base. Preserve the review guard in src/main.tsx.

## Content

- Edit navigation, draft introduction and contact status in src/data/site.ts. Preserve the sourced Vision and ordered Objectives. Frame positions use original study pixels in src/data/animation.ts. For a confirmed email, replace the status with a mailto link in src/sections/Closing.tsx.
- When syllabus material arrives, share the approved text between the semantic reader in src/components/LibraryStage.tsx and printed textures in src/library/print.ts. Check both sides of the leaf, the magnifier and the static layout.
- Set studentVision in src/data/students.ts. Replace the generated students list with twelve Student records in display order. Supply name, designation, bio, portrait and optional objectPosition. Example path is images/portraits/students/01.webp. Omit missing portraits. Names double as image descriptions. Check all twelve focus targets.
- Append CentreEvent records in src/data/events.ts. Give each a title, ISO YYYY-MM-DD date, description, cover and photos array. Each image needs a unique src and descriptive alt. Use licensed files under public/images/events/. The timeline sorts earliest first. Test cover and additional photos with Enter and Escape.
- Edit chessLeadership in src/data/chess.ts. Keep each piece, anchor and camera paired. Supply approved name, designation, organization, message, bio, portrait and portraitAlt. Use objectPosition for face cropping. Keep missing images blank.

## Leadership portrait paths

| Profile | Path relative to `public/` | File location |
| --- | --- | --- |
| Director (`king`) | `"images/portraits/leadership/director.webp"` | `public/images/portraits/leadership/director.webp` |
| Queen (`queen`) | `"images/portraits/leadership/queen.webp"` | `public/images/portraits/leadership/queen.webp` |
| Bishop (`bishop`) | `"images/portraits/leadership/bishop.webp"` | `public/images/portraits/leadership/bishop.webp` |
| Knight (`knight`) | `"images/portraits/leadership/knight.webp"` | `public/images/portraits/leadership/knight.webp` |
| Rook (`rook`) | `"images/portraits/leadership/rook.webp"` | `public/images/portraits/leadership/rook.webp` |
