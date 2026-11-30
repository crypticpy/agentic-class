---
title: Worked Example: Purchase Request Process Map & Bottleneck Analysis
intro: Built by running process-mapper on purchase-request-timestamps.csv (n = 15 October weekday requests), measuring calendar-day cycle times and separating approval wait time from rework delays.
skill: process-mapper
---

# Purchase Request Process Review (n = 15 October Requests)

## 1. Observed Cycle-Time Audit (Calendar Days from Real Timestamps)
*Note: All baseline figures below are measured in **calendar days** (`Completed_Date - Submitted_Date`, using `=G2-D2` formatted as **Number**, not Date).*
- **Overall turnaround (`n = 15`):** Average **`9.5 calendar days`**, Median **`8.0 calendar days`** (fastest clean example `REQ-201` = `6` days; slowest reworked example `REQ-204` = `16` days).
- **Where time actually sits (stage averages):**
  - Submission -> Manager Approval (`=E2-D2`): **`5.1 calendar days` average** (over half of total turnaround, mostly waiting in email inboxes).
  - Manager Approval -> Finance Review (`=F2-E2`): **`3.3 calendar days` average** (spikes sharply when Finance bounces incomplete requests back).
  - Finance Review -> Completion (`=G2-F2`): **`1.0 calendar day` average** (fast once everything is complete).
- **Clean vs. Reworked Requests (The Biggest Lever):**
  - **Clean requests (`n = 9`, 60%):** **`6.7 calendar days` average** turnaround.
  - **Reworked requests (`n = 6`, 40%):** **`13.7 calendar days` average** turnaround (**+7.0 extra calendar days per bounced request!**).
- **Root Causes of Delay:**
  1. Missing second vendor quote on purchases over `$1,000` (5 of 6 reworked requests), wrong budget codes (2 of 6), and missing W-9 form for a new vendor (1 of 6, `REQ-209`, 14 days).
  2. Email approval requests getting buried in manager inboxes (3 clean requests waited `6` calendar days just for a click).

## 2. Current State vs. Improved Future State
- **Current State:** `Staff emails request` -> `Sits in manager inbox (~5.1 calendar days)` -> `Forwarded to Finance` -> `40% bounced back for missing quote, code, or W-9 (+7.0 days rework)` -> `Completed (9.5 calendar days avg)`.
- **Future State (3 Low-Cost Fixes):**
  1. **Front-Door Intake Form (Required Fields):** A simple Microsoft Form or shared intake sheet that requires a dropdown Budget Code, blocks submission over `$1,000` unless 2 vendor quotes are attached, and prompts for a W-9 if the vendor is new.
  2. **48-Hour Approval Nudge (2 Business Days Target):** Automated reminder (or shared approval view) if a manager has not clicked Approve within 2 business days of submission.
  3. **Fast-Track Under $500:** Pre-approved standard office supplies under `$500` skip multi-step email chains.

## 3. Before-You-Submit Intake Checklist (5-Item Front-Door Gate)
1. **Budget Code Verified:** Picked from the approved FY27 dropdown list (no free-typed codes).
2. **Purchase Tier Checked:** Confirmed whether total spend is under `$500` (fast-track) or over `$1,000` (requires 2 quotes).
3. **Two Vendor Quotes Attached (if > `$1,000`):** Both PDF quotes attached before clicking Submit.
4. **New-Vendor W-9 Included (if applicable):** Confirmed vendor is already in Finance's system, or attached a signed W-9.
5. **Manager & Needed-By Date Listed:** Named the approving manager and target delivery date so urgent requests surface first.

## 4. Estimated Impact & 2-Week Pilot Plan
- **Estimated Impact (clearly labeled estimate):** Cutting rework from `40%` to `< 10%` and trimming manager wait time by 2 days could bring average turnaround down from **`9.5 calendar days` to `~5-6 calendar days`**.
- **2-Week Pilot:** Test the 5-item intake checklist on the next 15 requests in November and track the exact same 4 date columns (`Submitted`, `Manager_Approved`, `Finance_Reviewed`, `Completed`) plus `Rework_Count`.
