# Taste of Khmer — Audit report 002 (integration verification)

Date: 2026-11-29, snapshot 15:38 +07:00. Auditor: independent project auditor.
Scope: all repositories, branches and worktrees under `E:\TasteOfKhmer`.
Labels: **VERIFIED** = the auditor ran it and saw the result. **REPORTED** = only an agent document states it.
History: audit 001 preserved at `reports/audit-001.md`.

## A. Executive summary

Since audit 001 the project moved from "no shared baseline" to "one clean baseline plus two unreconciled lines". Reviewed tasks are still **0/17**; no task is Done.

What changed:
- A single shared baseline now exists: `integration/shared-app-v1` @ `0efff93`, carrying D03 (`9f9a78f`) and D01 final (`55fc6cd`) through merge `fd32b1a`. It passes every gate, including 75 E2E tests. Audit 001 had only `3285023`.
- Both D04/D05 implementations are now committed: A `9e0a7e4`, B `a19d41f`. No active duplicate editing remains; both worktrees are clean and idle.
- I02 is committed (`5bd9255`) with a docs-only child (`f870c08`) and a clean tree. Audit 001's "work uncommitted" claim is corrected below.
- The dataset advanced to `82bf2f1` and was audited: 135 dishes / 104 publishable, but **0 human-reviewed Khmer strings**.
- ADR-23 is Agreed at integration level (D02 + I01), awaiting reviewer sign-off. ADR-11 and ADR-12 remain Proposed.

Four verified outcomes:
1. **Baseline works.** `0efff93`: markers PASS (309 files / 0), tokens OK, styling PASS (143 files), typecheck 0, lint 0/0, unit **185 passed / 20 files**, build exit 0, E2E **75 passed / 0 skipped / 0 failed**, production token contract PASS.
2. **D04/D05 B is the stronger implementation.** Reuses D03 components, URL-persistent search (`?q=Amok`, `?category=breakfast`) and a 390 px mobile `<dialog>` filter sheet verified live; unit **181 / 19**, E2E **92 passed / 11 skipped / 0 failed**.
3. **I02 is committed, clean and single-adapter.** One `createDatasetDataSource()` over the existing `FoodDataSource`, additive type changes, `dataset:verify` PASS; unit **176 / 18**; E2E **53 passed / 5 failed / 5 skipped**.
4. **Dataset is auditable but not freeze-ready.** Educational and commercial profiles validate with 0 errors, yet Khmer review is 0, 17/23 recipes have no source serving size, and licences are unsigned.

Headline risks (summary labels; canonical IDs live in `RISK_REGISTER.md` and `BLOCKERS.md`):
- **H-1 Dataset cannot be frozen as an integration contract.** No tags, ambiguous version, 0 human-reviewed Khmer, no servings for 17/23 recipes, NC/SA and culture licences unsigned, `verified:false`. → register R-4/R-7/R-8/R-9/R-10, B-12.
- **H-2 A's UI travels inside I02.** I02 branched from A (`9e0a7e4`), so a whole-branch merge into the baseline drags the retired Explorer UI. → register R-15.
- **H-3 No review anywhere.** 0/17 reviewed; ADR-11/ADR-12 Proposed; no reviewer named. → register B-1, R-5.
- **H-4 D06/D07 have no worktree or claim**, while their dependencies (D04/D05) are now satisfiable. → no dedicated register risk; see section L.
- **H-5 CI has never executed** (no remote in any repository); all green results are local. → register R-11, B-10.

## B. Task dashboard

Status is from Git and gate results; task-file status was not re-read this audit except where noted. Branch heads are as audited.

| Task | Title | Audited status | Branch @ head | Integrated into | Next action |
|---|---|---|---|---|---|
| D01 | Design foundation | In review | `design/D01-shared-design-system` @ `55fc6cd` | **Yes** — tokens pinned at `187aa8f`; final docs via `fd32b1a` in `0efff93` | Owner sign-off ADR-11 / ADR-12; reviewer |
| D02 | Technical foundation & dataset handover | In review | `worktree-foundation+D02…` @ `fcaf5f8` | **Yes** — `integration/shared-app-v1` @ `0efff93` | Reviewer; ADR-15; ADR-23 sign-off |
| D03 | Homepage | In review | `design/D03-home` @ `9f9a78f` | **Yes** — ancestor of `0efff93` (`fd32b1a`) | Owner visual review; ADR-11/12 |
| D04 | Explore and name search | In review — two impls, B recommended | A `design/D04-D05-explorer-details` @ `9e0a7e4`; B `design/D04-D05-food-explorer` @ `a19d41f` | No | Pick B, retire A (F) |
| D05 | Dish details | same as D04 | same as D04 | No | same as D04 |
| D06 | Recipe and cooking mode | Not started (no worktree/claim) | — | — | Start from `integration/shared-app-v2` after D05 (L) |
| D07 | My Kitchen | Not started (no worktree/claim) | — | — | Start from v2 after D04 (L) |
| D08 | AI interfaces | Not started | — | — | Blocked: D04, D06, ADR-12 |
| D09 | Map and culture | Not started | — | — | Start after v2 |
| D10 | Cookbook and shared navigation | Not started | — | — | Confirm overlap with D03 header first |
| D11 | Cross-page design review | Not started | — | — | Depends on D03–D10 |
| I01 | Shared frontend foundation | In review | `integration/shared-app-v1` @ `0efff93` | It **is** the baseline; not on `main` | Reviewer sign-off; merge to `main` last |
| I02 | Data adapter and normal discovery | Committed, In review | `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`) | No — selective transfer only | Selective transfer onto v2 (K step 5) |
| I03 | Recipe and kitchen tools | Not started | — | — | Depends on D06, D07, I01 |
| I04 | AI backend and UI | Not started | — | — | Depends on I02, I03, D08; AI provider undecided |
| I05 | Culture, map and cookbook | Not started | — | — | Depends on I01, I02, D09, D10 |
| I06 | Final integration and QA | Not started | — | — | Last |

Detail per task: `TASK_REGISTER.md`.

## C. Agent dashboard

Agents are identified by worktree because every commit is authored as `Ritmada`.

| Agent (worktree / branch) | Finished (verified) | Claimed vs verified | State / blocked |
|---|---|---|---|
| D01 `khmer-food-d01` | Design system + final handover `55fc6cd` | Token values unchanged since `187aa8f` — VERIFIED | Idle, clean; blocked on owner ADR-11/12 |
| D02 `.rayu/worktrees/foundation+D02…`, `integration+d01-d02` | Foundation + `3285023` | Foundation gates — VERIFIED on `0efff93` | Idle; blocked on reviewer / ADR-15 |
| D03 `khmer-food-d03` | Homepage + shared components `9f9a78f` | 75 E2E / 0 skipped — VERIFIED on baseline | Idle; blocked on ADR-11/12/23 |
| D04/D05 A `khmer-food-d04-d05` | Prototype `9e0a7e4` | Unit 166/17, E2E 57/5/1 fail — VERIFIED; committed conflict markers — VERIFIED | Idle, clean; proposed retired |
| D04/D05 B `khmer-food-d04d05-explorer` | Full D04/D05 `a19d41f` | Unit 181/19, E2E 92/11/0 — VERIFIED; live URL state + mobile sheet — VERIFIED | Idle, clean; blocked on rebase |
| I01 / integration agent | `integration/shared-app-v1` `0efff93` | All gates incl. 75 E2E — VERIFIED | Idle; blocked on reviewer sign-off |
| I02 `khmer-food-i02` | Dataset adapter `5bd9255` + docs `f870c08` | Unit 176/18, `dataset:verify` PASS, E2E 53/5/5 — VERIFIED | Clean; blocked on selective transfer + ADR |
| Dataset `taste-of-khmer-dataset` | Head `82bf2f1` | Counts, integrity — VERIFIED | Worktree state not re-checked; blocked on licence/tagging |
| D06/D07 | — | No worktree or claim found — VERIFIED | Not started |

Detail: `AGENT_REGISTER.md`.

## D. Dataset dashboard (verified at `82bf2f1`, `master`)

Exports read: `exports/contract/educational/` (recommended) and `exports/contract/commercial/`.

| Measure | Count |
|---|---:|
| Unique dishes | 135 (117 top-level + 18 variations) |
| Publishable dishes | 104 |
| Recipes with ingredients + steps | 23 |
| Recipes with a source serving size | 6 |
| Recipes without servings | 17 |
| Recipes with neither servings nor yield | 11 |
| Publishable recipes | 21 |
| Ingredients | 169 |
| Photographs (WebP) | 58 |
| Provinces | 25 |
| Culture articles | 12 |
| Sources | 128 in contract / 172 in `data/` |
| Contract: educational profile | 111 dishes (104 `published` + 7 `review`) |
| Contract: commercial profile | 16 recipes, excludes CC BY-NC |

Licence profile:

| Area | Verified state |
|---|---|
| Recipes — CC BY 4.0 | 3 |
| Recipes — CC BY-SA 4.0 | 13 |
| Recipes — CC BY-NC 2.5 | 7 |
| Media | Mixed CC BY / BY-SA / CC0 / PD (58 files) |
| Sources with `license: null` | 73 |
| Culture records with no licence/commercial-use field | 12 |
| Dish text | "proposed CC BY 4.0, pending approval" |
| Share-alike applies to | 13 recipes + 28 media |

Khmer review state (1785 bilingual objects):

| Status | Count |
|---|---:|
| `ai_draft` | 1127 |
| `source_attested` | 281 |
| `missing` | 377 |
| `human_reviewed` | **0** |

Version / integrity:
- **Zero Git tags.** "v0.3.0" prefix on commits `2bfad70` and `b0cc15f`. `package.json` 0.3.0; contract manifests 0.3.0; `CHANGELOG.md` has only a 0.2.0 entry; `README.md` still says "Current state (v0.2.0)".
- Educational and commercial profiles both validate with **0 errors**; no duplicate IDs or names; all media paths exist.
- Export flags carried: `verified:false`, `production:false`, 0 kitchen-tested recipes.

**Verdict: not ready as a frozen integration contract.** Blockers:
1. No tags / ambiguous version (0.3.0 used twice; README and CHANGELOG disagree).
2. 0 human-reviewed Khmer strings.
3. 17 of 23 recipes lack source servings — downstream scaling must be disabled for them (only 6 scalable).
4. Licence policy unsigned: NC and SA handling, plus 12 culture records with no licence field.
5. `verified:false` on exports.

## E. What changed since audit 001

| Item | Audit 001 said | Audit 002 verified | Correction |
|---|---|---|---|
| I01 shared baseline | Not started; only `3285023` existed | `integration/shared-app-v1` @ `0efff93`; all gates incl. 75 E2E pass | **New baseline confirmed** |
| D04/D05 B | In progress; nothing committed | Committed `a19d41f`; unit 181/19, E2E 92/11/0 | **Committed, not in-progress** |
| I02 | In progress; work uncommitted | Committed `5bd9255`; docs child `f870c08`; `git stash` empty; nothing lost | **Audit 001's "uncommitted" claim is corrected here** |
| Dataset head | `b0cc15f` (labelled v0.3.0) | `82bf2f1` | **One commit further** |
| ADR-23 | Proposed | Agreed at integration level ("D02 + I01", 2026-11-29); still subject to reviewer sign-off | **Agreed, not Proposed** |
| D03 ancestry | Head `9f9a78f`, not merged | `9f9a78f` is an ancestor of `0efff93` via `fd32b1a` | Confirmed ancestor |
| D04/D05 conflict markers (A) | Present | Still present in A at `docs/PROGRESS.md:46,53,55` | Unresolved |

## F. D04/D05 comparison and recommendation

Per-implementation facts:

| Attribute | A `design/D04-D05-explorer-details` @ `9e0a7e4` | B `design/D04-D05-food-explorer` @ `a19d41f` |
|---|---|---|
| Tree | Clean | Clean |
| Merge-base with D03 | `3285023` (D02) — D03 absent | `9bfe4c9` — 10 commits behind D03 tip `9f9a78f` |
| Contains D03 `9f9a78f` / I01 `0efff93` | Neither | Neither |
| Shared components | None — parallel `SaveDishButton.tsx`, own search/cards; renders D02 provisional `SiteHeader` | Reuses `FoodCard`, `FoodSearch`, `SaveButton`, `FoodImage`; renders D03 header, mobile nav, floating assistant |
| URL-persistent filters | No (URL unchanged, verified live) | Yes — `?q=Amok`, `?category=breakfast` survive reload (verified live) |
| Mobile filter sheet | None at 390 px | `<dialog>` sheet at 390 px, Escape close, focus return (verified live) |
| Data source | Fixtures through the existing interface | `getDiscoveryContext` over the single `FoodDataSource`; demo adapter over D03 labelled fixtures |
| Unit tests | 166 / 17 files | 181 / 19 files |
| E2E | 57 passed / 5 skipped / **1 failed** (`i18n-and-404`: Explorer root lost `data-page="explore"`) | 92 passed / 11 skipped / 0 failed (11 are an opt-in capture spec needing `CAPTURE_DIR`, not run) |
| Committed conflict markers | Yes — `docs/PROGRESS.md:46,53,55` | None |
| Merge conflicts vs `0efff93` | `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json` | `docs/PROGRESS.md` only |
| Doc accuracy | Claims a "mobile filter flow" that does not exist; honestly leaves shared-component adoption unchecked | Docs match code |

Scoring matrix (auditor judgement; max per row shown):

| Criterion | Max | A | B |
|---|---:|---:|---:|
| Base freshness | 5 | 1 | 3 |
| Shared-component reuse | 5 | 1 | 5 |
| Route completeness | 5 | 2 | 5 |
| Data-contract compliance | 5 | 3 | 5 |
| URL-persistent state | 5 | 0 | 5 |
| Mobile UX | 5 | 1 | 5 |
| Test depth | 5 | 1 | 5 |
| Doc accuracy | 5 | 2 | 5 |
| Code quality (long-line JSX etc.) | 4 | 2 | 4 |
| Merge-conflict risk (higher = safer) | 4 | 2 | 4 |
| **Total** | **48** | **15** | **46** |

**Recommendation: continue with B; retire A.** Absorb only `docs/guides/D04_D05_DATASET_HANDOVER.md` from A (still useful dataset notes); no A code is needed. B's base gap (missing D03 `f285c41` fixture guard and a11y marker fix) is closed by rebasing onto `0efff93`.

Exact retirement list:
- Branch `design/D04-D05-explorer-details` @ `9e0a7e4` — archive, do not delete until I02 has been selectively transferred (I02 history descends from it).
- Worktree `E:\TasteOfKhmer\khmer-food-d04-d05` — remove after archiving.
- A-only code: the parallel `SaveDishButton.tsx` and A's `explore` / `dishes/[slug]` route set — do not transfer.
- A's conflict-marked `docs/PROGRESS.md` — do not transfer.
- Keep `docs/guides/D04_D05_DATASET_HANDOVER.md` — copy into B/v2.

## G. I02 assessment

Actual state — **committed and clean**:
- All code, data and 144 WebP assets are committed in `5bd9255`. `f870c08` is a docs-only child ("prepare selective shared-app migration hold", 9 files, +183) added by a concurrent worker during this audit. `git stash` is empty; nothing is lost.

Adapter verdict:
- **Single adapter.** `src/lib/data/dataset-adapter.ts` adds `createDatasetDataSource()` implementing the existing `FoodDataSource`. No second interface. `src/types/*` changes are additive (0 deletions); no protected-contract rewrites.

Pinned version:
- Pinned to dataset **v0.2.0 (`686f084`)** via `data/dataset-lock.json` → `data/dataset-v0.2.0/snapshot.json`: 95 dishes, 8 recipes (3 commercial-compatible), 136 ingredients, 25 provinces, 110 sources, 58 media, 144 assets. This is behind the current dataset `82bf2f1` and the recommended `exports/contract/` path.

`DATASET_MODE` gap:
- Default changed to `'dataset'` **with no ADR**. `DATA_INTEGRATION.md` and `DEVELOPMENT_GUIDE.md` still state default `fixture` (stale).

Gates (VERIFIED):

| Check | Result |
|---|---|
| tokens / styling / typecheck / lint | PASS |
| Unit | 176 passed / 18 files |
| Build | PASS |
| `dataset:verify` | PASS |
| E2E | **53 passed / 5 failed / 5 skipped** |

E2E failure causes:
1. `/{en,km}/dishes/amok` → 404: the dataset slug is `amok-trei`, the specs still expect the fixture slug `amok`.
2. The missing `data-page="explore"` marker inherited from A.

Merge safety:
- Renders D02's provisional header; D03's header would replace it on merge (no conflict).
- Conflicts vs `0efff93`: `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json`.
- A **whole-branch merge is unsafe**: I02 descends from A, so it would drag A's retired D04/D05 UI into the baseline. Selective transfer of the adapter files is required.

## H. Remaining integration conflicts

All merges compared against `integration/shared-app-v1` @ `0efff93`.

| Branch @ head | Conflicting paths | Resolution owner |
|---|---|---|
| `design/D04-D05-food-explorer` @ `a19d41f` (B) | `docs/PROGRESS.md` only | D04/D05 B agent rebases; integrator resolves PROGRESS.md |
| `design/D04-D05-explorer-details` @ `9e0a7e4` (A) | `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json` | No resolution — retire A |
| `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`) | Same three, **plus it drags A's UI** | I02 agent — selective transfer only |
| `taste-of-khmer-dataset` @ `82bf2f1` | Not a Git merge; contract pin + `exports/contract/` switch | Dataset agent / owner |

The message-file conflicts are expected: B and I02 each add discovery keys. Both resolve in favour of B's v2 keys, then I02 re-adds only its dataset-specific keys.

## I. Shared component ownership

- Register: `docs/design/COMPONENT_OWNERSHIP.md` **v1.0.0** on `0efff93`.
- Contents: **35 entries** = 25 frozen shared + 10 homepage slice, plus 3 duplicate rows; all listed paths resolve.
- Contains the reuse rule and a "known duplicates to retire" section naming **D04/D05-A, D05-B, I02**.
- Frozen shared set (D03): header, footer, mobile nav, locale switcher, wordmark, `FoodCard`, `FoodImage`, `FoodSearch`, `SaveButton`, `FloatingAssistant`.
- Compliance: B reuses the frozen set (VERIFIED); A does not (parallel components, D02 header); I02 does not (renders D02 provisional header, to be replaced on merge).

## J. Duplication check

- **D04/D05: still duplicated in Git.** Two committed implementations of the same task exist. Both worktrees are clean and idle; duplication ends only when the owner retires A per F.
- **Latent duplication via I02:** I02's branch is built on A, so A's UI is carried inside it. A wholesale merge would duplicate Explore in the baseline a third time (after B).
- **Single data adapter:** I02 adds one adapter; no duplicate dataset interface (VERIFIED).
- **D06/D07:** no worktree, branch or claim — not started, not duplicated.
- **Register-tracked duplicates:** D05-B's own feature-local components and I02's provisional header remain on the "retire" list.
- **At risk:** nothing unarchived is lost (I02 committed), but A's branch must be archived, not deleted, until step 5 of K completes.

## K. Recommended integration sequence

Each step names its target commit and the gates to run. No step pushes, deploys or merges to `main` without team approval.

1. **Dataset release.** Tag `82bf2f1` (e.g. `v0.3.0`, or cut `v0.4.0`); fix `CHANGELOG.md` / `README.md` to match `package.json` 0.3.0; freeze `exports/contract/educational/`; approve the licence policy (NC/SA/culture). Owner: dataset agent + owner. Gate: both profiles validate 0 errors; tag exists; docs consistent.
2. **Rebase B.** Rebase `design/D04-D05-food-explorer` `a19d41f` onto `0efff93`; resolve `docs/PROGRESS.md`; keep B's code. Owner: B agent. Gates: `markers:check`, `tokens:check`, `audit:styling`, `typecheck`, `lint`, `test` (expect ≥181), `HOME_DEMO_FIXTURES=on build`, `e2e` (expect ≥92 passed).
3. **Create `integration/shared-app-v2`.** Branch from `0efff93`, merge rebased B. Target: the v2 merge commit. Owner: integrator (D02 agent) + reviewer. Gates: full set above + production token contract `RESULT PASS`.
4. **Retire A.** Archive `design/D04-D05-explorer-details` @ `9e0a7e4` and remove worktree `khmer-food-d04-d05`; copy `docs/guides/D04_D05_DATASET_HANDOVER.md` into v2. Gate: no branch or worktree builds from `9e0a7e4`.
5. **Selective I02 transfer onto v2.** Move the dataset adapter files from `5bd9255` (`dataset-adapter.ts`, `dish-query-index.ts`, import script, lock, snapshot, 144 WebP, additive types) — **not** A's UI; then fix the slug (`amok` spec vs `amok-trei` dataset, or update the spec), disable/keep-original scaling for the 17 recipes without source servings (keep 6 scalable), restore `data-page="explore"`, drop the D02 provisional header, repin to the tagged dataset release, and write an **ADR for the `DATASET_MODE` default**. Owner: I02 agent + ADR approver. Gates: `dataset:verify`, tokens/styling/typecheck/lint, unit, build, E2E 0 failures, contract PASS.
6. **D06 + D07** from v2 — D06 after D05 (in v2), D07 after D04 (in v2).
7. **D08–D10**, then **I03–I05** (I03 needs D06/D07/I01; I04 needs I02/I03/D08 + AI provider; I05 needs I01/I02/D09/D10).
8. **D11** cross-page review, then **I06** final integration and QA.
9. **Merge `integration/shared-app-vN` to `main`** only after reviewer sign-off on all tasks; push/deploy only with the team's explicit approval.

## L. Can D06/D07 begin?

**Not yet.** D06 (recipe and cooking mode) needs D05 (dish details) in the shared baseline; D07 (My Kitchen) needs D04 (explore). Both exist only in B `a19d41f` and become authoritative only after step 3 (`integration/shared-app-v2`).

If the owner insists on starting now, the only safe form is:
- Branch from `0efff93` — never from `9e0a7e4`, `5bd9255` or the A worktree.
- Restrict scope to **new files** under `features/recipe` (D06) and `features/kitchen` (D07).
- Do **not** edit frozen shared components in `COMPONENT_OWNERSHIP.md`, `src/messages/{en,km}.json`, `src/lib/data/*` or the dataset adapter — those are B's and I02's conflict surfaces.
- Record it as a clearly labelled reversible prototype; expect to rebase onto v2.
This file-scope restriction is what prevents a third divergence.

## M. Verified command log

| Command | Result |
|---|---|
| `git worktree list` / `branch -a -vv` / `log --graph --all` (both repos) | 8 frontend worktrees + dataset; no remote |
| `git status --short --branch` (I01, A, B, I02) | All clean |
| `git log --format=%P -n1 fd32b1a` | Parents `9f9a78f` + `55fc6cd` |
| `git merge-base --is-ancestor 9f9a78f 0efff93` | Yes |
| `git merge-base --is-ancestor 55fc6cd 0efff93` | Yes |
| `git merge-base --is-ancestor 9f9a78f a19d41f` | No (B merge-base `9bfe4c9`) |
| `git diff 187aa8f..0efff93 -- design-system/tokens.css` | Empty |
| `git remote -v` | Empty in all repositories |
| `pnpm markers:check` | PASS — 309 files, 0 markers |
| `pnpm tokens:verify` | Up to date (pinned `187aa8f`) |
| `pnpm tokens:check` | OK |
| `pnpm audit:styling` | PASS — 143 files, 0 unlisted, 1 allow-listed |
| `pnpm typecheck` | 0 errors |
| `pnpm lint` | 0 errors / 0 warnings |
| `pnpm test` (baseline) | 185 passed / 20 files |
| `HOME_DEMO_FIXTURES=on pnpm build` | exit 0, `✓ globalNotFound` |
| `pnpm e2e` (baseline) | 75 passed / 0 skipped / 0 failed — api 3, fonts 6, home 2, home-interactions 10, i18n-and-404 5, localized-status 17, responsive 10, routing 22 |
| Production token contract | `RESULT PASS` |
| A: `pnpm test` / `pnpm e2e` | 166 / 17; 57 passed / 5 skipped / 1 failed (`i18n-and-404` marker) |
| B: `pnpm test` / `pnpm e2e` | 181 / 19; 92 passed / 11 skipped / 0 failed |
| I02: `pnpm test` / `pnpm dataset:verify` / `pnpm e2e` | 176 / 18; PASS; 53 passed / 5 failed / 5 skipped |
| `git grep -nE '^(<<<<<<<|>>>>>>>|=======$)'` on A | `docs/PROGRESS.md:46,53,55` |
| Same grep on B, I02 | No matches |
| `git merge-tree --write-tree --name-only 0efff93 a19d41f` | CONFLICT `docs/PROGRESS.md` |
| `git merge-tree --write-tree --name-only 0efff93 9e0a7e4` | `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json` |
| `git merge-tree --write-tree --name-only 0efff93 5bd9255` | Same three |
| Live browser (B, 390 px) | `?q=Amok` / `?category=breakfast` survive reload; `<dialog>` sheet, Escape close, focus return |
| Dataset integrity (both profiles) | 0 validation errors; no duplicate IDs/names; media paths exist |
| Dataset version probe | 0 tags; "v0.3.0" on `2bfad70` and `b0cc15f`; CHANGELOG 0.2.0 only; README v0.2.0 |

Reported, not re-run: D03's 32 screenshots; A's `capture-discovery.mjs` 20 views; B's 11 `CAPTURE_DIR` capture specs; dataset kitchen-test status (0 tested is a carried flag).

## N. Register index

Registers live in `E:\TasteOfKhmer\project-audit\` and were written at audit 001; this report supersedes them where they conflict.

| File | Purpose |
|---|---|
| `README.md` | Audit workspace orientation |
| `TASK_REGISTER.md` | Per-task detail (17 tasks) |
| `AGENT_REGISTER.md` | Agents by worktree |
| `BRANCH_REGISTER.md` | Branches, heads, ancestry |
| `INTEGRATION_STATUS.md` | Baseline and merge state |
| `DATASET_STATUS.md` | Dataset counts and licences |
| `DECISION_REGISTER.md` | Open and approved decisions |
| `DESIGN_REVIEW.md` | ADR and visual review state |
| `RISK_REGISTER.md` | Risks |
| `BLOCKERS.md` | Blockers |
| `NEXT_ACTIONS.md` | Short next-action list |
| `PROJECT_STATUS.md` | One-page status |
| `CHANGELOG.md` | Audit history |
| `reports/LATEST_REPORT.md` | This report (audit 002) |
| `reports/audit-001.md` | Archived audit 001 |
| `reports/CHATGPT_HANDOFF.md` | Self-contained handoff |
