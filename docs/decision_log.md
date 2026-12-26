# Decision Log

Records architectural and product decisions with rationale and alternatives considered.

Format: **Decision** / **Why** / **Alternatives considered** / **Sean's call**

---

## D-001: Separate repo, second brain tracks meta
- **Date**: 2026-05-19
- **Decision**: Prompting mastery lives in its own repo (`~/prompting-mastery`), not inside the second brain. The second brain project folder tracks decisions and status only.
- **Why**: PARA pattern — artifacts live outside, project folder tracks decisions. Keeps the brain lightweight.
- **Alternatives**: Monorepo inside second brain; git submodule
- **Sean's call**: Confirmed — separate repo

## D-002: Strip auth entirely (no localStorage replacement)
- **Date**: 2026-05-19
- **Decision**: Remove all auth without replacing it with localStorage-based progress tracking.
- **Why**: Public educational site doesn't need per-user progress initially. Simplest path to ship.
- **Alternatives**: localStorage progress tracking; anonymous sessions
- **Sean's call**: Confirmed — strip completely, revisit later

## D-003: Remove AI chat playground
- **Date**: 2026-05-19
- **Decision**: Remove the interactive AI chat/playground feature entirely.
- **Why**: Requires LLM API key and backend proxy — incompatible with static site. Can add back later with edge functions.
- **Alternatives**: Client-side with user's own API key; Vercel edge function proxy
- **Sean's call**: Confirmed — remove for now

## D-004: Pure static Vite build (no backend)
- **Date**: 2026-05-19
- **Decision**: Ship as a pure static Vite build with no backend.
- **Why**: Simplest path to Vercel deploy. All content is static (134KB courseData.ts). No dynamic data.
- **Alternatives**: Vercel serverless functions; edge runtime
- **Sean's call**: Confirmed

## D-005: Parent site scaffold with three-tier navigation
- **Date**: 2026-05-19
- **Decision**: Restructure into a personal site with hierarchical routing (`/` > `/ai` > `/ai/prompt-engineering`) and three-tier navigation (SiteShell > SectionLayout > ContentLayout).
- **Why**: Sean wants a personal site with AI education (frontier_brain), life/formation topics (formation_brain), and a journal. Scaffold should absorb new sections without restructuring.
- **Alternatives**: Keep as standalone prompt engineering site; subdomain per section; flat route structure
- **Sean's call**: Confirmed — scaffold now, don't need placeholders, just be ready to bring sections in

## D-006: Section registry pattern for extensibility
- **Date**: 2026-05-19
- **Decision**: Navigation components read from a `siteConfig.ts` registry rather than hardcoded nav items. Adding a section = registry entry + folder + routes file.
- **Why**: Three more modules coming (context engineering, harness engineering). Need to add sections without touching navigation components.
- **Alternatives**: Hardcoded nav with comments for future additions
- **Sean's call**: Confirmed (implicit — approved the plan)

## D-007: Deploy on Vercel (not GitHub Pages or Cloudflare)
- **Date**: 2026-05-20
- **Decision**: Deploy to Vercel free tier.
- **Why**: Zero-config for Vite, built-in SPA routing, preview deploys per PR. All three options (Vercel, GitHub Pages, Cloudflare Pages) are free — Vercel has the least friction for this stack.
- **Alternatives**: GitHub Pages (needs Actions workflow + 404.html hack for SPA); Cloudflare Pages (unlimited bandwidth but overkill)
- **Sean's call**: Confirmed — "stick with vercel plan"

## D-008: Project tracking files live in the repo, not the second brain
- **Date**: 2026-05-20
- **Decision**: `docs/log.md`, `docs/decision_log.md`, `docs/todo.md` live in `~/prompting-mastery/docs/`. Second brain project note stays high-level and links here.
- **Why**: Travels with the code, survives context resets, git gives free timestamps. Second brain project note was getting stale and embedded tracking was too sparse.
- **Alternatives**: Keep everything in the second brain project note; use GitHub Issues
- **Sean's call**: Confirmed — "the brain captures the summary and provides linkages over"

## D-009: Tracking file update rhythm — auto-write + /save-session safety net
- **Date**: 2026-05-20
- **Decision**: Claude auto-writes to tracking files throughout the session: decisions immediately when made, log + todo at natural milestones. `/save-session` command exists as a safety net before closing.
- **Why**: Decisions can't be reconstructed after context compaction (rationale, alternatives, sign-off are gone). Log and todo are lower risk (reconstructable from git). End-of-session-only saves would lose decision context to compaction in long sessions.
- **Alternatives**: Pure end-of-session save (risky for decisions); pure auto-write (no safety net if session ends abruptly); continuous write of everything (too disruptive)
- **Sean's call**: Confirmed — "you'll auto-write primarily, the /save-session skill is just a safety net before i close the session"

## D-010: Unified Workshop aesthetic with per-section accent colors
- **Date**: 2026-05-20
- **Decision**: All three sections share Fraunces/Source Sans 3/Fira Code/off-white canvas. Each gets its own accent: terracotta (prompt), sienna (context), sage (harness). Context Engineering's Cartographer aesthetic adapts easily. Harness Engineering's dark-mode blue-violet gets full light-mode conversion.
- **Why**: Three wildly different aesthetics would feel like three different sites. The Workshop identity is established and the context-engineering palette is already close. Harness is the outlier but must convert.
- **Alternatives**: Keep each section's original aesthetic; create a new shared neutral aesthetic
- **Sean's call**: Confirmed (approved plan)

## D-011: Defer Harness Simulator, ship everything else
- **Date**: 2026-05-20
- **Decision**: Ship all 10 context-engineering pages and 8 harness pages. Defer Simulator (show "Coming Soon") because it requires LLM backend. Add framer-motion as dependency (all 10 context pages use it).
- **Why**: Static site constraint. Simulator needs Claude API proxy. Everything else is pure client-side.
- **Alternatives**: Strip simulator entirely (no placeholder); build edge function proxy now; defer all of harness
- **Sean's call**: Confirmed (approved plan)

## D-012: Proficiency page — local state instead of tRPC/auth
- **Date**: 2026-05-21
- **Decision**: Rewrote Proficiency self-assessment from tRPC mutations + auth-gated queries to `useState` local state. Level selection works but doesn't persist across sessions.
- **Why**: Static site has no backend. tRPC and auth were the heaviest Manus deps. Self-assessment is still useful as a reading aid without persistence.
- **Alternatives**: localStorage persistence (viable, deferred to infra backlog); remove page entirely
- **Sean's call**: Pending review

## D-013: CloudFront images → gradient placeholders
- **Date**: 2026-05-21
- **Decision**: Replaced 4 CloudFront CDN image URLs (hero, mental-model, approaches, sources) with CSS gradient backgrounds + centered lucide icons. Same pattern used in prompt engineering section.
- **Why**: CloudFront URLs are Manus-hosted and will eventually expire. Gradients are zero-dependency and match the Workshop aesthetic.
- **Alternatives**: Download and self-host images; commission new illustrations; AI-generate replacements
- **Sean's call**: Pending review

## D-014: Dark-mode → light-mode color conversion for harness pages
- **Date**: 2026-05-21
- **Decision**: Converted all harness engineering pages from dark mode (oklch blue-violet, emerald-300/400, glow-border) to Workshop light mode (sage #5A7E66, emerald-600, border shadow-sm). Kept oklch accent colors in tenet content data (used at low alpha, subtle enough on light backgrounds).
- **Why**: Workshop design system is light-mode only. Dark mode colors on light background would be invisible or jarring.
- **Alternatives**: Support dark mode globally (scope creep); convert tenet accent colors to hex (76 occurrences, diminishing returns)
- **Sean's call**: Pending review

## D-015: Lenis scoped to PageShell, not global
- **Date**: 2026-07-05
- **Decision**: Smooth scroll (Lenis) mounts inside `PageShell`, used only by immersive pages (`/digital-brain`, `/design`). Other routes keep native scroll. Lenis is destroyed on PageShell unmount.
- **Why**: The spec's non-goals ban scroll-jacking site-wide; the AI-education pages have no scroll choreography and gain nothing from interpolated scroll. Scoping also keeps the surgical-changes rule intact.
- **Alternatives**: Global Lenis in App.tsx (simpler wiring, but touches every page); per-section Lenis (fights the one-continuous-stage principle).
- **Sean's call**: Pending review — implemented scoped.

## D-016: Motion tokens live in design/tokens.css, imported by index.css
- **Date**: 2026-07-05
- **Decision**: The five `--dur-*` and three `--ease-*` properties live in `client/src/design/tokens.css`, `@import`ed by `index.css`, mirrored in `motion.ts`.
- **Why**: Reconciles the session brief ("extend index.css") with spec Part 5 (tokens.css as single source of truth). One file owns motion; index.css stays the theme entrypoint.
- **Alternatives**: Inline in index.css `:root` (splits token ownership across two files as scene tokens arrive at step 5+).
- **Sean's call**: Pending review — recorded in DESIGN_SYSTEM.md as well.

## D-017: Canvas is opt-in per page via PageShell prop; chunk loads after first paint
- **Date**: 2026-07-05
- **Decision**: `FixedCanvas` mounts only when a page passes `canvas` to `PageShell` (`/digital-brain` yes, `/design` no). The three/R3F code lives in `CanvasScene`, lazy-imported after first paint behind the spec Part 2 gate (reduced motion, WebGL2, viewport, deviceMemory).
- **Why**: Spec's rendering topology puts FixedCanvas inside PageShell unconditionally, but /design is a 2D style guide — a GPU context there is pure cost. Post-first-paint loading keeps LCP prose-bound and mobile never requests the chunk.
- **Alternatives**: Unconditional canvas in PageShell (simpler, wasteful); separate ImmersiveShell component (more API surface for the same choice).
- **Sean's call**: Pending review — implemented opt-in.

## D-018: Site cream painted on body, not SiteShell's wrapper
- **Date**: 2026-07-05
- **Decision**: `#F5F0E8` moved from SiteShell's wrapper div inline style to a `body` rule in index.css. Wrapper is now transparent.
- **Why**: CSS paint order — a wrapper div's background paints over negative z-index descendants, so the fixed `-z-10` canvas was invisible on every page. Body's background propagates to the viewport and paints behind it. Same color, zero visual change, unblocks the whole canvas architecture.
- **Alternatives**: Canvas at z-0 with content lifted to z-10 (fights the spec topology; canvas would overlay the footer); per-page wrapper overrides (leaky).
- **Sean's call**: Pending review.

## D-019: /design is the scene review surface (amends D-017)
- **Date**: 2026-07-05
- **Decision**: `/design` now mounts the canvas and shows a transparent "Beat 00 rest" window. D-017 kept /design canvas-free; that held only while the style guide was 2D-only.
- **Why**: Scene primitives (materials, rigs, camera states) need the same review-against-real-output loop as 2D primitives. /digital-brain sections stay opaque until step 7, so /design is the only place to see the scene.
- **Alternatives**: Reviewing on /digital-brain directly (requires opening hero windows early, conflating step 6 and 7); a dev-only leva scene route (invisible to design review).
- **Sean's call**: Pending review.

## D-020: BrainMesh v1 taste assumptions (first pass)
- **Date**: 2026-07-05
- **Decision**: (1) Nodes are flat-shaded icosahedra — crafted low-poly, not smooth chrome. (2) Edge topology is hub-and-spoke from `second`: cross-brain reads flow through the working brain, so the wire mirrors PROTOCOL.md rather than an arbitrary mesh. (3) `second` renders slightly larger (0.5 vs 0.42).
- **Why**: Each choice argues something true about the system; none is decorative. All three are one-line changes if the browser check disagrees.
- **Alternatives**: Spheres (reads as generic dataviz); full mesh edges (implies peer-to-peer writes, which the protocol forbids); uniform sizes (hides the working brain's role).
- **Sean's call**: Pending — review at /design.

## D-021: Portfolio design direction is editorial print
- **Date**: 2026-10-04
- **Decision**: The portfolio uses Editorial print as its base: paper `#FAF7F2`, terracotta as the only spot ink, light Fraunces for display and body, Source Sans 3 only for small labels, hairline rules, and no cards, shadows, icon badges, gradients, sage or Fira Code. Case studies show up as image-led teasers (text-excerpt fallback), and each one opens with a single outcome block. Detail: [issue #10](https://github.com/xiongzhilim1/learning-about-ai/issues/10#issuecomment-5981054342).
- **Why**: Sean found editorial the cleanest and crispest of the three prototypes. The gallery's "show the work" teaser and the instrument's scannable outcome row each address what hiring managers look for (#4) without bringing in the gallery's sparse chrome or the instrument's cold one-sheet feel.
- **Alternatives**: Technical instrument as lead (rejected: rigorous but reads like a resume); work-first gallery as lead (borrowed only the teaser); text-only teasers (fallback only).
- **Sean's call**: Approved. Whether to restyle the courses is deferred to #8.

## D-022: Verification harness is a repo CLI over Playwright + installed Chrome
- **Date**: 2026-10-17
- **Decision**: `scripts/site` drives a headless Google Chrome through `playwright-core` (devDependency; the CLI spawns Chrome itself and connects over CDP). Each run gets its own vite port, Chrome profile and CDP port. Run state in `.verify/runs/`, evidence in `.verify/evidence/` (both gitignored). `.gitignore` now ignores `.claude/*` but keeps `.claude/skills/` so verify skills live in the repo.
- **Why**: Named short commands make common moves cheap and repeatable, and they log trigger→result for every step, which the proof bar needs. A persistent per-run Chrome keeps in-app state across commands and lets two verifiers run side by side. `playwright-core` with the installed Chrome avoids a browser download and adds no runtime/server dependency.
- **Alternatives**: Playwright MCP only (no per-run isolation, no command log, not scriptable by later phases); full `playwright` package (downloads browsers); Puppeteer (no gain).
- **Sean's call**: Approved playwright-core and the hook (2026-10-17).

## D-023: `window.__brain` lives in CanvasDirector, dev-only
- **Date**: 2026-10-17
- **Decision**: The canvas debug hook is a read-only getter on `window.__brain`, set in `CanvasDirector` behind `import.meta.env.DEV`, removed on unmount. Exposes beat, nodes, frames since mount, camera, renderer.info.
- **Why**: CanvasDirector is the only module allowed to write to the scene (rule 3), so it is the one place that knows scene state. The DEV guard keeps it out of production bundles (verified by grep of `dist/`).
- **Alternatives**: Hook in BrainMesh (knows nodes, not camera/renderer); data attributes on the canvas wrapper (forces re-renders, leaks debug state into prod DOM).
- **Sean's call**: Approved (2026-10-17).

## D-024: Fix the WebGL leak by disposing three's shared DFG LUT on unmount
- **Date**: 2026-10-17
- **Decision**: `CanvasDirector` disposes the page-wide DFG LUT texture (reached via `gl.properties.get(material).uniforms.dfgLUT`) in a layout-effect cleanup, which removes the per-renderer dispose listener that kept old renderers and contexts alive.
- **Why**: This is the root cause (heap retainers: 6 listener closures after 5 visits). It is placed in CanvasDirector per rule 3, and verified 6 → 1 contexts in dev and prod with no visual change.
- **Alternatives**: `gl.dispose()` (doesn't remove the listener); importing three's private `getDFGLUT` (deep import, breaks on upgrade); a different material (changes the look); patching R3F/three (vendor patch to maintain).
- **Risk**: It relies on three internals. A three upgrade could silently break it, and the `db-canvas-leak` check (`--expect-contexts 1`) is the tripwire.
- **Sean's call**: Merged after a PASS+NOTES verdict (2026-10-17).

## D-025: Code-split at two levels: top-level pages and each AI volume
- **Date**: 2026-10-17
- **Decision**: `React.lazy` for About, Design, DigitalBrain, AiRoutes, and each of the three volume route modules. One `Suspense fallback={null}` inside SiteShell's Switch, and one inside SectionLayout so the volume bar stays up. NotFound stays an eager import. No `manualChunks`, and no change to `chunkSizeWarningLimit`.
- **Why**: The entry chunk drops from 1,118 kB to 319 kB. Splitting only AiRoutes would leave a ~570 kB volumes chunk; per-page splits inside volumes add diff for no gain.
- **Alternatives**: A single top-level Suspense (would blank the volume bar while loading); a spinner/skeleton fallback (chunks load fast; the brief asked for minimal).
- **Sean's call**: Merged after a PASS+NOTES verdict (2026-10-17).

## D-026: Mobile nav toggle naming, and how the verifier holds a viewport
- **Date**: 2026-10-17
- **Decision**: The toggle's accessible name changes with its state ("Open menu" / "Close menu"), plus `aria-expanded`, with no `aria-controls` (the menu only exists in the DOM when open). `scripts/site viewport` holds `Emulation.setDeviceMetricsOverride` in a detached CDP holder process, with `mobile: false` and DPR 1.
- **Why**: The state-aware name is what the brief asked for and reads clearly to screen readers. The holder is the only approach that survives the CLI's per-command reconnect without the viewport snapping back to the window size, which would trip the 768px canvas gate.
- **Alternatives**: A fixed "Menu" name with `aria-expanded` only (the more common ARIA pattern, and still an option); re-applying emulation on every connect (resize flicker); `Browser.setWindowBounds` (headless clamps windows to at least 500px); relaunching Chrome per viewport (loses the tab).
- **Sean's call**: Merged after a PASS+NOTES verdict (2026-10-17).

## D-027: Atlas rebuild runs on a five-agent, gated sequence
- **Date**: 2026-12-20
- **Decision**: Architect, Product Manager, Designer+Frontend, QA and DevOps subagents in `.claude/agents/`, one handoff document each in `project-context/`, each gated on the previous document and the user's approval. Sequence in `AGENTS.md`.
- **Why**: Keeps AAMAD's paper trail and gates without its overhead, which targets multi-agent apps.
- **Alternatives**: Full AAMAD install (nine roles, evals and security docs, runtime adapters); no process
- **Sean's call**: Asked for the lightweight version with callable personas; setup pending review

## D-028: The Atlas is the direction for the site redo
- **Date**: 2026-12-20
- **Decision**: Volumes, a data-driven map per volume, plates that link across volumes, and a time slider. AI volume first.
- **Why**: The format itself shows pattern-finding across fields, and it can grow as the learning does.
- **Alternatives**: The other directions in the three-directions write-up
- **Sean's call**: Approved. Its dark look covers the Atlas only for now; D-021 is untouched elsewhere.

## D-029: First Atlas increment, site name, and no Vercel until it is ready
- **Date**: 2026-12-20
- **Decision**: Build the AI volume at `/atlas` first and leave the home page alone. The site's name is Xiong Zhi Lim. Work is pushed to GitHub but not deployed to Vercel until it reaches a good level of quality and completeness.
- **Why**: The build can be reviewed without changing the live site.
- **Alternatives**: Replace the home page now; preview on every push
- **Sean's call**: Approved

## D-030: Atlas AI content comes from the owner's notes
- **Date**: 2026-12-23
- **Decision**: Plates, shapes, links and slider dates in the AI volume are taken from the owner's own notes, replacing the drafts Claude wrote for the sandbox. Eight drawn plates, five shapes, five dated stops (May to Nov 2026). Memory moves out of the context window and feeds it; Skills, Sub-agents and Runtime join the map. Provenance per plate is kept in a comment in `plates.ts`, not on the page. Undrawn ideas with nothing behind them in the notes stay, marked draft in code.
- **Why**: The user asked where the drafts came from and wanted the map to reflect their own thinking.
- **Alternatives**: Keep the drafts; show provenance labels on the page (used in the private preview only)
- **Sean's call**: Reviewed a private preview, then approved putting it in the code (2026-12-23). The 2D map with a time slider stays.

## D-031: A UI/UX design review joins the Atlas sequence; QA stays light
- **Date**: 2026-12-23
- **Decision**: New `ui-ux-designer` agent (phase 2b). It reviews the built Atlas before the build is approved and shows each proposal as a before-and-after picture on one comparison sheet. QA is trimmed to what a visitor sees and does. A short SAD (`2a-sad.md`, one to two pages, written by the architect) describes the Atlas as built and how further volumes fit in.
- **Why**: The Atlas is a static frontend with little integration risk, so design quality is the bigger risk. The user decides by looking, not reading.
- **Alternatives**: Keep design inside `designer-frontend` (the builder grading its own design); a full AAMAD-style SAD and QA
- **Sean's call**: Asked for it (2026-12-23)

## D-032: The atlas plate is laid out by rule, and phones open on the flat map
- **Date**: 2026-12-24
- **Decision**: Bold A places every figure from zone, parent and order (zones stacked, roots in a row, a part with children drawn as a cell with its cells in the middle and the rest on a ring). No part has hand-placed coordinates. Phones open on the flat map; the plate is one tap away and stacks there.
- **Why**: Hand-placed coordinates would break for other dates and other volumes. At 390px the drawing shrinks to about 40 percent and its numbers cannot be read, so the flat map stays the phone default, as the scope update allows.
- **Alternatives**: Hand-placed positions per part (closer to the mockup, but per date and per volume); a separate phone drawing (not designed yet)
- **Sean's call**: Not yet asked; shown as screenshots for review

## D-033: Home-page threads are drawn only from plate fields
- **Date**: 2026-12-24
- **Decision**: On the Atlas home page, a thread joins AI to an unopened volume only when a drawn plate lists that volume among its fields. Today that gives one thread, to Ads.
- **Why**: The design review called the mockup's threads a guess; the task asked for threads only where data supports them.
- **Alternatives**: Draw the mockup's three threads by hand; add an explicit "reaches" field to plates (a data change the owner has not asked for)
- **Sean's call**: Not yet asked

## D-034: Course fixes from the PM review
- **Date**: 2026-12-26
- **Decision**: Take all five priorities in `5-courses-review.md`: a courses front door, reframe the first-person "Story:" tips, date facts that age, one vocabulary across courses, close dead ends. Course text follows the owner's voice rules (no em dashes or ellipses).
- **Why**: The stories were generated, not the owner's, and the courses should read in one voice and agree with the Atlas.
- **Alternatives**: Leave the courses as they are until a full rewrite; fix copy only
- **Sean's call**: Approved all five (2026-12-26). A deeper lesson rewrite is undecided.
