# Taste of Khmer — independent project audit workspace

This folder is the auditor's reporting area. It summarizes and verifies the actual state of the project.

- It is **not** a source of requirements. The authoritative documents remain in the project repository (`AGENTS.md`, `docs/specs/`, `docs/design/`, `docs/architecture/`, `docs/tasks/`) and in the dataset repository (`taste-of-khmer-dataset/docs/`).
- The auditor does not modify production code, other agents' documentation, research records or Git refs, and does not merge, push or deploy.
- Every verified claim names the command, the commit and the file. Claims copied from agent reports are labelled "reported".

## Files

| File | Purpose |
|---|---|
| `PROJECT_STATUS.md` | One-page current state |
| `TASK_REGISTER.md` | Every D-series and I-series task with verified status |
| `AGENT_REGISTER.md` | Known agents/worktrees and what each is doing |
| `BRANCH_REGISTER.md` | Branches, worktrees, heads, ancestry, uncommitted work |
| `INTEGRATION_STATUS.md` | What is integrated where, predicted conflicts, recommended order |
| `DATASET_STATUS.md` | Verified dataset counts, licensing, frontend usage |
| `DESIGN_REVIEW.md` | Design-system consistency findings and visual evidence locations |
| `DECISION_REGISTER.md` | Open decisions needing owner / coordinator approval |
| `BLOCKERS.md` | Current blockers |
| `RISK_REGISTER.md` | Risks with severity |
| `NEXT_ACTIONS.md` | Recommended next assignments (proposals only; owner approves) |
| `CHANGELOG.md` | Audit log |
| `reports/LATEST_REPORT.md` | Full report, including the copyable message for ChatGPT |

## Status vocabulary

Not started · Assigned · In progress · Blocked · Implemented · In review · Approved · Integrated · Done.
An agent saying "completed" is not evidence of Approved or Integrated.

## Verification method

Checks were run on clean `git archive` exports of committed branch tips in `%TEMP%\tok-audit\` (outside every agent worktree). The auditor did not run checks inside active worktrees, and did not run Playwright e2e, because port 3200 (the e2e port with `reuseExistingServer`) was in use by another agent at audit time.
