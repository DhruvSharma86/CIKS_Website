# Design system proposal

Parul University is the parent institution. CIKS is the primary departmental identity. A.S.T.R.Ā appears in its supporting role. Preserve official logo geometry and colours. Defer university variant selection to [asset review](ASSET_REGISTER.md).

## Provisional palette

The brief attributes these proposals to CIKS and A.S.T.R.Ā branding. Original files await inspection. No university standard or contrast approval is implied.

| Token | sRGB |
| --- | --- |
| Burnt saffron | #B64B0D |
| Antique gold | #C69A46 |
| Soft gold | #E5C16C |
| Warm ivory | #FBF3E3 |
| Heritage brown | #754317 |
| Deep earthy brown | #38251B |
| Banyan green | #43563A |
| Porcelain white | #FFFCF7 |

## Phase 01 considerations

Explore restrained editorial headings and highly legible body text. Verify font licensing, fallback metrics and the Ā glyph. Use scalable type, comfortable line lengths, generous margins and consistent vertical spacing. Keep headings and text readable over the light theme and changing artwork.

Propose four columns by three rows for founders on desktop, two columns on mobile where readable and one when needed. Preserve reading order and allow long names to wrap.

Apply [permanent requirements](PROJECT_REQUIREMENTS.md). Check contrast for text, controls and focus states, use cues beyond colour and accommodate keyboard, touch, zoom and reduced motion. Resolve typefaces, sizing, spacing, component states and colour pairings in Phase 01.

## MVP implementation

[Styles](../src/style.css) use locally served Cormorant Garamond for headings and DM Sans for body text. Darker saffron shades support text and actions. Founder grids use one column below 350px, two through 960px, three through 1100px and four above. These implementation choices await institutional review.

## V2 architecture

Preserve the ivory split hero and institutional typography. Distinguish the sandstone portal, quiet arched leadership portrait and twelve rectangular wood and brass gallery mounts. Keep the existing grid breakpoints. Use a smaller turn and stacked exhibits on phones. With reduced motion, show the reading position and every portrait immediately. See [current timing and breakpoints](ANIMATION_ARCHITECTURE.md).
