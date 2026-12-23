# Phase 1: Atlas PRD, AI volume

Status: approved (2026-12-20)
Agent: product-manager · Date: 2026-12-20 · Covers ARCH-001 to ARCH-006

## 1. Who it is for

The Atlas is for people hiring for AI strategy and applied AI roles, and for Xiong Zhi Lim as his own working map. A visitor should leave understanding how the parts of an AI system fit together, with one comparison they will remember, and having seen how he connects ideas across fields.

## 2. Scope

- **Volumes.** `/atlas` lists the volumes, and only AI opens. The home page does not change.
- **Map.** It shows 17 parts across build time, run time and evals. A lens switches between Plates, Projects and AI in the SDLC.
- **Plates.** Six are drawn: context window and mise en place, memory index and card catalogue, layered brain and constitution, agent handoff and shift change, prompt and contractor's brief, region and cross-border market. Suggested plates appear only as ideas.
- **Shapes.** Three patterns connect plates: fixed capacity with chosen contents, layers that inherit from above, and the handover is where things get lost.
- **Time slider.** The map expands as he learns. Pulling back shows how it expanded or diversified, and how connections or concepts changed.

## 3. Acceptance criteria

Each applies on desktop and at 390x844.

| ID | A person can check that |
|---|---|
| AC-01 | `/atlas` opens the volume index, AI leads to its map, and no unbuilt volume leads to an empty page. |
| AC-02 | The map shows all 17 parts, each under build time, run time or evals, with no sideways page scrolling. |
| AC-03 | Opening a part shows what it is, what to consider, and the plates linked to it. |
| AC-04 | Each lens changes what the map highlights, and the current lens is clear. |
| AC-05 | All six drawn plates open from the map. Each shows both halves of its comparison and links to its parts. |
| AC-06 | A plate with a shape names it and links to any other plate that shares it. Suggested plates are labelled as ideas and never open an empty page. |
| AC-07 | Moving the slider updates the parts, links and counts together, and says what was added, changed or removed since the previous date. |
| AC-08 | Reloading or sharing a link keeps the chosen date, and Back returns to the previous view. |
| AC-09 | **Before real dates and projects arrive, the AI map still works.** It shows all 17 parts as one undated current map, and parts and plates open. The slider says the history is still to come. The Projects and SDLC lenses say they have no entries yet. No guessed date or sample project appears. |
| AC-10 | A local test view with sample dates lets QA check AC-07 and AC-08. It is labelled "Sample dates" on screen and is absent from the production build. |
| AC-11 | Atlas pages are dark from edge to edge with no cream frame, and they show the name "Xiong Zhi Lim". Other pages keep their current look, and no page title or description on the site still says "Sean Lim". |
| AC-12 | The existing three say "Course" where they now say "Volume" or "Vol.", and they otherwise work as before. |
| AC-13 | Every control works by keyboard with visible focus, and no Atlas page logs a console error. |

## 4. What the user must supply

A short answer to each is enough, and "skip" is fine. Skipped items stay hidden as in AC-09.

1. When did you start learning about AI in earnest? Month and year will do.
2. Which two to four later moments changed how you saw it, and roughly when?
3. At each moment, which parts were new, and did any idea change or drop away?
4. Which one to three real projects may appear publicly? Give a name, one sentence, and the parts each one used.
5. Where have you used AI in the software development life cycle? One line per stage is enough.
6. Are the six plate comparisons your own view, and should any be changed or removed?

## 5. Good and complete enough for Vercel

Accepted with the plan on 2026-12-20. Meeting it does not authorise a deployment, which still needs the user's explicit yes.

- [ ] Every acceptance criterion passes QA, and no serious defect is open.
- [ ] The slider has at least two real dates.
- [ ] At least one real project appears.
- [ ] The user has read all 17 parts and six plates and agrees with the wording.
- [ ] The user has tried it on their own phone and is happy to share the link.

## 6. Out of scope

The other volumes, 3D, drawing the suggested plates, links from parts to courses (ARCH-007), a new home page (ARCH-008), shared-link titles and images (ARCH-009), an editing screen, and any deployment.

## 7. Open questions

Settled with the plan's approval on 2026-12-20: the list in section 5 stands, and the index names Payments, Ads and Life as "not yet open".

Still open: the six questions in section 4. The build can start without those answers.

## Sources

`0-review.md` (approved), `AGENTS.md`, `CONTEXT.md`, `docs/decision_log.md` (D-027 to D-029), a search of `client/src` for "volume", and the sandbox facts and slider description given in the task. The sandbox itself was not opened.

## Assumptions

- The audience is a guess: it is the portfolio's lead audience in `CONTEXT.md`, applied to the Atlas.
- The 17 parts and six plates are draft content until the user confirms them. The sandbox dates (March, June, October and December 2026) are guesses and are not used as history.
- Links between volumes cannot be checked in a browser until a second volume exists.

## Scope update (2026-12-23)

Status: approved (2026-12-23), from the owner's request for the redesign including C.
Agent: product-manager

The redesign adds to scope, built in this order, each as its own commit:
1. The five safer changes in `2b-design.md` (first screen, twins on the map, phone sheet fix, phone lines, small map on each plate).
2. Bold A as the public map: the machine as one numbered atlas plate with the twins in a margin key and the dates as layers. The flat box map stays as a second view, and is the default on phones if A cannot fit.
3. Bold B: plates grouped by shape as a specimen sheet.
4. Bold C: the Atlas as the home page (`/`), with AI as the lit volume and Payments, Ads and Life shown as not yet open. This replaces "a new home page" in section 6. Courses and the old About content stay reachable from the menu and footer, as the mockup shows; their future is still the owner's call. C is the last commit so it can be dropped on its own.

Acceptance: each step keeps every existing `AC-*` passing, works by keyboard and at 390px, and is shown to the owner as screenshots before QA.

Still out of scope: the private learning map (parked in `docs/todo.md`), other volumes' content, and any deployment.
