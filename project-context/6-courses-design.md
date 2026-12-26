# Courses and About in the Atlas look: design review

Status: approved (2026-12-26): all five, in the order 1, 5, 4, then 2 and 3. The bar is reader friendly, more visuals, insightful.

Agent: ui-ux-designer · Date: 2026-12-26 · Asked for by the owner on 2026-12-26 (bring the cream course pages and the About page into the Atlas look; show it as pictures before any code)
Gate: `project-context/2-build.md` is `approved (2026-12-24)`. Builds on `project-context/5-courses-review.md`, `approved (2026-12-26): all five priorities`. This file changes no code. Nothing in `client/` was edited and nothing was committed.

## The comparison sheet

![Comparison sheet](../.verify/evidence/courses-design/courses-sheet.png)

`.verify/evidence/courses-design/courses-sheet.png` (4124 x 6868, deviceScaleFactor 2). Each row puts the live build (left) next to the proposed design (right), on desktop at 1280x900 and on a phone at 390x844. Blue dashed boxes are review notes and are not part of the design. Text in [brackets] is a placeholder.

How the five approved priorities from the review show up:

| Review priority | Where it shows | Row |
|---|---|---|
| 1 Front door | The `/ai` page | 1 |
| 2 No first-person stories | The "A common pattern" tip in the Harness module | 4 |
| 3 Dated facts | One line per course on the front door and overview, plus a line under each lesson section that will go out of date | 1, 2, 3 |
| 4 One vocabulary | The same tab names on all three courses, "Chain-of-Thought" everywhere, the technique named in full, "Prompting level" and "Harness level" | 2, 3 |
| 5 No dead ends | The Levels page gets a route and the badge links to it, a previous and next link at the end of each module, the loop diagram redrawn, the Simulator taken out | 2, 3, 4 |
| Next item (module to Atlas part) | Map chips on the front door, overview and module rail | 1, 2, 3 |

## Cost overall

All five rows share one change: course pages and About use the Atlas header and footer (`AtlasShell`) instead of the cream `SiteShell` and `SectionLayout`. That is small on its own. The real cost is the colours. The course code has **about 440 hard-coded hex colours across 21 files** (about 7,300 lines of TSX), and About has 53. Adding the `.atlas` class remaps only the semantic Tailwind colours (`bg-background`, `text-primary`), not inline `style={{ color: "#C75B39" }}`, so each one has to be swapped by hand. This is the main reason row 2 is Large.

---

## 1. Courses front door (cost M)

**Problem seen.** "Courses" in the Atlas header goes to `/ai`, which redirects to the Prompt Engineering home ("Course 1 of 3"). The visitor drops from the dark Atlas into a cream site with a different header (AI Education, Digital Brain, About) and a different logo. The other two courses are only a row of tabs, and nothing leads back to the map. A first-time visitor does not see that three courses build on each other, or how they relate to the map they just left.

**Change.** A real `/ai` page in the Atlas shell:
- Title "Courses" and the review's X2 line as the lede.
- Three numbered course cards in order. Each has the review's X3, X4 or X5 one-line description, counts taken from the data, a "Facts last checked [date to add]" line, a start button, and chips for the map parts it covers. Each chip uses the map's own number and links to `/atlas/ai` with `part=<id>`.
- One figure, "Where the courses sit on the map": the 20 parts grouped by Build time, Run time and Evals, each with three small boxes (course 1, 2, 3) filled in when that course covers the part. It ends with the gap the review found: "No course covers Data yet, and Post-training only lightly."
- The breadcrumb becomes "Atlas / Courses / Context Engineering / Tenets" (X1).

**Evidence.** Before: `before/courses-root-desk.png`, `before/courses-root-phone.png`. After: `after/courses-desk-full.png`, `after/courses-phone-full.png`. Mockup: `mock/courses.html`.

**Build cost: M.** A new route at `/ai` (replacing the redirect), `AiLanding.tsx` rewritten in Atlas classes, and one small list mapping each module to its parts (the review's section 3). Rows 2 and 3 reuse that list. The coverage figure is plain HTML built from the list. No change to `map.ts`.

## 2. Course overview, one layout for all three (cost L)

**Problem seen.** Each course has its own hero, accent colour, icons and nav labels ("5 Core Tenets", "Mental Model", "Simulator", ten tabs on Context). "Tenets" means a different thing in each course. Nothing on the page is dated, and the L0 to L5 badges link to a page that is built but has no route.

**Change.** One overview layout, shown here for Prompt Engineering:
- Course tabs in Atlas mono type, with the same names wherever the courses share a concept (Overview, Techniques or Tenets, Modules, Exercises, Levels, Resources).
- The hero uses the review's X3 heading and P11 lede.
- One small dated line: "Facts last checked [date to add] · model names give way to plain sizes where possible" (P3).
- A box headed "This course on the AI map" with chips and an "Open the AI map" link.
- The five techniques in one row, with "Chain-of-Thought" in place of "Thought Generation" and the P9 sentence under it.
- Modules as numbered rows, like the map legend: title, subtitle, level, duration (a placeholder until the timed read in backlog #17), and map chips.
- A "What the prompting levels mean" link to a routed Levels page (P5, X7).

**Evidence.** Before: `before/pe-home-desk-full.png`, `before/pe-home-phone-full.png`. After: `after/course-desk-full.png`, `after/course-phone-full.png`. Mockup: `mock/course.html`.

**Build cost: L.** Most of it is the colour swap across the three courses' layouts and pages. Using one shared course layout component (tabs, hero, date line) keeps it from being three separate jobs. Context Engineering has no modules, so its overview would list its pages in the same numbered-row style. Routing the two existing proficiency pages is S once they are restyled.

## 3. Module page with its place on the map (cost M, after row 2)

**Problem seen.** The module hero is a large dark band with only a title. The "L2 → L3" badge explains nothing and links nowhere. The technique shows as an emoji chip, "CoT". Claims that will date ("10-40%", model behaviour) have no date. Nothing says where the module sits on the map.

**Change.**
- A reading column at about 66 characters, plus a right rail. On phones the rail moves above the lesson and shows only the map box.
- The rail's "On the AI map" box draws a small sketch of the map with the module's parts lit up (Module 4: 5 Inference, 3 Post-training), each with its note, and one "Open Inference on the map" link to `/atlas/ai?part=inference`. Below it, the technique named in full and the module's section list.
- The meta line reads "Module 4 of 8 · Prompting level L2 to L3 · [about 25 min]", and the level links to Levels.
- Under any section that will go out of date: "Claims in this section last checked [date to add]".
- The lesson text in the mockup is the review's suggested wording (P5, P19, P2).
- Previous and next module links at the end.

The Harness version (row 4) uses the same rail with The harness and The loop, and shows the loop's twin, "The org chart", in the Atlas italic.

**Evidence.** Before: `before/pe-module4-desk-full.png`, `before/pe-module4-phone-full.png`. After: `after/module-desk-full.png`, `after/module-phone-full.png`. Mockup: `mock/module.html`.

**Build cost: M**, on top of row 2's restyle. One rail component, fed by the module-to-part list from row 1. The mini map can be a reduced `MiniMachine` (already in `atlas/components`) or a static drawing. The Prompt Engineering module page and the Harness `ModuleDetail` both use it.

## 4. No dead ends (cost M, or S if the diagrams are removed)

**Problem seen.** Checked in the browser: the Harness Module 1 diagram `/manus-storage/loop_daea3969.png` loads with a natural width of 0. The visitor sees the broken-image icon and the alt text inside a framed "Diagram" box. Three more diagrams (`modules.ts:760, 1167, 1417`) point at the same missing folder; I did not open those three. "Simulator" is a tab and a hero button and opens "Coming Soon". The Context Mental Model page shows a large empty gradient box with a book icon (`before/ce-mental-desk.png`).

**Change.**
- Redraw the loop as an Atlas line figure from the diagram's own alt text: ten steps around a ring, with the model as the filled yellow ring, hooks as dashed rings, state as squares and the other harness steps as plain rings, plus a key. The caption is adapted from the current one with the colour words changed, and is marked as a placeholder.
- Draw the other three diagrams the same way, or remove them.
- Take Simulator out of the tabs and the hero until it exists. The hero button becomes "Browse the nine modules" (H6).
- Remove the empty placeholder boxes, or replace them with a figure.
- The mockup also shows priority 2: a first-person "Story:" tip reframed as "A common pattern" using the review's H1 wording.

**Evidence.** Before: `before/he-module1-diagram-desk.png`, `before/he-sim-desk.png`, `before/he-sim-phone-full.png`, `before/ce-mental-desk.png`. After: `after/he-module-desk-full.png`, `after/he-module-phone-full.png`. Mockup: `mock/he-module.html`.

**Build cost: M** for four small inline SVG figures in the Atlas line style. **S** if the four diagram blocks and three placeholder boxes are removed instead. The Simulator change and the story reframes are S.

## 5. About in the Atlas look (cost S)

**Problem seen.** The Atlas opens dark, but About is cream and terracotta with a different header and logo, so going to About feels like leaving the site. The page reads well; only its look is out of step.

**Change.** The copy stays word for word as it is today. The review's A1 to A8 flow edits are not applied, because the brief was to keep the copy. The design changes are:
- The Atlas header with About active, and the Atlas footer.
- A light Inter Tight heading with "Xiong Zhi" in the Atlas's yellow Fraunces italic, the same type the map uses for twins.
- A section index on desktop (01, 02, 03, Let's swap insights), hidden on phones.
- The central question set as a plate on the Atlas grid.
- The five held truths numbered like map parts.
- The highlighted span ("act, monitor, transact" and the rest) in the accent yellow.
- LinkedIn as the solid yellow button.

No facts are added.

**Evidence.** Before: `before/about-desk-full.png`, `before/about-phone-full.png`. After: `after/about-desk-full.png`, `after/about-phone-full.png`. Mockup: `mock/about.html`.

**Build cost: S.** One file. Its 53 inline colours become Atlas classes, and the route moves under `AtlasShell`.

---

## Suggested order

1, 5 and 4 first: they are small to medium, each one stands alone, and together they remove the "left the site" feeling at the two doors visitors use most. Then 2 and 3 together, because 3 depends on 2's layout.

## Sources

- `AGENTS.md`, `CLAUDE.md`, `project-context/5-courses-review.md` (including the owner's answers), `project-context/2-build.md` (gate).
- Tokens: `client/src/design/tokens.css` (`.atlas` block), `client/src/atlas/atlas.css`. Shell and nav: `client/src/atlas/AtlasShell.tsx`. Map parts, numbers and twins: `client/src/atlas/volumes/ai/map.ts` and the live `/atlas/ai` page. Map links: `client/src/atlas/useMapUrl.ts` (the `part` query).
- Courses: `client/src/sections/ai/routes.tsx`, `AiLanding.tsx`, `prompt-engineering/lib/courseData.ts`, `harness-engineering/content/modules.ts` (diagram alt text and caption, line 115), `layouts/SectionLayout.tsx`. About: `client/src/pages/AboutMe.tsx`.
- Before screenshots: production build served by `vite preview` on 127.0.0.1:4192, taken with playwright-core and Chrome at 1280x900 and 390x844, deviceScaleFactor 2. All are in `.verify/evidence/courses-design/before/` (a viewport shot and a full-page shot of each page, including Context home and Harness home).
- Colour counts: `grep -oE "#[0-9A-Fa-f]{6}"` over `client/src/sections/ai` (439 matches in 21 files) and `pages/AboutMe.tsx` (53).

## Assumptions

- All wording in the mockups comes from the review's suggestions (X1 to X5, P2, P5, P9, P11, P19, H1, H6) or from the current site. Anything else is marked as a placeholder: dates, durations, audience lines and the adapted diagram caption. No em dashes or ellipses appear in the mockups or in this file.
- "Techniques" as the course 1 tab name follows P10, which the owner has not decided yet. The mockup shows it only to make the shared-names point.
- Map chips use the review's module-to-part suggestions, which are suggestions, not data. Course-level chip lists are the union of each course's module suggestions.
- The redrawn loop is my reading of the alt text. The original image was never seen, so its layout may have differed.
- Cost labels are guesses: S is under a day, M one to three days, L more. They assume one shared course layout and that course content is not rewritten.
- The mockups are static. Hover, focus and the sticky section index on About were not built or checked.

## Open questions

1. **Cream accents.** Keep any of the Workshop palette (terracotta, sage) inside the courses, for example a per-course accent, or go to the Atlas's single yellow everywhere? The mockups use yellow only.
2. **One layout for all three courses?** The mockups assume yes. Context Engineering has pages, not modules, so its overview would list pages in the same numbered style. Is that acceptable, or should Context keep its own structure?
3. **Shared tab names.** Course 1 "Techniques" against courses 2 and 3 "Tenets" (P10), and whether Context's ten tabs can be cut to about six by grouping (for example Selector, Visualizer and Recipes under "Tools").
4. **Digital Brain.** The cream header links to `/digital-brain`, and the Atlas header does not. If courses and About move to the Atlas header, where does Digital Brain go: the Atlas nav, the footer, or nowhere for now?
5. **Diagrams.** Redraw the four Harness diagrams as Atlas figures (M) or remove them (S)? If redrawn, is the ten-step loop above right?
6. **Map links back.** Should Atlas part panels link to the modules that cover them? That is a change to `map.ts` (D-030) and is not shown here.
7. **Dates.** The "facts last checked" lines need the owner's dates (review question 7). Until then they show placeholders. Should the line be hidden until a date exists?
8. **About index.** Keep the desktop section index, or keep About as one plain column like the Atlas home?

## What I could not check

- The three other Harness diagrams (`modules.ts:760, 1167, 1417`) were not opened. They point at the same missing folder, so they are probably broken too (a guess).
- The other two Context placeholder boxes (`Approaches.tsx:42`, `Sources.tsx:48`) were not opened; only Mental Model was.
- Contrast was not measured. The colour pairs are the Atlas's own tokens, which QA checked in phase 3, but the new small mono labels on the grid background were not measured.
- The mockups were checked only in Chrome, at the two sizes.
