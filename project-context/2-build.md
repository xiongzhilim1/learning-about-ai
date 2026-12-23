# Phase 2: Atlas build, AI volume

Status: pending
Agent: designer-frontend · Date: 2026-12-20 · Builds `1-prd.md` (approved 2026-12-20), ARCH-001 to ARCH-006

The AI volume is built at `/atlas`. It shows one undated map, because the real dates and projects have not been supplied. Nothing is committed, pushed or deployed. QA has not run.

## 1. Where to look

| Page | Address |
|---|---|
| Volume index | `/atlas` |
| AI map | `/atlas/ai`, with `at`, `lens` and `part` in the link |
| A plate | `/atlas/ai/plates/context-window` (also `memory-index`, `layered-brain`, `agent-handoff`, `prompt`, `region`) |
| Sample dates, dev server only | `/atlas/sample-dates` |

## 2. Design choices

- **The map is drawn from data.** Parts say which zone and parent they belong to and in what order. The boxes flow to fit, and the lines are measured after layout. No part has a written position.
- **Later parts stay as dashed outlines.** Pulling the slider back empties the map without moving it, and each outline says "not yet".
- **The whole view is in the link.** Date, lens and open part each add a step to Back. One drag of the slider counts as one step.
- **On a phone, a part opens in a sheet** over the lower half of the screen, so the map stays in sight. Close or Escape returns to the part.
- **Plates are also listed by shape** under the map. The PRD does not ask for this list. It carries over the sandbox's "index of shapes".
- **Colours and type are tokens.** `.atlas` gives the site's existing colour names dark values, so no Atlas component holds a hex value.

### Differences from the review's data model

- `date` and `title` on a snapshot are optional, so one undated "current" snapshot can hold everything until real dates arrive.
- Parts gained a short `note`. Drawn plates carry their comparison, so a drawn plate missing a half fails the build.
- "Each volume names its drawing style" is left out until a second style exists.

### Content changed from the sandbox

- Plate VI's teaser said commerce in Greater China "taught the pattern first". That claims personal history, so the sentence is gone.
- Plate III's left label said "Digital Brain", a project name. It now says "Layered brain".
- All sample projects, SDLC entries and dates are left out.
- Links between parts come from the sandbox's arrows and wording. Three were my reading and need your check: tools feed tool results, benchmarks test the model, and task evals test the harness.

## 3. Files

- **New, in `client/src/atlas/`:** `types.ts`, `shapes.ts`, `history.ts`, `useMapUrl.ts`, `routes.tsx`, `VolumeRoutes.tsx`, `AtlasShell.tsx`, `atlas.css`, and the folders `volumes/`, `pages/`, `components/` and `dev/` (sample dates).
- **Changed:** `client/src/App.tsx` (Atlas sits outside the cream shell), `client/src/design/tokens.css` (Atlas colours and fonts), `client/index.html` (name and fonts).
- **"Volume" to "Course":** the three course home pages, and `Sources.tsx`, `MentalModel.tsx` and `lib/data.ts` in context engineering.

## 4. Acceptance criteria

This says where each one is met and what I saw. It is not a QA verdict.

| ID | Where it is met | What I checked |
|---|---|---|
| AC-01 | `pages/VolumeIndex.tsx`, `volumes/index.ts` | AI opens. Payments, Ads and Life are plain text. `/atlas/payments` typed by hand says "Nothing is drawn here yet". |
| AC-02 | `components/Machine.tsx`, `volumes/ai/map.ts` | 17 parts: 4 build, 10 run, 3 evals. No sideways scroll at 1280 or 390. |
| AC-03 | `components/PartPanel.tsx` | All 17 opened by keyboard at both widths. |
| AC-04 | `pages/MapPage.tsx`, `Machine.tsx` | Plates highlights 5 parts, the empty lenses none. The current lens is filled yellow. |
| AC-05 | `pages/PlatePage.tsx`, `volumes/ai/plates.ts` | All six pages load at both widths. I followed one from a part panel, not all six. |
| AC-06 | `PlatePage.tsx`, `shapes.ts` | Links come from shape ids. Ideas are not links, and an idea's address typed by hand says nothing is drawn. |
| AC-07 | `history.ts`, `components/Timeline.tsx` | With sample dates: totals, lines and parts moved together. |
| AC-08 | `useMapUrl.ts` | Reload kept the date. Back undid a key press, a drag and two plate visits. |
| AC-09 | `volumes/ai/map.ts`, `volumes/ai/index.ts` | Read on the production build: 17 parts, "history is still to come", and both empty-lens messages. |
| AC-10 | `dev/sampleDates.tsx`, `routes.tsx` | Labelled on screen. In the production build the address shows nothing, and a search of `dist` found no sample text. |
| AC-11 | `tokens.css`, `AtlasShell.tsx`, `index.html` | Body is dark on Atlas pages and cream elsewhere. "Sean Lim" is absent from `dist`. |
| AC-12 | Files in section 3 | Read "Course 1/2/3 of 3" and "this course" on the pages. Only those pages were opened. |
| AC-13 | `atlas.css` and native controls | No console errors on the pages I opened. Tab order and focus ring checked on the index, a map and a plate. |

### Sample dates for QA

`?at=s1` to `s4`. At `s3`, Memory is reworded and moves, a link changes kind, and an idea becomes a drawn plate. At `s4`, a part and a link are removed. At `s2`, an idea is removed. The test project and practice exercise the other two lenses.

## 5. Left out

- **No way in from the existing header.** The PRD does not include one, so the Atlas is reached only by its address. Worth deciding before launch.
- Real dates, projects and SDLC entries, which wait on section 4 of the PRD.
- The `README.md` still calls the courses volumes, because this phase may not edit it.
- The old footer still shows an "S" badge beside "Xiong Zhi Lim". AC-11 keeps other pages as they look now.
- ARCH-007 to ARCH-009, as agreed.

## Sources

`1-prd.md`, `0-review.md`, `AGENTS.md`, `CLAUDE.md`, the two sandbox files, and browser runs on 2026-12-20 through `scripts/site` (run `atlas-build`) with scripted keyboard and pointer steps, plus `npm run build` and a local preview of it.

## Assumptions

- The part and plate wording is draft until the user confirms it.
- Dates are whole months. The slider spaces them evenly, not by elapsed time.

## Open questions

1. Are the three links I inferred right?
2. Should the list of plates by shape stay under the map?
3. Where should visitors enter the Atlas from?


## Content update (2026-12-23)

The AI volume's plates, shapes, links and slider dates now come from the owner's notes (D-030), replacing the sandbox drafts. The map gains Skills, Sub-agents and Runtime, and Memory sits in the harness and feeds the context window. QA should check the new parts and the five dated stops.
