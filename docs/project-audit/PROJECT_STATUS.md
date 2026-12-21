# Project status — audit 002, 2026-11-29 15:38 +07:00

**Reviewed tasks: 0/17. No task Approved, Integrated into `main`, or Done. Nothing merged to `main`; no remote, nothing pushed.**

| Area | State |
|---|---|
| Stack | One Next.js 16.4.6 app (pnpm 9.15.9, Tailwind v4, next-intl). `web/` remains an untracked reference prototype only (ADR-20). |
| Shared baseline | `integration/shared-app-v1` @ `0efff93` (local). Carries D03 `9f9a78f` and D01 final `55fc6cd` via merge `fd32b1a`. All gates pass: unit **185 passed / 20 files**, E2E **75 passed / 0 skipped / 0 failed**, production token contract PASS. |
| Design | D01 In review (tokens unchanged since `187aa8f`). ADR-11 and ADR-12 **Proposed**; ADR-23 **Agreed at integration level** (D02 + I01), reviewer sign-off pending. |
| Pages | Home (D03) In review, merged into the baseline. Explore + dish detail (D04/D05) In review in two committed implementations — A `9e0a7e4`, B `a19d41f`; **B recommended**, neither integrated. All other pages are stubs. |
| Data on pages | Still fixtures on every committed branch. I02's data adapter is committed (`5bd9255`, docs `f870c08`) but pinned to dataset v0.2.0 and **not integrated**. |
| Dataset | `master` @ `82bf2f1`, **0 tags**: 135 dishes / 104 publishable, 23 recipes (6 with source servings, 17 without), 169 ingredients, 58 photos, 25 provinces, 12 culture articles, 0 human-reviewed Khmer. **Not freeze-ready.** |
| AI | API route stubs with provider disabled; floating assistant UI shows "unavailable". No provider chosen. |
| Recipe / kitchen pages | Absent. D06 (recipe and cooking mode) and D07 (My Kitchen) not started — no worktree or claim. Scaling library and unit tests exist (D02); homepage has a kitchen preview. |

Top issues (audit 002): dataset not freeze-ready (no tags, 0 human-reviewed Khmer, 17/23 recipes without servings, licences unsigned); D04/D05 duplication now committed on both branches (choose B, retire A); I02 is built on A, so a whole-branch merge would drag A's retired UI; committed conflict markers remain on A; 0 of 17 tasks reviewed; CI has never run (no remote).

See `reports/LATEST_REPORT.md` (audit 002) for the full report.
