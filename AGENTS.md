# Atlas rebuild: the agent sequence

Six agents, one of them twice, take the Atlas from review to a live preview. Each writes one handoff document, and the next may not start until the user approves it. The idea is borrowed from [AAMAD](https://github.com/synaptic-ai-consulting/AAMAD), cut down for a static personal site.

**The Atlas:** volumes (AI first; Payments, Ads and Life later), a map per volume drawn from data, plates that pair an idea with its twin in another field and link across volumes, and a time slider showing how the map grew. Visual reference: [the sandbox](https://claude.ai/artifact/Y3vA512mopd9fDCmGzjwM6).

| Phase | Agent | Writes | Starts when |
|---|---|---|---|
| 0 Review | `architect` | `project-context/0-review.md` | the user asks |
| 1 Define | `product-manager` | `project-context/1-prd.md` | 0 is approved |
| 2 Build | `designer-frontend` | `project-context/2-build.md` and code | 1 is approved |
| 2a Short SAD | `architect` | `project-context/2a-sad.md` | 2 is written (runs alongside 2b) |
| 2b Design review | `ui-ux-designer` | `project-context/2b-design.md` and mockups | 2 is written, before it is approved |
| 3 Check | `qa` | `project-context/3-qa.md` | 2, 2a and 2b are approved, and accepted design changes are built |
| 4 Deliver | `devops` | `project-context/4-deploy.md` | 3 is approved |

To run one, say for example "use the product-manager agent".

## Gate rules

- Every handoff document opens with `Status: pending`, `approved` or `changes requested`.
- Only the user approves. The main session records it as `Status: approved (YYYY-MM-DD)` after the user says so. An agent never approves its own document or another agent's.
- If the previous document is missing or not approved, stop and say so. Do no work on your own phase.
- If the user asks for changes, the same agent revises its document and the gate stays shut.
- The design review comes before build approval, so the user judges the build and its proposed improvements together. `designer-frontend` builds the proposals the user accepts.
- If QA fails, work returns to `designer-frontend`, then QA runs again.
- QA stays light: this is a static frontend with no backend to integrate, so it checks what a visitor sees and does, not infrastructure (2026-12-23).
- Each agent writes only the files its definition names.
- Every document ends with sources, assumptions and open questions. Guesses are labelled as guesses.
- Work stays on a branch. Nothing goes to `main` or production without the user's explicit yes.
- No Vercel deployment of any kind, previews included, until the user says the work is good and complete enough (2026-12-20). A preview deployment was approved on 2026-12-24; production still needs its own yes.

`CLAUDE.md` still applies: static site only, small changes, check in a browser.
