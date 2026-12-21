# Task register

Audit 002, 2026-11-29 15:38 +07:00. **Verified (audit 002)** means the auditor ran the check and saw the result. **Reported** means only an agent document states it.

No task has a reviewer. No task is Approved, Integrated into `main`, or Done. Reviewed-task total: **0/17**.

## Dashboard

| Task | Title | Owner (recorded) | Status (audited) | Branch @ head | Integrated into | Next action |
|---|---|---|---|---|---|---|
| D01 | Design foundation | Ritmada | **In review** | `design/D01-shared-design-system` @ `55fc6cd` | **Yes** — tokens pinned at `187aa8f`; final docs via `fd32b1a` in `0efff93` | Owner sign-off ADR-11 / ADR-12; reviewer |
| D02 | Technical foundation & dataset handover | "D02 agent" | **In review** | `worktree-foundation+D02…` @ `fcaf5f8` | **Yes** — `integration/shared-app-v1` @ `0efff93` | Reviewer; ADR-15; ADR-23 sign-off |
| D03 | Homepage | "D03 agent" | **In review** | `design/D03-home` @ `9f9a78f` | **Yes** — ancestor of `0efff93` (via `fd32b1a`) | Owner visual review; ADR-11/12 |
| D04 | Explore and name search | Ritmada **and** a second agent | **In review — two impls, B recommended** | A `design/D04-D05-explorer-details` @ `9e0a7e4`; B `design/D04-D05-food-explorer` @ `a19d41f` | No | Pick B, retire A (report F) |
| D05 | Dish details | same as D04 | same as D04 | same as D04 | No | same as D04 |
| D06 | Recipe and cooking mode | Unassigned | **Not started** (no worktree/claim) | — | — | Start from `integration/shared-app-v2` after D05 (report L) |
| D07 | My Kitchen | Unassigned | **Not started** (no worktree/claim) | — | — | Start from v2 after D04 (report L) |
| D08 | AI interfaces | Unassigned | Not started | — | — | Blocked: D04, D06, ADR-12 |
| D09 | Map and culture | Unassigned | Not started | — | — | Start after v2 |
| D10 | Cookbook and shared navigation | Unassigned | Not started | — | — | Confirm overlap with D03 header first |
| D11 | Cross-page design review | Unassigned | Not started | — | — | Depends on D03–D10 |
| I01 | Shared frontend foundation | Unassigned | **In review** | `integration/shared-app-v1` @ `0efff93` | It **is** the baseline; not on `main` | Reviewer sign-off; merge to `main` last |
| I02 | Data adapter and normal discovery | reported "previous D04/D05 agent" | **Committed, In review** | `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`) | No — selective transfer only | Selective transfer onto v2 (report K step 5) |
| I03 | Recipe and kitchen tools | Unassigned | Not started | — | — | Depends on D06, D07, I01 |
| I04 | AI backend and UI | Unassigned | Not started | — | — | Depends on I02, I03, D08; AI provider undecided |
| I05 | Culture, map and cookbook | Unassigned | Not started | — | — | Depends on I01, I02, D09, D10 |
| I06 | Final integration and QA | Unassigned | Not started | — | — | Last |

## Detail

### D01 — Design foundation
- Worktree `E:\TasteOfKhmer\khmer-food-d01`, clean.
- Final handover head `55fc6cd`; reached the baseline via merge `fd32b1a` in `0efff93`.
- **Verified (audit 002):** `git diff 187aa8f..0efff93 -- design-system/tokens.css` is empty, and `tokens:verify` on `0efff93` reports "Up to date (pinned `187aa8f`)". Token values have not changed.
- Design review: ADR-11 (token values) and ADR-12 both **Proposed**. No reviewer.
- Blockers: owner approval ADR-11/12; reviewer.

### D02 — Technical foundation
- Next 16.4.6, React 19.3.1, TypeScript strict, Tailwind v4, next-intl, Fuse.js, Zod, Zustand, Lucide, Vitest, Playwright, pnpm 9.15.9 (ADR-14 Agreed).
- Implemented: routing for 16 locale pages (most `PageStub`), AI route stubs (`/api/ai/chat`, `/api/ai/search`, `/api/ai/recipe-changes`) with provider disabled, `lib/recipe/scale.ts` and `changes.ts` with unit tests, `lib/search`, `lib/validation/schemas.ts`, fixture data source, real HTTP 404, CI workflow (never executed — no remote).
- **Verified (audit 002) on `0efff93`:** `markers:check` PASS (309 files / 0 markers), `tokens:verify` Up to date, `tokens:check` OK, `audit:styling` PASS (143 files), `typecheck` 0, `lint` 0/0, unit **185 passed / 20 files**, build exit 0 (`✓ globalNotFound`), E2E **75 passed / 0 skipped / 0 failed**, production token contract PASS.
- ADR-23 Agreed at integration level (D02 + I01, 2026-11-29) on this baseline; reviewer sign-off pending.
- Blockers: reviewer; ADR-15 field names; ADR-23 sign-off.

### D03 — Homepage
- Branch head `9f9a78f`; **Verified** ancestor of `0efff93` (`git merge-base --is-ancestor 9f9a78f 0efff93` = Yes, via merge `fd32b1a`).
- Implemented: homepage sections; shared header/footer/mobile nav/locale switcher/wordmark; `FoodCard`, `FoodImage`, `CategoryCard`, `SaveButton`, `FoodSearch` (autocomplete), `AISearchButton`, `FloatingAssistant` (UI only; AI-unavailable fallback); kitchen preview with `ingredient-match.ts`; province map paths; temporary app icon; labelled demo fixtures (`features/home/data/demo/`) with a production guard.
- **Verified (audit 002) on the baseline `0efff93` (which contains D03):** all gates pass, E2E 75 passed / 0 skipped. The homepage converted all 5 header touch-target skips to real assertions (0 skips).
- Visual evidence: 32 JPG + `report.json` + `REVIEW_GUIDE.md` under `docs/design/evidence/D03/` (Reported; not re-run).
- Shared component set: `docs/design/COMPONENT_OWNERSHIP.md` **v1.0.0** on `0efff93` — 35 entries (25 frozen shared + 10 homepage slice), plus 3 duplicate rows; all paths resolve.
- Blockers: ADR-11/12; reviewer; owner visual approval.

### D04 / D05 — Explore and dish details
Two **committed** implementations exist; both worktrees are clean. B is recommended (report F).

**A. `design/D04-D05-explorer-details` @ `9e0a7e4`** (worktree `khmer-food-d04-d05`, clean)
- Built on `3285023` + D01 `55fc6cd`; merge-base `3285023`. **Does not contain D03**; contains neither `9f9a78f` nor `0efff93`.
- No shared components — parallel `SaveDishButton`, own search/cards; renders D02 provisional `SiteHeader`.
- No URL-persistent filters (URL unchanged, verified live); no mobile filter sheet at 390 px.
- Data source: fixtures through the existing interface.
- **Verified (audit 002):** unit **166 / 17 files**; E2E **57 passed / 5 skipped / 1 failed** (`i18n-and-404`: Explorer root lost `data-page="explore"`). tokens/styling/typecheck/lint PASS.
- **Defect:** committed conflict markers still present at `docs/PROGRESS.md:46,53,55`. Docs claim a "mobile filter flow" that does not exist.
- Merge conflicts vs `0efff93`: `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json`.
- Retirement: archive the branch, remove the worktree after archiving, do not transfer A's code or its conflict-marked `PROGRESS.md`. Keep `docs/guides/D04_D05_DATASET_HANDOVER.md` (copy into B/v2).

**B. `design/D04-D05-food-explorer` @ `a19d41f`** (worktree `khmer-food-d04d05-explorer`, clean)
- From D03 `9bfe4c9`; merge-base `9bfe4c9`, 10 commits behind D03 tip `9f9a78f`; contains neither `9f9a78f` nor `0efff93`.
- Reuses D03 `FoodCard`, `FoodSearch`, `SaveButton`, `FoodImage`; renders the D03 header, mobile nav and floating assistant.
- URL-persistent filters **verified live** (`?q=Amok`, `?category=breakfast` survive reload); 390 px `<dialog>` filter sheet with Escape close and focus return.
- Data source: `getDiscoveryContext` over the single `FoodDataSource`; demo adapter over D03 labelled fixtures.
- **Verified (audit 002):** unit **181 / 19 files**; E2E **92 passed / 11 skipped / 0 failed** (the 11 are an opt-in `CAPTURE_DIR` capture spec, not run).
- Merge conflicts vs `0efff93`: `docs/PROGRESS.md` only. Its base gap (missing D03 `f285c41` fixture guard and a11y marker fix) closes by rebasing onto `0efff93`.

Scoring (auditor judgement): A **15/48**, B **46/48**. Recommendation: continue with B, retire A. Owner authorisation required.

### D06 / D07
- No branch, worktree or task-file claim found (**Verified**). Status: Not started. Their dependencies (D04/D05) become authoritative only in `integration/shared-app-v2` (report L).

### D08–D11, I03–I06
- Not started on every branch. No owner, no branch.

### I01 — Shared frontend foundation
- `integration/shared-app-v1` @ `0efff93` (local only; not on `main`).
- **Verified (audit 002):** markers PASS (309 files / 0), tokens OK, styling PASS (143 files), typecheck 0, lint 0/0, unit 185/20, build exit 0, E2E 75/0/0, production token contract PASS.
- Blocked on reviewer sign-off; merge to `main` last.

### I02 — Data adapter and normal discovery
- `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`; `f870c08` is a docs-only child, 9 files, +183). Tree clean. **Committed, not uncommitted** (corrects audit 001).
- Single adapter: `src/lib/data/dataset-adapter.ts` adds `createDatasetDataSource()` implementing the existing `FoodDataSource`; `src/types/*` changes are additive (0 deletions).
- Pinned to dataset **v0.2.0 (`686f084`)** via `data/dataset-lock.json` → `data/dataset-v0.2.0/snapshot.json`: 95 dishes, 8 recipes (3 commercial-compatible), 136 ingredients, 25 provinces, 110 sources, 58 media, 144 assets. Behind dataset `82bf2f1` and the recommended `exports/contract/` path.
- `DATASET_MODE` default changed to `'dataset'` **with no ADR**; `DATA_INTEGRATION.md` and `DEVELOPMENT_GUIDE.md` still say `fixture` (stale).
- **Verified (audit 002):** tokens/styling/typecheck/lint PASS, unit **176 / 18 files**, build PASS, `dataset:verify` PASS, E2E **53 passed / 5 failed / 5 skipped**.
  - Failures: `/{en,km}/dishes/amok` → 404 (dataset slug `amok-trei` vs fixture slug `amok`); missing `data-page="explore"` marker inherited from A.
- Merge safety: a **whole-branch merge is unsafe** — I02 descends from A, so it would drag A's retired D04/D05 UI into the baseline. Selective transfer of the adapter files is required. Conflicts vs `0efff93`: `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json`.
