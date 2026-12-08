---
title: Worked Example: One-Page SPEC.md and 1-Item-Now BACKLOG.md
intro: Riley Park's plain-language blueprint (SPEC.md) and ranked wish list (BACKLOG.md) for adding one focused improvement to the Cedar Hollow complaint report in Folder-Based AI Tools Screens 3.1 and 3.2.
skill: solo-agile-product-loop
---

# SPEC.md: Reset Filters Button for the Complaint Report

## 1. User Problem
Front-desk and Parks leadership use `report.html` to review six months of Cedar Hollow booking complaints. The report already has a month filter and a category filter from Screen 1.3. To get back to the full picture, people have to set both dropdowns back to All by hand or reload the page, and some read a filtered count as the full total. This slice adds one button that clears both filters at once.

## 2. In Scope (max 3 behaviors)
1. Add one button labeled "Reset filters" beside the two filter dropdowns.
2. One click sets both the month and category filters back to All.
3. After the click, the page shows all 47 unique complaints and the full category and month bars.

## 3. Out of Scope
- User logins, passwords, or multi-user accounts.
- Email alerts, scheduled exports, or database connections.
- New filters, extra charts, or a dark-mode color switcher.

## 4. Acceptance Criteria (Pass/Fail Checks)
- [ ] **New button:** Choose "Could not see availability", then click "Reset filters". Both dropdowns show All and the page shows `47` complaints.
- [ ] **Both filters clear:** Choose March and "Double booking", then click "Reset filters". The page shows `47` and the category bars go back to `16` for availability and `9` for double booking.
- [ ] **Awkward input:** Choose a month and category pair with no complaints. The page shows "No complaints match". Click "Reset filters" and the page shows `47` again.
- [ ] **Original check holds:** The original filters still work ("Could not see availability" shows `16 of 47`), and `data/booking-complaint-log.csv` has the exact same date and file size.

## 5. Three-Tier Boundaries
- **Always:** Keep everything inside one self-contained `report.html` file that opens by double-clicking.
- **Ask First:** Before changing layout structure, adding any new file, or renaming existing labels.
- **Never:** Modify or overwrite `data/booking-complaint-log.csv`, invent numbers, or claim a 6-month trend.

## 6. Open Questions
- Should "Reset filters" clear anything besides the two dropdowns? **Riley's answer:** No. Only the two filters.

---

# BACKLOG.md: Cedar Hollow Complaint Report

## Now (1 item max)
- **Slice 1: "Reset filters" button** that sets both filters back to All and shows all `47` complaints, verified against all 4 checks in `SPEC.md`.

## Next (up to 3 ranked items)
1. Let people click a category bar to filter by that category.
2. Add a print-clean layout so the director can print a one-page summary.

## Parking Lot (later, only if real use asks for it)
- Dark-mode color switcher.
- Export filtered view to a new CSV.
- Custom color themes by department.
