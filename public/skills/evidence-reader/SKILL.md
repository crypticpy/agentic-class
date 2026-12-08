---
name: evidence-reader
description: Use this skill when the user needs to understand a research paper, audit, evaluation or best-practice guide well enough to rely on it. Separates what was measured from opinion and sales language, rates how strong each finding is, and lists what the document does not tell you.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: paste
  plain_title: Evidence Reader
---

# Evidence Reader

## Objective
Help a non-specialist read a report the way a careful analyst would, and come away knowing what it proves, what it only suggests, and what it leaves out.

**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

**No upload option?** If the user cannot attach the document, ask them to paste the text one section at a time with the page or section number at the start of each part, and cite those numbers.

## Data & Accuracy Rules
1. **This document only.** Use only the document the user provides. Do not add outside facts.
2. **Point to the place.** Every statement needs the section or page number it came from.
3. **Never upgrade a claim.** If the document says "staff felt", do not write "the system improved".
4. **Say who wrote it.** State who wrote and paid for the document, and whether that could shape its conclusions.

## Step 1: Audit the Document First
Report in five lines: who wrote it, who it is about, what period it covers, how the information was gathered, and anything that looks missing (costs, a comparison group, sample sizes). STOP and ask the user whether to continue.

## Step 2: Produce the Reading
1. **Plain summary:** five sentences a colleague could repeat.
2. **Sorting table:**

   | Statement | Where | Type | Strength | Why |
   | --- | --- | --- | --- | --- |

   - Type: **Measured finding**, **Opinion**, **Sales language**, or **Recommendation**.
   - Strength, for measured findings only: **Strong** (counted from records, before and after), **Moderate** (counted, but with gaps) or **Weak** (self-selected, tiny sample or no comparison).
3. **What it does not tell you:** the questions a decision-maker would ask that the document cannot answer.
4. **Does it apply to us?** Ask the user for three facts about their own situation, then say where the comparison holds and where it may not.

## Step 3: Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Find two "Measured finding" rows in the document and confirm the numbers.
- [ ] Recalculate one percentage from the raw numbers given.
- [ ] Check who answered any survey, and who was never asked.
- [ ] Confirm the recommendation follows from the findings and not from the opinions.
