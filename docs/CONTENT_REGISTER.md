# Content register

## V17 sources and outstanding inputs

- The owner supplied IKS Proposal.docx.pdf, pages 2–3. Only the Vision and seven Objectives are transcribed into src/data/site.ts. Retain original wording including PCIKS. Keep the proposal private.
- The owner supplied Instagram and LinkedIn destinations in the V17 brief. No verified public CIKS email was identified.
- Pending university review and input include the introduction, syllabus, leadership details and portraits, A.S.T.R.Ā Vision, twelve representative profiles and photographs, event records, image permissions and official email. Preserve verified fields. Use [editing instructions](MANUAL_EDITING_GUIDE.md) when material arrives.

## Historical intake and review notes

The project owner supplied the following facts. Publication approval and named institutional reviewers remain pending. Review roles below are proposals.

- Centre for Indian Knowledge Systems (CIKS), Parul University, Vadodara, Gujarat, India.
- A.S.T.R.Ā stands for Arts, Science, Tradition, Research and Aesthetics. It is the associated student collective and working lab.
- Existing tagline supplied verbatim — “Decoding Ancient Indian Knowledge • Creating Modern Prototypes”.

| Material | Available | Needed | Proposed reviewer |
| --- | --- | --- | --- |
| Navigation, hero and footer | Identity above | Final labels, links, notices and hero copy | University communications |
| Introduction, vision and mission | Department identity | Official wording | CIKS director |
| Knowledge domains | Eleven supplied entries | Academic approval | CIKS faculty |
| Vadodara heritage | Visual references only | Image clearance and credits | CIKS academic reviewer |
| Director | One female director | Approved name, title, biography and message | Director |
| Faculty and staff | Groups identified | Count, roster, titles and biographies | CIKS administration |
| A.S.T.R.Ā | Role, expansion and tagline | Approved description and activities | Collective and CIKS |
| Founding members | Twelve associated with A.S.T.R.Ā | Names, order, roles and profiles | Members and CIKS |
| Contact | City, state and country | Verified address, channels and links | University administration |

Record source, named approver, revision and date for each accepted item. Reconfirm changes before release. Track photographs and consent separately in the [asset register](ASSET_REGISTER.md).

## Current data files (post-V17 cleanup)

- `src/data/site.ts`: header/hero copy, navigation order, `vision`, seven `objectives`, About CIKS (`draft.heading` and `draft.intro`) and `contact` (blank `email` slot plus supplied Instagram/LinkedIn URLs). The unused `lab` export was removed during code cleanup while preserving the supplied A.S.T.R.Ā name, expansion, and tagline above.
- `src/data/chess.ts`: five leadership chess pieces (`king` = Director, `queen`, `bishop`, `knight`, `rook`), awaiting approved names, portraits, messages, and bios.
- `src/data/students.ts`: twelve display-only A.S.T.R.Ā student representative rows and `studentVision`, awaiting approved profiles and photographs.
- `src/data/domains.ts` and `src/data/people.ts` were removed in V17.

## Historical V7–V9 records (superseded)

The entries below are kept solely for decision traceability. Earlier standalone `#domains` (11 domains / 12th pending slot), `DirectorChamber`, Faculty/Staff corridors, and 8-pawn `#founders` specifications were superseded by V17+ (Syllabus book, 5 leadership chess pieces, and 12 A.S.T.R.Ā student representative frames).

- V7–V8 recorded eleven owner-supplied knowledge domains in the removed `src/data/domains.ts`, `faculty`/`staff`/`founders` in the removed `src/data/people.ts`, and `UNDER THE GUIDANCE OF` hierarchy for the Director.
- V9 introduced `src/data/chess.ts` for the five leadership pieces (then paired with eight pawns before V17 replaced the pawn gallery with the twelve-member `#astra` portrait hall).

## Events and Resources (current)

Upcoming Events and `src/data/upcoming-events.json` were removed per owner direction. Organized Events retains the six Saptotsav photographs in numeric order with 1.jpg first (date and description still require confirmation). `src/data/resources.json` contains only a sample university link. No PDFs were supplied for public distribution. Use the [public PDF workflow](../README.md#adding-a-downloadable-pdf).

The five chapters under `src/data/syllabus/` are samples pending official content. See [syllabus editing](../README.md#syllabus-index-and-chapters) for order, text, images, approval of PDF downloads and external references.
