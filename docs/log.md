# Project Log

Append-only record of actions taken on this project. Most recent first.

---

## 2026-07-05

### Session — Digital Brain immersive, step 6 first pass (BrainMesh v1, Beat 00 rest)

- Implemented the scene registries: `palette.ts` (CSS-var → hex bridge via 1x1 2D-canvas parse; three.js can't read oklch), `materials.ts` (`parchmentNode`, `faintEdge`), `lighting.ts` (`prelude` rig, key at the 0.6 photosensitivity ceiling), `cameras.ts` (`canonical` three-quarter state). Added the three `--canvas-*` tokens to `tokens.css` (spec Part 5 values, verbatim).
- Built `scene/BrainMesh.tsx`: five flat-shaded icosahedra (second at 0.5, satellites 0.42), hub-and-spoke `lineSegments` edges from `second`. Exposes `brainNodes` registry for later beats.
- `CanvasDirector` now holds the Beat 00 rest: applies canonical camera + prelude rig, renders BrainMesh, invalidates once. No scroll interpolation yet (step 7+).
- Canvas visibility unblocked: site cream moved from SiteShell's wrapper div to `<body>` (wrapper bg painted OVER the -z-10 canvas; body bg propagates behind it). Same `#F5F0E8`, zero visual change. All 11 `/digital-brain` sections verified opaque — no unplanned bleed-through; windows open at step 7.
- `/design` gained a transparent "Scene — Beat 00 rest" window section and now mounts the canvas — the style guide is the scene review surface.

**First-pass taste assumptions, awaiting Sean's eye:** icosahedra as the geometry family; hub-and-spoke edge topology (cross-brain reads flow through the working brain, mirroring PROTOCOL.md); second_brain slightly larger. Camera/light values are starting points.

**Verification:** build clean; scene chunk 240.4KB gz (+0.9KB, < 250KB); main chunk unchanged. NOT visually verified — no browser in this session. Per repo rules, not claiming done until reviewed at /design in a browser.

### Session — Digital Brain immersive, step 5 (FixedCanvas + empty CanvasDirector)

- Built `FixedCanvas` (gate + lazy mount, no three imports), `CanvasScene` (the only three/fiber importer → becomes the code-split chunk; `fixed inset-0 -z-10`, `pointer-events: none`, `aria-hidden`, `frameloop="demand"`), and `CanvasDirector` (empty skeleton, receives scroll progress; sole scene writer per rule 3).
- `PageShell` gained a `canvas` prop; enabled on `/digital-brain` only. `/design` stays canvas-free.
- Fixed `Type.tsx` TS break: R3F v9's JSX augmentation widens `ElementType`, collapsing JSX children inference to `never` for a polymorphic tag. Switched to `createElement`.

**Verification:** scene chunk split confirmed — `CanvasScene` 239.6KB gz (< 250KB budget); main chunk +2.3KB (339.9KB gz, still < 350KB). No CLS: canvas is `position: fixed`, mounts after first paint, no layout DOM. Gate paths (reduced motion / no WebGL2 / ≤768px / low memory) return null.

**Watch items:** empty scene already costs 239.6KB gz — ~10KB headroom before the drei/postprocessing imports at step 6. Both budgets are near ceilings; step 6 must import drei selectively and re-measure.

Next: step 6 — `BrainMesh` v1, Beat 00 material + lighting.

### Session — Digital Brain immersive, handoff steps 1–4 (plumbing before choreography)

Source spec: second brain, `1-projects/personal-site/page-digital-brain-immersive-spec.md` (Part 8 handoff plan). No R3F work this session by design.

- **Step 1 (`4806360`)**: installed `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `lenis`; `leva` + `@types/three` as devDependencies. Nothing beyond spec Part 2.
- **Step 2 (`6144ef7`)**: scaffolded `client/src/design/` per spec Part 5 — `tokens.css`, `motion.ts`, `scene/{palette,materials,lighting,cameras}.ts` (typed signatures, implementations land with beat work), `primitives/`, `docs/DESIGN_SYSTEM.md`.
- **Step 3 (`3ca7d1c`)**: motion tokens (5 `--dur-*`, 3 `--ease-*`) in `tokens.css`, imported by `index.css`, mirrored in `motion.ts`. Built `Reveal` (rise/split/uncover), `Type` (8 roles), `SectionShell` (beat + tone), `Cursor` (idle/link/node/text). Reduced motion is a first-class path in each.
- **Step 3 completion (`c5c1f72`)**: `/design` living style guide route rendering every primitive from `client/src/design`.
- **Step 4 (`fd86798`)**: `PageShell` wires Lenis (lerp 0.1, smoothWheel) + Framer Motion `useScroll`, exposes page progress via context for the future CanvasDirector, mounts `Cursor`. Scoped to immersive pages only; Lenis destroyed on unmount so other routes keep native scroll.

**Verification (step 4):** `prefers-reduced-motion` never instantiates Lenis (code path, reacts to live change) — verified. No CLS: PageShell adds no layout DOM; cursor is `position: fixed` — verified. Trackpad scroll feel matches spec config but needs a manual pass on real hardware — **flagged, not claimed**. Build clean; `three` confirmed absent from the bundle (code-split lands at step 5).

**Watch item:** main JS chunk is 337KB gz against the spec's 350KB first-load budget, pre-existing (radix + framer-motion + lucide). Needs attention before the scene chunk lands.

Next: step 5 — `FixedCanvas` + empty `CanvasDirector`, verify chunk-split and no CLS.

## 2026-05-23

### Session 4 — About Me page

**New page + nav + route:**
- Created `client/src/pages/AboutMe.tsx` — four-section page after iteration: Hero / 01 · Who I am / 02 · How I got here / 03 · What I keep returning to / Let's swap insights (CTA).
- Added `/about` route in `App.tsx`.
- Added "About" link to `SiteShell.tsx` desktop + mobile nav with `isAbout` location check, matching existing terracotta active-state styling.
- Fixed pre-existing wouter base-concatenation bug in `sections/ai/routes.tsx` — the inner `<Router base="/ai">` was prepending `/ai` to its redirect target, causing `/ai` to redirect to `/ai/ai/prompt-engineering`. Latent before; exposed when the new nav let users click "AI Education" from `/about`.

**Editorial design:**
- Each content section gets a small caps numbered eyebrow ("01 · WHO I AM"), a lucide icon in a tinted square (Anchor / Route / Flame), and a larger lead paragraph for magazine-style hierarchy.
- Formation section sits on dark `#2D2A26` with sage `#7B9E87` accents (icon, eyebrow, principle headers in peach `#F5C4A1`).
- Thesis is a left-bordered pull-quote in the Who I am section, with a separate "Where I'm leaning, for now:" stake line underneath.

**Voice rules (per user feedback, iterated through session):**
- Zero em-dashes anywhere on the page (user reads them as AI tell).
- Zero ellipses (user reads them as weak/uncertain).
- Long flowing comma-rich sentences over chopped staccato. Match user's LinkedIn synthesis cadence, not produced essay cadence.
- Voice intentionally avoids concrete numbers, shipped projects, or named moments/people — identity-first, CV proof lives on the LinkedIn link. Saved as `feedback_personal_writing_no_facts` memory.

**Content sources:**
- User-pasted LinkedIn synthesis + age-19 Air Force opener + thesis HMW.
- `~/Downloads/Resume_Lim Xiong Zhi_CA260428.pdf` for journey beats.
- `~/formation_brain/wiki/` (index, beauty, productive-tension, beholding, purpose, work-theology, intentional-living) for the formation voice — content paraphrased into user's register, credited inline via a link to Karpathy's LLM Wiki gist.

**Critical-lens audit applied** (Shreyas Doshi / Tim Keller / tech leaders) — landed: thesis ends with `?`, "I love life" paragraph closes on "That is what makes a small life beautiful", 2 Corinthians 3:18 + Shreyas credit added to "Transformation follows attention", "watching" → "building toward" in agentic-economy line, added spike sentence on second-brains ("only feels alive when it has opinions"), added "Where I'm leaning, for now:" stake under thesis, removed duplicate "I'm a Christian" from work-as-co-creation, cut "That, honestly, is part of why this site exists" from Beauty principle.

**Verified** in browser at 1280×900 and 390×844, multiple iterations through the session. Type check clean.

---

## 2026-05-21

### Session 3 — Context Engineering + Harness Engineering integration

**Phase 0 — Setup:**
- Added `text-sienna` and `bg-parchment` CSS custom color tokens to `index.css` (@theme block)
- framer-motion already present as dependency

**Phase 1 — Registry + routing scaffold:**
- Added Context Engineering and Harness Engineering sections to `siteConfig.ts` (3 sections total)
- Created `context-engineering/routes.tsx` + `ContextEngineeringLayout.tsx` (10 nav items, sienna accent, Compass icon)
- Created `harness-engineering/routes.tsx` + `HarnessEngineeringLayout.tsx` (8 nav items, sage accent, Network icon)
- Updated `sections/ai/routes.tsx` with 2 new route entries
- Updated `AiLanding.tsx` with section icons (MessageSquare, Compass, Network)

**Phase 2 — Context Engineering migration (10 pages):**
- Copied `data.ts` (733 lines) — 7 concepts, 6 approaches, 12 tenets, 28 sources, checklist, recipes, metrics
- Copied and adapted 10 pages: Home, MentalModel, Approaches, Tenets, Selector, Visualizer, Recipes, CaseStudies, Checklist, Sources
- Fixed data imports (`@/lib/data` → `@/sections/ai/context-engineering/lib/data`)
- Fixed font references (`var(--font-display)` → `'Fraunces', serif`)
- Replaced 4 CloudFront image URLs with gradient placeholders (Home, MentalModel, Approaches, Sources)
- Added `useTitle()` to all 10 pages
- Zero type errors after migration

**Phase 3 — Harness Engineering migration (9 pages):**
- Copied 6 content files (modules.ts 2,052 lines, sources.ts 815 lines, tenets.ts 412 lines, exercises, mentalModel, proficiency)
- Copied and adapted Pieces.tsx (LevelBadge, TenetChip, PageHeader, CompletionDot) — fixed imports, converted primary→sage, label-mono→inline
- Migrated 8 pages + created SimulatorPlaceholder ("Coming Soon")
- Stripped all Manus deps: Layout wrapper (8 pages), useModuleProgress (3 uses), useExerciseProgress (1), useAuth (1), trpc (4 calls)
- Rewrote Proficiency.tsx — replaced tRPC/auth with local state self-assessment
- Converted dark-mode styling to Workshop light mode across all pages: oklch→hex, emerald-300→600, panel→border bg-card, glow-border→shadow-sm
- Added Fraunces serif headings and Source Sans 3 body fonts throughout
- Added `useTitle()` to all 9 pages

**Phase 4 — Build verification:**
- `npx tsc --noEmit` — zero type errors
- `npm run build` — clean build (1,041 KB JS, 72 KB CSS)
- Zero Manus remnants (no cloudfront, ManusDialog, useAuth, trpc, Layout references)
- 26 total pages across 3 sections

---

## 2026-05-20

### Session 2 — Parent site scaffold + audit fixes

- Added per-page `<title>` tags via `useTitle` hook across all 10 pages (e.g., "Module 3: Persona & Tone | Sean Lim")
- Added OG meta tags and Twitter Card tags in `index.html` for social sharing
- Verified breadcrumbs hide correctly on section home, show full path on inner pages
- Created `docs/log.md`, `docs/decision_log.md`, `docs/todo.md` for persistent project tracking

## 2026-05-19

### Session 1 — Strip Manus + scaffold parent site

**Manus stripping (early session):**
- Imported Manus export zip, set up as `~/prompting-mastery`
- Stripped all Manus dependencies: auth (OAuth, JWT, session cookies), backend (Express, tRPC, Drizzle ORM, MySQL), AI chat playground (LLM proxy), Manus CDN images (replaced with gradient backgrounds), dashboard/admin pages
- Deleted ~40 unused Radix UI components, kept only 7 actually used (button, card, label, separator, sonner, spinner, tooltip)
- Fixed `sonner.tsx` to use local ThemeContext instead of removed `next-themes`
- Trimmed `package.json` from ~60 to ~20 dependencies
- Confirmed builds and runs locally as pure static Vite app

**Parent site scaffold (later session):**
- Created three-tier navigation architecture: SiteShell (site chrome) > SectionLayout (domain tabs) > PromptEngineeringLayout (content nav)
- Created `lib/siteConfig.ts` — domain/section registry pattern for extensibility
- Rewrote `App.tsx` with hierarchical routing: `/` > `/ai` > `/ai/prompt-engineering/*`
- Moved 7 page files + `courseData.ts` into `sections/ai/prompt-engineering/` feature folder
- Adapted `Layout.tsx` into `PromptEngineeringLayout.tsx` (stripped footer/logo, kept content nav)
- Created `SiteLanding.tsx` and `AiLanding.tsx` landing pages
- Added `vercel.json` with SPA rewrite rule
- Fixed wouter nested `Router base` bug (bases concatenate — inner router must use relative base `/prompt-engineering` not `/ai/prompt-engineering`)
- Updated `index.html` title to "Sean Lim"

**Audit (end of session):**
- Conducted full visual + content audit across all pages
- Identified 20 issues across design/UX and content quality
- Categorized into ship-blocking, high-impact/low-effort, high-impact/medium-effort, and content polish

### 2026-09-27 — Wayfinder map: portfolio-first site

- Charted the next phase as a wayfinder map on GitHub Issues: [#2 Portfolio-first site: find the way to a locked spec](https://github.com/xiongzhilim1/learning-about-ai/issues/2)
- Destination: a locked spec for a portfolio-first site (AI strategy, Deployed PM, Deployment Strategist roles, paid projects, speaking). /life and /journal ship as signposted placeholders. Design moves off the AI-generated look.
- Nine child tickets (#3 to #11) with native blocking. Research ticket #4 dispatched to a background agent.
- Resolved Positioning (#3): strategist who builds, claim on encoded judgment, lead audience deployment-role hiring managers. Added CONTEXT.md glossary.
- Resolved Design direction (#10): editorial print base, image-led teasers with text fallback, one outcome block per case study, sage and Fira Code dropped from portfolio pages. Logged D-021. Course restyle question passed to Fate of the courses (#8). Added Teaser and Outcome block to CONTEXT.md.

### 2026-10-17 — Verification Phase 1: verify skill + feature map

- Wrote `docs/verification/phase-1.md` (interview findings, feature areas, done criteria) per the verifier playbook, Phase 1.
- Added `scripts/site` (Playwright-over-CDP CLI: launch/doctor/stop, open/click/expect-text/page-state/snapshot/screenshot, brain-state/cpu-trace/heap-snapshot). One vite port + headless Chrome profile per run; evidence in gitignored `.verify/evidence/<run>/`.
- Added `.claude/skills/verify-learning-about-ai/` (SKILL.md with proof bar and judge rule) and a five-file feature map: site-navigation, approach-selector, exercise-library, practitioner-checklist, digital-brain.
- Committed dev-only `window.__brain` hook in CanvasDirector (636726d); confirmed absent from the prod bundle.
- Executed end to end once (run 20261017-143636): launch → doctor → approach-selector (result, reset, back, back-subtracts, deep-dive) → canvas mount, rest budget, leak cycle → stop. Evidence survived cleanup.
- Finding: each /digital-brain mount retains a WebGL renderer/context (1 → 6 after 5 in-app round trips), reproduced on the prod build without the hook. Logged to todo; not fixed.
- Finding: port 5173 is held by a vite from another checkout (orca proto-editorial); doctor now checks port ownership and server cwd.

### 2026-10-17 — Verification Phase 2-lite: planted-bug eval

- Planted 5 bugs plus 1 control in worktrees (`~/learning-about-ai-p2/cand-a..f`); ran 6 fresh verifier agents in parallel with identical briefs.
- Result: 5/5 caught with the right feature named, 0 false PASS, 0 false FAIL on the control. Recipe-alone catch rate 4/5: the selector back-subtracts assertion (`expect-text "14/18"`) passed on the bugged build; the verifier caught it from the snapshot.
- 13 map/harness defects logged in `docs/verification/phase-2-lite.md`; fixes 1–3 and 9 recommended before Phase 5.
- Applied all 13 fixes (`63d22c0`: expect-aria, --expect-frames, --expect-rest, doctor tree line, recipe rewrites). Reran a, b, d with fresh verifiers: a FAIL via the ranking assertion (recipe-alone catch now 5/5), d FAIL via the new frame assertions, control PASS+NOTES. Fixed two ordering defects the rerun exposed (About before Volumes, canvas mount after widget clicks). Worktrees and branches removed; evidence archived under `.verify/evidence/phase2-lite/`.

### 2026-10-17 — Verification Phase 5 trial: three agents on real tasks

- Live WebGL context count added to `brain-state` (`--expect-contexts`); the leak check no longer needs heap snapshots (`4618f2c`).
- Ran T1 fix-webgl-leak, T2 code-split-routes and T3 mobile-nav-a11y in parallel worktrees. Each had a separate implementer and verifier agent. All three verdicts were PASS+NOTES, and all three merged (`f7b1849`).
- T1: three's page-wide DFG LUT texture held a dispose listener per renderer; CanvasDirector now disposes it on unmount. Live contexts 6 → 1, dev and prod.
- T2: lazy-loaded top-level pages and the three volumes; entry chunk 1,118 kB → 319 kB.
- T3: mobile menu toggle gets an accessible name and `aria-expanded`; new `scripts/site viewport`; `nav-mobile` recipe.
- Post-merge smoke green. Results and lessons in `docs/verification/phase-5-trial.md`.

### 2026-12-20 — Atlas rebuild: agent sequence and Architect's review

- Added five subagents, `AGENTS.md` and a pointer in `CLAUDE.md` (D-027). `.gitignore` now keeps `.claude/agents/`.
- Wrote `project-context/0-review.md`. Status pending; the PM phase waits on approval.
- Committed `docs/research/top-personal-sites.md`.
- PRD approved. Built the AI volume at `/atlas` (`client/src/atlas/`), the courses now say "Course", and the site metadata says Xiong Zhi Lim. Details in `project-context/2-build.md`, status pending. QA has not run.

### 2026-12-23 — Atlas AI content grounded in the owner's notes

- Replaced the drafted plates, shapes, links and dates with ones from the owner's notes (D-030). Previewed privately first; approved.
- Build passes. Build approval (`2-build.md`) and QA are still pending.

### 2026-12-24 — Atlas redesign, steps 1 to 3

- Step 1, the five safer changes from `2b-design.md`: slim slider strip, twins on the map, phone sheet scrolls (checked for all 20 parts), phone lines only for the open part, a small map on each plate. The console 404 was `/favicon.ico`; an empty icon link stops it.
- Step 2, bold A: the map as one numbered atlas plate laid out from zone, parent and order, with a margin key and strata as the time slider. The flat map stays behind `?view=flat` and is the default on phones.
- Step 3, bold B: the plates under the map became a specimen sheet grouped by shape, replacing the plain list.
- Step 4, bold C, its own last commit: `/` opens the Atlas with an orbit drawing; one thread (Retrieval ≈ The ads funnel to Ads) because only that plate names an unopened volume. Courses and About moved to the Atlas menu and footer. All existing course routes still load.

### 2026-12-24 — Atlas QA round 1 fixes

- Fixed D-1 (sample dates kept all three Evals versions live), D-2, D-3, D-5, D-6 and D-7 from `3-qa.md`. D-4 was already met by the link's `aria-label`; no change. Checked in Chrome at both widths; evidence in `.verify/evidence/qa-fixes/`. QA runs again next.

### 2026-12-25: Atlas released to production

- Light QA passed on round 2 (PASS+NOTES, `78b5c5f`). A private preview was checked, then the owner said yes to going live.
- `main` fast-forwarded to the branch; production deploy `dpl_3oqqmhrB6v3H8Xmdr4pzDc7KxZ7R` at xiongzhilim.vercel.app. Live pages checked on desktop and phone.
- Backlog: the private learning map, and bringing the cream-themed courses and About page into the Atlas look.

### 2026-12-26: Courses and About in the Atlas look

- Built the approved courses design in order: `/ai` front door (`75756df`), About with words unchanged (`97c064d`), no dead ends with six redrawn figures and Simulator removed (`2dfd9df`), one course layout and module pages with their map place (`da0ab05`, `a587acd`, `6263a34`).
- Shared names (Techniques, Prompting levels, Harness levels), the review's clear-cut copy fixes, em dashes and ellipses removed from course text, and the approved 2026 banner with its sources.
- Checked all 43 course routes plus About in Chrome at 1280 and 390. Not pushed. Placeholders and gaps in `project-context/2-build.md`.

## 2026-12-26: courses release

Courses and About redesign built, About hidden, placeholders hidden, QA PASS+NOTES with copy fixes, and released to production (dpl_54ZE7zdGXqpbyy4xHxrAYj9gU2d7). Rollback: dpl_3oqqmhrB6v3H8Xmdr4pzDc7KxZ7R.

## 2026-12-28: Bitter Lesson layer on the Atlas

- Built the owner-approved design round: a Dec 2026 snapshot with an Outside the model band (The real world, The human), Choreographed flows and Hard-coded rules as parts, the harness, retrieval and evals reworded, five labelled links including the two RSI loops, and a 10x test lens. Links between zones two apart no longer stack up the left margin.
- Added the hand-drawn players view as a third view, fixed at Dec 2026, and plate IX, AI can absorb what leaves a trace ≈ A web of investors, with a new shape close to VIII.
- Checked in Chrome at 1280 and 390, every snapshot, 0 console errors. Sheets in `.verify/evidence/bitter-lesson-build/`. Commits `9e86b3a` to `750f19e`, not pushed, not deployed. `2-build.md` section pending.

## 2026-12-28: Bitter Lesson layer release

Dec 2026 snapshot, 10x lens, Outside the model band, players view and plate IX built, QA PASS+NOTES, released (dpl_F22LvuDpVnbxBnJDyEJP76c13o1r). Rollback: dpl_54ZE7zdGXqpbyy4xHxrAYj9gU2d7. Next pass: QA D1 to D5 (line crowding, tiny phone plate labels, players labels).

## 2026-12-30: Share preview

- Replaced the old "AI Education" share title and description with the Atlas wording, and added a preview image (`client/public/share.png`, option B, picked by the owner) and a ≈ tab icon. Every page shares the same preview, because the site is one static HTML file.
- Released to production (dpl_GxgaE2YhpnTWFgPGB2jUfbiE6eCD). Rollback: dpl_F22LvuDpVnbxBnJDyEJP76c13o1r.

## 2027-01-01: Small fixes from the QA notes

- Plate: lines between neighbouring zones turn inside the lower zone, lines into a cell land part way round its ring, margin lines sit further apart, and the inner loop label stacks beside its line (Bitter Lesson D1 to D3). Phone plate hides link labels and draws figure numbers at about 10px (D4). Players view labels moved off the rings and arrows (D5).
- Context course: the six approaches figure has a caption and a screen-reader description (courses D3). Harness course: inline code shows as code, not raw backticks (courses D4).
- Checked in Chrome at 1280 and 390, 0 console errors. Sheet `.verify/evidence/small-fixes/fixes-sheet.png`. Commits `9976f7e` to `00edc10`, not pushed, not deployed. `2-build.md` section pending.

## 2027-01-01: small fixes release

Seven QA fixes (map lines, phone labels, Players labels, context figure caption, harness inline code), QA PASS+NOTES, released (dpl_NRa8YX5bxLcDrHVkGmpx8gvhu57x). Next pass: figure 19 and the 7 and 12 numbers touching lines on the phone plate, and three Players labels on phone.
