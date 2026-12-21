# Agent register

Agents are identified by worktree, because every commit is authored as `Ritmada`. Activity state is as of audit 002, 2026-11-29 after 15:36 +07:00.

| Agent (as recorded) | Worktree / branch | Last activity | State now | Completed (verified) | Blocked? |
|---|---|---|---|---|---|
| D01 design-system agent ("Ritmada") | `khmer-food-d01` / `design/D01-shared-design-system` | `55fc6cd` | **Idle**, clean | Design system + final handover; token values unchanged since `187aa8f` — VERIFIED on `0efff93` | Yes: owner ADR-11/12; reviewer |
| D02 technical-foundation agent ("D02 agent") | `.rayu/worktrees/foundation+D02…`, `integration+d01-d02`, `integration+shared-app-v1` | `0efff93` | **Idle**, clean | Foundation + `3285023` + shared baseline; all gates incl. 75 E2E — VERIFIED on `0efff93` | Yes: reviewer; ADR-15; ADR-23 sign-off |
| D03 homepage agent ("D03 agent") | `khmer-food-d03` / `design/D03-home` | `9f9a78f` | **Idle**, clean | Homepage + shared components, merged into baseline; 75 E2E / 0 skipped — VERIFIED on `0efff93` | Yes: ADR-11/12; reviewer; owner visual |
| D04/D05 agent A ("Ritmada") | `khmer-food-d04-d05` / `design/D04-D05-explorer-details` | `9e0a7e4` | **Idle**, clean; **superseded — pending retirement** (auditor recommends B) | Prototype; unit 166/17, E2E 57/5/1; committed conflict markers in `PROGRESS.md` — VERIFIED | Yes: retirement authorisation |
| D04/D05 agent B | `khmer-food-d04d05-explorer` / `design/D04-D05-food-explorer` | `a19d41f` | **Idle**, clean; **recommended, awaiting authorisation** | Full D04/D05; unit 181/19, E2E 92/11/0; live URL state + mobile sheet — VERIFIED | Yes: owner authorisation; rebase onto `0efff93` |
| I02 agent (reported: previously D04/D05 A) | `khmer-food-i02` / `implementation/I02-central-dataset` | `5bd9255` + docs `f870c08` | **Idle**, clean; **committed** (no longer uncommitted) | Dataset adapter; unit 176/18, `dataset:verify` PASS, E2E 53/5/5 — VERIFIED | Yes: selective transfer onto v2; `DATASET_MODE` ADR |
| Dataset research agent | `taste-of-khmer-dataset` / `master` | `82bf2f1` | **Active** | Counts and integrity audited — VERIFIED; 0 tags | Yes: licence policy + tagging decision |
| D06/D07 agent | none found | — | **None / not started** | — | Not yet startable (needs `integration/shared-app-v2`) |

Notes:
- A is idle and clean at audit 002 (it was recorded as active during audit 001); B is idle and clean and is now committed at `a19d41f` (audit 001 recorded it uncommitted).
- I02 is idle and clean; its work is committed (`5bd9255`), not uncommitted (audit 001 correction).
- D06/D07: no worktree, branch or claim found (VERIFIED).

Other processes seen earlier (not attributed to a task): multiple Kiro ACP sessions, one Codex CLI session, a `rayu` process (manages `.rayu/worktrees`), REA MCP servers.

## Questions for the owner
1. Will the owner authorise B and retire A (archiving A, copying `docs/guides/D04_D05_DATASET_HANDOVER.md` into v2)?
2. Who reviews the baseline / I01 and the design tasks (0/17 reviewed)?
3. Dataset: will `82bf2f1` be tagged and the NC/SA/culture licence policy approved?
4. When will ADR-15 (dataset field names) be updated for `82bf2f1`?
