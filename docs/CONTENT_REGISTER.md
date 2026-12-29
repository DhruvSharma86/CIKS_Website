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

## MVP sources

[Site data](../src/data/site.ts) contains draft editorial copy and the navigation order. The [eleven domains](../src/data/domains.ts) reproduce the owner’s V7 reference text pending institutional approval. The standalone landmark list and Heritage navigation are obsolete. [People](../src/data/people.ts) holds director placeholders, the empty staff roster and twelve numbered founder slots. Replace records with approved copy and provide portrait paths relative to the public directory. Institutional contact is in site.ts and the message fallback in [Leadership](../src/sections/Leadership.tsx). No new publication approvals are implied.

## V8 content status

- **Knowledge Domains**: Preserves all 11 owner-supplied entries verbatim in `src/data/domains.ts`. No authoritative twelfth domain was found in the repository or supplied material; slot 12 is explicitly marked `pending: true` (`Twelfth Domain Pending`). Do not invent an official twelfth domain.
- **Director**: Hierarchy updated to `UNDER THE GUIDANCE OF` / name / `Director, Centre for Indian Knowledge Systems` / `Parul University` / approved quote or message / optional bio. Actual name, quotation/message, and biography remain pending.
- **Faculty & Staff**: Separate `faculty` and `staff` arrays in `src/data/people.ts`; both remain empty awaiting approved rosters.
- **Founding Twelve**: Twelve independent slots preserved in `founders` (`src/data/people.ts`), awaiting confirmed names and roles.

## V9 authoritative content updates

- **Knowledge Domains**: Official count is **ELEVEN (11)** (`src/data/domains.ts`), arranged 6 left / 5 right in the unified Knowledge Book. Previous 12th pending placeholder removed.
- **Leadership Chessboard Mapping (`src/data/chess.ts`)**: `King` = Director of CIKS (`Name pending`, official portrait/quote/bio pending); `Queen`, `Bishop`, `Knight`, `Rook` = leadership representatives awaiting official confirmation.
- **Founding A.S.T.R.Ā Representatives (`src/data/chess.ts`)**: Official count is **EIGHT (8)** pawns (`Founding Member 01`–`08`), replacing the previous 12-slot founders gallery. Names, designations, and portraits remain pending.
