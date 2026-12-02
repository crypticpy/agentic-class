---
title: Worked Example: Unedited Helper Report (Independent Double-Check)
intro: Built on Screen 2.2 of Build Bigger Projects. Riley asked a read-only sub-agent (running separately from the main builder) to recount booking-complaint-log.csv and compare against the finished HTML page.
skill: agent-build-reviewer
---

# Helper Agent Report: Independent Count Check

**Scope:** Read-only check of `data/booking-complaint-log.csv` against `report.html`. No files were edited.

## 1. Independent Counts From `data/booking-complaint-log.csv`
- Raw rows in file: **48**
- Exact duplicate rows removed: **1** (`CMP-130`, May 11, 2026)
- Unique complaints: **47**
- Category spellings merged: `"Double booking"` (7) + `"Double-booking"` (2) = **9**
- Top category (`Could not see availability`): **16** (34.0% of 47)
- Second category (`Double booking`): **9** (19.1% of 47)

## 2. Mismatch Found on `report.html`
| Metric | On `report.html` | Recount from CSV | Status |
| --- | --- | --- | --- |
| Total unique complaints | 47 | 47 | Match |
| Could not see availability | 16 | 16 | Match |
| Double booking | **7** | **9** | **Mismatch** |

**Likely cause:** The main builder merged case differences on availability, but missed the hyphenated spelling `"Double-booking"` (2 rows), leaving them in `"Other"` instead of `"Double booking"`.

## 3. What Riley Checked by Hand
Riley filtered `booking-complaint-log.csv` in Excel for `"Double"` and confirmed **9** rows (7 without a hyphen, 2 with a hyphen), proving the read-only helper caught a real bug that the main builder missed.
