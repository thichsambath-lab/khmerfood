# Recommended next actions — audit 002

Exact sequence. These are proposals; the auditor does not assign work or merge. **Nothing may be pushed, merged to `main`, deployed or announced without the team's explicit approval.**

1. **Owner authorises B; retire A.** Choose D04/D05 **B** (`design/D04-D05-food-explorer` @ `a19d41f`) and retire **A** (`design/D04-D05-explorer-details` @ `9e0a7e4`). Archive A (do not delete until step 5 finishes — I02 descends from it), remove the `khmer-food-d04-d05` worktree after archiving, and copy `docs/guides/D04_D05_DATASET_HANDOVER.md` into B/v2. No A code or A's conflict-marked `docs/PROGRESS.md` transfers.

2. **Dataset agent tags the release and resolves licence/Khmer labelling.** Tag `82bf2f1` (e.g. `v0.3.0`, or cut `v0.4.0`), fix `README.md` / `CHANGELOG.md` to match `package.json` 0.3.0, freeze `exports/contract/educational/`, and approve the NC / SA / culture licence policy. Gate: both profiles validate 0 errors; tag exists; docs consistent.

3. **B rebases onto `0efff93` and re-runs gates.** Resolve `docs/PROGRESS.md`; keep B's code. Gates: `markers:check`, `tokens:check`, `audit:styling`, `typecheck`, `lint`, `test` (expect ≥181), `HOME_DEMO_FIXTURES=on build`, `e2e` (expect ≥92 passed).

4. **Integrator creates `integration/shared-app-v2`** from `0efff93`, merging the rebased B — **not A**. Gates: the full set above + production token contract `RESULT PASS`.

5. **I02 selective transfer onto v2.** Move only the adapter files from `5bd9255` (`dataset-adapter.ts`, `dish-query-index.ts`, import script, lock, snapshot, 144 WebP, additive types) — **not** A's UI. Then fix the slug (`amok` spec vs `amok-trei` dataset), disable/keep-original scaling for the 17 recipes without source servings (keep 6 scalable), restore `data-page="explore"`, drop the D02 provisional header, repin to the tagged dataset release, and write an **ADR for the `DATASET_MODE` default** → `integration/shared-app-v3`. Gates: `dataset:verify`, tokens/styling/typecheck/lint, unit, build, E2E 0 failures, contract PASS.

6. **Only then D06/D07 start.** D06 (recipe and cooking mode) after D05, D07 (My Kitchen) after D04 — both from v2, new files only under `features/recipe` / `features/kitchen`; do not edit frozen shared components, `src/messages/{en,km}.json`, `src/lib/data/*` or the dataset adapter.

7. **Then D08–D10, I03–I05, D11, I06.** D08 needs D04/D06/ADR-12; D09/D10 after v2 (D10 only after confirming it is not covered by D03's header); I03 needs D06/D07/I01; I04 needs I02/I03/D08 + AI provider; I05 needs I01/I02/D09/D10; D11 cross-page review after D03–D10; I06 last.

8. **Merge to `main` only after** reviewers sign off on all tasks and the owner approves. Push/deploy only with the team's explicit approval.

## Standby
- D01 agent: standby for ADR-11/12 feedback.
- D02 agent: candidate integrator for step 4.
- D03 agent: standby for visual review and ADR-23 sign-off.
