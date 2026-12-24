# Phase 3: Atlas QA, AI volume

Status: pending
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
