# Branch and worktree register

Snapshot: audit 002, 2026-11-29 15:38 +07:00. Repository `E:\TasteOfKhmer\khmer-food` (single Git repo; all frontend worktrees share it). **No Git remote is configured** in either repository (`git remote -v` is empty), so nothing has been pushed and CI has never run.

All commits are authored as `Ritmada`; the author field does not identify which agent made a commit.

## Frontend repository (`khmer-food`)

Containment flags are `git merge-base --is-ancestor <commit> <head>`.

| Branch | Head | Worktree | Uncommitted work | Contains `3285023` | Contains D01 final `55fc6cd` | Contains D03 `9f9a78f` | Contains baseline `0efff93` |
|---|---|---|---|---|---|---|---|
| `main` | `4ce0d8d` (docs scaffold, 2026-11-28) | `E:\TasteOfKhmer\khmer-food` | Clean (untracked `web/`, `.rayu/` only) | No | No | No | No |
| `design/D01-shared-design-system` | `55fc6cd` | `E:\TasteOfKhmer\khmer-food-d01` | Clean | No | Yes | No | No |
| `worktree-foundation+D02-technical-foundation` | `fcaf5f8` | `.rayu/worktrees/foundation+D02-technical-foundation` | Clean (untracked `.rayu/` only) | No (is a parent of it) | No | No | No |
| `integration/d01-d02` | `3285023` | `.rayu/worktrees/integration+d01-d02` | Clean | Yes | No (has D01 `187aa8f`) | No | No |
| `integration/shared-app-v1` | **`0efff93`** | `.rayu/worktrees/integration+shared-app-v1` | **Clean** (Verified) | Yes | Yes (via `fd32b1a`) | Yes (via `fd32b1a`) | Yes |
| `design/D03-home` | **`9f9a78f`** | `E:\TasteOfKhmer\khmer-food-d03` | Clean | Yes (merge `56653ad`) | No | Yes | No |
| `design/D04-D05-explorer-details` (A) | `9e0a7e4` | `E:\TasteOfKhmer\khmer-food-d04-d05` | **Clean** (Verified) — corrected: committed, no longer active/uncommitted | Yes (merge `d6f1b19`) | Yes (merge `d6f1b19`) | No | No |
| `design/D04-D05-food-explorer` (B) | **`a19d41f`** | `E:\TasteOfKhmer\khmer-food-d04d05-explorer` | **Clean** (Verified) — corrected: now committed (audit 001 recorded it uncommitted) | Yes | No | No (merge-base `9bfe4c9` only) | No |
| `implementation/I02-central-dataset` | **`f870c08`** (code `5bd9255`) | `E:\TasteOfKhmer\khmer-food-i02` | **Clean** (Verified) — corrected: committed (audit 001 recorded it uncommitted) | Yes | Yes (descends from A `9e0a7e4`) | No | No |

Corrections at audit 002: A and B are both committed and clean (audit 001 recorded B as uncommitted and A as active), and I02 is committed (audit 001 recorded the work uncommitted). Verified clean via `git status --short --branch` on the I01/baseline, A, B and I02 worktrees.

## Commit history (key points)

- `4ce0d8d` `main`: documentation baseline only.
- D01: `03ba30d` → `187aa8f` (token source pinned by D02) → `ae99727..55fc6cd` (final handover; `design-system/` unchanged since `187aa8f`).
- D02: `365546f..fcaf5f8`.
- Integration line: `45b630d` merges D01 `187aa8f`; `487c51b` merges D02; `3285023` tip.
- D03: `491898d` → `56653ad` merges `3285023` → … → `2e4643c` → `9f9a78f` (docs-only).
- D04/D05 A: `d6f1b19` merges `3285023` + `55fc6cd` → `5d7d3a5` → `9e0a7e4`.
- D04/D05 B: `9bfe4c9` (D03) → `a19d41f`.
- I02: from A `9e0a7e4` → `5bd9255` → `f870c08` (docs).
- Shared baseline: `fd32b1a` merges `9f9a78f` + `55fc6cd` → `0efff93` (`integration/shared-app-v1`).

## Dataset repository (`taste-of-khmer-dataset`)

| Ref | Head | Notes |
|---|---|---|
| `master` | **`82bf2f1`** | Current audited head (audit 002); **0 tags** |
| — | `b0cc15f` | Labelled "v0.3.0" (again); superseded by `82bf2f1` |
| — | `2bfad70` | "v0.3.0 frontend handover" (contract exports) |
| — | `686f084` | v0.2.0 |

- No tags. The "v0.3.0" label is reused on `2bfad70` and `b0cc15f`; the head is now `82bf2f1`, which is untagged.
- Dataset worktree state was not re-checked at audit 002.

## Evidence commands

```
git -C E:\TasteOfKhmer\khmer-food worktree list
git -C E:\TasteOfKhmer\khmer-food branch -a -vv
git -C E:\TasteOfKhmer\khmer-food log --oneline --graph --all --decorate -n 60
git merge-base --is-ancestor 3285023 <head>
git merge-base --is-ancestor 55fc6cd <head>
git merge-base --is-ancestor 9f9a78f <head>
git merge-base --is-ancestor 0efff93 <head>
git -C <worktree> status --short --branch
git diff --stat 187aa8f 0efff93 -- design-system/tokens.css   # empty: tokens unchanged
git -C E:\TasteOfKhmer\taste-of-khmer-dataset log --oneline
```
