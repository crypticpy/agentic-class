---
title: Worked Example: Project Handoff Note (README.md)
intro: Riley Park's plain-language handoff note (< 250 words) written at the end of Build Bigger Projects so a colleague or IT lead can open, understand, and evaluate the prototype in two minutes.
skill: agent-build-reviewer
---

# Cedar Hollow Booking Complaints Report (Practice Prototype)

## What this is
A self-contained one-page HTML report summarizing six months of made-up Cedar Hollow facility-booking complaints (`data/booking-complaint-log.csv`) by category and month, with month and category filters, a "Reset filters" button, and plain-language takeaways.

## How to open it
Double-click `report.html` inside this folder. It opens in any web browser and needs no internet connection, login, or server.

## What was checked (and how)
I ran three checks by hand after the final build:
1. **Known answers:** Verified `47` unique complaints (after removing duplicate row `CMP-130`), `16` for "Could not see availability", and `9` for "Double booking" (merging hyphenated spellings) against our answer key.
2. **Awkward input:** Tried every filter, including a month/category combination with no matching rows, and confirmed the page shows a clear "No complaints match" message instead of a blank screen.
3. **Fresh start:** Closed the browser and agent tool, reopened `report.html` directly from the folder, and confirmed all totals and filters still work.

## Limits and data safety
- Built on a personal computer with an AI agent tool using **made-up Green data only**.
- Not connected to any live system, database, or email account.
- **Not cleared for real resident or work records** without an IT security and records review.
