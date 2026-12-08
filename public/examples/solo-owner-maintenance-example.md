---
title: Worked Example: Snag Log, CHANGELOG.md, and test-set/SMOKE_TEST.md
intro: Riley Park's real-use Snag Log, plain-language version log (CHANGELOG.md), and 10-minute smoke test (test-set/SMOKE_TEST.md) from Folder-Based AI Tools Screens 3.3 and 3.4.
skill: ai-tool-maintenance-registry
---

# 5-Line Snag Log (Screen 3.3: Watch 1 User)
*Observed silently while a front-desk colleague opened `report.html` to find March's busiest category (zero hints, zero real names).*

1. Task time dropped from 12 minutes in the raw spreadsheet to 4 minutes, with 2 moments of confusion.
2. Clicked the summary card title twice expecting it to filter by category.
3. Missed the small "Reset Filter" link in the top right corner and reloaded the whole page.
4. Asked whether "Double booking" included the hyphenated spelling "double-booking".
5. Mentioned a dark-mode switcher at the end as a nice-to-have.

**Sorted next round:**
- **Top Round-2 Fix (from evidence):** Replace the tiny link with a clear "Reset Filter" button beside the dropdown and add a 1-line note confirming both "Double booking" spellings are merged.
- **Plain prediction to test:** We believe placing a clear "Reset Filter" button beside the dropdown for front-desk staff will cut filter confusion to zero, and we will know it worked when two colleagues clear and reapply a filter in under 15 seconds without reloading the page.
- **Parked in Parking Lot:** Dark-mode color switcher (unverified wish, no observed snag).

---

# CHANGELOG.md (Screen 3.4)

## v1.2 - 2026-11-18
### Added
- Clear "Reset Filter" button right beside the category dropdown.
- One-line cleanup note above the table confirming `CMP-130` duplicate removal and merged "Double booking" spellings.

### Fixed
- Category filter now displays "No matching complaints for this filter" on zero-match combinations instead of leaving the table blank.

## v1.1 - 2026-11-12
### Added
- Category filter dropdown showing "Showing X of 47 unique complaints" and category share.

## v1.0 - 2026-11-05
### Added
- First working `report.html` built from made-up `data/booking-complaint-log.csv` with total count (`47`), category bars, and monthly bars.

---

# test-set/SMOKE_TEST.md (10-Minute Check Before Any Release or Tool Update)
*Sample input stored in `test-set/sample-complaints.csv` (made-up Green data only). Run by hand in a browser.*

| Check | What to click or open | Expected result (verified by hand) | Pass? |
| --- | --- | --- | --- |
| 1. Fresh start | Double-click `report.html` directly from the folder | Opens cleanly with no login, error, or internet needed | [ ] |
| 2. Total count | Leave filter on "All categories" | Shows `47` unique complaints (exact duplicate `CMP-130` removed) | [ ] |
| 3. Category check | Select "Could not see availability" | Shows `16 of 47 unique complaints (34%)` | [ ] |
| 4. Spelling merge | Select "Double booking" | Shows `9 of 47 unique complaints (19%)` and shows cleanup note | [ ] |
| 5. Awkward input & reset | Pick a zero-match month/category pair, then click "Reset Filter" | Shows "No matching complaints for this filter", then resets cleanly to `47` | [ ] |

**Graduation Check (for README.md):**
- [ ] Do 2+ coworkers rely on this weekly? (No, practice prototype only.)
- [ ] Does it touch real internal work data? (No, Green made-up data only.)
- [ ] Would the team be stuck during a 2-week vacation? (No.)
*If any box flips to Yes, stop treating this as a solo folder and bring `SPEC.md`, `CHANGELOG.md`, `README.md`, and `test-set/` to IT for a Lead & Govern Module 10 registry card.*
