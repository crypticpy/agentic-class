---
title: Worked Example: One-Page SPEC.md and 1-Item-Now BACKLOG.md
intro: Riley Park's plain-language blueprint (SPEC.md) and ranked wish list (BACKLOG.md) for adding one focused improvement to the Cedar Hollow complaint report in Folder-Based AI Tools Screens 3.1 and 3.2.
skill: solo-agile-product-loop
---

# SPEC.md: Category Filter for the Complaint Report

## 1. User Problem
Front-desk and Parks leadership use `report.html` to review six months of Cedar Hollow booking complaints. Right now they have to scan the full table to see how many complaints fall under one issue (such as Double booking). This slice adds a single category filter so they can inspect one issue at a time without losing the exact 47-complaint total.

## 2. In Scope (max 3 behaviors)
1. Add one dropdown labeled "Filter by category" above the summary table, starting on "All categories (47)".
2. Selecting a category updates the visible rows and displays both "Showing X of 47 unique complaints" and that category's share of the total.
3. Selecting "All categories" restores all 47 unique complaints cleanly.

## 3. Out of Scope
- User logins, passwords, or multi-user accounts.
- Email alerts, scheduled exports, or database connections.
- Dark-mode color switcher or extra charts.

## 4. Acceptance Criteria (Pass/Fail Checks)
- [ ] **Known answer 1:** Selecting "Could not see availability" shows `16 of 47 unique complaints (34%)`.
- [ ] **Known answer 2:** Selecting "Double booking" shows `9 of 47 unique complaints (19%)` with both spellings merged.
- [ ] **Awkward input:** Selecting a month and category pair with zero matching rows displays a plain message ("No matching complaints for this filter") instead of a blank table.
- [ ] **Original check holds:** Returning to "All categories" shows `47` unique complaints, and `data/booking-complaint-log.csv` has the exact same date and file size.

## 5. Three-Tier Boundaries
- **Always:** Keep everything inside one self-contained `report.html` file that opens by double-clicking.
- **Ask First:** Before changing layout structure, adding any new file, or renaming existing labels.
- **Never:** Modify or overwrite `data/booking-complaint-log.csv`, invent numbers, or claim a 6-month trend.

## 6. Open Questions
- Should "Other" appear in the dropdown? **Riley's answer:** Yes, keep "Other" visible (2 complaints).

---

# BACKLOG.md: Cedar Hollow Complaint Report

## Now (1 item max)
- **Slice 1: Category filter dropdown** that keeps the visible count and total count (`47`) exact, verified against all 4 checks in `SPEC.md`.

## Next (up to 3 ranked items)
1. Add a visible "Reset Filter" button next to the dropdown so users never reload the whole page.
2. Add a one-line data note above the table showing `1 exact duplicate removed (CMP-130)` and `2 spellings merged for Double booking`.
3. Add a print-clean layout rule so the director can print a one-page summary cleanly.

## Parking Lot (later, only if real use asks for it)
- Dark-mode color switcher.
- Export filtered view to a new CSV.
- Custom color themes by department.
