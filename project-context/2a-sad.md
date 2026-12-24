Status: approved (2026-12-24)

# Phase 2a: Short SAD, the Atlas as built

Agent: architect · Date: 2026-12-23 · Describes branch `claude/project-thread-c5d0es` at commit `f341213`, including the content update in `601a4d7`. Reads `2-build.md` (pending) and `1-prd.md` (approved 2026-12-20).

## 1. Overview

The Atlas is a lazy-loaded section of the static React site, mounted at `/atlas/*?` in `client/src/App.tsx`. Every page is drawn from typed TypeScript data in `client/src/atlas/volumes/`; there is no server, fetch or store. One volume, AI, is open. The map, the part panel, the plates and the time slider all read the same `Volume` object and filter it through one function, `viewAt(volume, t)`, so a date on the slider changes everything on the page at once. The whole view (date, lens, open part) lives in the URL query, so reload, share and Back all work.

```mermaid
flowchart LR
  App["App.tsx /atlas/*?"] --> Routes["routes.tsx + AtlasShell"]
  Routes --> Index["VolumeIndex /atlas"]
  Routes --> VR["VolumeRoutes (per volume)"]
  Routes -. dev only .-> Sample["dev/sampleDates /atlas/sample-dates"]
  VR --> Map["MapPage /atlas/ai?at&lens&part"]
  VR --> Plate["PlatePage /atlas/ai/plates/:id?at"]
  Map --> Timeline & Machine & PartPanel & PlatesByShape
  Machine --> LinkLines
  Data["volumes/ai: map.ts, plates.ts"] --> Vol["Volume (types.ts)"]
  Shapes["shapes.ts (shared)"] --> Vol
  Vol --> H["history.ts: viewAt, changesAt"]
  URL["useMapUrl.ts"] --> H
  H --> Map & Plate
```

## 2. Data model

All types are in `client/src/atlas/types.ts`.

- **Dated records.** Every part, link, plate and entry carries `since` and an optional `until`, both snapshot ids. `until` is the first snapshot where the record no longer holds. To change an idea, the old record is closed and a new one with the same id is added (Evals has three records: `jul` to `sep`, `sep` to `nov`, `nov` onward).
- **Snapshots** (`volumes/ai/map.ts`): five dated snapshots, `may` (2026-05-19), `jun` (2026-06-01), `jul` (2026-07-16), `sep` (2026-09-13) and `nov` (2026-11-14), each with a title. The ids are a literal union, `AiSnapshotId`, so a typo in `since` fails the build.
- **Zones** (`types.ts`): `build`, `run`, `evals`, typed as a fixed union `ZoneId`.
- **Parts** (`volumes/ai/map.ts`): 20 part ids in 22 records. A part has a zone, an optional `parent` and an `order`, and no position. Skills, Sub-agents and Runtime joined at `jul`; Skills and Sub-agents sit inside the harness, Runtime is a root part of the run zone. Memory is a child of the harness, not of the context window. `AiPartId` is derived from the records, so a parent, link or plate naming a missing part fails the build.
- **Links** (`volumes/ai/map.ts`): 11 links of kind `feeds`, `exchanges` or `spans`, including Memory feeds Context window (`jun`).
- **Plates** (`volumes/ai/plates.ts`): 8 drawn plates with numerals I to VIII, rows and a lesson, and 14 ideas with only a title and a twin. Each plate lists `parts: PartRef[]`, where `PartRef` is the string `ai/<part id>`, and an optional `shape`.
- **Shapes** (`client/src/atlas/shapes.ts`): five shapes shared by every volume, fixed capacity, the handover, the measure is not the thing, cheap filter before costly judgment, and split things by how fast they change. Two plates are twins when they name the same shape.
- **Projects and practices** (`Entry`): typed and wired to the lenses, both empty in `volumes/ai/index.ts`.
- **Registry** (`volumes/index.ts`): `volumes = [ai]` and `unopened = ["Payments", "Ads", "Life"]`.

## 3. How the pages are drawn

- **Time.** `useMapUrl` turns `?at=` into an index `t`, defaulting to the latest snapshot. `viewAt` keeps records whose `since` is at or before `t` and whose `until` is after it. `changesAt` compares `t` with `t - 1` and reports added, changed (renamed, moved, reworded, now drawn, new shape) and removed records.
- **Map.** `components/Machine.tsx` lays out zones, then root parts, then children by `parent` and `order` with flex wrapping. Parts not yet present are drawn as dashed outlines, so the map keeps its shape as the slider moves. `components/LinkLines.tsx` measures the boxes after layout and routes SVG paths by geometry only, re-measuring on resize.
- **Slider.** `components/Timeline.tsx` is a native range input plus one button per snapshot, with the change list beneath. A drag is one history entry.
- **Plates.** Each part box shows its plate and idea count; `PartPanel` lists them. `PlatesByShape` groups drawn plates by shape. `PlatePage` resolves each `PartRef` by splitting on `/`, looks up the home volume in `volumes`, and lists same-shape plates from this volume at the chosen date and from every other volume at its latest snapshot.
- **Dev fixtures.** `dev/sampleDates.tsx` reuses the AI parts with test dates, and the build strips it from production through `import.meta.env.DEV`.

## 4. Adding a volume (Payments, Ads, Life)

**What to add:** a folder `volumes/payments/` with `map.ts`, `plates.ts` and `index.ts` in the same shape as `volumes/ai/`, an entry in `volumes`, removal of the name from `unopened`, and a route. **What is shared without change:** `history.ts`, `Machine`, `LinkLines`, `Timeline`, `PartPanel`, `PlatesByShape`, `PlatePage`, `useMapUrl`, `VolumeRoutes` and `shapes.ts`. New plates reuse the five shapes or add one to `shapes.ts`, which every volume then sees.

**Changes the current code would need:**
1. `Volume.id` is typed `"ai"` and `PartRef` is `` `ai/${AiPartId}` ``. Both must widen, for example a union of one template type per volume, `ai/${AiPartId}` or `payments/${PaymentsPartId}`, keeping the build-time check that a referenced part exists. A plain `string` would lose that check.
2. `ZoneId` is a fixed union of the AI zones. It must become per volume (a generic on `Part` and `Zone`, or `string`), since Payments will not have build time and run time.
3. `routes.tsx` hard-codes `/atlas/ai/*?` and `AtlasShell.tsx` hard-codes an "AI map" nav link. Both should map over `volumes`.
4. **Cross-volume plates are one-way today.** `platesFor` in `history.ts` only looks at the volume's own plates, so a Payments plate pointing at `ai/context-window` would show on the Payments map and its own plate page, but not in the AI map's part panel. Showing it there needs `platesFor` to search every volume's plates for refs to this part. Which date applies to the other volume is a choice; `PlatePage` already uses "the other volume at its latest snapshot", and the simplest rule is to keep that, since snapshot ids are per volume and do not line up.
5. Cross-volume map links from `PlatePage` drop the `at` date, which follows from the same rule.

## 5. Constraints and risks

**Constraints that hold:** static only, no backend, store or fetch; no new dependency was added and none may be without approval; colours and fonts come from tokens in `client/src/design/tokens.css` (`atlas.css` sets only base rules); the Atlas code-splits from the rest of the site (D-025); no Vercel deployment until the user says so (D-029).

**Known risks:** (a) `LinkLines` routes by geometry, so a much denser map (Payments may be wider) could produce crossing or overlapping lines, and only a browser check will show it; (b) plate numerals are per volume strings with no check, so two volumes could both have a Plate I, which matters once plates are listed together; (c) the dates are when a note was written, which may be after the idea was learned (comment in `map.ts`, D-030); (d) 10 of the 14 ideas are marked `// draft` in `plates.ts`, with twins not taken from the owner's notes; (e) the projects and practices lenses render an empty state until entries exist.

## Sources

`AGENTS.md`, `.claude/agents/architect.md`, `project-context/2-build.md`, `docs/decision_log.md` (D-025, D-029, D-030), `client/src/App.tsx`, and every file under `client/src/atlas/` at `f341213`, with `git show --stat 601a4d7` for the content update.

## Assumptions

- The counts above (20 parts, 11 links, 8 drawn plates, 14 ideas) are read from the source, not from the rendered page. I did not run the dev server for this document.
- Guess: future volumes keep three zones or fewer and a similar number of parts, so the flex layout holds.

## Open questions

1. When a Payments plate links to an AI part, should it appear in the AI map's part panel, and at which AI date?
2. Should plate numerals run across the whole Atlas or restart in each volume?
3. Will Payments, Ads and Life have their own snapshot dates, or should the slider share one Atlas-wide timeline?
