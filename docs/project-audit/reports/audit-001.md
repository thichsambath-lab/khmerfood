# Taste of Khmer — Audit report 001 (initial)

Date: 2026-11-29, snapshot 14:54 +07:00. Auditor: independent project auditor.
Scope: all repositories, branches and worktrees under `E:\TasteOfKhmer`.

## A. Executive summary

The project has a working Next.js foundation and three page-level design implementations, but nothing is reviewed, approved or merged to `main`. Reviewed tasks: **0/17**.

- **Verified working:** the D01+D02 integration branch (3285023), the D03 homepage branch and the D04/D05 branch all pass token checks, styling audit, typecheck, lint, unit tests and production build in the auditor's own clean-checkout runs. E2E tests were not run by the auditor.
- **Critical problem:** D04/D05 is being built twice. Agent A committed a prototype at 9e0a7e4 on a branch without D03. A second, unreported agent B is building a larger D04/D05 on the D03 branch in `khmer-food-d04d05-explorer`, uncommitted, and was running tests during the audit.
- **Baselines have diverged:** D03 lacks D01's final handover (55fc6cd); D04/D05 and I02 lack D03. The D04/D05 branch has unresolved merge-conflict markers committed in `docs/PROGRESS.md`.
- **Real data is not on any committed page.** I02 has an uncommitted adapter that imports dataset v0.2.0 (686f084), but the dataset is now at b0cc15f (22 recipes, 134 dishes) and recommends a different export folder.
- **Previously reported revisions are out of date:** D03 is at 9f9a78f (not 491898d), the dataset is at b0cc15f (not 686f084). D06/D07 show no sign of having started.

## B. Task dashboard

| Task | Status | Branch @ commit | Integration state |
|---|---|---|---|
| D01 Design foundation | In review | design/D01-shared-design-system @ 55fc6cd | Tokens (187aa8f) in integration/d01-d02; final docs 55fc6cd not in integration or D03 |
| D02 Technical foundation | In review | worktree-foundation+D02… @ fcaf5f8 | In integration/d01-d02 @ 3285023 (local) |
| D03 Homepage | In review | design/D03-home @ 9f9a78f | Not integrated; contains 3285023, not 55fc6cd |
| D04 Explore | In review (A) + In progress duplicate (B) | A: design/D04-D05-explorer-details @ 9e0a7e4; B: design/D04-D05-food-explorer, uncommitted | Not integrated |
| D05 Dish details | same as D04 | same as D04 | Not integrated |
| D06 Recipe & cooking mode | Not started (assignment unconfirmed) | — | — |
| D07 My Kitchen | Not started (assignment unconfirmed) | — | — |
| D08 AI interfaces | Not started | — | — |
| D09 Map & culture | Not started | — | — |
| D10 Cookbook & navigation | Not started | — | — |
| D11 Cross-page review | Not started | — | — |
| I01 Shared frontend foundation | Not started | — | — |
| I02 Data adapter & discovery | In progress (uncommitted; task file still "Not started") | implementation/I02-central-dataset @ 9e0a7e4 + working tree | — |
| I03 Recipe & kitchen tools | Not started | — | — |
| I04 AI backend & UI | Not started | — | — |
| I05 Culture, map, cookbook | Not started | — | — |
| I06 Final integration & QA | Not started | — | — |

Detail per task: `TASK_REGISTER.md`.

## C. Agent dashboard

| Agent | Doing now | Completed (claimed) | Blocked |
|---|---|---|---|
| D01 | Idle (clean) | Design system + final handover 55fc6cd | Owner approval ADR-11/ADR-12; reviewer |
| D02 | Idle | Foundation + integration 3285023 | Reviewer; ADR-15/ADR-23 |
| D03 | Doc corrections (9f9a78f at 14:50) | Homepage + shared components | ADR-11/12/23; reviewer; I01 owner |
| D04/D05 agent A → I02 | I02 adapter, uncommitted, still writing files at 14:45 | D04/D05 prototype 9e0a7e4, v0.2.0 dataset review | Using stale dataset and a base without D03 |
| D04/D05 agent B (unidentified) | Second D04/D05 on D03 base, uncommitted, Playwright running at 14:48 | Nothing committed | Duplicates agent A |
| D06/D07 | No worktree found | — | Awaiting confirmation |
| Dataset agent | Khmer Wikipedia research; working tree still changing | v0.2.0, v0.3.0 (2bfad70), v0.3.0 (b0cc15f) | Licensing decisions |

## D. Dataset dashboard (verified at b0cc15f)

| Measure | Count |
|---|---:|
| Unique dishes | 134 (116 top-level, 18 variations) |
| Publishable dishes | 103 |
| Recipes with ingredients + steps | 22 |
| Recipes with a source serving size | 6 |
| Publishable recipes | 20 |
| Publishable, commercial use allowed | 14 (3 CC BY 4.0, 11 CC BY-SA 4.0) |
| Publishable, non-commercial only | 6 (CC BY-NC 2.5) |
| Ingredients / aliases | 165 / 780 |
| Photographs | 58 (87 dishes without photo) |
| Cooking videos | 0 |
| Provinces | 25 (19 need research) |
| Culture articles | 12 |
| Sources | 171 |
| Permission requests | 9 drafts, none sent |
| Khmer strings AI draft / human reviewed | 1097 / 0 |

- Attribution: 0 recipes missing source, licence or attribution; 0 media missing licence.
- Contract exports: educational 110 dishes / 22 recipes; commercial 110 dishes / 15 recipes.
- Website integration: no committed branch uses real data. I02 (uncommitted) imports v0.2.0 `exports/frontend/`.
- Dataset docs drift: README says v0.2.0; CHANGELOG has no 0.3.0 entry; "0.3.0" is used for two commits; no tags.

Detail: `DATASET_STATUS.md`.

## E. Changes since last report

This is the first audit report. Compared with the previous agent reports supplied by the owner:

| Item | Reported | Actual |
|---|---|---|
| D01 handover | 55fc6cd | 55fc6cd — confirmed; token files unchanged since 187aa8f |
| D02 | Implemented | Implemented, In review, in integration/d01-d02 3285023 — confirmed |
| Integration | integration/d01-d02 @ 3285023 | Confirmed; still the only integration branch; not on main |
| D03 | 491898d, final sync requested | Head 9f9a78f. Synced with 3285023 (merge 56653ad) but **not** with D01 55fc6cd |
| D04/D05 | Handover 9e0a7e4 | Confirmed, **plus an unreported second implementation in progress** |
| D06/D07 | Assignment prepared | No branch, worktree or claim found |
| I02 | Assigned to D04/D05 agent | Work in progress in `khmer-food-i02`, uncommitted, task file unclaimed |
| Dataset | v0.2.0 686f084 | b0cc15f (labelled v0.3.0), two commits later |

## F. Issues and conflicts

### Critical
- **F-1 Duplicate D04/D05 implementations.** `khmer-food-d04-d05` (9e0a7e4, committed) and `khmer-food-d04d05-explorer` (uncommitted, active). Agent B's task files claim D04/D05 "In progress" and wrongly describe A's work as "small uncommitted work". B also edits D03-owned `FoodCard.tsx`, `food/types.ts`, `FoodSearch.tsx`.

### High
- **F-2 Uncommitted work at risk:** I02 (adapter, 9 modified contract files, 1.15 MB snapshot, 144 assets) and D04/D05 B (~25 files).
- **F-3 Diverging bases:** D03 lacks 55fc6cd; D04/D05 A and I02 lack D03. Dry merge D03 + D04/D05 A conflicts in `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json`.
- **F-4 Committed conflict markers:** `design/D04-D05-explorer-details:docs/PROGRESS.md` lines 46, 53, 55; the D01 and D02 table rows are missing.
- **F-5 I02 on stale data:** pinned to 686f084 `exports/frontend/`; dataset recommends `exports/contract/` and is at b0cc15f. I02 also changes D02's default `DATASET_MODE` to `dataset` and edits `src/types/*` without a recorded decision.
- **F-6 Duplicate components and two styling methods:** D03 CSS Modules vs Tailwind utilities elsewhere; separate search, card and save components in D04/D05 A; D04/D05 A and I02 render the old D02 header.
- **F-7 No reviewer on any task; ADR-11, ADR-12, ADR-23 Proposed.**

### Medium
- F-8 ADR-12 has two texts; D03's assistant (368 px) follows the original, D01 proposes 360–420 px.
- F-9 16 of 22 recipes have no serving size; D06/I03 must disable scaling for them.
- F-10 CC BY-SA 4.0 (12 recipes) treated as commercial-compatible; share-alike obligations and AI adaptations not addressed.
- F-11 Status docs out of date: `main` PROGRESS.md/README still the scaffold; each branch's PROGRESS shows only its own tasks; test counts differ (165 vs 166); stale commit references (`D04_D05_DATASET_HANDOVER.md` cites D03 at 9bfe4c9; `INTEGRATION_PLAN.md` §B says D03 is uncommitted).
- F-12 `INTEGRATION_PLAN.md` says `bg-canvas` is retired but also lists it; D01 handover tells agents to use it.
- F-13 E2E cannot be run in parallel across worktrees: all use port 3200 with `reuseExistingServer`.
- F-14 Dataset versioning: "0.3.0" reused, no tags, README/CHANGELOG stale.

### Low
- F-15 D04/D05 A JSX on single 1,000+ character lines.
- F-16 All commits authored "Ritmada"; agent identity not traceable.
- F-17 Untracked `web/` and `.rayu/` in the `main` worktree.
- F-18 CI workflow exists but has never run (no remote).

No secrets found in tracked files (pattern scan of D03 and D04/D05 branches; dataset scan found one benign word match). `.env.example` only.

## G. Decisions required

1. DEC-1 Which D04/D05 implementation continues; stop the other.
2. DEC-2 ADR-11 token values.
3. DEC-3 ADR-12 version.
4. DEC-4 ADR-23 shared components + assign I01 owner.
5. DEC-5 Styling method (Tailwind utilities vs CSS Modules).
6. DEC-6 Next integration baseline and who merges.
7. DEC-7 Dataset release for I02; require tags and unique versions.
8. DEC-8 Licence profile; CC BY-SA and CC BY-NC handling.
9. DEC-9 Whether I02 may change D02's data-mode default and types.
10. DEC-10 Reviewers for D01–D05.
11. DEC-11 Confirm D06/D07 assignment and base.
12. DEC-12 AI provider.
13. DEC-13 Project licence.
14. DEC-14 Is D10 navigation already covered by D03?

Detail: `DECISION_REGISTER.md`.

## H. Recommended next assignments (proposal; owner approves)

- **Act now:** stop one D04/D05 agent (DEC-1); ask I02 and D04/D05 B to commit on their own branches; fix the PROGRESS.md conflict markers if branch A is kept; pause I02 until DEC-7.
- **Next baseline:** D03 9f9a78f + D01 55fc6cd (expected conflict: `docs/PROGRESS.md` only). Integrator: owner or D02 agent. Then merge the chosen D04/D05, re-run all gates including e2e.
- **Then in parallel:** D06, D07, D09 (design) from the new baseline; I02 restarted on the new baseline against a tagged dataset release; dataset research continues.
- **Standby:** D01 (ADR feedback), D02 (integration), D03 (review feedback).
- **Dependencies:** D08 ← D04, D06, ADR-12. I03 ← D06, D07, I01. I04 ← I02, I03, D08, AI provider. I05 ← I01, I02, D09, D10. D11/I06 last.
- **Do not start yet:** D08, D10, D11, I03–I06; any new branch from 3285023, 9e0a7e4 or the D04/D05 B worktree.
- **Do not integrate yet:** 9e0a7e4 as-is; any I02 work pinned to v0.2.0; `web/`.

## I. Verification evidence

### Commands executed by the auditor

Discovery (read-only):
```
git -C E:\TasteOfKhmer\khmer-food worktree list
git -C E:\TasteOfKhmer\khmer-food branch -a -vv
git -C E:\TasteOfKhmer\khmer-food log --oneline --graph --all --decorate -n 60
git -C <each worktree> status --short --branch
git merge-base --is-ancestor <commit> <branch>
git grep -n -E '^(<<<<<<<|>>>>>>>|=======$)' <branch> -- .
git diff --stat 187aa8f 55fc6cd -- design-system/          # empty
git merge-tree --write-tree --name-only 9f9a78f 55fc6cd     # CONFLICT docs/PROGRESS.md
git merge-tree --write-tree --name-only 9f9a78f 9e0a7e4     # CONFLICT PROGRESS.md, en.json, km.json
git remote -v                                               # empty in both repos
```

Gates on clean `git archive` exports in `%TEMP%\tok-audit\{int,d03,d0405}` (Node 24.22.1, pnpm 9.15.9, `pnpm install --frozen-lockfile --prefer-offline`):

| Check | 3285023 (integration) | 2e4643c (D03; code = 9f9a78f) | 9e0a7e4 (D04/D05 A) |
|---|---|---|---|
| `pnpm tokens:verify` | exit 0, matches 187aa8f | exit 0 | exit 0 |
| `pnpm tokens:check` | OK | OK | OK |
| `pnpm audit:styling` | PASS 108 files | PASS 142 files | PASS 111 files |
| `pnpm typecheck` | exit 0 | exit 0 | exit 0 |
| `pnpm lint` | exit 0 | exit 0 | exit 0 |
| `pnpm test` | 17 files / 166 passed | 19 files / 178 passed | 17 files / 166 passed |
| `pnpm build` | exit 0, ✓ globalNotFound | exit 0 | exit 0 |
| `pnpm e2e` | not run | not run | not run |

`git diff --stat 2e4643c 9f9a78f`: 2 files, 4 lines (`docs/tasks/D03.md`, `docs/design/evidence/D03/report.json`).

Dataset counts: read-only Node script over `taste-of-khmer-dataset/data/*.json` and `exports/contract/*/index.json` at b0cc15f. Dataset test/validate scripts were **not** run because they write files.

### Reported by agents, not re-run by auditor
- D02/D01: 58 e2e passed / 5 skipped.
- D03: 75 e2e passed / 0 skipped; production contract and foundation audits PASS.
- D04/D05 A: 20 responsive views PASS via `scripts/capture-discovery.mjs`.
- Dataset: 0 validation errors (committed report from before b0cc15f).

### Not verified
- Agent B and I02 uncommitted work (in progress).
- Visual appearance (owner's decision).
- Browser accessibility.

## J. Message for ChatGPT

```
Taste of Khmer — independent audit report 001 (2026-11-29, 14:54 +07:00)

Context: Taste of Khmer is a bilingual (Khmer/English) Cambodian food encyclopedia and cooking site. One Next.js 16.4.6 app (pnpm, Tailwind v4, next-intl), local Git only (no remote, nothing pushed, nothing merged to main). Tasks: D01–D11 (design) and I01–I06 (implementation). A separate dataset repo (taste-of-khmer-dataset) supplies data. I am the independent auditor; I ran checks myself on clean exports of committed branches. I did not run e2e tests.

Reviewed/approved tasks: 0 of 17. No reviewer is assigned anywhere.

Verified task state:
- D01 Design system: In review, design/D01-shared-design-system @ 55fc6cd. Token values unchanged since 187aa8f, which is what the app uses. ADR-11 (tokens) and ADR-12 (AI panel; D01 proposes a 360–420px revision) still Proposed.
- D02 Technical foundation: In review, combined with D01 in integration/d01-d02 @ 3285023 (the only shared baseline). My run: tokens/styling gates pass, typecheck and lint clean, 166/166 unit tests, build passes.
- D03 Homepage: In review, design/D03-home @ 9f9a78f (not 491898d). Contains 3285023 but NOT D01's final 55fc6cd. My run: all gates pass, 178/178 unit tests, build passes. Provides the shared header/footer/FoodCard/FoodSearch/FloatingAssistant set, proposed as shared components in ADR-23 (Proposed; needs D02 and an I01 owner).
- D04/D05 Explore + Dish details: TWO implementations exist.
  A) design/D04-D05-explorer-details @ 9e0a7e4, committed, In review. Built on 3285023 + D01 55fc6cd, without D03. Small prototype with its own search box, cards and save button. My run: gates pass, 166/166 tests (no new tests), build passes. Its docs/PROGRESS.md has committed merge-conflict markers.
  B) An unreported second agent in worktree khmer-food-d04d05-explorer (branch design/D04-D05-food-explorer, based on D03) is building a larger D04/D05 that reuses and edits D03's components. Uncommitted, actively running tests during the audit.
- I02 Dataset adapter: In progress in worktree khmer-food-i02, all uncommitted, task file still says Not started. Imports dataset v0.2.0 (686f084) exports/frontend and changes D02's default data mode and type files.
- D06/D07: no branch, worktree or claim found. Not started.
- D08–D11, I01, I03–I06: Not started.

Dataset (verified at b0cc15f, newer than the reported 686f084; labelled v0.3.0 but that label is also on 2bfad70; no tags): 134 dishes (103 publishable, 18 variations), 22 recipes (20 publishable; only 6 have a source serving size), 14 publishable recipes allow commercial use (3 CC BY, 11 CC BY-SA), 6 are non-commercial only (CC BY-NC), 165 ingredients, 780 aliases, 58 photos (87 dishes without photo), 0 videos, 25 provinces, 12 culture articles, 171 sources, 9 permission-request drafts (none sent), 1097 Khmer strings AI-draft and 0 human-reviewed. All recipes and photos carry source, licence and attribution. No committed website branch shows real dataset records; all use development fixtures.

Main problems:
1. Critical: D04/D05 is being built twice by two agents on different bases.
2. Uncommitted work at risk in the I02 and D04/D05-B worktrees.
3. Branches diverge: D03 lacks D01 final; D04/D05-A and I02 lack D03. Dry-run merge D03+D04/D05-A conflicts in PROGRESS.md and both message files.
4. I02 is built on stale dataset v0.2.0 and a base without D03.
5. Duplicate components and two styling methods (D03 CSS Modules vs Tailwind utilities elsewhere).
6. Status docs disagree across branches; main still shows the initial scaffold.

Decisions needed from the owner:
- Which D04/D05 implementation continues (stop the other now).
- Approve or revise ADR-11 tokens and pick the ADR-12 version.
- ADR-23 (D03 components become the shared set), assign an I01 owner, and choose the styling method.
- The next shared baseline. I recommend D03 9f9a78f merged with D01 55fc6cd (only expected conflict: docs/PROGRESS.md), plus who performs the merge.
- Which dataset release I02 pins (ask the dataset agent to tag releases), and the licence profile (educational vs commercial; CC BY-SA and CC BY-NC handling).
- Whether I02 may change D02's data-mode default and types.
- Reviewers for D01–D05; confirm the D06/D07 assignment; AI provider.

Recommended sequence:
(1) Stop one D04/D05 agent. Have I02 and D04/D05-B commit on their own branches. Pause I02.
(2) Build the new baseline (D03 + D01 final) and run all gates including e2e.
(3) Merge the chosen D04/D05 onto it.
(4) Restart I02 on that baseline against a tagged dataset release using exports/contract/.
(5) Then start D06, D07 and D09 design in parallel from the new baseline.
Do not start D08, D10, D11 or I03–I06 yet.

Full audit files: E:\TasteOfKhmer\project-audit\ (TASK_REGISTER.md, INTEGRATION_STATUS.md, DATASET_STATUS.md, DECISION_REGISTER.md, reports/LATEST_REPORT.md).
```
