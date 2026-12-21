# Dataset status — audit 002

Repository `E:\TasteOfKhmer\taste-of-khmer-dataset`, branch `master`, head **`82bf2f1`** (audited 2026-11-29 15:38 +07:00). No remote, **0 Git tags**.
Counts **Verified (audit 002)** from `exports/contract/educational/` (recommended) and `exports/contract/commercial/`.

## Version history (verified)

| Commit | Label | Summary |
|---|---|---|
| `686f084` | v0.2.0 | Research foundation and pilot dataset |
| `2bfad70` | "v0.3.0" | Website-contract exports (educational / commercial / private), strict validation, licensing proposal |
| `b0cc15f` | "v0.3.0" (again) | Later research batch — **superseded by `82bf2f1`** |
| **`82bf2f1`** | **head (0 tags)** | Current audited head; counts below (135 dishes / 23 recipes) |

Version drift: the "0.3.0" label is reused on `2bfad70` and `b0cc15f`; `package.json` is 0.3.0; contract manifests are 0.3.0; `CHANGELOG.md` has only a 0.2.0 entry; `README.md` still says "Current state (v0.2.0)". The head `82bf2f1` is untagged.

## Counts at `82bf2f1` (Verified)

| Measure | Count |
|---|---:|
| Unique dishes | 135 (117 top-level + 18 variations) |
| Publishable dishes | 104 |
| Recipes with ingredients + steps | 23 |
| Recipes with a source serving size | 6 |
| Recipes without servings | 17 |
| Recipes with neither servings nor yield | 11 |
| Publishable recipes | 21 |
| Ingredients | 169 |
| Photographs (WebP) | 58 |
| Provinces | 25 |
| Culture articles | 12 |
| Sources | 128 in contract / 172 in `data/` |
| Contract: educational profile | 111 dishes (104 `published` + 7 `review`) |
| Contract: commercial profile | 16 recipes; excludes CC BY-NC |

## Licence profile (Verified at `82bf2f1`)

| Area | State |
|---|---|
| Recipes — CC BY 4.0 | 3 |
| Recipes — CC BY-SA 4.0 | 13 |
| Recipes — CC BY-NC 2.5 | 7 |
| Media | Mixed CC BY / BY-SA / CC0 / PD (58 files) |
| Sources with `license: null` | 73 |
| Culture records with no licence/commercial-use field | 12 |
| Dish text | "proposed CC BY 4.0, pending approval" |
| Share-alike applies to | 13 recipes + 28 media |

## Khmer review state (1785 bilingual objects)

| Status | Count |
|---|---:|
| `ai_draft` | 1127 |
| `source_attested` | 281 |
| `missing` | 377 |
| `human_reviewed` | **0** |

## Integrity and version (Verified)

- Educational and commercial profiles both validate with **0 errors**; no duplicate IDs or names; all media paths exist.
- Export flags carried: `verified:false`, `production:false`, 0 kitchen-tested recipes.
- **0 Git tags.** The `verified:false` flag blocks treating the export as a frozen contract.

## Verdict: not freeze-ready

Blockers (also tracked as `BLOCKERS.md` B-12):
1. No tags / ambiguous version (0.3.0 used twice; README and CHANGELOG disagree).
2. 0 human-reviewed Khmer strings (1127 `ai_draft`).
3. 17 of 23 recipes lack source servings — downstream scaling must be disabled for them (only 6 scalable).
4. Licence policy unsigned: NC and SA handling, plus 12 culture records with no licence field.
5. `verified:false` on exports.

## What the website uses today

| Branch | Data used on pages |
|---|---|
| `integration/shared-app-v1` `0efff93` | D02 development fixtures (`src/lib/data/fixtures/*.json`), `DATASET_MODE` default `fixture` |
| D03 `9f9a78f` | D03 demo records (`features/home/data/demo/`) in dev; production homepage switches to "dataset" mode, which still resolves to the D02 fixture adapter |
| D04/D05 A `9e0a7e4` | D02 fixtures (labelled "fixture" in the UI) |
| D04/D05 B `a19d41f` | D03-labelled demo fixtures via `demo-source.ts`, or `getDiscoveryContext` over the single `FoodDataSource` |
| I02 `f870c08` (code `5bd9255`) | Real dataset snapshot from **v0.2.0 `686f084`** (`exports/frontend/`): 95 dishes, 8 recipes (3 commercial-compatible), 136 ingredients, 25 provinces, 110 sources, 58 media, 144 assets — committed but not integrated |

**No integrated branch renders real dataset records.** The only real-data adapter (I02) is committed but pinned to v0.2.0 and not integrated; it must be repinned to a tagged `82bf2f1` release via `exports/contract/`.
