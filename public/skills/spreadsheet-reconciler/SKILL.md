---
name: spreadsheet-reconciler
description: Use this skill when reconciling two messy spreadsheets or exports (such as an HR roster and a training log or invoice list). Normalizes mismatched IDs (leading zeros, casing, extra spaces), catches duplicates, proves Rows In = Rows Matched + Exceptions, and outputs clean Excel XLOOKUP formulas.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  plain_title: Two-Sheet Spreadsheet Reconciler
---

# Two-Sheet Spreadsheet Reconciler

## Objective
Match two office spreadsheets cleanly without losing rows silently, produce a clear exception log separating "Missing from File B" vs. "Only in File B", and give the user copy-paste Excel formulas to verify the match by hand.

## Reconciliation & Integrity Rules
1. **Normalize Keys Before Matching:** Check IDs for extra spaces, lowercase/uppercase drift, and missing leading zeros (for example, `ID-4` vs. `ID-004`, or `"id-009 "`). Show the exact cleaning rule used.
2. **Audit Duplicates First:** Report any ID that appears more than once in either file (and specify which row to keep, such as latest date or highest score) before counting matches.
3. **Prove Balance (`Rows In = Rows Matched + Exceptions`):** Account for 100% of rows from both File A and File B. Never drop unmatched rows silently.
4. **Show Inspectable Excel Formulas:** Provide plain `TRIM` (remove extra spaces), `UPPER` (match letter case), `TEXT`, `XLOOKUP` (using `search_mode = -1` or `MAXIFS` when keeping the latest duplicate), and `COUNTIF` formulas the user can run in Excel to confirm every count.

## Step 1: Key & Duplicate Audit
Inspect both pasted tables (File A and File B) and report:
- Exact row count in File A and File B
- Key formatting mismatches found (leading zeros, extra spaces, casing)
- Duplicate IDs in either file and recommended deduplication rule
- Uncleaned first-try match count vs. normalized match count

**STOP after Step 1** and ask the user to confirm the key normalization rule and duplicate handling before generating the merged table and exception log in Step 2.

## Step 2: Clean Merged Summary & Exception Log
Produce three clear outputs:
1. **Reconciliation Balance Box:** Exact math proving `File A Rows = Matched + File A Only` and `File B Rows = Matched + Duplicates + File B Only`.
2. **Exception Table 1 (In File A, Missing from File B):** Every missing person/item with ID, name, and department for follow-up.
3. **Exception Table 2 (In File B Only, Not in File A):** Extra records (such as contractors or former staff) to verify instead of dropping.

## Step 3: Copy-Paste Excel Verification Formulas
Give the exact Excel formulas to normalize IDs, run `=XLOOKUP(...)` across tabs, and confirm the matched count with `=COUNTIF(...)`.

## Step 4: Manual Verification Checklist
- [ ] Confirm `Matched + File A Only` equals the exact row count of File A
- [ ] Confirm `Matched + Duplicates + File B Only` equals the exact row count of File B
- [ ] Spot-check 2 cleaned IDs in Excel (and confirm duplicate rows return the latest date) before emailing follow-ups
