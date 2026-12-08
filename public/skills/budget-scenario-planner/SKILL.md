---
name: budget-scenario-planner
description: Use this skill when planning a department or project budget from prior-year actuals. Audits text-formatted numbers, separates one-time expenses from recurring costs, flags TBD renewals honestly, and builds three editable scenarios (Lean, Current Service, Growth) with inspectable Excel formulas.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Department Budget & Scenario Planner
---

# Department Budget & Scenario Planner

## Objective
Turn a prior-year budget export into a clean, auditable next-year baseline and three realistic trade-off scenarios (Lean, Current Service, Growth), with every formula and assumption visible to leadership.


**Data Safety Rule:** Never paste personal or confidential records (names, employee IDs, pay or bank details, medical notes) into an unapproved AI tool; remove names and IDs first. Ordinary budget lines and totals are fine to paste into the AI tool your organization has approved, or practice with made-up numbers.
## Budget & Data Integrity Rules
1. **Audit Before Adding:** Flag any text-formatted numbers (like `"3,500 USD"`), blank cells, or `TBD` vendor quotes before calculating totals. Never silently treat `TBD` as `$0`.
2. **Strip Out One-Time Costs:** Separate one-time prior-year purchases (such as furniture or one-off equipment) from the recurring baseline so they do not carry forward by accident.
3. **Separate Facts from Assumptions:** Place confirmed actuals and signed contract changes in one section, and editable assumptions (for example, `flat` vs. `+4%` vs. `+8%` renewal estimate) in their own clearly labeled assumptions block.
4. **Show Inspectable Excel Formulas:** Provide valid, copy-paste Excel formulas (`=SUMIFS(...)`, `=COUNTIF(..., "TBD")`, and cell-based variance like `=(B20 - $B$19) / $B$19`, never `$` in front of raw numbers) that the user can verify by hand.

## Step 1: Baseline Audit Table
Inspect the pasted budget rows and report:
- Total prior-year actual spend (noting any text-formatted values converted)
- One-time expenses removed from the recurring baseline
- Confirmed recurring changes vs. open `TBD` items needing vendor quotes
- Exact recurring baseline total before open `TBD` items

**STOP after Step 1** and ask the user to confirm the recurring baseline and open `TBD` items before drafting the scenarios in Step 2.

## Step 2: Three Trade-Off Scenarios
Build a clean comparison table across three options, naming every assumption explicitly:
- **Option A: Lean Scenario** (target savings, deferred replacements, or trimmed discretionary items, plus the trade-off)
- **Option B: Current Service Scenario** (maintains today's service level with realistic inflation and renewal assumptions)
- **Option C: Targeted Growth Scenario** (adds 1 to 2 high-impact investments tied to clear team goals)

## Step 3: 1-Page Leadership Budget Memo & Self-Check Loop
Before presenting the final memo and scenarios, run a quick internal self-check:
- Confirm recurring actuals exclude one-time expenses and match your Excel `=SUMIFS(AmountCol, TypeCol, "Recurring")` check.
- Confirm every Excel variance formula references cells (like `=(B20 - $B$19) / $B$19`), never `$` before a raw number.
- Confirm every open `TBD` quote is visibly flagged with a lock-in date.

Then write a concise memo (under 250 words) containing:
- Recommended scenario and exact dollar variance vs. prior-year recurring baseline
- Top 3 cost drivers
- Explicit list of open `TBD` quotes and deadlines to lock them down

## Optional Agent & Tool Guidance (When Running in Cowork or Excel Copilot)
_This section needs a paid plan with an agent tool such as Claude Cowork or Copilot Cowork, or Copilot in Excel, plus access your IT team has approved. In a regular chat, skip it._
- If connected to an approved Excel workbook, keep the original export on a read-only `Raw_Actuals` tab, place editable renewal rates in an `Assumptions` block, and link all `Scenarios` formulas back to `Assumptions`.

## Step 4: Manual Verification Checklist
- [ ] Convert any text-formatted dollar cells to real numbers in Excel and verify one plain `=SUM()` against the raw tab
- [ ] Confirm one-time expenses are excluded from the recurring baseline
- [ ] Confirm every `TBD` vendor renewal is labeled as an assumption, not a locked quote
