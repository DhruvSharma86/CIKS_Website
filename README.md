# CIKS_Website

CIKS Website is an English, single-page departmental website for the **Centre for Indian Knowledge Systems (CIKS)** at Parul University in Vadodara, Gujarat, India. It presents the centre’s academic work and its associated student collective and working lab, A.S.T.R.Ā.

**V7 manuscript walkthrough for review.** The single page includes the banyan courtyard, introduction, vision, mission, eleven knowledge domains, Vadodara-inspired scenery, director, staff, collective, twelve founders, contact and footer. Artwork, text branding and unconfirmed entries are temporary. University review and production release remain outstanding.

See the [manual editing guide](docs/MANUAL_EDITING_GUIDE.md) for editable data, artwork and the local review build.

## Local development

Use Node.js 22.12+ or 24 and npm. Run `npm install` (or `npm ci` from the lockfile) and `npm run dev`. Use `npm run check` and `npm run lint` for TypeScript and ESLint. Run `npm run build` to produce static files in `dist/`, then `npm run preview`. With the preview running, use `npm run smoke` in a second terminal. The suite defaults to port 4173 and system Chromium or Playwright Chromium. Set `CHROME_PATH` for a different executable.

Build with `VITE_BASE=/ciks/ npm run build` for an example nested path. Match the actual host directory and pass the matching URL to `npm run smoke -- http://localhost:4173/ciks/`. The default base is `/`.

## Documentation index

Start with the [AI handoff](docs/AI_HANDOFF.md), [project context](docs/PROJECT_CONTEXT.md), [current state](docs/CURRENT_STATE.md) and [camera reference](docs/ANIMATION_ARCHITECTURE.md).

[AGENTS.md](AGENTS.md) governs repository work. The records in `docs/` own the following topics.

| Document | Scope |
| --- | --- |
| [Project requirements](docs/PROJECT_REQUIREMENTS.md) | Scope, constraints and performance targets |
| [Art direction](docs/ART_DIRECTION.md) | Hero composition, cultural references and motion |
| [Design system](docs/DESIGN_SYSTEM.md) | Brand hierarchy and provisional tokens |
| [Architecture](docs/ARCHITECTURE.md) | Tool choices, future structure and hosting |
| [Development roadmap](docs/DEVELOPMENT_ROADMAP.md) | Dependencies and exit criteria |
| [Asset register](docs/ASSET_REGISTER.md) | Originals, rights and usage |
| [Decision log](docs/DECISION_LOG.md) | Rationale and open decisions |
| [Content register](docs/CONTENT_REGISTER.md) | Copy, profiles and institutional review |
| [Validation](docs/VALIDATION.md) | Audit evidence and future checks |

## Contributing

Confirm the assigned phase, fetch the latest default branch and work on a dedicated feature branch. Update the relevant records, run phase checks, review the diff and commit only intended files. Keep review, merge and deployment subject to authorization.

Pending inputs include original logos and brand guidance, approved institutional copy, profiles and photo permissions, contact details, named reviewers and university hosting requirements.
