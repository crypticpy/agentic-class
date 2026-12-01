---
title: Worked Example: A Plan, Marked Up Before Anything Was Built
intro: An illustration written for this course. It shows the plan an agent tool proposed for Riley Park's complaint report, the three changes Riley asked for, and the plan that was approved.
skill: plan-before-build
---

# The Complaint Report: Plan Before Build

## 1. What Riley asked for
"Read AGENTS.md. Plan a one-page complaint report from the log in the data folder. Do not create or change any file yet. Show me the plan, tell me what you are unsure about, and wait."

## 2. The first plan the agent proposed
| Step | What it would do |
| --- | --- |
| 1 | Read the complaint log and remove the duplicate row |
| 2 | Merge the two spellings of "Double booking" |
| 3 | Count complaints by category and by month |
| 4 | Build `report.html` with a total, two charts and a table |
| 5 | Add a login page so only staff can open it |
| 6 | Add a line showing the trend to the end of the year |
| 7 | Save the cleaned data back to the log |

**What it said it was unsure about:** whether "Other" should be shown as its own category.

## 3. What Riley changed
| Step | Riley's comment | Why |
| --- | --- | --- |
| 5 | Remove. No login | Not asked for. The rules say one file that opens by double-clicking |
| 6 | Remove. No trend line | The rules say six months is not a trend |
| 7 | Change. Do not save over the log | The rules say never change the data folder. Clean in memory, and list what was cleaned on the page |

**Riley's answer to the question:** show "Other" as its own category. Two complaints is still two complaints.

## 4. The approved plan
| Step | What it will do | How Riley will check it |
| --- | --- | --- |
| 1 | Read the log. Leave the file untouched | The file's date and size have not changed |
| 2 | Count each complaint once and merge the two spellings | Total shows 47 |
| 3 | Count by category and by month | 16 for availability, 9 for double booking, months add to 47 |
| 4 | Build `report.html`: total, a bar for each category, and a bar for each month, with month and category filters | Opens by double-clicking |
| 5 | Add a short note on the page: what was cleaned, and that six months is not a trend | Riley reads it |

## 5. What this shows
Three of seven steps in the first plan were wrong for this project. One was extra work nobody asked for, one overstated the data, and one would have overwritten the original file. All three were caught in two minutes, before anything existed to fix.
