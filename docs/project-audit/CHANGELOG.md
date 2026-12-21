# Audit changelog

## 2026-11-29 — Initial audit (report 001)
- Created the audit workspace.
- Discovered 8 frontend worktrees/branches (one more than previously reported: `design/D04-D05-food-explorer` in `khmer-food-d04d05-explorer`) and the dataset repository.
- Ran gates on clean exports of 3285023, 2e4643c (D03 code = 9f9a78f) and 9e0a7e4. All pass. E2E not run.
- Recounted dataset at b0cc15f.
- Corrections to previously reported state:
  - D03 head is 9f9a78f, not 491898d.
  - Dataset head is b0cc15f (labelled v0.3.0), not 686f084 (v0.2.0).
  - I02 is In progress but uncommitted and unclaimed in its task file.
  - A second, unreported D04/D05 implementation is in progress.
  - D06/D07: no evidence of start.
  - `design/D04-D05-explorer-details` has committed conflict markers in `docs/PROGRESS.md`.

## 2026-11-29 — Audit 002
Archived audit 001 to `reports/audit-001.md`; wrote `reports/LATEST_REPORT.md` and `reports/CHATGPT_HANDOFF.md`.
- Ran gates on the new shared baseline `integration/shared-app-v1` @ `0efff93`: all pass, unit 185/20, E2E 75/0/0.
- Ran gates on D04/D05 A (`9e0a7e4`) and B (`a19d41f`); B wins 46/48 vs 15/48 and reuses D03 components.
- Ran gates on I02 (`5bd9255`): unit 176/18, E2E 53/5/5; audited dataset `82bf2f1` (135 dishes, 0 human-reviewed Khmer).

Five corrections to audit 001:
1. I01 shared baseline exists and passes (`0efff93`); 001 said no baseline beyond `3285023`.
2. D04/D05 B is committed at `a19d41f` with 92 passed / 11 skipped / 0 failed E2E; 001 recorded it as in progress with nothing committed.
3. I02 is committed and clean (`5bd9255`, docs child `f870c08`); 001's "uncommitted" claim was wrong — nothing lost.
4. Dataset head is `82bf2f1`, not `b0cc15f`.
5. ADR-23 is Agreed at integration level (D02 + I01), not Proposed; reviewer sign-off still pending.

Registers: the 12 central registers (`PROJECT_STATUS`, `TASK_REGISTER`, `BRANCH_REGISTER`, `AGENT_REGISTER`, `BLOCKERS`, `RISK_REGISTER`, `DECISION_REGISTER`, `INTEGRATION_STATUS`, `NEXT_ACTIONS`, `DATASET_STATUS`, `DESIGN_REVIEW`; plus this changelog) refreshed to audit 002. B-6 cleared; B-4 partly cleared; R-2 downgraded; B-12 and R-15 added.
