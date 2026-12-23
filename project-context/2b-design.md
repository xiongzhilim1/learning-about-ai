# Phase 2b: Atlas design review, AI volume

Status: approved in part (2026-12-23): safer changes 1 to 5, bold A as the public map with the flat map kept as a second view, then bold B, then bold C as the home page (last, its own commit).
Agent: ui-ux-designer · Date: 2026-12-23 · Reviews the build in `2-build.md` (pending), commit f537f39 on `claude/project-thread-c5d0es`

## Comparison sheets

- **Safer changes:** `.verify/evidence/design-review/comparison-sheet.png`. Five proposals, each a before screenshot beside an after mockup.
- **Bold options:** `.verify/evidence/design-review/comparison-sheet-bold.png`. Three directions, each one mockup.

Both sheets are taken at twice screen resolution. The mockups behind them are throwaway HTML in `.verify/evidence/design-review/mockups/` and `.verify/evidence/design-review/bold/`. The safer mockups are the real built pages with only the proposed change applied, so everything else in them is what the site shows today.

## What a first-time visitor sees

On a laptop, the first screen of `/atlas/ai` is a title, a paragraph and a tall slider box. The map starts at the bottom edge, so a visitor sees four boxes and no sense of a machine. The idea that makes the Atlas different, that each part has a twin in another field, does not appear on the map at all: the boxes say "1 plate" or "3 plates", and the pairings sit in a list well below the map. On a phone the map is long but readable, except that its lines run behind boxes and through labels, and an opened part's sheet prints some headings on top of other text. The plate pages read well, and the paired figures on them are the strongest thing on the site.

The volume index, the dark look, the slider behaviour and the lens buttons all work as intended and are not touched here.

## Safer changes, ranked

### 1. Show the map in the first screen

- **Problem seen.** At 1280 by 900 the map begins about 700 pixels down. The slider box takes a third of the screen, and two of its three columns say "Nothing".
- **Change.** Put the title on one line and drop the paragraph under it, since the "Open a part" panel already says the same thing. Fold the slider into a slim strip: the rail with month labels under it, the totals at the right, and one sentence such as "The checker is not the builder. Since Sep 2026: Evals reworded." Empty change groups are not shown. The map then starts at about 330 pixels, and build time and most of run time fit in the first screen.
- **Evidence.** `before/map-desk.png`, `after/p1-map-first.png`, mockup `mockups/p1-map-first.html`.
- **Build cost.** Small. Layout changes in `MapPage.tsx` and `Timeline.tsx`; the history logic does not change.

### 2. Show the pairing on the map, not a count

- **Problem seen.** A stranger has to open a part, or scroll past the map, to learn that the Atlas pairs ideas across fields. In ten seconds they see a diagram of AI parts, which many sites already have.
- **Change.** A part with a drawn plate shows its twin in yellow on the box, for example "≈ Sleep" on Memory, with "+2 more plates" where there are several. Undrawn ideas stay as a quieter count.
- **Evidence.** `before/p2-run-zone.png`, `after/p2-run-zone.png`, mockup `mockups/p2-pairs-on-map.html`.
- **Build cost.** Small. The tally text in `Machine.tsx`; the twin names are already in the plate data.

### 3. Fix the phone sheet so text does not overlap

- **Problem seen.** At 390 by 844 with Memory open, "Plates" is printed over the last consideration and "Links" over Plate IV. The sheet's sections are allowed to shrink inside its fixed height, so they overlap instead of scrolling.
- **Change.** Each section keeps its natural height and the sheet scrolls. Nothing else in the sheet changes.
- **Evidence.** `before/memory-phone-2x.png`, `after/p3-phone-sheet.png`, mockup `mockups/p3-phone-sheet.html`.
- **Build cost.** Tiny. One class on the sheet's children in `PartPanel.tsx`. This is a defect as much as a design point, so QA may want to confirm it on other parts too.

### 4. On a phone, draw only the open part's lines

- **Problem seen.** When the boxes stack at phone width, the measured lines pass behind boxes, cross labels, double up, and end at edges that no longer face each other. This is the known flaw named in the task.
- **Change.** Below the tablet width, draw no lines until a part is open, then draw only that part's lines, and name the link in words on the open box, for example "feeds ↑ Context window". A small note above the map says lines show only for the part you open. The sheet already lists the same links.
- **Evidence.** `before/p4-phone-lines.png`, `after/p4-phone-lines.png`, mockup `mockups/p4-phone-lines.html`.
- **Build cost.** Small. Filter links by the open part in `LinkLines.tsx` at narrow widths, and add one line to the open box in `Machine.tsx`.

### 5. On a plate, show where it sits on the map

- **Problem seen.** A plate ends with a single "Memory" button under "Where it sits on the map", so the reader cannot see where the idea lives without leaving the page.
- **Change.** A small copy of the machine, with the plate's part filled in yellow, and one line under it: "Memory, in the harness at run time. Open it on the map." The whole drawing is the link.
- **Evidence.** `before/p5-plate-bottom.png`, `after/p5-plate-bottom.png`, mockup `mockups/p5-plate-locator.html`.
- **Build cost.** Medium. A compact view of the zones and parts drawn from the same data as the map, used in `PlatePage.tsx`.

## Bold options

These are not fixes. Each borrows from another field and asks what the Atlas could become. Any of them can be taken whole, in part, or not at all, and none is needed for the safer changes.

### A. The map as one printed atlas plate

- **Idea.** The whole machine on one laptop screen, drawn like a nineteenth-century zoological wall chart: parts as numbered figures, the harness as a large cell with the context window inside it, the key in the left margin naming each twin in yellow, and fine lines on a square grid. The slider becomes a column of rock strata on the right, one layer per date, newest on top, that you drag or tap.
- **Why.** The owner likes to see everything in one frame. This puts every part, link, pairing and date on one screen, and the strata make "the map grew over time" visible before anyone touches a control.
- **Evidence.** `bold/bold-a-atlas-plate.png`, mockup `bold/bold-a-atlas-plate.html`. Desktop only; a phone version would need its own layout.
- **Build cost.** Large. A drawn map with positions, which the build deliberately avoided by flowing boxes from data. It would need either hand-placed coordinates per part or a layout rule that produces this drawing.

### B. Plates as specimens

- **Idea.** The list of plates becomes a specimen sheet: the eight plates on a black field inside a paler margin, each drawn as its shape glyph with a Roman numeral above and "Memory ≈ Sleep, AI · Biology" below, grouped under the shape they share.
- **Why.** A shape drawn twice side by side shows the Atlas idea, two fields sharing one pattern, with no reading at all.
- **Evidence.** `bold/bold-b-specimens.png`, mockup `bold/bold-b-specimens.html`.
- **Build cost.** Medium. It reuses the existing shape drawings, as a section under the map or a page of its own.

### C. The Atlas as the home page

- **Idea.** The site opens on the Atlas. The headline from the volume index sits beside an orbit drawing: AI as the one lit volume, Ads, Payments and Life as quiet bodies, and dotted yellow threads showing where AI's plates already reach into them, for example "Retrieval ≈ The ads funnel" toward Ads. Courses and About move to the menu and the footer.
- **Why.** This is the picture for the decision the owner has to make next, between rebuilding the site around the Atlas and keeping it at `/atlas`. It also shows links between volumes before a second volume exists.
- **Evidence.** `bold/bold-c-home.png`, mockup `bold/bold-c-home.html`.
- **Build cost.** Large. A new home page and a change to the site's structure, which needs its own decision first. The threads to unopened volumes are a guess at how links between volumes might look.

## What the references lend

The owner's Taste Engine search found nothing like the Atlas. These five were the closest, saved in `.verify/evidence/design-review/taste-refs/`.

- **mmol.holdings** (`mmol-full.jpg`): a drawing sheet on a square grid with fine rules, and an orbit diagram with one lime core among quiet bodies. It lends the grid behind option A and the orbit drawing in option C, where AI is the one lit body.
- **Neuralogics** (`neuralogics-full.jpg`): serif headlines, mono labels such as "Plate V · Orbits", and a "strata" panel that stacks 1991, 2006 and now as layers. It lends the strata slider in option A and the serif figure numbers and captions.
- **SOOT** (`soot-full.jpg`): a canvas you explore by hand, with a card that opens where you click. It supports keeping the map as the place you act on, with the part opening beside it, as the build already does. It is not used further, because a free canvas would weaken the one-frame view.
- **Haeckel, Kunstformen der Natur** (`haeckel-dark.jpg`): specimens on a black field inside a paler margin, grouped by family. It lends option B directly.
- **Leuckart's zoological wall charts** (`atlas-plate-numbered.jpg`): numbered figures with small letter labels and the key in the margin. It lends the numbered figures and margin key in option A.

## Not checked

- Proposals 1, 2 and 5 were mocked at desktop width only, and 3 and 4 at phone width only. Proposal 1 would also shorten the phone page, but that was not drawn.
- The mockups change the page after it loads and are saved without scripts, so they do not move, respond to the slider, or show focus states. Keyboard use and screen-reader text for proposals 2, 4 and 5 still need to be designed with the builder.
- The bold options are drawn by hand for the November map only. How option A's figures would be placed for other dates, other volumes, or a phone was not worked out.
- Only the Memory plate and the Memory part sheet were inspected closely. The other plates and part sheets were seen only in the map and list.
- The sample-dates view on the dev server was not opened.

## Sources

`AGENTS.md`, `CLAUDE.md`, `.claude/agents/ui-ux-designer.md`, `project-context/1-prd.md`, `project-context/2-build.md`, the Atlas code in `client/src/atlas/` (read, not edited), `client/src/design/tokens.css` and `client/src/atlas/atlas.css`, and the production build served locally on 2026-12-23 at `/atlas`, `/atlas/ai`, `/atlas/ai?at=may`, `/atlas/ai?part=memory` and `/atlas/ai/plates/memory-sleep`, at 1280 by 900 and 390 by 844, through headless Chrome. One console error appeared on desktop: a resource that returned 404, not traced. The references are the five Taste Engine images listed above.

## Assumptions

- The first visitor is a hiring manager on a laptop, as the PRD says, so the laptop first screen is ranked first. This is a guess about who arrives first.
- The ranking is my judgement of how much each change helps a stranger in the first minute. It is not measured.
- Copy in the mockups that is not on the site today, such as "Lines show only for the part you open" and the specimen sheet's caption, is placeholder wording for the owner to rewrite.

## Open questions

1. Should the twin on a part's box (proposal 2) show only drawn plates, or ideas too in a quieter style?
2. On a phone, is hiding lines until a part is open (proposal 4) acceptable, or should the drawn map keep some lines all the time?
3. Is any bold option worth a closer look now, or should they wait for the decision on the home page?
4. If option C is chosen, should the threads to unopened volumes appear before those volumes exist, or only once both ends are drawn?
