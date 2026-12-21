# Decision register

Source of truth for approved decisions is `docs/specs/DECISIONS.md` in the project repo. This file lists open items found by the audit. The auditor does not make these decisions.

## Open owner decisions (audit 002)

Four decisions block progress and need the owner:
1. **D04/D05 pick** — the auditor recommends **B** (`design/D04-D05-food-explorer` @ `a19d41f`) and retiring A. Owner to authorise (DEC-1).
2. **Dataset tag / licence** — tag `82bf2f1` (e.g. `v0.3.0`, or cut `v0.4.0`) and sign off the NC / SA / culture licence policy (DEC-7, DEC-8).
3. **Reviewer assignment** — no task has a reviewer; ADR-23 also awaits reviewer sign-off (DEC-10).
4. **ADR-15 update** — dataset field names are stale relative to `82bf2f1` (DEC-15 below, tracked with DEC-7).

## ADR status (by branch, audit 002)

| ADR | Topic | Status (audit 002) | Branch differences |
|---|---|---|---|
| ADR-01–09 | Product principles, search, AI rules, recipe originals | Agreed | Same everywhere |
| ADR-10 | Name/logo | Deferred | — |
| ADR-11 | Exact colours, fonts, tokens | **Proposed** (everywhere) | Token values unchanged since `187aa8f` |
| ADR-12 | AI desktop sidebar / mobile sheet | **Proposed** (everywhere) | Revised text (360–420 px, optional full screen) on D01 `55fc6cd` and `integration/shared-app-v1` `0efff93`; older 320–368 px text on other branches |
| ADR-13 | No mandatory login; local favourites | Proposed | ADR-18 (Agreed) claims to supersede its implementation part |
| ADR-14 | Stack (Next 16.4.6, pnpm, Tailwind v4…) | Agreed (AI provider undecided) | D01 branch has older, looser wording |
| ADR-15 | Dataset field names | **Pending** | Not updated after the v0.2.0 / v0.3.0 handovers; dataset now at `82bf2f1` |
| ADR-16 | More languages | Deferred | — |
| ADR-17 | Token location (D01 `tokens.css`) | Agreed (location only) | Different wording on D01 |
| ADR-18 | Zustand + localStorage, next-intl cookie | Agreed | Absent on D01 and main |
| ADR-19 | Real HTTP 404 | Agreed | Absent on D01 and main |
| ADR-20 | Production pages in Next app; `web/` reference only | Agreed (owner, 2026-11-29) | Absent on D01 and main |
| ADR-21 | `tokens:verify` + `audit:styling` CI gates | Agreed | Absent on D01 and main |
| ADR-22 | 404 skip link + landmarks | Agreed | Absent on D01 and main |
| ADR-23 | D03 components become the shared production set | **Agreed at integration level** ("D02 + I01", 2026-11-29) on `integration/shared-app-v1` @ `0efff93` only; **reviewer sign-off pending** | Present/Agreed only on `shared-app-v1`; other branches keep their pre-ADR state (Proposed or absent) |

## Decisions required

| ID | Decision | Who | Why now |
|---|---|---|---|
| DEC-1 | D04/D05: continue with **B** (`a19d41f`) and retire A (`9e0a7e4`); archive A, remove its worktree, copy `D04_D05_DATASET_HANDOVER.md` into v2 | Owner + coordinator | Two committed implementations of the same pages |
| DEC-2 | Approve or revise ADR-11 token values | Owner | Blocks Approved status for every design task |
| DEC-3 | Choose ADR-12 version (original 320–368 px vs revised 360–420 px + full screen) | Owner | D03 built the original; D08 will build on it |
| DEC-4 | ADR-23 **reviewer sign-off** (Agreed at integration level already) | Reviewer + Owner | Duplicate components are already tracked on the retire list |
| DEC-5 | Styling method: Tailwind utilities (TECH_STACK) vs CSS Modules over tokens (D03) | Owner / D01 / D02 | Two methods in the codebase |
| DEC-6 | ~~Next shared integration baseline~~ | — | **Resolved** — `integration/shared-app-v1` @ `0efff93` created |
| DEC-7 | Dataset release to pin for I02: tag `82bf2f1` (e.g. `v0.3.0` or cut `v0.4.0`), fix README/CHANGELOG, repin via `exports/contract/` | Owner + dataset agent | I02 is on v0.2.0; dataset reused "0.3.0" for two commits |
| DEC-8 | Licence profile: educational (includes CC BY-NC) or commercial; how CC BY-SA 4.0 (13 recipes + 28 media) and 12 unlicensed culture records are handled, including AI adaptations | Owner | Affects which recipes can be shown |
| DEC-9 | Whether I02 may change D02's default `DATASET_MODE` from `fixture` to `dataset` (it already did, with no ADR) and edit `src/types/*` | Owner + D02 | Contract change owned by D02; write an ADR |
| DEC-10 | Assign reviewers for D01, D02, D03, D04, D05 (and ADR-23 sign-off) | Owner | 0/17 reviewed |
| DEC-11 | Confirm D06/D07 assignment and that they start from `integration/shared-app-v2` | Owner | No evidence the assignment was sent |
| DEC-12 | AI provider (ADR-14 residual) | Owner | Needed before I04 |
| DEC-13 | Project licence (MIT code / CC BY 4.0 text proposal) | Owner | Pending in dataset `licenses/PROPOSAL.md` |
| DEC-14 | Whether D10 (shared navigation) is now covered by D03's header/footer work | Owner | Scope overlap |
| DEC-15 | Create `integration/shared-app-v2` from `0efff93`, merging rebased B (**not A**) | Integrator (D02 agent) + reviewer | Gate for D06/D07 to start |
| DEC-16 | ADR-15: update dataset field names for `82bf2f1` | Owner + D02 | I02 and D06/D07 depend on the contract |
