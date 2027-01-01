# Phase 4: Atlas deploy, AI volume

Status: approved (2026-12-24), released to production 2026-12-25
Agent: devops · Date: 2026-12-24 · Preview only. Nothing went to production or `main`.

## Gate

- `3-qa.md` reads `Status: approved (2026-12-24)`, and its round 2 verdict is **PASS+NOTES** for commit `78b5c5f`.
- The owner said yes to a Vercel preview on 2026-12-24 ("ok let's proceed", answering whether DevOps should make a private preview and leave the live site as it is). `AGENTS.md` records the same approval. That yes covers a preview only.

## Commit

- QA passed `78b5c5f`. The branch `claude/project-thread-c5d0es` is at `7f135e4`, and `git diff --stat 78b5c5f HEAD -- client package.json vercel.json` is empty. The two later commits touch only `AGENTS.md` and `project-context/3-qa.md`.
- The preview was built from a clean, detached worktree of `78b5c5f` itself, so the untracked `.playwright-mcp/`, `.verify/`, `dist/` and `node_modules/` weren't uploaded. Vercel's metadata for the deployment records `gitCommitSha 78b5c5f583423eb84855bc81a2c22792dd1d7780`. The worktree was removed afterwards.
- No deploy config was changed. `vercel.json` (one rewrite of every path to `/index.html`) and the project's Vite preset were enough.

## Preview

| | |
|---|---|
| URL | https://learning-about-hwmjhkicl-xiongzhilim1s-projects.vercel.app |
| Deployment | `dpl_DHFsSisL8V274o2nPxnjHHNTYswa` |
| Inspector | https://vercel.com/xiongzhilim1s-projects/learning-about-ai/DHFsSisL8V274o2nPxnjHHNTYswa |
| Target | preview (`vercel inspect` shows `target preview`, and the API shows `target null`, no aliases) |
| State | Ready. The build ran `npm run build` on Vercel, and its only warning is the existing one about chunks over 500 kB |
| Command | `vercel deploy --yes`, with no `--prod` (Vercel CLI 54.4.1) |

## Is it private?

Yes. Only signed-in members of the Vercel team can open it.

- The project's setting, read through `GET /v9/projects/<id>` and not changed: `ssoProtection.deploymentType = "all_except_custom_domains"` (Vercel Authentication, standard protection). `passwordProtection` and `trustedIps` are null.
- Unauthenticated `curl` on `/`, `/atlas/ai`, `/atlas/ai/plates/memory-sleep` and `/ai/prompt-engineering` each returned `302` to the Vercel login at `https://vercel.com/sso-api`, with a `_vercel_sso_nonce` cookie. No page content came back.

## Checks

| Check | Result |
|---|---|
| Build on Vercel | Pass. Ready, "Build Completed", output deployed |
| Target is preview, not production | Pass. The project's production target is still `dpl_9hadhQriAVy6MXNRDmmqnuCFUTEU` (commit `8ec6fc8`) after the deploy |
| Live site untouched | Pass. `https://learning-about-ai.vercel.app/` still `308`s to `https://xiongzhilim.vercel.app/`, which returns `200` |
| Protection on the preview | Pass. `302` to Vercel login on all four paths |
| Home `/` | Not checked. Needs a signed-in browser |
| The Atlas `/atlas/ai` | Not checked. Needs a signed-in browser |
| Deep link `/atlas/ai/plates/memory-sleep` | Not checked. Needs a signed-in browser. The rewrite in `vercel.json` is what makes it load on a cold visit |
| Course page `/ai/prompt-engineering` | Not checked. Needs a signed-in browser |

I didn't make a protection bypass token or use `vercel curl`, because either would add a secret to the project's settings, and settings were out of scope. So the four page checks are the owner's to do: open the preview URL while signed in to Vercel, then try `/`, `/atlas/ai`, `/atlas/ai/plates/memory-sleep` typed straight into the address bar, and `/ai/prompt-engineering`. On each, look for the page itself (dark for the first three, cream for the course), not a blank screen or a 404.

## How production would be released (not done, each step needs the owner's yes)

The project has no Git integration (`link` is empty), so a push or a merge doesn't deploy anything by itself. Production goes out only from the CLI.

1. The owner checks the preview while signed in, and says yes to production.
2. The owner says yes to merging `claude/project-thread-c5d0es` into `main`, and the merge happens.
3. From a clean checkout of `main` at the merged commit: `vercel deploy --prod`. Or, as a shortcut with the same code, `vercel promote https://learning-about-hwmjhkicl-xiongzhilim1s-projects.vercel.app`. The project has no environment variables, so both give the same build.
4. Open `https://xiongzhilim.vercel.app/` and the same four paths, and check them the same way.

Domains, environment variables and Deployment Protection stay as they are. The live address `xiongzhilim.vercel.app` is reached through the project's domain setup, and nothing in this release needs it changed.

## How to roll back

- Production today is `dpl_9hadhQriAVy6MXNRDmmqnuCFUTEU` (commit `8ec6fc8`, "Tighten Digital Brain hero and transitions cards"). Note this ID before any release.
- If a release goes wrong: `vercel rollback dpl_9hadhQriAVy6MXNRDmmqnuCFUTEU`, or "Instant Rollback" on that deployment in the Vercel dashboard. This points production back at the old build without rebuilding. Then check `https://xiongzhilim.vercel.app/`.
- The preview needs no rollback. It doesn't touch production, and it can be left or deleted (`vercel remove <url>`) as the owner likes.
- If `main` was merged, revert the merge commit on `main` with the owner's yes, so the next deploy doesn't bring the release back.

## Sources

- `AGENTS.md`, `project-context/3-qa.md` (round 2 verdict), `vercel.json`, `package.json`, `vite.config.ts`, `.vercel/project.json`.
- `vercel project inspect learning-about-ai`, `GET /v9/projects/<id>`, `GET /v13/deployments/<id>` for the preview and for production, `vercel inspect <preview url>`, all read-only.
- `vercel deploy --yes` output, and unauthenticated `curl` against the preview and the live site.

## Assumptions

- The owner can sign in to the `xiongzhilim1s-projects` Vercel team in a browser, so the protected preview opens for them.
- Building from `78b5c5f` rather than `7f135e4` is right, because QA passed `78b5c5f` and the later commits are docs only.
- Guess: `xiongzhilim.vercel.app` is a domain on this same project, given that the project's own `.vercel.app` address redirects there. I didn't open the project's domain list.

## Open questions

1. After checking the preview signed in, is it ready for production, and should the branch be merged into `main` first (the steps above assume yes)?
2. Should the preview stay up for others to see? If so, they would need team access or a share link, and a share link changes protection, which needs its own yes.
3. QA's note on AC-09 is still open: does the owner accept it as superseded by the real dates?

## Production release (2026-12-25)

The owner said yes to going live ("we can push it?", 2026-12-24, after seeing the preview). The branch was fast-forwarded into `main` at `58ae6ed` and deployed with `vercel deploy --prod` from a clean export of `main`. Production is `dpl_3oqqmhrB6v3H8Xmdr4pzDc7KxZ7R`, aliased to https://xiongzhilim.vercel.app. A first identical production build (`learning-about-4xdh0ov11`) was made a minute earlier by the same command and is superseded.

Checked on the live site at 1280x900 and 390x844: `/`, `/atlas/ai`, `/atlas/ai/plates/memory-sleep`, `/ai/prompt-engineering` and `/about` all return 200, show their headings, have no console errors and no sideways scroll. Screenshots in `.verify/evidence/live/`.

Rollback: `vercel rollback dpl_9hadhQriAVy6MXNRDmmqnuCFUTEU` (the June 2026 build), or Instant Rollback in the dashboard.

## Courses release (2026-12-26)

- Approved by the owner on 2026-12-26 ("ok go ahead"), after courses QA PASS+NOTES and the copy fixes in 226ad78.
- `main` fast-forwarded to 226ad78 and pushed. Deployed with `vercel deploy --prod` from a clean `git archive main` export.
- Live: dpl_54ZE7zdGXqpbyy4xHxrAYj9gU2d7, aliased to xiongzhilim.vercel.app.
- A first deploy (dpl_7RcCHNQE1nujbKE9uRBns3Rsfix6) shipped the old content because the local `main` branch had not moved; only `origin/main` had. Lesson: update local `main` (or archive `origin/main`) before exporting.
- Checked live at 1280x900 and 390x844: /, /atlas/ai, /ai, the three course overviews and PE module 4 load with 0 console errors and no sideways scroll; the banner shows; no placeholders; no About links; /about lands on /.
- Rollback: `vercel rollback dpl_3oqqmhrB6v3H8Xmdr4pzDc7KxZ7R` (the 2026-12-25 Atlas release).

## Bitter Lesson layer release (2026-12-28)

- Approved by the owner on 2026-12-28 ("ok go", to QA and release if it passes). QA PASS+NOTES at a313880, five Low drawing defects left for the next pass.
- `main` fast-forwarded to 60ebce3 (local main moved too) and deployed with `vercel deploy --prod` from `git archive main`.
- Live: dpl_F22LvuDpVnbxBnJDyEJP76c13o1r on xiongzhilim.vercel.app.
- Checked live at 1280x900 and 390x844: /, /atlas/ai at Dec and Nov, the players view, plate IX (/atlas/ai/plates/absorb-trace), plate memory-sleep and a course page, 0 console errors, no sideways scroll.
- Rollback: `vercel rollback dpl_54ZE7zdGXqpbyy4xHxrAYj9gU2d7` (the 2026-12-26 courses release).

## Share preview release (2026-12-30)

- Approved by the owner on 2026-12-30 ("ok roll to prod for both").
- `main` fast-forwarded to 72155bf and deployed with `vercel deploy --prod` from `git archive origin/main`.
- Live: dpl_GxgaE2YhpnTWFgPGB2jUfbiE6eCD on xiongzhilim.vercel.app.
- Checked live: /, /atlas/ai, plate absorb-trace and the prompt engineering course return 200; the share tags, `/share.png` and `/icon.svg` are right; / and /atlas/ai at 1280x900 and 390x844 show 0 console errors. How the preview looks inside chat apps was not tested.
- Rollback: `vercel rollback dpl_F22LvuDpVnbxBnJDyEJP76c13o1r` (the 2026-12-28 Bitter Lesson release).

## Small fixes release (2027-01-01)

- Approved by the owner on 2027-01-01 ("ok proceed", to release if QA passes). QA PASS+NOTES at a249a18 (two Low notes on the phone plate).
- `main` fast-forwarded to b48c219 and deployed with `vercel deploy --prod` from `git archive main`.
- Live: dpl_NRa8YX5bxLcDrHVkGmpx8gvhu57x on xiongzhilim.vercel.app. Checked live at 1280x900 and 390x844: /, the Dec plate, Players, plate IX, the context course (caption shows) and harness Resources (no raw backticks), 0 console errors, no sideways scroll.
- Rollback: `vercel rollback dpl_GxgaE2YhpnTWFgPGB2jUfbiE6eCD` (the 2026-12-30 share preview release).
