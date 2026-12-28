# To-Do

Persistent backlog for the project. Checked items stay for history. Organized by priority.

---

## Atlas: next iteration

- [ ] Private learning map (whiteboard) on the owner's Mac, plus an approval list before anything reaches the public map. Parked 2026-12-23 to do the redesign first. Seed data exists in `~/atlas-private/` (outside the repo). Before building, run the personas in order (Product Manager, then UI/UX designer as pictures, then Architect), with the owner's OK between steps.
  - PM questions still to answer, with suggested answers:
    1. How often will you add to it? A few times a week, a few minutes each time, after reading or a course.
    2. How does it grow? Both ways: zoom into a part to split it finer (solutions architect), or add an outer ring you can show or hide (Claude sales).
    3. Who adds what? The owner edits by hand (add, move, connect, reconnect, rename, delete); what Claude adds is marked as Claude's until accepted.
    4. What can go public? Only parts, links and twins approved one by one. Notes, positions and unapproved rings stay private.
    5. Where is it used? Mac only for now, phone later.
- [x] Bold option C (the Atlas as the home page): built and released 2026-12-25.
- [ ] Bring the original courses (cream theme, e.g. the prompt engineering course) and the About page into the Atlas look, run through the personas (2026-12-25).

- [ ] About page is hidden (2026-12-26): links removed and `/about` redirects home. `AboutMe.tsx` is kept, already restyled in the Atlas look. Bring it back when the owner is ready.

## Ship-blocking

- [x] Add per-page `<title>` tags (#3 from audit)
- [x] Initial git commit + push to GitHub

## High impact, low effort

- [x] Fix WebGL renderer/context retained per /digital-brain mount: fixed in 9ee5659 (D-024), verified PASS+NOTES
- [x] Add OG meta tags for social sharing (#4)
- [x] Fix breadcrumb on section home page (#7) — verified already correct
- [ ] Add `vercel.json` SPA rewrite rule — done, but verify after deploy

## High impact, medium effort

- [ ] Add "Try it now" copyable prompt boxes in each module (#19 from audit)
- [ ] Add a brief About section / author byline (#20)
- [ ] Restore contextual footer with learning path links in prompt engineering section (#6)
- [ ] Add hero images/illustrations to replace stripped Manus CDN images (#5)

## Content polish

- [ ] Resolve "Tenets" vs "Techniques" naming inconsistency (#15)
- [ ] Make CoT / "Thought Generation" naming consistent (#16)
- [ ] Update module durations to be realistic — 10 min reads are more like 20-30 min with practice (#17)
- [ ] Add "last updated" to context window data in Module 1 (#18)

## New content — Manus imports

- [x] Import Context Engineering module from Manus (10 pages, all interactive features working)
- [x] Import Harness Engineering module from Manus (8 pages + Simulator placeholder)
- [x] Add both as new sections under `/ai/` in siteConfig.ts
- [x] Progressive learning path: Prompt Engineering > Context Engineering > Harness Engineering
- [ ] Replace gradient placeholder images with proper hero illustrations (4 context engineering pages)

## Infrastructure

- [x] Deploy to Vercel
- [ ] Set up custom domain (if desired)
- [x] Code-split routes: entry 1,118 kB → 319 kB (626d067, D-025). The remaining warning is the three.js CanvasScene chunk (892 kB / 240 kB gz, within budget)
- [ ] Consider localStorage-based module completion tracking (#8 from audit)

## Future sections (no timeline)

- [ ] Life/Formation domain (`/life`) — faith, career, relationships
- [ ] Journal domain (`/journal`) — AI journal, building journal

## Verification harness (from the Phase 5 trial)

- [x] `scripts/site launch --preview`: drive a production build (vite build + vite preview), plus `scripts/site assets` to see which chunks a page fetched lazily
- [ ] `scripts/site back` (browser history) and console/page-error capture across in-app navigation (today `open` reports load-time errors only)
- [ ] Viewport holder should carry the run id so the documented cleanup check (`grep [.]verify/runs/<id>`) sees it
- [ ] Map `/design` (canvas review surface; reachable only by URL, so remounts need Back)
- [ ] Investigate: does Back after clicking "AI Education" loop because of the `/ai` → `/ai/prompt-engineering` redirect history entry? (possible product bug, unconfirmed)
- [ ] Label the volume bar's mobile menu button (second unnamed button at phone width)
- [ ] `THREE.Clock` deprecation warning logged once per canvas mount (three r185)
