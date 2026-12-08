---
title: Worked Example: Snag Log, CHANGELOG.md, and test-set/SMOKE_TEST.md
intro: Riley Park's real-use Snag Log, plain-language version log (CHANGELOG.md), and 10-minute smoke test (test-set/SMOKE_TEST.md) from Folder-Based AI Tools Screens 3.3 and 3.4.
skill: ai-tool-maintenance-registry
---

# 5-Line Snag Log (Screen 3.3: Watch 1 User)
*Observed silently while a front-desk colleague opened `report.html` to find March's busiest category (zero hints, zero real names).*

1. Task time dropped from 12 minutes in the raw spreadsheet to 4 minutes, with 3 moments of confusion.
2. Clicked a category bar twice expecting it to filter by that category.
3. Left the month filter on March, switched category, and read the March-only count as the full total.
4. Asked whether "double booking" included the spelling "double-booking"; the cleanup note at the bottom says so, but they did not see it.
5. Mentioned a dark-mode switcher at the end as a nice-to-have.

**Sorted next round:**
- **Bugs:** None. Every count on the page was right.
- **Confusing labels or layout:** Lines 2, 3, and 4.
- **Unverified wish:** Line 5.
- **Top Round-2 fix (from evidence):** Add a "Filters on: [month], [category]" line right above the counts, so nobody mistakes a filtered count for the full total (line 3). Move the cleanup note above the table (line 4).
- **Plain prediction to test:** We believe a "Filters on" line above the counts will stop front-desk staff from reading a filtered count as the total, and we will know it worked when two colleagues each report the March-only and full totals correctly on the first try.
- **Kept in Next:** Click a category bar to filter by it (line 2). It is the next item once this fix ships.
- **Parked in Parking Lot:** Dark-mode color switcher (unverified wish, no observed snag).

---

# CHANGELOG.md (Screen 3.4)

## v1.2 - 2026-11-18
### Added
- A "Filters on: [month], [category]" line above the counts.

### Changed
- Moved the cleanup note (duplicate `CMP-130` removed, both "Double booking" spellings merged) from the bottom of the page to above the table.

## v1.1 - 2026-11-12
### Added
- A "Reset filters" button beside the two filter dropdowns. One click sets both back to All and shows all `47` complaints.

## v1.0 - 2026-11-05
### Added
- First working `report.html` built from made-up `data/booking-complaint-log.csv`: total count (`47`), category bars, month bars, month and category filters, and a cleanup note.

### Fixed
- After the Screen 2.3 check: double booking now counts both spellings (`9`, not `7`), a filter with no results shows "No complaints match", and the unrequested PDF button is gone.

---

# test-set/SMOKE_TEST.md (10-Minute Check Before Any Release or Tool Update)
*Sample input stored in `test-set/sample-complaints.csv` (made-up Green data only). Run by hand in a browser.*

| Check | What to click or open | Expected result (verified by hand) | Pass? |
| --- | --- | --- | --- |
| 1. Fresh start | Double-click `report.html` directly from the folder | Opens cleanly with no login, error, or internet needed | [ ] |
| 2. Total count | Leave both filters on All | Shows `47` unique complaints (exact duplicate `CMP-130` removed) | [ ] |
| 3. Category check | Choose "Could not see availability" | Shows `16 of 47` and "Filters on: All months, Could not see availability" | [ ] |
| 4. Spelling merge | Choose "Double booking" | Shows `9 of 47`, with the cleanup note above the table | [ ] |
| 5. Awkward input & reset | Pick a zero-match month/category pair, then click "Reset filters" | Shows "No complaints match", then both filters go back to All and the page shows `47` | [ ] |

**Graduation Check (for README.md):**
- [ ] Do 2+ coworkers rely on this weekly? (No, practice prototype only.)
- [ ] Does it touch real internal work data? (No, Green made-up data only.)
- [ ] Would the team be stuck during a 2-week vacation? (No.)
*If any box flips to Yes, stop treating this as a solo folder and bring `SPEC.md`, `CHANGELOG.md`, `README.md`, and `test-set/` to IT for a Lead & Govern Module 10 registry card.*
