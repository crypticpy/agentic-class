---
title: Worked Example: The Monthly Complaint Summary as a Chain
intro: Built by running workflow-chainer on Riley Park's monthly complaint summary, using booking-complaint-log.csv. Section 4 is an illustration of the same chain run as a single agent task.
skill: workflow-chainer
---

# Chain Card: Monthly Complaint Summary

**The routine today:** once a month Riley exports the complaint log, tidies it, counts by category and writes a one-page note for the director. It takes about 3 hours, by Riley's estimate.

## 1. The chain map
| Step | What goes in | What is done | What comes out | Gate: how to check it |
| --- | --- | --- | --- | --- |
| 1. Data check | The exported log | Remove exact duplicate rows. Merge categories spelled more than one way. List anything missing. | A clean table and a short "what I changed" note | Row count before and after. Does the note list every change? |
| 2. Count | The clean table | Count by category and by month. Calculate each share. | Two small tables | Recount one category by hand in the file |
| 3. Draft | The two tables | Write a one-page note: three things the director should know, with numbers | A draft note | Does every number in the note appear in a table? |
| 4. Decide | The draft note | **You decide** what to recommend and what to leave out | The final note | Read it start to finish before sending |

## 2. Where an error could pass silently
| Hand-off | What could slip through | Check added to the gate |
| --- | --- | --- |
| Export to Step 1 | A complaint entered twice | "Report the number of exact duplicate rows" |
| Step 1 to Step 2 | "Double booking" and "double-booking" counted as two categories | "List every category name before counting" |
| Step 2 to Step 3 | A rise from winter to summer described as a worsening trend | "Do not call anything a trend from fewer than 12 months" |

## 3. Two runs on the same file
| | Run 1 | Run 2 |
| --- | --- | --- |
| Rows in | 48 | 48 |
| Duplicates removed | 1 (CMP-130 entered twice) | 1 (CMP-130 entered twice) |
| Unique complaints | 47 | 47 |
| Could not see availability | 16 (34%) | 16 (34%) |
| Double booking | 9 (19%) | 9 (19%) |
| Wording of the note | Different | Different |

**What this shows:** the words changed between runs and the numbers did not. That is what you want. If the numbers had changed, the chain would not be safe to reuse.

## 4. The same chain as one agent task (illustration)
Riley gave an agent the chain card and the file in one message and asked it to stop at every gate.
- It ran Steps 1 to 3 and stopped three times, each time showing the gate check.
- At Gate 1 it reported: "48 rows in, 1 exact duplicate removed, 2 rows renamed from double-booking to Double booking, 47 rows out."
- At Gate 3 it flagged its own sentence, "complaints are rising", and replaced it with "complaints were higher in May and June, when shelters are busiest".
- It did not attempt Step 4. Riley wrote the recommendation.

Time for Riley: about 25 minutes, most of it reading at the gates.

## 5. Words to start the chain next month
> Run the Monthly Complaint Summary chain on the attached log. Follow the chain card. Stop at every gate and show me the check. Do not start Step 4.
