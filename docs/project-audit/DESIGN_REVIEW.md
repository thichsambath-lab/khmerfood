# Design consistency review — audit 002

The auditor checks consistency with D01 and the written rules. **The auditor does not approve visual appearance**; that is the project owner's decision. ADR-11 (token values) and ADR-12 (AI panel) are both still **Proposed**, so no page design can be Approved yet. ADR-23 is Agreed at integration level but awaits reviewer sign-off.

## Token and styling compliance (verified by running the project's own gates)

| Commit | `tokens:verify` | `tokens:check` | `audit:styling` |
|---|---|---|---|
| `3285023` integration/d01-d02 | OK, matches pinned D01 `187aa8f` | OK | PASS, 108 files, 0 unlisted, 1 allow-listed |
| `0efff93` integration/shared-app-v1 (baseline) | OK, "Up to date" (pinned `187aa8f`) | OK | PASS, 143 files |
| `2e4643c` D03 (code identical to `9f9a78f`) | OK | OK | PASS, 142 files |
| `9e0a7e4` D04/D05 A | OK | OK | PASS, 111 files |
| `a19d41f` D04/D05 B | OK | OK | PASS |

D01 token values have not changed between `187aa8f` and `55fc6cd`, so all branches use the same palette and fonts. No branch introduces raw hex colours or a new font (per the gate). Note: D03's homepage converted all 5 header touch-target skips to real assertions, so the baseline now runs E2E 75 passed / 0 skipped.

## Findings

| # | Severity | Finding | Evidence |
|---|---|---|---|
| DR-1 | High | **Two styling methods.** D03 styles with CSS Modules over `--ds-*` variables; D02 and D04/D05 A use semantic Tailwind utilities, which `docs/architecture/TECH_STACK.md` and `INTEGRATION_PLAN.md` specify. D03 records this as a caveat; ADR-23 is Agreed at integration level but the styling method is still unapproved (DEC-5). | `git diff --stat 3285023 9f9a78f` |
| DR-2 | High | **Duplicate components.** D04/D05 A implements its own search combobox, result cards and `SaveDishButton` instead of D03's `FoodSearch`, `FoodCard`, `SaveButton`. B reuses D03's components (verified, committed at `a19d41f`) but its base is 10 commits behind D03 tip `9f9a78f`; the gap closes on rebase onto `0efff93`. | `9e0a7e4:…/discovery/Explorer.tsx`; `a19d41f` |
| DR-3 | High | **Header/footer generations differ.** D03 rewrote `SiteHeader`, `SiteFooter`, `MobileNavigation`, `LocaleSwitcher`, `Wordmark`, `NavLinks`, `SavedLink`, converting the 5 header touch-target skips to real assertions. D04/D05 A and I02 still render the D02 provisional header. | D03 diff list; baseline `0efff93` |
| DR-4 | Medium | **AI panel width.** D03 `FloatingAssistant` uses `min(23rem, 100vw)` = 368 px desktop and an 85dvh mobile sheet, matching the original ADR-12 (320–368 px). D01's revised ADR-12 proposal (on `55fc6cd`, present in `0efff93`) asks for 360–420 px and an optional full-screen sheet. | `0efff93:src/components/assistant/assistant.module.css` |
| DR-5 | Medium | **Explorer photos (A).** A shows "no photo" on every Explore card even when licensed media exists, and the dish page always shows taste/history/culture as "not documented". B reuses D03 cards and does not have this defect. | `Explorer.tsx`, `dishes/[slug]/page.tsx` at `9e0a7e4` |
| DR-6 | Medium | **Utility-name contradiction.** `INTEGRATION_PLAN.md` rule 10 says `bg-canvas` is retired, its mapping list still includes `bg-canvas`/`bg-canvas-subtle`, D01 `FINAL_HANDOVER.md` line 18 tells agents to use `bg-canvas`, and D04/D05 A uses `bg-canvas-subtle`. The gate passes, so the rule text is the stale part. | sub-agent doc review |
| DR-7 | Low | **Readability.** A's JSX is packed onto single lines of 1,000+ characters; passes lint but is hard to review for accessibility. Retiring A removes this. | `Explorer.tsx` |
| DR-8 | Low | Temporary neutral app icon (`src/app/icon.svg`), pending ADR-10 (name/logo deferred). | D03 diff |

## Accessibility and Khmer (code inspection; not independently browser-tested beyond the gates)
- Touch targets: the baseline enforces 44 px with real E2E assertions (5 former header skips converted, 0 skipped); D04/D05 A uses `min-h-11` on controls; B has a verified 390 px `<dialog>` filter sheet.
- Khmer: D04/D05 A sets `lang="km"` and `leading-roomy` on Khmer names. D03 restricts Moul to short display text (reported). D01 Khmer fonts are bundled.
- Translations: new strings go through next-intl `src/messages/{en,km}.json`. Dataset Khmer is 1127 AI drafts with 0 human-reviewed; app Khmer strings have no documented native review.
- Combobox semantics: implementations use `role="combobox"`/`listbox`/`aria-activedescendant`.

## Visual evidence locations

| Agent | Location | Content |
|---|---|---|
| D01 | `khmer-food-d01/docs/design/screenshots/`; `design-system/index.html`; `artifacts/final-handover/` | Reference system |
| D03 | `khmer-food-d03/docs/design/evidence/D03/` | 32 JPG (10 layouts en/km × 5 widths + 22 states), `report.json`, `REVIEW_GUIDE.md` (reported; not re-run) |
| D04/D05 A | `khmer-food-d04-d05/docs/design/screenshots/d04-d05/` | 8 PNG (explore + amok detail, en/km, 390/1440) |
| D04/D05 B | `khmer-food-d04d05-explorer` @ `a19d41f` | Capture specs (11 `CAPTURE_DIR` opt-in specs, not run); live URL state and mobile sheet verified in browser |
| I02 | — | None |

No screenshot set has owner sign-off.
