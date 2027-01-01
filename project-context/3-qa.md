# Phase 3: Atlas QA, AI volume

Status: approved (2026-12-24)
Agent: qa · Date: 2026-12-24 · Commit `f8773e0` on `claude/project-thread-c5d0es`, clean tree (only the untracked `.playwright-mcp/`, which the site doesn't serve)

## Gate

- `2-build.md` reads `Status: approved (2026-12-24)`.
- `2a-sad.md` reads `Status: approved (2026-12-24)`.
- `2b-design.md` reads `Status: approved in part (2026-12-23)`. The approved part is safer changes 1 to 5 and bold A, B and C, and that matches everything built. The main session confirmed this part covers the build, so QA ran. Nothing that was proposed and not approved got checked.

## How it was checked

- The production build ran under `vite preview` on 127.0.0.1:4186. The dev server ran on 127.0.0.1:4187 for AC-09 and AC-10 only. I stopped both by pid afterwards.
- Headless Google Chrome was driven by playwright-core at 1280x900 and at 390x844 (touch, mobile). Every step clicks or presses keys the way a visitor would. Page state was only read, never set.
- Evidence lives in `.verify/evidence/qa/`. The main logs are `main-desktop.log`, `main-phone.log`, `phone-sheet.log`, `courses.log`, `sample-dates.log`, `sample-s4-changes.log`, `dev-checks.log`, `prod-sample-route.log`, `placeholders.log`, `dist-greps.log` and `build.log`, plus screenshots named `desktop-*`, `phone-*` and `sample-*`.
- `npm run build` (`tsc --noEmit && vite build`) exits 0. Its only warning is the existing one about chunks over 500 kB. See `build.log`.

## Acceptance criteria

| ID | Result | Evidence |
|---|---|---|
| AC-01 | Pass | `/atlas` lists Vol. I AI as the only link, and it opens `/atlas/ai`. Payments, Ads and Life are plain text marked "Not yet open". Typing `/atlas/payments`, `/ads` or `/life` shows "Nothing is drawn here yet." with a way back. The home page at `/` (bold C) opens the map through "Open Vol. I · AI", and Back returns to `/`. Desktop and phone. `main-*.log`, `desktop-index.png`, `phone-index.png`, `*-payments-typed.png`, `*-home.png` |
| AC-02 | Pass | 20 parts, which is the PRD's 17 plus the three from the content update: 4 Build time, 13 Run time, 3 Evals. The plate view shows them as figures and in the key, and the flat view as boxes. There is no sideways scroll at 1280 or 390 on any Atlas page opened. `main-*.log` (`hscroll 0`), `desktop-map-plate.png`, `desktop-map-flat.png`, `phone-map-default.png` |
| AC-03 | Pass | On desktop, all 20 parts open from the key with what it is, considerations, and plates or ideas. Escape closes the panel and focus goes back to the key entry. On the phone, all 20 sheets open at Nov, Jun and May with no section overlapping the next. The sheet takes the lower part of the screen and scrolls, and Close or Escape returns to the map. `main-desktop.log`, `phone-sheet.log`, `desktop-part-7.png`, `phone-sheet-memory-nov.png`, `phone-plate-view-sheet.png` |
| AC-04 | Pass | Plates lights 8 figures. Projects and AI in the SDLC light none and say "The … lens has no entries yet." The pressed lens is filled yellow and `aria-pressed`, and the lens goes into the link. On the dev server, the sample project and practice light 2 and 4 boxes. `main-*.log`, `desktop-lens-*.png`, `sample-dates.log` |
| AC-05 | Pass | All 8 drawn plates open from the specimen sheet on desktop and phone. Each shows both halves (Fig. A and Fig. B with fields a to c), links to its parts ("Open X on the map →" and the small map), and returns with Back. Plate I's map link opens `/atlas/ai?part=context-window` with the panel open. `main-*.log`, `desktop-plate-*.png`, `phone-plate-minimap.png`, `desktop-plate-to-map.png` |
| AC-06 | Pass | Every plate names its shape ("Its shape"). Plates that share a shape link each other under "Same shape as" (I and III, II and IV, V and VI), and I followed I to III and back. Plates VII and VIII have shapes of their own and no false link. Ideas show as "Idea · not drawn yet" in panels and aren't links. `/atlas/ai/plates/idea-the-harness` typed by hand says "Nothing is drawn here yet." `main-desktop.log` |
| AC-07 | Pass | All five dates were tried in the plate view by click on both widths, and by keyboard (Arrow keys, Home and End all move, and focus stays on the checked layer). On desktop all five were also tried in the flat view by month button and by slider keys. At every date the figure or box count, the drawn lines and the specimen count match the totals: May 10/6/1, Jun 14/9/6, Jul 20/11/6, Sep 20/11/8, Nov 20/11/8. Each change sentence matches the change in the totals (May to Jun: +4 parts, +3 links, +2 ideas, +5 plates), and rewording is marked "Changed". Real data never removes anything, and the sample view that should show removals is broken (D-1), so removal was seen only there. `main-*.log`, `desktop-strata-*.png`, `desktop-flat-month-*.png` |
| AC-08 | Pass | A reload keeps `at`, `view`, `lens` and `part`. Back undoes a date change, a view toggle and a plate visit. One drag across the strata on desktop is undone by a single Back. Checked on the production map and on sample dates, at both widths. `main-*.log`, `sample-dates.log` |
| AC-09 | Not tested (in part) | AI now has the owner's five dates (D-030), so no undated volume exists and "The history is still to come" can't be seen on screen. The clauses that can be checked pass: the Projects and SDLC lenses say they have no entries yet, and no sample project, fixture or sample date appears on the production map or in `dist`. `main-*.log`, `dist-greps.log` |
| AC-10 | Fail | It is labelled "Sample dates. Test data…" on screen at both widths, and it's absent from production: `/atlas/sample-dates` in the build says "Nothing is drawn here yet.", and `dist` contains no sample text. But the view's data is wrong (D-1): three "Evals" boxes, React duplicate-key console errors, and at s4 the sentence says "Added 5 parts … removed 1 part" while the totals go from 20 to 22. So it can't be used to check AC-07's removal case. `sample-dates.log`, `sample-s4-changes.log`, `sample-s4-evals-zone.png`, `dev-checks.log`, `prod-sample-route.log` |
| AC-11 | Pass | `/`, `/atlas`, the map and the plate pages are dark from edge to edge (body `rgb(14,15,13)`) with no cream frame, and they show "Xiong Zhi Lim". The other pages keep their cream `rgb(245,240,232)`. Neither `dist` nor `client/src` contains "Sean Lim", and the titles and meta tags say Xiong Zhi Lim. `/` is now the Atlas, which the scope update allows. `main-*.log`, `dist-greps.log`, `prod-sample-route.log` |
| AC-12 | Pass | The three courses read "Course 1 of 3", "Course 2 of 3" and "Course 3 of 3", with no "Volume" or "Vol." left. Their sub-pages (tenets, mental model) open. `/ai` redirects to the first course. `/about`, `/digital-brain`, `/design` and an unknown address all load with their old look and no console errors. `courses.log`, `main-*.log`, `*-page_*.png` |
| AC-13 | Pass | Tab moves through the header, the view and lens buttons, the key, the strata and the specimens, with a 2px solid focus ring. The strata work by Arrow keys, Home and End, and Escape returns focus. No console error or failed request appeared on any production page, at either width, nor on the dev AI map at all five dates and both views. The sample-dates page does log errors (D-1, counted under AC-10). There are two small label problems (D-3, D-4). `main-*.log` (tab stops, `CONSOLE/HTTP ERRORS: 0`), `dev-checks.log` |

Redesign items from `2-build.md`, checked as a visitor:

| Item | Result | Evidence |
|---|---|---|
| Home page at `/` (orbit, one thread, menu and footer) | Pass, with D-2 | `desktop-home.png`, `phone-home.png` |
| Atlas plate view and the `?view=flat` toggle (plate by default on desktop, flat on phone) | Pass | `main-*.log` |
| Strata at every date, by click, keyboard and desktop drag | Pass. The phone drag wasn't tested because the script can't send a touch drag; taps work. | `main-*.log` |
| Specimen sheet, its counts by date, and "See all plates" landing on it | Pass | `desktop-specimens.png`, `main-*.log` |
| Small map on plate pages, its sentence and its link | Pass, with D-4 | `phone-plate-minimap.png` |
| Phone sheet at 390x844, phone line words, and lines only for the open part (0 lines with nothing open, 3 with Inference open) | Pass | `phone-sheet.log`, `phone-flat-inference-open.png` |

## Defects

**Critical:** none.

**Major**
- **D-1. The sample-dates fixture triples Evals.** This is dev only and visitors never see it. `dev/sampleDates.tsx` sets `until: undefined` on every copy of a part, so the three versions of `evals` from the content update all stay live. The result is three "Evals" boxes from s3 on, React "two children with the same key `evals`" errors on every sample-dates load, totals counting Evals three times, and an s4 change list of "+ Parts: Retrieval; Model benchmarks; Evals; Evals; Task-specific evals". The sentence and the totals then disagree ("Added 5 … removed 1", while parts go from 20 to 22). This fails AC-10 and blocks the removal check in AC-07. Evidence: `sample-s4-changes.log`, `sample-s4-evals-zone.png`, `sample-dates.log`.

**Minor**
- **D-2. The home page title repeats the name:** "Xiong Zhi Lim | An atlas of shapes | Xiong Zhi Lim". The build doc says it should be "Xiong Zhi Lim | An atlas of shapes". Evidence: `main-desktop.log`, `placeholders.log`.
- **D-3. The key's "Changed" mark runs into the name:** the button is announced as "19 EvalsChanged", with no space or separator. Evidence: the ARIA snapshot in `main-desktop.log`.
- **D-4. The small map on plate pages is one link whose name is all 20 parts** ("BUILD TIME Data Pre-training … Task-specific evals"). A screen reader hears the whole list. The "Open X on the map →" link beside it is fine. Evidence: `main-desktop.log`, links for each plate.
- **D-5. The change sentence uses "and" twice:** "Added 4 parts, 3 links and 2 ideas and 5 plates." (Jun), and in sample data "… 8 ideas and 1 plate and 1 practice". Evidence: `main-desktop.log`, `sample-dates.log`.

**Cosmetic**
- **D-6.** At 390px on the home page, the "Payments" and "20 parts · 8 plates" labels sit across the orbit lines. They're still readable. Evidence: `phone-home.png`.
- **D-7.** At 390px on the small map, "Model benc…" and "Task-specifi…" are cut off with an ellipsis. Evidence: `phone-plate-minimap.png`.

## Verdict

**FAIL** for commit `f8773e0`.

AC-10 fails because of D-1. That defect lives only in the dev-only sample-dates fixture, and everything a visitor sees passes: AC-01 to AC-08 and AC-11 to AC-13, at both widths. AC-09 is not tested in part, because no undated volume is left to look at. Under the gate rules, work goes back to `designer-frontend` for D-1, ideally with D-2 to D-5, and then QA runs again. Once D-1 is fixed and the sample view's counts and sentence agree, the expected result is PASS+NOTES, provided the owner accepts AC-09 as superseded by the real dates.

## Round 2 (commit 78b5c5f)

Agent: qa · Date: 2026-12-24 · Commit `78b5c5f` on `claude/project-thread-c5d0es`, clean tree (only the untracked `.playwright-mcp/`). Gates are unchanged from round 1: `2-build.md` and `2a-sad.md` approved (2026-12-24), `2b-design.md` approved in part, and that part covers everything built. I read the "QA round 1 fixes" section of `2-build.md`.

**How it was checked.** `npm run build` exits 0, and its only warning is the existing one about chunks over 500 kB (`build.log`). The build ran under `vite preview` on 127.0.0.1:4190 and the dev server on 127.0.0.1:4191, both in the background, and I stopped both by pid afterwards. Headless Google Chrome was driven by playwright-core at 1280x900 and 390x844 (touch, mobile), by clicks and keys only. Evidence is in `.verify/evidence/qa2/`.

### Defects from round 1

| ID | Result | Evidence |
|---|---|---|
| D-1 | Closed | On the dev sample-dates view, there's one Evals box and one Evals key entry at every date in both views, with no duplicate `data-part` and no console errors at either width (round 1 had React duplicate-key errors on every load). The s3 to s4 sentence reads "Added 3 parts, 2 links, 1 idea and 2 plates; changed 1 part; removed 1 part and 1 link." That matches the totals (18 to 20 parts, 10 to 11 links, 6 to 8 plates, 13 to 14 ideas) and the full list ("− Parts: Removed part (test fixture)", "− Links: Evals ⇢ The harness"). `sample-dates.log`, `sample-changes.log`, `flat-counts.log`, `sample-1280-flat-dec.png`, `sample-*-Dec-changes.png` |
| D-2 | Closed | The tab on `/` reads "Xiong Zhi Lim \| An atlas of shapes" when the page is opened and again after Back from the map, at both widths. The map's title, "AI map \| Atlas \| Xiong Zhi Lim", is unchanged. `defects.log` |
| D-3 | Closed | In Chrome's accessibility tree, the key button is "19 Evals Changed". `defects.log` |
| D-4 | Closed, not a defect | The developer's claim holds. On the plate pages for Plate I and Plate II, Chrome's accessibility tree names the small map's link "Open Context window on the map" and "Open Memory on the map", and the long part list isn't in its name. Round 1 read the link's text content and not its accessible name, so that finding was QA's mistake. Note: the small map's link and the text link beside it ("Open Context window on the map →") go to the same place, so a screen reader hears nearly the same link twice. That's acceptable, and I'm not raising it as a defect. `defects.log` |
| D-5 | Closed | Jun reads "Since May 2026: Added 4 parts, 3 links, 2 ideas and 5 plates." in both views and at both widths. The sample view at s3 reads "Added 9 parts, 6 links, 8 ideas, 1 plate and 1 practice". There's no doubled "and" anywhere. `defects.log`, `smoke-*.log`, `sample-changes.log` |
| D-6 | Closed | At 390, the orbit labels on `/` have a rim of page colour (`paint-order: stroke`, 8px, `rgb(14,15,13)`), and the orbit lines stop short of "Payments" and "20 parts · 8 plates". `phone-home.png`, `defects.log` |
| D-7 | Closed | At 390, the small map shows "Model benchmarks" and "Task-specific evals" in full on two lines. No span in it overflows, and nothing scrolls sideways. `phone-plate-minimap.png`, `defects.log` |

### AC-07 and AC-10 on the dev sample-dates view

| ID | Result | Evidence |
|---|---|---|
| AC-07 | Pass | Every sample date (s1 to s4) was tried by clicking month buttons in the flat view and strata in the plate view, at both widths, and the strata were also tried with Home, ArrowDown and End. At every date the boxes or figures on the map, the drawn lines (flat view on desktop, and the plate view) and the specimen count match the totals: s1 4/2/2, s2 9/4/4, s3 18/10/6, s4 20/11/8. On the phone the flat view draws lines only for the open part, as in round 1. Removal is now visible: the fixture part is on the map at s2 and s3 and gone at s4, and the sentence and the list say so. Each sentence's arithmetic matches the change in totals between dates. The real AI map was re-run at all five dates in both views and still matches round 1's totals. My first flat-view count was wrong (it counted container parts as absent, and specimen paths as lines), and the `FAIL` lines in `sample-dates.log` come from that. The corrected count is `flat-counts.log`, where every date passes. `flat-counts.log`, `sample-dates.log` (plate view), `smoke-*.log` |
| AC-10 | Pass | "Sample dates. Test data for checking the slider, not a real history." is shown at the top at both widths. The data is now right (D-1), and no console errors appeared. The lenses at s3 light 2 boxes for Projects and 2 for AI in the SDLC. I didn't re-check that it's absent from production, because nothing in the fix touches routing or the build. Round 1 found it absent. `sample-dates.log`, `sample-desktop-top.png`, `sample-phone-top.png` |

### Regression smoke (preview build, 1280x900 and 390x844)

The changes were small and I found no regressions. `smoke-desktop.log`, `smoke-phone.log`.

- **Home `/`:** dark page, no sideways scroll. "See all plates" goes to `/atlas/ai#by-shape`, and Back returns to `/`. "Open Vol. I · AI" opens the map.
- **Map, plate view:** the default view on desktop, and also on the phone through the toggle. The counts at all five dates are listed under AC-07. Opening key entry 14 sets `part=memory` and shows the panel, and Escape closes it.
- **Map, flat view:** the default on the phone. There are 20 boxes and no sideways scroll. Opening a box sets `part`, and Back undoes the box and then the view toggle.
- **Plate page:** Plate I opens from its specimen. "Same shape as" goes to Plate III, and Back returns. "Open Context window on the map →" opens `/atlas/ai?part=context-window` with the panel showing, and Back returns to the plate and then to the map.
- **Course page:** `/ai/prompt-engineering` keeps its cream `rgb(245,240,232)` and "Course 1 of 3". A link inside the course opens (desktop: the course home, phone: module 1, "Foundations"), and Back returns.
- **Console and HTTP errors:** 0 on every page, at both widths, on preview and on the dev sample view.

### Defects, round 2

None open. Critical none, major none, minor none, cosmetic none.

### Not tested in round 2

- AC-01 to AC-06, AC-08, AC-09 and AC-11 to AC-13 were not re-run in full. They stand on round 1, apart from the smoke paths above, which cover parts of AC-01, AC-03, AC-05, AC-08 and AC-12.
- AC-09 is still not tested in part, for the reason given in round 1.
- The phone drag on the strata wasn't tested, as in round 1.
- I didn't re-check that the sample view is absent from the production build.
- The other existing pages (`/about`, `/digital-brain`, `/design`) weren't reopened. Only one course page was.

### Verdict, round 2

**PASS+NOTES** for commit `78b5c5f`.

D-1 to D-7 are closed. D-4 turned out to be a QA error and not a defect. AC-07 and AC-10 pass on the dev sample-dates view, and the smoke run found no regressions and no console errors. The notes:
1. AC-09 is still not tested in part. The owner should decide whether it's superseded by the real dates (round 1, open question 1).
2. The coverage limits are listed under "Not tested in round 2".
3. The placeholder table below was written at `f8773e0`. Its last row's note about the repeated name no longer applies, because D-2 is fixed.

## Placeholder wording to rewrite

Every placeholder string listed in `2-build.md`, with where it appears on screen at `f8773e0`. "Seen" means the production build showed it visibly (`placeholders.log`).

| String | Page | Where on screen | Seen |
|---|---|---|---|
| "Lines show only for the part you open." | `/atlas/ai`, flat map, under 768px | Just above the map's first zone | Yes, at 390. Hidden on desktop, by design |
| "All N changes" (for example "All 14 changes") | `/atlas/ai?view=flat` | The fold under the change sentence in the slider strip, when a date has more than one change | Yes, at Jun and Jul. Not at Nov (one change), and not in the plate view's strata |
| "Since Sep 2026: Evals reworded." (pattern "Since {date}: …") | `/atlas/ai`, both views | The change sentence under the strata, or in the slider strip | Yes |
| "Nothing changed since May 2026." | `/atlas/ai` | The change sentence | No. No date in the real data has zero changes |
| "The first date on the map. Nothing comes before it to compare with." (not in the build doc's list, but the same kind) | `/atlas/ai?at=may` | The change sentence | Yes |
| "+2 more plates" | `/atlas/ai`, flat map | Inside the Memory box, under "≈ Sleep" | Yes |
| "≈ Sleep, +2" | `/atlas/ai`, plate view | Key entry 14, Memory | Yes |
| "→ feeds Context window", "fed by", "exchanges with", "tests", "tested by" | `/atlas/ai`, flat map, under 768px | Inside the open part's box, under its note | Yes, all five verbs (`phone-sheet.log`) |
| "Memory sits in the harness, under Run time." | `/atlas/ai/plates/memory-sleep` and other plates | Under the small map ("Where it sits on the map") | Yes |
| "Memory is not on the map at this date." | `/atlas/ai/plates/memory-sleep?at=may` | Under the small map | Yes |
| "Open Memory on the map →" | Plate pages | The link under the small map's sentence | Yes |
| "Atlas plate", "Flat map" | `/atlas/ai` | The view buttons under the heading | Yes |
| "Fig. 1 to 20 · the machine" | `/atlas/ai`, plate view | The frame's top-left label | Yes |
| "As of Nov 2026" | `/atlas/ai`, plate view | The frame's top-right label | Yes |
| "Strata · how it grew" | `/atlas/ai`, plate view | The heading over the strata column | Yes |
| "Fig. 1 to 20. Yellow figures carry a drawn plate, and the key names each twin." | `/atlas/ai`, plate view, Plates lens | The caption at the bottom-left of the frame | Yes |
| "Yellow figures are used by at least one project." | Plate view, Projects lens | The same caption spot | Yes |
| "Yellow figures appear in at least one use of AI in the software life cycle." | Plate view, SDLC lens | The same caption spot | Yes |
| "→ feeds · ⇄ back and forth · ⇢ dashed, an eval tests it" | `/atlas/ai`, plate view | The legend at the bottom-right of the frame | Yes |
| "Specimens: the plates by shape" | `/atlas/ai`, both views | The specimen sheet's title, top-left | Yes |
| "Specimens. Eight plates, five shapes. Where a shape appears twice, two fields share it." | `/atlas/ai` (Sep, Nov) | The caption under the specimen sheet | Yes. At Jun and Jul it reads "Six plates, four shapes." |
| "No two plates share a shape yet." | `/atlas/ai?at=may` | The end of the specimen caption | Yes |
| "No shape yet" | `/atlas/ai` | A group heading on the specimen sheet | No. Every drawn plate has a shape |
| "AI is drawn first, and the dotted threads show where it already reaches into the others." | `/` | The end of the paragraph under the headline | Yes |
| "Open Vol. I · AI" | `/` | The yellow button | Yes |
| "See all plates" | `/` | The outlined button | Yes |
| "5 shapes" | `/` | The orbit drawing's centre | Yes |
| "4 volumes, 1 open. A dotted thread means a plate in one volume already names another field." | `/` | The caption under the orbit drawing | Yes |
| "4 volumes, 1 open" | Every Atlas page | The footer, after "Atlas" | Yes |
| "prompting, context and harness engineering" | Every Atlas page | The footer, after "Courses" | Yes |
| "Xiong Zhi Lim" (footer note) | Every Atlas page | The footer, after "About" | Yes |
| "Atlas", "Courses", "About" | Every Atlas page | The header menu, top-right (on the phone, a second row) | Yes |
| "Xiong Zhi Lim \| An atlas of shapes" | `/` | The browser tab title, which reads "… \| Xiong Zhi Lim" on the end (D-2) | Yes, with the repeat |

## Sources

`AGENTS.md`, `CLAUDE.md`, `project-context/1-prd.md` (AC-01 to AC-13 and the scope update), `project-context/2-build.md` (including the "Redesign (2026-12-23)" section), the status lines of `2a-sad.md` and `2b-design.md`, `.claude/skills/verify-learning-about-ai/SKILL.md`, a read of the Atlas source to find routes and the DOM I could observe, and the browser runs and logs in `.verify/evidence/qa/`.

## Assumptions

- The phrase "approved in part" in `2b-design.md` meets the gate, because the main session confirmed it covers everything built.
- The PRD's "17 parts" now reads as 20, following the approved content update.
- On the plate view, a figure counts as present when its circle has no dash. In the flat view, a box counts as present when it isn't dashed. Lines are the paths drawn in the map's SVG. This is how a visitor tells them apart on screen.
- `scripts/site` wasn't used. Playwright-core was driven directly with the same Chrome, as the task allowed.

## Open questions

1. Should AC-09 be marked superseded, now that real dates have arrived? If not, it needs an undated test view.
2. Should the plate view's strata also offer the "All N changes" fold that the flat view has?

## Courses redesign QA (2026-12-26)

Agent: qa · Date: 2026-12-26 · Commit `2206ab7` on `claude/project-thread-c5d0es`, clean tree (only the untracked `.playwright-mcp/`). Checks the "Courses redesign (2026-12-26)" section of `2-build.md`, built from `6-courses-design.md` (approved 2026-12-26), plus the two later commits `9581a8e` (About hidden) and `2206ab7` (placeholders hidden). The coordinator passed on the owner's request for this QA on 2026-12-26 and asked that the courses build be treated as approved for QA. That section of `2-build.md` still says "pending".

### How it was checked

`npm run build` passed (one existing warning: `CanvasScene` is 892 kB, over Vite's 500 kB chunk limit). I served `dist/` with `vite preview` on 127.0.0.1:4196 and drove headless Google Chrome through `playwright-core`, at 1280x900 and 390x844. I stopped the server by its pid afterwards. Evidence is in `.verify/evidence/courses-qa/`: one screenshot per route and viewport (`<width>_<route>.png`), the per-route results in `sweep.json`, figure crops in `fig-*.png`, banner shots in `banner-*.png` and focus shots in `focus-*.png`.

### Results

| Check | Result | Evidence |
|---|---|---|
| `npm run build` | Pass | Build output, 2.6 s |
| 46 routes x 2 viewports: `/`, `/atlas/ai`, `/atlas/ai/plates/context-window`, `/ai`, the PE overview, Techniques, Modules, Exercises, Levels, Resources and Modules 1 to 8, the HE overview, Mental model, Tenets, Modules, Exercises, Levels, Resources and all 9 modules, the CE overview and its 9 pages, `/ai/harness-engineering/simulator` and `/about` | Pass. All 92 loads had 0 console errors, no responses of 400 or above, no sideways scroll (scrollWidth equals clientWidth), a visible h1 and no Not Found page | `sweep.json`, `1280_*.png`, `390_*.png` |
| `/simulator` redirect | Pass. It lands on `/ai/harness-engineering/modules` | `sweep.json` |
| No link to `/about`, and `/about` lands on `/` | Pass. There are 0 `/about` hrefs on any route, and `/about` ends at `/` at both widths | `sweep.json` |
| No "[", "to confirm", "Placeholder", em dash or ellipsis in visible course copy, outside code blocks | Pass, with notes. There are no placeholders, no "last checked" lines and no em dashes. The "[" hits are deliberate template slots (`[ROLE]`, `[text]`) and the numbered source list on CE Resources. "to confirm" appears only inside "confirmation mode" on HE Resources. One "…" sits in an inline code sample written in visible backticks (D4) | `sweep.json` |
| PE banner text matches exactly | Pass. 1 exact match at both widths | `banner-1280-why-open.png`, `banner-390-why-open.png` |
| "Why" opens by keyboard | Pass. Tab reaches the summary, a 2px yellow outline shows, Enter opens it and Enter again closes it | `banner-*-focused.png` |
| The banner's three outbound links | Pass. The Anthropic prompting best practices, OpenAI reasoning best practices and arXiv 2506.07142 links each match the source note and return HTTP 200. They open in a new tab with `rel=noreferrer` | Script output |
| Redrawn figures render | Pass. The HE overview loop, plus the loop, hooks, phase and three-agent figures, and the CE layers and approaches figures, all show at both widths with no overflow. HE figures carry `role="img"` and an aria-label. The CE figures are real text | `fig-*.png` |
| Focus visible on the course tabs and the module map rail | Pass. Every tab and the rail's "Open X on the map" link draw a visible yellow outline. Enter on a tab navigates. On phones the rail comes before the lesson in tab order | `focus-tab-*-pe-module3.png`, `focus-rail-*.png` |
| Reduced motion | Pass. With `prefers-reduced-motion: reduce`, the CE Mental model entrance has no transform and only fades its opacity. Without it, the page slides 18px. | Script output |
| Visitor path with Back (390) | Pass. I went from the header link Courses, to Start the course, to Start with Module 1, to Module 2, to the "Open Prompts on the map" link (`/atlas/ai?part=prompts`). Back then returned through Module 2, Module 1 and the overview, with no errors | Script output |
| Copy read for em dash breakage | Fail (D1, D2) | See defects |

### Defects

1. **D1, Medium, copy: the em dash script left comma splices and broken clauses.** The script turned a single em dash into ", " where it joined two clauses, so sentences now run on or read wrong. To reproduce, open the route and find the text:
   - `/ai/harness-engineering/modules/long-running-tasks`: "a structured progress file (always JSON, never markdown, markdown gets accidentally rewritten by helpful agents)". The meaning is garbled.
   - `/ai/harness-engineering/modules/memory-context-management`: "context anxiety scales with utilization, not absolute size, a model at 80% of 1M behaves like one at 80% of 200k". The original line had an em dash before "a model" (I checked it against `2beb139`).
   - `/ai/harness-engineering/modules/the-agent-file`: "If the failure was structural, the harness let it happen, it ratchets into a hook instead."
   - `/ai/harness-engineering/modules/production-readiness`: "Three sources of truth, if any disagree, you have a bug in the harness".
   - `/ai/prompt-engineering/modules/1`: "Note: this is a hard cutoff, the model will stop mid-sentence".
   - `/ai/prompt-engineering/modules/4`: "Zero-Shot CoT is your default, try it first."
   - `/ai/prompt-engineering/modules/8`: "the best pitches aren't built by writing slides, they're built by finding the right narrative arc first".

   Against the pre-build tree, about 100 em dashes became ", ". Most are fine ("— and" became ", and"). The seven above are the clear breaks I found, and an editor should read the rest.
2. **D2, Low, copy: a comma followed by a capital letter in lists, where the em dash was a label separator.**
   - `/ai/prompt-engineering/modules/1`: "Chain-of-Thought (CoT), Making the model show its reasoning" and "Not specifying what 'good' looks like, If you don't define success criteria".
   - `/ai/prompt-engineering/modules/8`: "1. Depth, Domain-Specific Prompt Systems:", "2. Breadth, The Next Frontier:" and "3. Teaching, The Ultimate Mastery Test:".

   A colon, or a lower-case letter after the comma, would read correctly.
3. **D3, Low, build record: the CE figures lack what the build doc claims.** `2-build.md` says each redrawn figure has "a key, a caption and a screen-reader description". The CE "Six approaches by token efficiency" figure (`/ai/context-engineering`, `/ai/context-engineering/approaches`) has no `figcaption`. Neither CE figure has a `role="img"` description, though both are readable as text. Either fix the doc or add the caption.
4. **D4, Low, existing before this build: inline code shows as raw backticks.** HE Exercises shows `` `{ blocked: true, reason: '…', incident: '2026-04-12' }` `` with visible backticks and an ellipsis. Measuring the harness shows about 15 more backtick pairs, and Resources shows 1. This was already in the text before this build.

### Verdict

**PASS+NOTES** for commit `2206ab7`. Every route loads clean at both widths. The About page is gone, the placeholders are hidden, and the banner, its "Why" and its links are correct. Figures, focus and reduced motion behave. D1 is a copy fix worth making before production, because several sentences now read as broken. It does not block a visitor.

### Not checked

- Contrast of the small mono labels and the 50% alpha tab focus outline was not measured. Both looked visible in the screenshots.
- Only Chrome was tested. Safari and Firefox were not, and neither was a real phone.
- Interactive widgets inside pages (CE Selector, Visualizer, HE quizzes, "Mark complete") were loaded but not exercised.
- The copy read was a heuristic scan plus a sample, not a full editorial read.
- Screen reader output was not listened to.

### Sources, assumptions, open questions

Sources: `AGENTS.md`, `2-build.md` ("Courses redesign (2026-12-26)"), `6-courses-design.md` (status line), `docs/research/prompting-goals-vs-steps-2026.md`, `client/src/sections/ai/**`, the pre-build tree at `2beb139`, and the runs in `.verify/evidence/courses-qa/`.
Assumptions: the coordinator's note that the owner asked for this QA meets the gate for this section. Template brackets such as `[ROLE]` in prompt examples count as content, not placeholders. Code blocks (`pre` and `code`) are excluded from the copy rules, as the build doc does.
Open question: should D1 and D2 be fixed by hand now, or folded into the editor's read that the build doc already recommends?

### Fixes after courses QA (2026-12-26)

- D1 and D2 fixed: the seven comma splices and the five label separators now read as sentences (colons, "so", parentheses). Checked on the rendered pages; the production-readiness line is a quiz answer, so it was checked in the source.
- D3 and D4 are low and left for the next pass: the context "Six approaches" figure has no caption or screen-reader description, and some harness pages show raw backticks (present before this build).

## Bitter Lesson layer QA (2026-12-28)

Agent: qa · Date: 2026-12-28 · Commit `a313880` on `claude/project-thread-c5d0es`, clean tree (only the untracked `.playwright-mcp/`). Checks the "Bitter Lesson layer (2026-12-28)" section of `2-build.md` against `.verify/evidence/bitter-lesson-mock/design-note.md`.

### Gate

`2-build.md` and `2a-sad.md` say `Status: approved (2026-12-24)`, and `2b-design.md` says "approved in part (2026-12-23)". The Bitter Lesson section of `2-build.md` still says "pending". The coordinator passed on that the owner approved this build for QA on 2026-12-28. I treated that as the gate, as in the courses QA. It is recorded here as an assumption.

### How it was checked

`npm run build` passed, with one existing warning: `CanvasScene` is 892 kB. I served `dist/` with `vite preview` on 127.0.0.1:4201 and drove headless Google Chrome through `playwright-core` at 1280x900 and 390x844. I stopped the server by its pid afterwards. Evidence is in `.verify/evidence/bitter-lesson-qa/`:
- `sweep.log` and `sweep.json` (0 console errors, 0 failed requests, 0 responses of 400 or above);
- `copy.txt`, the visible text of every page, panel and view that was checked;
- the screenshots (`<width>-plate-<at>.png`, `<width>-flat-*.png`, `<width>-players.png`, `<width>-*-panel-*.png`, `<width>-plate-page-*.png`, `zoom-*.png` and `*-focus-*.png`);
- the scripts (`sweep.mjs`, `plates.mjs`, `zoom.mjs`, `zoom2.mjs`).

### Acceptance criteria

| AC | Result | Evidence |
|---|---|---|
| AC-01 | Pass. `/atlas` opens and leads to the AI map | `sweep.log`, `*-page_atlas.png` |
| AC-02 | Pass. At Dec, all 24 parts are present in four zones, in both the key and the flat map. There is no sideways scroll at any snapshot, in any view or at either width | `sweep.log`, `1280-plate-dec.png`, `390-flat-dec.png` |
| AC-03 | Pass. All 24 part panels open at Dec in the plate view and the flat map, at both widths. The real world shows its three regimes, the harness shows its enabling and compensating groups and the loop aside, Retrieval shows the indexing and chunking split, and Choreographed flows and Hard-coded rules show "None at this date" for plates. Escape closes every panel | `sweep.log`, `1280-plate-panel-{world,human,harness,choreography,heuristics,retrieval}.png`, `copy.txt` |
| AC-04 | Pass. All four lenses set `aria-pressed` and `lens=` in the URL, in both views at Nov and Dec. Under 10x test at Nov the map says "The 10x test joins the map in Dec 2026." At Dec it colours the parts yellow, coral and blue, with Retrieval split | `sweep.log`, `*-tenx.png`, `zoom-*-lens-tenx.png` |
| AC-05 | Pass. All nine plate pages open at both widths with an h1, both halves and their map links. IX opens from Specimens and from the human panel. At `?at=nov`, IX says "Not on the map in Nov 2026" | `<width>-plate-page-*.png` |
| AC-06 | Pass. IX shows "Only what leaves a trace can be learned" with "Close to: VIII", and VIII shows "Close to: IX" at Dec. Before Dec, VIII hides that link. The other shape pairs still link both ways | `copy.txt`, plate-page shots |
| AC-07 | Pass. The slider was moved through every date by clicking the strata, the month buttons and the slider keys (Home, Arrows, End), and each date was also opened by `?at=`. Parts, links and plates matched at every date: May 10/6/1, Jun 14/9/6, Jul 20/11/6, Sep 20/11/8, Nov 20/11/8 and Dec 24/16/9. The drawn link count on the plate matches too. Dec says "Since Nov 2026: Added 4 parts, 5 links and 1 plate; changed 3 parts." and the list has 13 changes, which agrees. Before Dec the four new parts show as "not yet", are not counted, and none of the five Dec links or labels is drawn | `sweep.log`, `<width>-plate-<at>.png` |
| AC-08 | Pass. `view`, `lens`, `at` and `part` stay in the link. Back and Forward step through lens changes, the Players view and the path map, IX, VIII, IX, The human on the map, then Back four times to the start | `sweep.log` |
| AC-09 | Not tested. It was superseded once real dates arrived | |
| AC-10 | Not tested. The sample dates view is dev only | |
| AC-11, AC-12 | Not tested beyond a smoke check. `/`, `/atlas`, `/ai` and PE Module 1 load with an h1, no errors and no sideways scroll | `*-page_*.png` |
| AC-13 | Pass. Tab reaches the view and lens buttons, and each draws a 2px yellow outline at 50% alpha. The strata radios and the flat-map slider draw a solid 2px yellow outline, and they work by keyboard. There are 0 console errors. With reduced motion, a slider change starts no animations or transitions (without it, colour transitions run). The Players view has no animations | `*-focus-*.png`, `sweep.log` |

**Copy:** I found no em dash, "…" or "..." in any rendered Atlas text or in `client/src/atlas`, and "grandmother" appears nowhere. Sutton is credited only for "Bitter Lesson (2019)", in three places: the 10x lens caption, the harness panel and the Players caption, and each one calls the split, the 10x test or the RSI labels "my own framing". Plate IX row c reads "What leaves no trace / What the paper doesn't show / Who will act when trouble comes". The free-rider line is in the lesson.

### Defects

None blocks a visitor. All are Low and all are about the plate drawing.

1. **D1, Low, stacked lines at the top of the run-time band.** Route `/atlas/ai?view=plate&at=dec`, at 1280. Three horizontal lines run close together along the build and run band line: benchmarks ⇢ model (dashed, y=84), the yellow outer loop from task evals to post-training (y=90), and model → inference (y=94, which lies on the band separator, the same as at Nov). Between x 459 and 617 the outer loop runs about 3 CSS px from model → inference. Each line can be followed when zoomed in, but at 1x it is tight. Evidence: `zoom-1280-dec-top-lanes.png`, `zoom-1280-at-dec.png`.
2. **D2, Low, task evals ⇢ harness is hard to see at Dec.** Same route. Its horizontal runs exactly on the run and evals band separator (y=496, x 380 to 577.5, the same since Jun). Its last 24px and its arrowhead sit under the inner loop line, which is the known overlap. At Dec only a short stub above fig. 22 shows that it is a separate link. Evidence: `zoom-1280-dec-evals-band.png`.
3. **D3, Low, a line through a label.** Same route. The blue line from The human to the harness (x=511.7) runs through "inner loop · shallow RSI", so the label's halo cuts the line around "shallow". Evidence: `zoom-1280-dec-evals-band.png`.
4. **D4, Low, labels too small on the phone plate.** Route `/atlas/ai?view=plate&at=dec` at 390x844. The plate scales to about 0.42, so the link labels are drawn about 5px tall and the figure numbers about 7px. Neither can be read. Phones open the flat map by default, so a visitor sees this only after choosing Atlas plate. Evidence: `zoom-390-at-dec*.png`.
5. **D5, Low, crowded words in the Players view.** Route `/atlas/ai?view=players` at 1280. The start of the acts and feedback arrows and the harness ring run over "chunking tricks", and the dotted inner ring crosses "inner loop". Evidence: `1280-players.png`.

Notes, not defects:
- At Nov, under the 10x test lens on the plate, the caption with the colour legend and the "my own framing" credit still shows next to "joins the map in Dec 2026". It is harmless, but it could be hidden before Dec.
- Escape after opening a part from the Players view lands on `/atlas/ai`, not back on Players. This follows the build doc, which says the part opens on the map, and Back still returns.

### Verdict

**PASS+NOTES** for commit `a313880`. Counts, slider, lenses, views, panels, plates, URLs, keyboard and copy all behave at both widths, with 0 console errors and no failed requests. D1 to D3 are worth a routing pass before production, because they are the readability risk the owner asked about. D4 and D5 are polish.

### Not checked

- Only Chrome was used: no Safari, no Firefox and no real phone.
- Contrast of the blue on the tinted band, and of the 50% alpha focus outline, was not measured. Both look visible in the shots.
- No screen reader pass.
- The sample dates view (AC-10) was not run.
- The Players view's hand-drawn filter was not checked under reduced motion beyond confirming it has no animations.

### Sources, assumptions, open questions

Sources: `AGENTS.md`, `2-build.md` ("Bitter Lesson layer (2026-12-28)"), `bitter-lesson-mock/design-note.md`, `1-prd.md` AC table, `client/src/atlas/**`, and the runs in `.verify/evidence/bitter-lesson-qa/`.

Assumptions:
- The coordinator's note of the owner's approval for QA meets the gate.
- "Readable" for a link means that it can be traced at 1x on desktop. Phone plate legibility is judged separately, in D4.

Open question: should D1 and D2 be fixed by giving model → inference and task evals ⇢ harness their own lanes off the band separators, which changes lines that predate this build, or accepted as they are?

## Small fixes QA (2027-01-01)

Agent: qa · Date: 2027-01-01 · Commit `a249a18` on `claude/project-thread-c5d0es` (only the untracked `.playwright-mcp/` besides). Checks the "Small fixes (2027-01-01)" section of `2-build.md` against `.verify/evidence/small-fixes/fixes-sheet.png`.

### Gate

`2-build.md` and `2a-sad.md` say `Status: approved (2026-12-24)`, and `2b-design.md` says "approved in part (2026-12-23)". The Small fixes section of `2-build.md` still says "pending". The coordinator passed on that the owner asked for these fixes, with QA, on 2027-01-01. As in the two QA rounds before this one, I treated that as the gate. It is recorded here as an assumption.

### How it was checked

`npm run build` passed, with the same warning as before: `CanvasScene` is 892 kB. I served `dist/` with `vite preview` on 127.0.0.1:4203 and drove headless Google Chrome through `playwright-core` at 1280x900 and 390x844. To tell new overlaps from old ones, I also built the commit before the fixes (`7d31320`) in a scratch worktree and served it on :4204. Then I compared the two builds by geometry: I sampled every visible label against every stroked line, and looked for parallel line runs of different links closer than 4 CSS px. I stopped both servers by pid and removed the worktree. Evidence is in `.verify/evidence/small-fixes-qa/`:
- `sweep.log` and `sweep.json`: every route, count and lens, with 0 console errors, 0 failed requests and 0 responses of 400 or above;
- `compare.log` and `compare.json`: the before and after geometry;
- `exercises.log`;
- the screenshots: `<w>-plate-<at>.png`, `<w>-players.png`, `zoom-*.png`, `<w>-fig_*.png`, `390-code-*.png`, `<w>-plate-page-*.png`, `<w>_ai_harness-engineering_*.png` and `<w>-flat-dec.png`;
- the scripts: `sweep.mjs`, `compare.mjs`, `zoom.mjs`, `zoom19.mjs` and `exercises.mjs`.

### The seven fixes

| Fix | Result | Evidence |
|---|---|---|
| D1, the lines under the build and run band at Dec | Pass. At 1280, model → inference, benchmarks ⇢ model and the outer loop each run on their own line (y 108, 80 and 88). The geometry check finds 0 stacked runs at 1280 at any snapshot. Before the fixes there were 3 at Dec: model → inference with benchmarks at a 0px gap, the outer loop at 3px, and task evals ⇢ harness on the inner loop at 0px | `zoom-1280-dec-top.png`, `compare.log` |
| D2, task evals ⇢ harness | Pass. It turns at y 510, inside Run time, and lands on the harness ring with its own arrowhead, clear of the inner loop | `zoom-1280-dec-evals.png` |
| D3, the inner loop label | Pass. "inner loop / shallow RSI" is stacked to the left of its line, and the blue human line no longer crosses it | `zoom-1280-dec-evals.png` |
| D4, labels on the phone plate | Pass. At 390, 0 of the 5 link labels show, and figure numbers measure 10.0px (the scale is 0.416). Side effect: see defects 1 and 2 | `sweep.log`, `zoom-390-dec-*.png` |
| D5, Players labels | Pass at both widths. "chunking tricks" sits on two lines clear of the arrows and the ring (outside the ring at 390). "inner loop / shallow RSI" sits above the arc, inside the inner ring. The geometry check finds 0 label hits after the fixes, against 2 before | `zoom-1280-players.png`, `zoom-390-players.png`, `compare.log` |
| Courses D3, the six approaches caption and description | Pass on `/ai/context-engineering` and `/ai/context-engineering/approaches` at both widths. The figcaption reads as `2-build.md` quotes it, and the `role="img"` label lists all six approaches by tier | `sweep.log`, `<w>-fig_*.png` |
| Courses D4, no raw backticks in the harness course | Pass. There are 0 raw backticks outside code on every harness route, at both widths, with all disclosures open. Each of the five exercises was also opened in turn (`exercises.log`). Inline code spans: 15 on Measuring, 1 on Resources, and 1 to 15 per exercise. On the phone, inline code wraps inside the column: 0 code boxes reach past the viewport and there is no sideways scroll. The longest spans, `refundco.duplicate_refund_check: ...` and `while :; do cat PROMPT.md \| claude-code; done`, each break over 2 lines | `390-code-measuring-the-harness.png`, `390-code-resources.png`, `390-exercise-code.png` |

### Regressions

- **Counts on `/atlas/ai`, both widths.** I opened every snapshot with `?at=`, clicked through the strata radios on the plate and the month buttons on the flat map, and stepped the flat-map slider by keys (Home, ArrowRight x5, End). Parts, links and plates matched at every date: May 10/6/1, Jun 14/9/6, Jul 20/11/6, Sep 20/11/8, Nov 20/11/8 and Dec 24/16/9. The number of link paths drawn on the plate matches the link count each time (6, 9, 11, 11, 11, 16). There is no sideways scroll.
- **Views and lenses.** The plate, flat map and Players views all open. All four lenses (Projects, AI in the SDLC, 10x test, Plates) set `aria-pressed=true` and `lens=` in the URL, in both the plate and the flat view at Dec. On the plate, the lenses change no label hits or stacked runs.
- **Plates.** All nine plate pages open with an h1 at both widths, with no sideways scroll. I followed one link on each page (a twin plate, or the retrieval part on the map), and Back returned to the plate each time.
- **Other pages.** `/`, `/ai`, `/atlas`, PE Module 1, all 10 context routes and all 17 harness routes (9 modules and the simulator among them) open with an h1, 0 errors and no sideways scroll at both widths.
- **Lines and labels at 1280.** No line newly crosses a label, and no run is newly stacked, at any snapshot. One label touch is old: the 13 → 10 link grazes the figure numbers "10" and "13" from Jul on, the same as before the fixes.
- **Copy.** The added lines contain no em dash and no ellipsis.

### Defects

None blocks a visitor. Both are Low, and both appear only on the phone plate. They come from the larger figure numbers (D4). Phones open the flat map by default, so a visitor sees this only after choosing Atlas plate.

1. **D1, Low, a line through a figure number on the phone plate.** Route `/atlas/ai?view=plate&at=dec` at 390x844. The yellow outer loop (x 683.5) now runs through the "9" of figure 19, and the number's halo cuts the line. At the old 6.7px size the number did not reach the line. Evidence: `zoom-390-f19-after.png`, with `zoom-390-f19-before.png` to compare, and `compare.log` ("NEW hit: 19").
2. **D2, Low, figure numbers touching the rings on the phone plate.** Same route, at every snapshot from May. The numbers "7" and "12" now touch the dotted ring lines next to them. Both can still be read. Evidence: `zoom-390-f7-after.png`, `zoom-390-f12-after.png` (with the `-before` files) and `compare.log`.

Notes, not defects:
- Two spacings on the phone plate were already tight before the fixes and are still tight. The benchmarks and outer loop runs along the top are 3.3px apart (they were 2.5px). The two links between figures 5 and 17 are 3.7px apart, unchanged.
- The Players crowding at 390 that `2-build.md` lists as outside this brief is still there: "fixed flows", "hard-coded rules" and "frozen weights". My geometry check does not catch the hand-drawn strokes, so the Players result rests on reading the shots.

### Verdict

**PASS+NOTES** for commit `a249a18`. All seven fixes work at 1280x900 and 390x844. Counts, the slider, the views, the lenses, the plates and the course routes are unchanged, with 0 console errors, no failed requests and no sideways scroll. D1 and D2 are small costs of the bigger phone figure numbers, and they are polish.

### Not checked

- Only Chrome was used: no Safari, no Firefox and no real phone.
- There was no screen reader pass. The approaches description was read from the DOM only.
- Part panels, keyboard focus and reduced motion were not run again. This change did not touch them, and the Bitter Lesson QA covered them.
- Zoom levels other than 1x were not checked on desktop.

### Sources, assumptions, open questions

Sources: `AGENTS.md`, `2-build.md` ("Small fixes (2027-01-01)"), `.verify/evidence/small-fixes/fixes-sheet.png`, the Bitter Lesson and courses QA sections above, and the runs in `.verify/evidence/small-fixes-qa/`.

Assumptions:
- The coordinator's note that the owner asked for this QA meets the gate.
- The "before" build is `7d31320`, the commit the fixes sheet names.
- "Normal size" means 1x on desktop and the plate's own scale at 390.

Open question: should figure numbers on the phone plate avoid lines (D1, D2), for example by a small offset away from nearby strokes, or should these touches be accepted as the price of readable numbers?
