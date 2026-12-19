# Phase 0: Architect's review

Status: approved (2026-12-20)
Agent: architect · Date: 2026-12-20 · Reviewed at commit `3cb9693`

**Verdict: feasible as a static site, inside the current repo.** The stack fits and nothing needs replacing. Two things need deciding before code: how a map is stored, and how a dark Atlas lives inside a cream site.

Labels: **[O]** observed in code or by running it, **[I]** inferred, **[U]** unknown.

## 1. What exists today

- **[O]** React 19, TypeScript, Vite, Tailwind v4, wouter. No backend. Type-check and production build both pass.
- **[O]** Live routes: three courses under `/ai/*`, plus `/digital-brain`, `/about` and `/design`. `/` redirects to `/ai/prompt-engineering` (`client/src/App.tsx`). All six pages opened in a browser with no console errors. `/atlas` is free.
- **[O]** Pages load on demand. The entry file is 319 kB (102 kB gzipped).
- **[O]** Course content sits in typed TypeScript files, but each course has its own shapes. `Tenet` is defined three times and `Module` twice. Nothing is shared, and nothing carries a date.
- **[O]** `SiteLanding.tsx` and `AiLanding.tsx` exist but no route uses them.
- **[O]** There is no unit test runner. There is a working Playwright tool, `scripts/site`, with a verify skill.

## 2. What helps and what gets in the way

| | Finding | Evidence |
|---|---|---|
| Helps | Typed content files and lazy routes are the right pattern to copy | `sections/ai/*/content`, `App.tsx` |
| Helps | A 3D stage already exists for a later 3D map | `design/primitives/CanvasScene.tsx` |
| Blocks | The cream header and footer wrap every route, and the page background is cream on `<body>`. A dark Atlas would sit in a cream frame | `layouts/SiteShell.tsx`, `index.css` |
| Blocks | Colours are typed by hand: 671 hex values across 34 component files. The Atlas must not add to this | `client/src/**/*.tsx` |
| Blocks | "Volume" already means the three courses | `README.md` |
| Risk | The visual decision on record (D-021, editorial print on paper) conflicts with the sandbox's dark, yellow-line look | `docs/decision_log.md` |
| Risk | Pushing may not deploy. Vercel lists only three deployments, the latest 198 days old, although `main` has moved since. The docs say every push makes a preview | `vercel ls`, `CLAUDE.md` |

**The sandbox is a picture, not a base to build on [O].** Its map layout is written by hand, part by part. "Same shape as" links are plain text. Each part stores only the date it was added, so it can show growth but not a concept that changed, moved or was dropped. Its four dates are guesses and its projects are samples. The phone layout is untested, and fixed four-column rows will be tight at 390px **[I]**.

## 3. How a volume's map is stored

**Recommendation: plain typed data, one folder per volume, with dates on every record.**

```
client/src/atlas/
  types.ts
  shapes.ts              shapes shared by every volume
  volumes/ai/map.ts      snapshots, parts, links
  volumes/ai/plates.ts
```

```ts
type Dated = { since: SnapshotId; until?: SnapshotId }; // until = first date it no longer holds

type Snapshot = { id: SnapshotId; date: string; title: string };

type Part = Dated & {
  id: PartId; name: string; what: string; considerations: string[];
  zone: ZoneId; parent?: PartId; order: number;         // structure, not pixels
};

type Link = Dated & { from: PartId; to: PartId; kind: "feeds" | "exchanges" | "spans" };

type Plate = Dated & {
  id: PlateId; status: "drawn" | "idea"; title: string; twin: string;
  parts: PartRef[];      // "ai/context-window", so it can point into any volume
  shape?: ShapeId;       // "fixed-capacity", shared across volumes
};
```

How this answers each need:

- **Slider.** The map at a date is every record where `since` is on or before it and `until` is later or absent.
- **Changed ideas.** When an idea changes, close the old record and add a new one with the same `id`. The slider can then show growth, changed wording, rewired links and dropped parts.
- **Cross-volume plates.** A plate names parts as `volume/part` and can share a `shape`. A feedback loop in Ads and one in Life meet through the same shape.
- **Redrawing or 3D.** Data says what belongs where, never pixel positions. Each volume names its drawing style, so Life can be a constellation while AI stays a machine.
- **Broken links.** Ids are typed, so a link to a missing part fails the build. No new dependency.

**Alternatives rejected:** a full copy of the map per date (simple, but every correction is repeated in each copy); an event log (complete, but hard to edit by hand); Markdown files (nicer for long prose, but links are not type-checked and it needs a loader).

## 4. Actions

| ID | Action | Why | Effort | Priority |
|---|---|---|---|---|
| ARCH-001 | Add the dated data model and fill it for the AI volume | Everything draws from it | M | Must |
| ARCH-002 | Add lazy `/atlas` routes: volume index, map, plate. Leave `/` as it is | Lets you review without changing the live site | S | Must |
| ARCH-003 | Give the Atlas its own shell and scoped colour tokens | Stops the cream frame and more hand-typed colours | M | Must |
| ARCH-004 | Draw the AI map from data, with the slider and a date in the link | Replaces the hand-written layout; dates become shareable | L | Must |
| ARCH-005 | Plate pages with shape and part links that work across volumes | The Atlas's core idea | M | Must |
| ARCH-006 | Call the Atlas fields "volumes" and the existing three "courses" | One word, one meaning | S | Should |
| ARCH-007 | Link map parts to the matching course pages | The courses become depth behind the map | S | Should |
| ARCH-008 | Make `/atlas` the home page and settle what happens to old pages | Best decided after seeing it | S | Later |
| ARCH-009 | Per-page titles and images for shared links | Every link currently previews the same | M | Later |

**Recommended first increment:** ARCH-001 to ARCH-006, AI volume only. Payments, Ads, Life and 3D wait, but the data leaves room for them.

## 5. Questions for the user

**Answered 2026-12-20:** first increment approved (AI volume at `/atlas`, home page unchanged). The dark look covers the Atlas only for now. The site's name is Xiong Zhi Lim. Pushing the branch to GitHub is fine; Vercel waits until the work reaches a good level of quality and completeness. Dates and projects are still open.

Original questions:

1. **Look.** Is the dark sandbox style for the Atlas pages only, or the whole site? *Recommended: Atlas only for now.*
2. **Name.** The sandbox and the live page title say "Sean Lim"; the site header says "Xiong Zhi Lim". Which is right? Issue #6 is still open on this.
3. **Dates and projects.** The PM phase needs your real learning dates and real projects. Placeholders cannot ship as your history.

## Sources

Source files named above; `docs/decision_log.md`; `docs/log.md`; `docs/research/top-personal-sites.md`; GitHub issues #2 to #11; the [Atlas sandbox](https://claude.ai/artifact/Y3vA512mopd9fDCmGzjwM6) source; `tsc`, `vite build`, `vercel ls` and a `scripts/site` run on 2026-12-20.

## Assumptions

- The Atlas is hand-edited in code by the user and Claude, so no editing screen is planned.
- The existing courses stay online.

## Unknowns

- **[U]** Whether Vercel is connected to GitHub in its settings. The DevOps phase must check.
- **[U]** How the map reads on a phone until it is drawn.
