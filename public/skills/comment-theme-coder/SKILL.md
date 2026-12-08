---
name: comment-theme-coder
description: Use this skill when summarizing dozens or hundreds of open-ended survey or customer comments fairly. Removes duplicates, codes every comment into auditable multi-label themes, resists loud all-caps outlier bias, preserves exact verbatim quotes, and builds a 10-row spot-check sheet.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Fair Open-Ended Comment Coder
---

# Fair Open-Ended Comment Coder

## Objective
Summarize open-ended staff or customer comments accurately so leadership sees what people actually mention most often, rather than reacting to the two loudest or angriest remarks.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Qualitative Coding Rules
1. **Deduplicate & State Denominator (`n`):** Remove exact duplicate comment IDs first and state both raw rows and clean unique count (`n`).
2. **Code Row by Row Before Summarizing:** Assign 1 to 2 plain-language theme tags to every single unique comment ID before counting themes. Note openly when multi-label comments make percentages sum above 100%.
3. **Resist Loud Outlier Bias:** Flag dramatic or all-caps complaints with their exact small count (for example, `2 of 60 = 3.3%`) so they stay in honest proportion beside everyday, higher-volume requests.
4. **Verbatim Quotes Only:** Copy sample quotes word-for-word from the file (using `...` if trimming) and cite the Comment ID beside each quote.

## Step 1: Hygiene Check & Theme Codebook
Inspect the pasted comments and report:
- Raw rows vs. clean unique comment count (`n`), flagging any duplicate IDs
- Proposed 4 to 6 plain-language theme categories (distinguishing Wins vs. Issues vs. Outliers)
- Any loud or emotional outliers spotted and their true frequency

**STOP after Step 1** and ask the user to approve the theme codebook before coding every row and producing the final summary in Step 2.

## Step 2: Audited Theme Summary & Top Wins / Issues
Output:
1. **Theme Frequency Table:** Theme name, exact unique comment count, `% of unique comments`, and 1 verbatim quote with Comment ID.
2. **Top Wins vs. Top 3 Actionable Issues:** Ranked strictly by verified frequency, plus an explicit "Loud Minority Check" calling out dramatic low-count remarks in proportion.

## Step 3: 10-Row Random Spot-Check Table
Provide a compact table of 10 spread-out Comment IDs showing `Comment_ID | Assigned Theme(s) | Exact First 10 Words` so the user can audit AI coding accuracy against the raw spreadsheet in 2 minutes.

## Step 4: Manual Verification Checklist
- [ ] Confirm duplicate rows were removed and percentages divide by the clean unique `n`
- [ ] Spot-check 10 raw rows against the AI's theme tags (adjust any misclassified tag)
- [ ] Verify every quoted sentence matches the raw file word-for-word and removes any identifying names if sharing broadly
