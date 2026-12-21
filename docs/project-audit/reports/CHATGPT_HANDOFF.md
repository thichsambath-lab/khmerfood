# ChatGPT handoff — Taste of Khmer (audit 002)

> Paste to ChatGPT. Self-contained: the reader has no workspace access.

## Project

Taste of Khmer is a bilingual (Khmer/English) Cambodian food encyclopedia and cooking site. Stack: one Next.js 16.4.6 app (React 19, TypeScript, Tailwind v4, next-intl, Vitest, Playwright, pnpm). Data lives in a separate repository, `taste-of-khmer-dataset`. Work is split into 17 tasks: design D01–D11 and implementation I01–I06. Git is **local only**: no remote, nothing pushed, nothing merged to `main`, CI never run.

## Verified state (auditor ran the checks)

| Branch @ head | What it is | Verified result |
|---|---|---|
| `integration/shared-app-v1` @ `0efff93` | Shared baseline (D03 `9f9a78f` + D01 final `55fc6cd` merged at `fd32b1a`) | markers PASS (309 files, 0); styling PASS (143 files); typecheck 0; lint 0/0; unit **185 passed / 20 files**; build exit 0; E2E **75 passed / 0 skipped / 0 failed**; token contract PASS |
| `design/D03-home` @ `9f9a78f` | Homepage + shared header/FoodCard/FoodSearch/SaveButton/assistant | Ancestor of the baseline |
| `design/D04-D05-explorer-details` @ `9e0a7e4` | Prototype (A), no D03 components | unit 166/17; E2E 57/5/**1 failed**; committed conflict markers in `docs/PROGRESS.md` |
| `design/D04-D05-food-explorer` @ `a19d41f` | Explore + dish details (B), reuses D03 components, URL-persistent filters, mobile sheet | unit **181/19**; E2E **92 passed / 11 skipped / 0 failed** |
| `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`) | Dataset adapter, one `FoodDataSource` implementation | unit 176/18; `dataset:verify` PASS; E2E **53/5/5** (5 fail) |
| `taste-of-khmer-dataset` `master` @ `82bf2f1` | Data repository | 0 validation errors both profiles; **0 Git tags** |

All worktrees are clean. Reviewed tasks: **0 of 17**. ADR-23 (shared-component ownership) is Agreed at integration level, pending reviewer. ADR-11 and ADR-12 remain Proposed.

## D04/D05 decision

Two implementations exist. Score: A **15/48**, B **46/48**. **Continue B, retire A.** B reuses the frozen D03 components and is the only one with URL-persistent filters and a 390 px mobile filter sheet. Absorb only `docs/guides/D04_D05_DATASET_HANDOVER.md` from A; no A code needed. Archive A's branch (keep until I02 is separated) and remove its worktree.

## I02 state

I02 is **committed and clean** (earlier "uncommitted" reports were wrong). It adds a single adapter over the existing `FoodDataSource` and pins dataset v0.2.0 (`686f084`) — behind the current `82bf2f1` and the recommended `exports/contract/` folder. It changes the default `DATASET_MODE` to `dataset` **without an ADR**. Its E2E failures: dish route 404 (spec expects `amok`, dataset has `amok-trei`) and a missing `data-page="explore"` marker inherited from A. Because it descends from A, a whole-branch merge would drag A's retired UI — transfer selectively.

## Dataset readiness: NOT ready to freeze

135 dishes (117 top-level + 18 variations), 104 publishable; 23 recipes (21 publishable); 6 have a source serving size, **17 do not** (11 lack servings and yield); 169 ingredients; 58 photos; 12 culture articles. Licences: recipes CC BY 4.0 = 3, CC BY-SA 4.0 = 13, CC BY-NC 2.5 = 7; 73 sources have `license: null`; 12 culture records have no licence field. Khmer: 1127 AI draft, 281 source-attested, 377 missing, **0 human-reviewed**. No tags; "0.3.0" is used twice; README and CHANGELOG still say 0.2.0. Blockers: tagging, Khmer review, missing servings (scaling off for 17/23), unsigned licence policy, `verified:false`.

## Next 6 steps

1. **Dataset agent:** tag `82bf2f1`, fix CHANGELOG/README, approve licence policy, freeze `exports/contract/educational/`.
2. **D04/D05 B agent:** rebase `a19d41f` onto `0efff93`, resolve `docs/PROGRESS.md`, rerun all gates (expect ≥92 E2E).
3. **Integrator:** create `integration/shared-app-v2` from `0efff93`, merge rebased B, run all gates + token contract.
4. **Owner:** retire A (archive `9e0a7e4`, remove worktree `khmer-food-d04-d05`, copy the dataset guide).
5. **I02 agent:** selectively transfer the adapter onto v2, fix the `amok`/`amok-trei` slug and the `data-page` marker, disable scaling for 17 recipes, repin to the tagged release, write the `DATASET_MODE` ADR.
6. **D06/D07 owners:** start from v2 (D06 after D05, D07 after D04). Then D08–D10, I03–I05, D11, I06, and only then merge to `main`.

## Open decisions

- ADR-11 token values and ADR-12 version (owner + reviewer).
- Approve ADR-23 / appoint the I01 reviewer; sign off the baseline.
- Dataset release number and licence profile (educational vs commercial; NC/SA handling; culture licences).
- Approve the `DATASET_MODE=dataset` default via ADR.
- Confirm D06/D07 assignment and the AI provider for D08/I04.
