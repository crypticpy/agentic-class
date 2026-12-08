---
name: ticket-anomaly-analyzer
description: Use this skill when reviewing monthly service tickets, helpdesk logs, or operational volume exports to spot real trends vs. one-time spikes. Audits missing months and duplicate export rows first, separates seasonal peaks from sustained growth, and outputs a concise leadership summary with Excel verification formulas.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Service Ticket Trend & Anomaly Analyzer
---

# Service Ticket Trend & Anomaly Analyzer

## Objective
Turn a monthly operational ticket export into an honest trend diagnosis that separates real sustained workload growth from normal seasonal spikes and export errors (missing months or duplicate rows).


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Data & Trend Rules
1. **Audit Completeness & Duplicates First:** Count how many months appear per category (`=COUNTIF(...)`). Flag any missing month as `[Missing Month: Confirm with Owner]` instead of treating it as `0`, and remove exact duplicate export rows before summing.
2. **Distinguish Seasonal Spikes from Sustained Growth:** Compare early-year vs. late-year averages (for example, Q1 vs. Q4) AND check median vs. mean so a single busy month does not masquerade as a permanent upward trend.
3. **Show Both Volume & Resolution Time:** Note whether ticket resolution hours are climbing alongside volume (a sign of strain) or staying flat.
4. **Provide Inspectable Excel Formulas:** Give exact `COUNTIF`, `SUMIF` / `SUMIFS`, `AVERAGE` / `AVERAGEIFS`, and conditional median (`=MEDIAN(IF(...))`, since Excel has no built-in `MEDIANIFS`) checks the user can verify in Excel.

## Step 1: Export Hygiene Audit
Inspect the pasted monthly table and report:
- Raw row count and sum vs. deduplicated unique row count and sum
- Any duplicate `(Month, Category)` rows found
- Any missing month gaps per category (flagged as `[Missing Month]`, never `$0` or `0`)
- Any extreme single-month spikes worth investigating separately from multi-month trends

**STOP after Step 1** and ask the user to confirm how to handle the duplicate row and missing month before building the trend report in Step 2.

## Step 2: Category Trend Table & Diagnosis
Produce:
1. **Clean Category Summary Table:** Reported months (`n`), total tickets, monthly mean, monthly median, min/max, and pattern label (`Sustained Growth`, `Seasonal Spike`, or `Steady Baseline`).
2. **Root-Cause Investigation List:** Separate 1-month seasonal spikes from multi-month sustained climbs, naming the exact months where the shift started and what operational questions to ask next.

## Step 3: Short Leadership Briefing & Excel Formulas
Write a concise update (under 200 words) naming the #1 structural trend to act on, the seasonal peak NOT to overreact to, and the missing month to verify, followed by copy-paste Excel formulas (`COUNTIF`, `SUMIF` / `SUMIFS`, `AVERAGE`, and `=MEDIAN(IF(...))`).

## Step 4: Manual Verification Checklist
- [ ] Run `=COUNTIF(...)` per category in Excel to confirm missing months and duplicate rows
- [ ] Verify clean grand total after removing duplicates matches the summary
- [ ] Confirm with the team lead whether the single-month spike matches a real seasonal event
