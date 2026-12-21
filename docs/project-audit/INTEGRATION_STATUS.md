# Integration status — audit 002

## Current state

- `main` (`4ce0d8d`) contains only the documentation baseline. Nothing has been merged to `main`.
- The shared baseline is `integration/shared-app-v1` @ `0efff93` (local only). It contains `integration/d01-d02` `3285023`, D03 `9f9a78f` and D01 final `55fc6cd` via merge `fd32b1a`. All gates pass, including E2E 75 passed / 0 skipped / 0 failed.

## Lineage

```
main                                   4ce0d8d   (docs only; nothing merged)
 └─ integration/d01-d02               3285023   (D01 tokens 187aa8f + D02)
     └─ integration/shared-app-v1     0efff93   (merge fd32b1a of 9f9a78f + 55fc6cd)  ◀ current baseline
            ▲                    ▲
            │ merged via fd32b1a │ merged via fd32b1a
   design/D03-home          design/D01-shared-design-system
   9f9a78f                  55fc6cd

Off-baseline lines (not ancestors of 0efff93):
  design/D04-D05-explorer-details (A)  9e0a7e4   — from 3285023; no D03; retire-in-waiting
      └─ implementation/I02-central-dataset  f870c08 (code 5bd9255)   — from A
  design/D04-D05-food-explorer (B)     a19d41f   — from 9bfe4c9 (10 commits behind D03 tip 9f9a78f)
```

## Where each future task must start

- Until `integration/shared-app-v2` exists (next_actions step 4): **start every new task from `integration/shared-app-v1` @ `0efff93`**.
- Never branch from `9e0a7e4` (A), `5bd9255` (I02) or the A worktree.
- Once v2 exists: D06/D07 and later tasks branch from `integration/shared-app-v2`.
- D06 (after D05) and D07 (after D04) become startable only when B is in v2.

## Dry-run merge predictions (vs `0efff93`)

| Branch @ head | Conflicting paths | Resolution owner |
|---|---|---|
| `design/D04-D05-food-explorer` @ `a19d41f` (B) | `docs/PROGRESS.md` only | B agent rebases; integrator resolves PROGRESS.md |
| `design/D04-D05-explorer-details` @ `9e0a7e4` (A) | `docs/PROGRESS.md`, `src/messages/en.json`, `src/messages/km.json` | No resolution — retire A |
| `implementation/I02-central-dataset` @ `f870c08` (code `5bd9255`) | Same three, **plus it drags A's UI** | I02 agent — selective transfer only |
| `taste-of-khmer-dataset` @ `82bf2f1` | Not a Git merge; contract pin + `exports/contract/` switch | Dataset agent / owner |

The message-file conflicts are expected: B and I02 each add discovery keys; both resolve in favour of B's v2 keys, then I02 re-adds only its dataset-specific keys.

## Duplication found

| Area | Baseline `0efff93` | D04/D05 A (`9e0a7e4`) | D04/D05 B (`a19d41f`) | I02 (`5bd9255`) |
|---|---|---|---|---|
| Header/footer | D03 shared set | D02 original | D03 shared set | D02 original (replaced on merge) |
| Search UI | D03 `FoodSearch` | Inline combobox in `Explorer.tsx` | Reuses D03 `FoodSearch` | — |
| Card | D03 `FoodCard` | Inline `<li>` cards | Reuses D03 `FoodCard` | — |
| Save button | D03 `SaveButton` | `SaveDishButton` | D03 `SaveButton` | — |
| Data source | D02 fixtures | D02 fixture adapter | `getDiscoveryContext` over `FoodDataSource`; demo fixtures | Dataset adapter (v0.2.0 snapshot) |
| Styling | D03 CSS Modules over `--ds-*` | Tailwind semantic utilities | CSS Modules + D03 | n/a |

There is one frontend application (the Next app). The untracked `web/` static prototype on `main` is a reference only (ADR-20 Agreed) and is not built.

## What should not be integrated yet

- `design/D04-D05-explorer-details` `9e0a7e4` as-is (conflict markers; duplicate components; retire rather than fix).
- Any **whole-branch** merge of I02 (drags A's UI); selective transfer only.
- I02 data pinned to dataset v0.2.0 until repinned to a tagged `82bf2f1` release via `exports/contract/`.
- `web/` (reference only).

The auditor does not merge, push or deploy. The sequence is in `NEXT_ACTIONS.md`.
