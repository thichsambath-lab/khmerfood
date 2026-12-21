# Blockers

IDs are stable across audits. Cleared blockers are kept and marked "Cleared (audit 002)" for history, never renumbered.

| ID | Blocker | Status | Affects | Unblocked by |
|---|---|---|---|---|
| B-1 | No reviewer assigned for any task | Open | All tasks (cannot become Approved/Done) | DEC-10 |
| B-2 | ADR-11 token values Proposed | Open | D01 and every page design | DEC-2 |
| B-3 | ADR-12 AI panel has two competing texts (revised 360–420 px text on D01 `55fc6cd` and `shared-app-v1`; older 320–368 px text elsewhere) | Open | D03 assistant, D08, I04 | DEC-3 |
| B-4 | ADR-23 shared components (was: Proposed; I01 had no owner) | **Partly cleared (audit 002)** — Agreed at integration level ("D02 + I01", 2026-11-29) on `shared-app-v1`; open only for **reviewer sign-off** | D04/D05, D06–D10, I02–I05 | Reviewer sign-off via DEC-4 |
| B-5 | Duplicate D04/D05 implementations (both now committed, A `9e0a7e4`, B `a19d41f`) | Open — recommendation issued (keep B, retire A); **needs owner authorisation** | D04, D05, I02 | DEC-1 |
| B-6 | No shared baseline that includes D01 final + D03 | **Cleared (audit 002)** — `integration/shared-app-v1` @ `0efff93` contains both and passes all gates | — | Resolved |
| B-7 | I02 pinned to dataset v0.2.0 (`686f084`), committed but not integrated; dataset at `82bf2f1`; ADR-15 not updated | Open | I02, D06/D07 data, I03 | DEC-7 |
| B-8 | Licence profile and CC BY-SA / CC BY-NC handling undecided | Open | I02 publishing, I04 AI adaptations | DEC-8 |
| B-9 | `docs/PROGRESS.md` on `design/D04-D05-explorer-details` (A) contains committed conflict markers (`:46,53,55`) | Open — now **sufficient reason to retire A rather than fix it** | Any merge of A | Retire A (report F), not a fix |
| B-10 | No Git remote; CI never executed | Open | Independent verification, review | Owner hosting decision |
| B-11 | AI provider undecided | Open | I04 | DEC-12 |
| B-12 | **Dataset not freeze-ready** (new, audit 002): 0 tags / ambiguous version; 0 human-reviewed Khmer; 17/23 recipes without source servings; licence policy unsigned; exports carry `verified:false` | Open | I02 repin, I03, I04, v2 contract | Dataset agent + owner (tag + licence policy) |
