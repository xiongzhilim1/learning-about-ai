# Phase 2: Atlas build, AI volume

Status: approved (2026-12-24)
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


## Redesign (2026-12-23)

Builds what `2b-design.md` approved in part: safer changes 1 to 5, then bold A, B and C, from the scope update in `1-prd.md` (approved 2026-12-23). One local commit per step, not pushed. QA has not run, and this is not a verdict.

### Step 1: the five safer changes

- **First screen.** The title is one line and the paragraph is gone. The slider is a slim strip: date at the left, the rail with month buttons, the totals at the right, and one sentence on what changed. Long change lists fold under "All N changes". `Timeline.tsx`, `MapPage.tsx`, `changeSentence` in `history.ts`.
- **Twins on the map.** A part with a drawn plate shows "≈ twin" in yellow, with "+N more plates" when it has several. Parts with only ideas keep a quiet count. `Machine.tsx`.
- **Phone sheet.** The sheet's sections keep their height and the sheet scrolls (`*:shrink-0` in `PartPanel.tsx`). Checked by script for all 20 parts at Nov, May and Jun at 390x844: no section overlaps the next, and no sideways scroll.
- **Phone lines.** Below 768px only the open part's lines are drawn, and the open box names them in words, for example "→ feeds Context window". A note above the map says so. `LinkLines.tsx`, `Machine.tsx`, `useMedia.ts`.
- **Plate locator.** Each plate shows a small copy of the machine with its part filled yellow, and a sentence such as "Memory sits in the harness, under Run time." with a link to open it on the map. `MiniMachine.tsx`, `PlatePage.tsx`.
- **The earlier 404.** It was `/favicon.ico`: the site has no icon. `client/index.html` now has an empty icon link, so the browser does not ask. No console errors on the pages checked since.

### Step 2: the map as one atlas plate

- **Drawn from data.** `plateLayout.ts` places every part from `zone`, `parent` and `order` only. Zones stack top to bottom; root parts sit in a row; a part with children becomes a large cell, with its own cells in the middle and its other children on a ring. Numbers run zone by zone, depth first. Parts that join later stay as dashed outlines in their place, so nothing moves as the date changes. Checked at all five dates.
- **Lines.** Inside a zone, straight; between neighbouring zones, a turn on the line between them; between zones further apart, round the left margin. Two lines that would lie on top of each other at one figure are drawn side by side.
- **Margin key.** Numbered names by zone, with the twin in yellow italic serif. The key buttons are the way in by keyboard and screen reader; the drawing repeats them for pointers and is hidden from screen readers.
- **Strata.** The time slider is a column of layers, newest on top, each as thick as what was added on that date. Tap a layer, drag across them (one history entry per drag), or use the arrow keys, Home and End. The change sentence and totals sit under it.
- **Part panel.** Opens over the right edge on wide screens, and as the bottom sheet on phones. Escape or Close returns focus to the key.
- **Second view.** "Atlas plate" and "Flat map" buttons switch views and add `?view=plate` or `?view=flat` to the link. Wide screens open on the plate. Phones open on the flat map, because at 390px the drawing is too small to read; the plate is still offered and stacks drawing, key and strata.
- **Tokens.** New `--font-atlas-serif` (Fraunces, already loaded) for figure numbers, the key's twins and the caption. The grid and hatching are drawn from `--border`.
- **Files.** New `plateLayout.ts`, `components/AtlasPlate.tsx`, `components/Strata.tsx`. Changed `MapPage.tsx`, `PartPanel.tsx` (a `float` option), `Machine.tsx` (`tally` is shared), `useMapUrl.ts` (`view`), `tokens.css`, `atlas.css`.

### Step 3: plates as specimens

- **Specimen sheet.** Under the map, in both views, the drawn plates sit on the dark field inside a paler margin (`bg-card` around `bg-background`, so no new colour). Each is its Roman numeral, its shape drawing, "Title ≈ Twin" and its fields, and the whole specimen is a link to the plate. Plates are grouped under the shape they share, with pairs first so that two plates of one shape sit side by side. A plate without a shape would go under "No shape yet".
- **Counts from data.** The header names the plate range ("Plates I to VIII") and the caption counts plates and shapes at the chosen date, for example "Eight plates, five shapes." at Nov and "One plate, one shape." at May.
- **Phone.** Two specimens to a row; groups of one sit side by side. No sideways scroll at 390.
- **Files.** New `components/Specimens.tsx`; `components/PlatesByShape.tsx` removed, since nothing else used it; `MapPage.tsx`.

### Acceptance criteria after steps 1 to 3

Where each `AC-*` is met now, and what I saw. Not a QA verdict.

| ID | Where it is met | What I checked |
|---|---|---|
| AC-01 | `VolumeIndex.tsx`, unchanged | `/atlas` loads, AI opens its map. |
| AC-02 | `AtlasPlate.tsx` and `plateLayout.ts`, `Machine.tsx` | All 20 parts (the content update added three to the PRD's 17) as figures and in the key, under their zone, in both views. No sideways scroll at 1280 or 390. |
| AC-03 | `PartPanel.tsx` | Opened from the key by keyboard; on phones, all 20 sheets at three dates with no overlap. |
| AC-04 | `MapPage.tsx`, `tally` in `Machine.tsx` | The lens still lights figures or boxes, and the pressed lens is filled yellow. The view buttons are a separate group. |
| AC-05 | `Specimens.tsx`, `PlatePage.tsx` | All eight plates open from the specimen sheet and from part panels. |
| AC-06 | `PlatePage.tsx` | Unchanged. |
| AC-07 | `Strata.tsx`, `Timeline.tsx` | Moving through the strata changes figures, lines, key, totals and the change sentence together, at all five dates. |
| AC-08 | `useMapUrl.ts` | Date, lens, part and view stay in the link after reload. A drag across the strata adds one history entry, and Back undoes it. |
| AC-09 | `Strata.tsx`, `Timeline.tsx` | An undated volume shows one layer and "The history is still to come." Not seen on screen, since AI is dated and the sample-dates view runs only on the dev server. |
| AC-10 | `dev/sampleDates.tsx` | Not rechecked. |
| AC-11 | `tokens.css`, `atlas.css` | Dark edge to edge on every Atlas page checked. |
| AC-12 | unchanged | Course pages load. |
| AC-13 | native buttons and links, `Strata.tsx` | Tab reaches the view and lens buttons, every key entry, the strata (arrow keys, Home, End) and every specimen. Escape returns focus to the key. No console errors. With reduced motion, transitions are 0s. |

### New placeholder wording, for the owner to rewrite

- "Lines show only for the part you open." (from the design review's mockup)
- "All 3 changes" (the fold under the change sentence), and the sentence patterns "Since Sep 2026: Evals reworded." and "Nothing changed since May 2026."
- "+2 more plates" on a box, "≈ Sleep, +2" in the key
- On an open box on phones: "→ feeds Context window", with "fed by", "exchanges with", "tests" and "tested by"
- On a plate: "Memory sits in the harness, under Run time.", "Memory is not on the map at this date." and "Open Memory on the map →"
- "Atlas plate" and "Flat map"
- "Fig. 1 to 20 · the machine", "As of Nov 2026", "Strata · how it grew"
- "Fig. 1 to 20. Yellow figures carry a drawn plate, and the key names each twin.", with "Yellow figures are used by at least one project." and "Yellow figures appear in at least one use of AI in the software life cycle." for the other lenses
- "→ feeds · ⇄ back and forth · ⇢ dashed, an eval tests it"
- "Specimens: the plates by shape", "Specimens. Eight plates, five shapes. Where a shape appears twice, two fields share it.", "No two plates share a shape yet." and "No shape yet"

### Left out or not checked

- The plate view on phones is offered but small: the drawing scales to about 40 percent, so the key carries the reading. A phone layout of its own was not drawn.
- At 1280 by 900 the last four rows of the key fall just below the first screen; the drawing and strata fit.
- The strata and the flat map's slider are separate controls; the flat view keeps the step 1 strip.
- Screen-reader output was not listened to; it was read from the roles and labels in the markup.

### Step 4: the Atlas as the home page

This step is its own last commit, so it can be dropped alone.

- **`/` opens the Atlas.** It used to redirect to the prompt engineering course. `App.tsx` now sends `/` to the Atlas routes, and `routes.tsx` draws `pages/Home.tsx` there, dark edge to edge.
- **Orbit drawing.** AI is the lit body with its counts; Payments, Ads and Life sit on the outer orbits as "Not yet open"; the centre counts the shared shapes. Bodies take places on the orbits in the order the volumes are listed. The drawing has a full sentence for screen readers.
- **Threads only where data supports them.** A dotted thread runs from AI to an unopened volume only when a drawn plate names that volume among its fields. Today that is one thread, Retrieval ≈ The ads funnel to Ads. The mockup's "The region ≈ a cross-border market" to Payments and "Memory ≈ Sleep" to Life are not drawn: the first is an undrawn idea marked draft, and neither plate names Payments or Life as a field.
- **Courses and About.** The Atlas menu now reads Atlas, AI map, Courses (`/ai`, which opens the first course) and About. The footer repeats them with a short note each. "Main site" is gone, since `/` is now the Atlas. The header name links to `/`.
- **"See all plates"** opens the AI map at the specimen sheet (`/atlas/ai#by-shape`). `AtlasShell` scrolls to a hash target instead of the top.
- **Existing routes.** `/ai`, all three courses, `/about`, `/digital-brain`, `/design`, `/atlas`, a plate page and an unknown address all load as before, with no console errors. The old site's own header still links its logo to `/`, which now lands on the Atlas.
- **AC-11.** "Other pages keep their current look" still holds for every page except `/`, which the scope update changes on purpose.
- **Placeholder wording.** "AI is drawn first, and the dotted threads show where it already reaches into the others.", "Open Vol. I · AI", "See all plates", "5 shapes", "4 volumes, 1 open. A dotted thread means a plate in one volume already names another field.", the footer notes "4 volumes, 1 open", "prompting, context and harness engineering" and "Xiong Zhi Lim", the menu labels "Atlas", "Courses" and "About", and the page title "Xiong Zhi Lim | An atlas of shapes".
- **Files.** New `pages/Home.tsx`; changed `App.tsx`, `routes.tsx`, `AtlasShell.tsx`.

### QA round 1 fixes (2026-12-24)

Fixes for D-1 to D-7 in `3-qa.md`, checked on the preview build (port 4188) and the dev server (port 4189, sample dates) at 1280x900 and 390x844. Evidence in `.verify/evidence/qa-fixes/` (`checks.log`, `phone-sample.log`, screenshots).

- **D-1.** `dev/sampleDates.tsx` now maps each real date onto a sample date (May s1, Jun s2, Jul and Sep s3, Nov s4) for `until` as well as `since`, and drops a version that would end before it starts. Evals is one box at every sample date, with no duplicate-key error, and each change sentence agrees with the totals (s3 to s4: 18 to 20 parts, "Added 3 parts … removed 1 part").
- **D-2.** The home page sets its own title, "Xiong Zhi Lim | An atlas of shapes", since `useTitle` adds the name again.
- **D-3.** A space before the key's "New" or "Changed" mark, so it reads "19 Evals Changed".
- **D-4.** Not changed. The small map's link already has `aria-label="Open X on the map"`, and Chrome's accessibility tree names it that way. The long string in QA's log is the link's text content, which is `aria-hidden`.
- **D-5.** Ideas and plates are now separate items in the counted list, so "Added 4 parts, 3 links, 2 ideas and 5 plates."
- **D-6.** The home orbit labels get a rim of page colour (SVG `paint-order: stroke` with `stroke-background`), so the orbit lines stop short of the letters.
- **D-7.** The small map's boxes wrap their names instead of cutting them off.
- **Files.** `dev/sampleDates.tsx`, `history.ts`, `pages/Home.tsx`, `components/AtlasPlate.tsx`, `components/MiniMachine.tsx`.

## Courses redesign (2026-12-26)

Status of this section: pending. Built from `5-courses-review.md` and `6-courses-design.md` (both approved 2026-12-26), in the approved order 1, 5, 4, then 2 and 3. Branch `claude/project-thread-c5d0es`, not pushed. Commits: `75756df` (front door), `97c064d` (About), `2dfd9df` (no dead ends), `da0ab05`, `a587acd` and `6263a34` (one layout, module pages, copy).

### Design choices

- **One shell.** `/ai`, `/ai/*` and `/about` now render inside `AtlasShell`, so the header, footer and tokens match the Atlas. The cream `SiteShell` is left only for Digital Brain, the design page and Not found.
- **Yellow only.** The Workshop palette was mapped to Atlas tokens by role (text, surface, border, good, bad). No per-course accent (design open question 1 was answered "yellow" by the mockups). `tokens.css` gained the shadcn names the old pages use (`--muted`, `--secondary`, `--accent`, `--popover`, `--destructive`) and `--good` and `--bad` for weak and strong prompt pairs.
- **One course layout** (`components/CourseLayout.tsx`): breadcrumb Atlas / Courses / Course / page, then mono tabs with shared names. Context keeps its ten tabs (open question 3 on grouping is still open); Simulator is gone.
- **Overviews** share a hero (eyebrow "Course n of 3", heading, lede, a dated line, actions) and a "This course on the AI map" box with numbered chips. Modules and Context pages are numbered rows, like the map legend.
- **Module pages** use a 66ch reading column and a right rail with a reduced `MiniMachine`, the module's parts lit, each part's note and twin, and "Open X on the map". On phones the rail sits above the lesson (first in the DOM too, so focus order matches) and shows only the map box.
- **Figures.** The four missing Harness diagrams and two Context placeholders became Atlas line figures (loop ring, hook chain, phase bars, three agents, context layers, approaches by token efficiency), each with a key, a caption and a screen-reader description.
- **Banner** on the Prompt Engineering overview: the owner-approved line, with a "Why" disclosure (native `details`, keyboard and screen-reader friendly) giving the honest caveats and the three top sources from `docs/research/prompting-goals-vs-steps-2026.md`.
- **Taste references**, borrowed as ideas only, Atlas tokens kept: 84-24.org (long-form technical storytelling with line-art figures and mono labels: the redrawn figures and the "Lesson · 1 of 7" labels), convodesign101.xyz (how a practice evolved over time: the dated 2026 banner), Moontopia (labelled hotspot illustrations: the map rail with lit, labelled parts), and the bvp.com pricing course (an editorial curriculum page: numbered module rows on the overviews and the front door).

### Files

New: `client/src/sections/ai/courseMap.ts`, `courses.ts`, `components/CourseKit.tsx`, `components/CourseLayout.tsx`, `components/Overview.tsx`, `components/ModuleRail.tsx`, `harness-engineering/components/Figures.tsx`, `context-engineering/components/Figures.tsx`.
Rewritten: `AiLanding.tsx`, `client/src/pages/AboutMe.tsx`, the three course `pages/Home.tsx`, PE `pages/ModulePage.tsx`, HE `pages/ModuleDetail.tsx`.
Restyled and copy-edited: every other page and content file under `client/src/sections/ai/`, `client/src/App.tsx`, `client/src/atlas/AtlasShell` nav state, `client/src/lib/siteConfig.ts`, the Atlas `tokens.css` and `atlas.css`.
Deleted: the three course layouts, `layouts/SectionLayout.tsx`, `SimulatorPlaceholder.tsx`.
Added: `docs/research/prompting-goals-vs-steps-2026.md` (the banner's sources, committed at the coordinator's request).

### Where each approved change is met

| Change | Where |
|---|---|
| 1. Courses front door | `/ai`, `AiLanding.tsx`: three numbered cards with counts, chips to `/atlas/ai?part=`, coverage figure ending "No course covers Data yet, and Post-training only lightly." |
| 5. About in the Atlas look | `/about`, `AboutMe.tsx`; words verified unchanged by a word diff against the old file |
| 4. No dead ends | Figures above; `/simulator` redirects to Modules; both Levels pages routed at `/levels` and linked from level badges; nine "Story:" tips reframed as "A common pattern" with no invented numbers |
| 2. One overview layout | `CourseLayout.tsx`, `Overview.tsx`, the three `Home.tsx` |
| 3. Module page with its map place | `ModuleRail.tsx`, PE `ModulePage.tsx`, HE `ModuleDetail.tsx`; prev and next links; "Claims in this section last checked" under four PE sections |
| Shared vocabulary (review priority 4) | PE "Techniques" (tenet 2 named Chain-of-Thought, with the Thought Generation note), "Prompting levels" and "Harness levels", "Course" in place of "Mastery" |
| Clear-cut copy fixes | P1 to P8, P11, P12, P15 to P19, C1 to C5, C7, C11, C12, C16, C18, C20 to C22, H2, H3, H5, H8, H11, H12, X2 to X5, X7, X8 |
| Owner voice | No em dashes or ellipses left in course prose; the seven left are inside code samples |
| Keyboard, 390px, reduced motion | Tab order checked on a module page; tabs and the banner's Why open by keyboard; all 43 routes have no horizontal overflow at 390; `MotionConfig reducedMotion="user"` wraps the courses |

### Placeholders for the owner

- `[date to confirm]` on every "Facts last checked" and "Claims in this section last checked" line, and in Module 1's context-window paragraph. No dates were invented.
- `[who it is for: owner to confirm]` on each front-door card.
- `[time to confirm]` for the eight Prompt Engineering module durations (Harness keeps its real minutes).
- The redrawn figure captions are my reading of the old alt text and captions.

### Left out or not checked

- Context tab grouping (design question 3), map panels linking back to modules (question 6), and whether to hide the dated line until a date exists (question 7) are untouched.
- Digital Brain has no link from the Atlas header (design question 4); its page still uses the cream shell.
- Review items that needed a judgement call or a source were not changed, for example the Visualizer's model list and prices, Case Studies figures, and P20 and P21.
- The em dash pass was mechanical, then sampled and fixed by hand; an editor's read of all course text is still worth doing.
- Contrast of the small mono labels on the grid background was not measured. Checked only in Chrome, at 1280 and 390.
- The JS bundle is still one chunk over 500 kB (Vite warning, unchanged in kind).

## Bitter Lesson layer (2026-12-28)

Status of this section: pending. Built from the owner-approved design round in `.verify/evidence/bitter-lesson-mock/` (design note, sheet and the owner's version 2 map) with the owner's decisions of 2026-12-28. Branch `claude/project-thread-c5d0es`, not pushed, not deployed. Commits: `9e86b3a` (data), `c195337` (map drawing and link routing), `5a3ae74` (10x lens button and players view), `750f19e` (plate IX).

### Design choices

- **Box map stays the main view**, with a Dec 2026 snapshot, "The Bitter Lesson: build what lasts" (dated 2026-12-27, the v2 fact check). A new zone, **Outside the model**, holds The real world and The human. The band has a faint blue tint and a blue label on the plate, the flat map and the small map on plate pages.
- **10x test lens**, a fourth lens beside Plates, Projects and AI in the SDLC. The verdicts are their own dated records (`verdicts` in `map.ts`), not fields on parts, so turning the lens on does not mark eight parts as Changed. Yellow is enabling, coral is compensating, blue is outside the model, and unmarked present parts say "either way". Retrieval is split: a yellow and coral ring, and "indexing · chunking" in two colours. Before Dec the lens says "The 10x test joins the map in Dec 2026."
- **Colours from tokens.** `--fades` (reuses `--bad`) and `--outside` (#8DB3E2) in `design/tokens.css`, exposed as `text-fades`, `stroke-outside` and so on. No hex values in components.
- **Links can carry a label.** The five new links draw their words on the plate (acts · feedback, commands · observes, judges, inner loop · shallow RSI, outer loop · deep RSI) with a halo in the ground colour, and the part panel lists them after the link. A lit link that reaches outside the model is blue; the RSI loops are yellow.
- **Routing fix in `AtlasPlate.tsx` `route()`.** For zones two or more apart: if one figure sits under the other's ring and nothing in the zones between is in the way, the line drops straight between the two rings (harness to the real world, the human to the harness). Otherwise it rounds the margin on the source's side, just outside every figure it passes, each margin line in its own lane and turning in at its own distance from the target. Benchmarks to the model still goes left; task evals to post-training goes right. Band labels are drawn after the lines with a halo.
- **Part panels gain groups and an aside.** The real world lists the three feedback regimes. The harness lists the enabling half (what intelligence cannot supply) and the compensating half (doing cognition for the model), then the inner and outer loop line. Simpler than the mock's three glyphs for the regimes, which were left out.
- **Players view**, a third view button ("Players") beside Atlas plate and Flat map, hidden lenses while it is open. A hand-drawn figure: SVG line work drawn twice through two `feTurbulence` displacement filters, like a pen going over a line again, with the words kept sharp. Two compositions, wide and tall, so it reads at 390px. Fixed at Dec 2026 with no time slider; three buttons under it open The harness, The real world and The human on the map. No motion, so nothing to switch off for reduced motion.
- **Coral parts are real parts**: Choreographed flows and Hard-coded rules sit in the harness ring (figures 17 and 18). Runtime is now 19 and the evals 20 to 22, as the design note said.
- **Plate IX, "AI can absorb what leaves a trace ≈ A web of investors"**, AI · ORGANISATIONS, dated Dec 2026, linked to The human, Data and Post-training. Row c is only about what the record leaves out ("What the paper doesn't show / Who will act when trouble comes"); "If it's everyone's problem, it's no one's problem", the free-rider problem, is in the lesson line. No grandmother option.
- **New shape** "Only what leaves a trace can be learned" (`trace` in `shapes.ts`, glyph in `ShapeGlyph.tsx`: marks that reach a record, and one open mark that does not). Closeness is a small list in `shapes.ts` (`near`), and plate pages show it both ways under "Close to", so IX points to VIII and VIII to IX.
- **Credit.** The Bitter Lesson is credited to Sutton (2019) only. The enabling and compensating split, the 10x test and the shallow and deep RSI labels are called "my own framing" where they appear: the 10x lens caption on the plate and the flat map, the harness panel and the players caption. First person is a guess at the site's voice; the owner may prefer his name.

### Files

New: `client/src/atlas/components/Players.tsx`.
Changed: `client/src/atlas/types.ts`, `history.ts`, `useMapUrl.ts`, `shapes.ts`, `volumes/ai/map.ts`, `volumes/ai/index.ts`, `volumes/ai/plates.ts`, `dev/sampleDates.tsx`, `components/AtlasPlate.tsx`, `components/Machine.tsx`, `components/MiniMachine.tsx`, `components/PartPanel.tsx`, `components/ShapeGlyph.tsx`, `pages/MapPage.tsx`, `pages/PlatePage.tsx`, `client/src/design/tokens.css`.

### Where each criterion is met

| Criterion | Where |
|---|---|
| Owner decision 1: box map with the Dec snapshot, band, lens, loops, rewordings, panels, routing fix | `map.ts` (`dec`, `outside`, 4 parts, 3 rewordings, 5 links, `verdicts`), `AtlasPlate.tsx` (`route()`, tones, labels, band tint), `Machine.tsx` (`tally`, `tones`), `PartPanel.tsx` (groups, aside) |
| Owner decision 2: triangle as an optional hand-drawn second view, no slider | `Players.tsx`, view button in `MapPage.tsx`, `?view=players` |
| Owner decision 3: coral parts are real parts | `choreography` and `heuristics` in `map.ts` |
| Owner decision 4: plate IX, web of investors only, new shape close to VIII | `plates.ts` (`absorb-trace`), `shapes.ts`, `ShapeGlyph.tsx`, "Close to" in `PlatePage.tsx` |
| AC-02 (now 24 parts at Dec, four zones), no sideways scroll | `/atlas/ai` at every snapshot, 1280 and 390, scrollWidth equal to the viewport |
| AC-03 opening a part | Panels for The real world and The harness checked; the human, the world and the harness open from the players view |
| AC-04 each lens changes the highlight | 10x test lens on the plate and the flat map; `aria-pressed` on the button |
| AC-05, AC-06 plates and shapes | Plate IX opens from Specimens and the part panels; its shape names VIII under Close to; plate VIII still opens |
| AC-07 slider | Dec says "Since Nov 2026: Added 4 parts, 5 links and 1 plate; changed 3 parts." Nov shows 20 parts, 11 links, 8 plates; May, Jun, Jul and Sep counts unchanged from before |
| AC-08 links keep state | `view`, `lens`, `at` and `part` stay in the link; Escape closes a part opened from the players view |
| AC-10 sample dates | `dev/sampleDates.tsx` maps `dec` to s4 and dates the verdicts at s4; checked on the dev server with no console errors |
| AC-13 keyboard and console | View and lens buttons, strata arrow keys and the players view's buttons used by keyboard; 0 console errors on every page shot |

### Checked

In Chrome (playwright-core, vite preview on 4199): `/atlas/ai` at May, Jun, Jul, Sep, Nov and Dec, the 10x lens at Nov and Dec, the players view, the flat map, the part panels, plate IX and plate VIII, at 1280x900 and 390x844, plus `/` and `/atlas`. 0 console errors and no sideways scroll on all of them. Every commit type-checks on its own. Sheets: `.verify/evidence/bitter-lesson-build/build-sheet-1.png` (map) and `build-sheet-2.png` (phone and plates), each under 8000px tall.

### Left out or for the owner

- **Before Dec, the Dec parts are not hidden.** As with every part that joins later, The real world, The human, Choreographed flows and Hard-coded rules keep their place as dashed "not yet" outlines from May, and the Outside the model band shows from May too. They are not counted and their links are not drawn before Dec. Hiding them fully would change how the whole slider works, so I left it as is; it is a small change if the owner wants it.
- **Players view per snapshot** was not built. It would be simple: each point already maps to a part, so the figure could leave out the human and the world before Dec and grey parts that are not on the map yet. Noted as an option, not added.
- The three regime glyphs in the mock's real world panel, and the half-yellow, half-coral border on Retrieval's flat-map box, were left out. The ring on the plate is split.
- On the plate, the task evals ⇢ harness dashed line still shares 24px with the inner loop line just under the harness ring.
- The players view is a fixed drawing, so its words are not taken from the map data. A screen reader gets the figure caption; the drawing is labelled by it.
- The link labels, the zone note "who it works for, and where it acts", the part wording for the four new parts and the plate IX row and teaser wording are mine, from the owner's v2 map. The teaser and caption are guesses at tone.
- Not checked: Safari and Firefox, real phones, the contrast of the blue on the tinted band, and a screen reader pass.

## Small fixes (2027-01-01)

Status of this section: pending. The owner asked on 2027-01-01 for the low-severity notes from the courses QA (D3, D4) and the Bitter Lesson layer QA (D1 to D5) in `3-qa.md`. Branch `claude/project-thread-c5d0es`, not pushed, not deployed. Commits: `9976f7e` and `00edc10` (inline code), `040ce83` (figure caption), `574af88` (plate routing), `4ed63ee` (phone plate), `1bc97ec` (Players labels).

### Design choices

- **Plate lines between neighbouring zones get their own lane** (D1, D2). They used to turn on the dotted zone line; now they turn 14 units inside the lower zone. Model → inference runs just inside Run time, so it no longer stacks with the two lines under the build row. A line into a cell lands part way round the cell's ring on the source's side, so task evals ⇢ harness now meets the harness ring between the inner loop and the blue human line, with its own arrowhead. These are rules on how figures sit, not special cases for these links.
- **Margin lines** sit 8 units apart instead of 6, start 10 units below the target, and land 7 units off the target's middle on their own side (D1). So benchmarks ⇢ model no longer shares its last stretch with model → inference leaving the same figure.
- **The inner loop label stacks on two lines** ("inner loop" over "shallow RSI"), to the left of its line (D3). No single line of that label fits between the two blue lines at 11px, so the label moved rather than the line. Any labelled link between neighbouring zones stacks the same way, splitting at " · ".
- **Phone plate** (D4): below 640px, link labels are hidden and figure numbers are drawn at 24 units, about 10px at 390 (they were 6.7px). Link labels would need about 24 units to reach 10px and would collide, so they are left to the part panels, which list the same links. Zone names on the plate are still small at 390 (about 4.6px); they repeat as headings in the key.
- **Players view** (D5): "chunking tricks" is set on two lines beside its point (outside the harness ring on phones, where the ring gap is too narrow), and "inner loop · shallow RSI" sits above the inner loop's arc inside the inner ring, in both the wide and the tall drawing.
- **Six approaches figure** (courses D3): a caption and a screen-reader description built from the approaches data, like the other redrawn figures. The caption only describes what the figure shows: "Each numbered approach sits under its token efficiency, from low to high. Brute-force long context stands alone at the low end, and three approaches share the high end, where more of the window goes to what matters."
- **Inline code in the harness course** (courses D4): a small `WithCode` helper turns backtick spans into `<code>` (mono, faint ground) where course text is rendered: exercise scenario, steps and blocks, module prose and callouts, worked-trace turns, self-check questions and answers, coach's tips and resource annotations. No wording changed; the backticks in the data stay as the markup.

### Files

Changed: `client/src/atlas/components/AtlasPlate.tsx`, `client/src/atlas/components/Players.tsx`, `client/src/sections/ai/context-engineering/components/Figures.tsx`, `client/src/sections/ai/harness-engineering/components/Pieces.tsx`, `client/src/sections/ai/harness-engineering/pages/Exercises.tsx`, `pages/ModuleDetail.tsx`, `pages/Resources.tsx`.

### Where each fix is met

| Fix | Where | How it was checked |
|---|---|---|
| Bitter Lesson D1 | `route()` in `AtlasPlate.tsx` (neighbouring lane, margin gap and landing) | `/atlas/ai?view=plate&at=dec` at 1280: model → inference at y 108, benchmarks at y 80, outer loop at y 88, each on its own run |
| D2 | same, cell landing | task evals ⇢ harness turns at y 510 and lands on the harness ring at x 464.5, arrowhead clear of the inner loop (x 380) |
| D3 | same, stacked label | "inner loop / shallow RSI" ends at x 372; the blue line is at x 511.7 |
| D4 | `max-sm:hidden` on link labels, `max-sm:text-[24px]` on figure numbers | 390x844: figure numbers measured at 10.0px, 0 link labels shown |
| D5 | `innerLabel` and `chunking` in both Players layouts | 1280 and 390: label boxes measured clear of the rings and arrows, and read on the shots |
| Courses D3 | `ApproachesFigure` | caption and `role="img"` description present on `/ai/context-engineering` and `/approaches` at both widths |
| Courses D4 | `WithCode` | 0 raw backticks outside code on every harness route and all five exercises opened; 15, 12 and 1 inline code spans on Measuring, Exercises and Resources |

### Checked

In Chrome (playwright-core, vite preview on 127.0.0.1:4202): the plate at Dec, Nov and May, the Players view, the two context pages, every harness page, `/atlas/ai` and `/`, at 1280x900 and 390x844, before and after; Jun, Jul and Sep at 1280 after. 0 console errors and no sideways scroll on all of them. Earlier snapshots keep their parts, links and counts; their lines move only as described above (model → inference and the margin lines leave the zone lines). Before and after sheet: `.verify/evidence/small-fixes/fixes-sheet.png` (3768px tall); scripts and shots in the same folder.

### Left out or for the owner

- At 390 the Players view still has words crowded by lines outside this brief: "fixed flows" under the outer loop and the outer ring, "hard-coded rules" under the arrows, and "frozen weights" on the inner ring.
- The zone names on the phone plate stay small (about 4.6px).
- The Bitter Lesson QA note about the 10x caption showing before Dec was not in this brief.
- Not checked: Safari, Firefox, real phones, a screen reader pass.
