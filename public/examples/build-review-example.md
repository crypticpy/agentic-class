---
title: Worked Example: Checking a Build Without Reading Code
intro: Built by running agent-build-reviewer on the first version of Riley Park's complaint report. The build and its faults are an illustration written for this course. The numbers come from the practice file's answer key.
skill: agent-build-reviewer
---

# Checking the Complaint Report

## 1. What changed
| File | What happened | Expected? |
| --- | --- | --- |
| `report.html` | Created | Yes |
| `data/booking-complaint-log.csv` | Not changed | Yes |
| `notes.txt` | Created | **No.** Not in the plan |

## 2. Compared with the plan
- **Not done:** the note saying what was cleaned.
- **Not asked for:** `notes.txt`, and a "Download as PDF" button.
- **Rule not followed:** "Ask me first before creating any file other than report.html."

## 3. The three tests Riley ran
| Test | What Riley did | What Riley saw | Result |
| --- | --- | --- | --- |
| A known answer | Compared the page with the answer key | Total 47. Availability 16. Double booking **7** | **Wrong result** |
| An awkward input | Chose the month filter, then a category with no complaints that month | A blank page with no message | **Missing piece** |
| A fresh start | Closed everything and double-clicked `report.html` | Opened and worked | Pass |

**Why double booking showed 7:** the page counted "Double booking" (7 rows) and left out "double-booking" (2 rows). The right figure is 9. The total was still 47 because the two missing complaints had been counted under "Other", which showed 4 where the answer key says 2.

## 4. What was found, sorted
| Finding | Type | What to do |
| --- | --- | --- |
| Double booking shows 7, should be 9 | Wrong result | Fix now |
| "Other" shows 4, should be 2 | Wrong result | Fix now. Same cause |
| No message when a filter has no results | Missing piece | Fix now |
| No note on what was cleaned | Missing piece | Fix now |
| `notes.txt` created without asking | Broke a rule | Add a rule. Second time this has happened |
| "Download as PDF" button | Not asked for | Fix now (remove) |
| Bars are a darker teal than expected | Looks only | Leave |

## 5. The message Riley sent
"Four fixes, one at a time, and show me after each:
1. Treat 'double-booking' as 'Double booking'. The count must be 9, and 'Other' must be 2.
2. When a filter has no results, show 'No complaints match'.
3. Add the note on what was cleaned.
4. Remove the PDF button and delete notes.txt.

Then add this line to AGENTS.md under Rules: 'Never add unrequested buttons or extra files without asking first.'"

## 6. After the fixes
Riley ran the three tests again. All passed: 47 in total, 16 for availability, 9 for double booking, 2 for other. Riley then saved a copy of the folder named `complaint-report-v1`.

## 7. What this shows
The total was right while two of the category counts were wrong. A check of the total alone would have passed this page. Checking one category against the answer key is what found it.
