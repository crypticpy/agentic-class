---
title: Worked Example: Purchase Request Process Map & Bottleneck Analysis
intro: Built by running process-mapper on purchase-request-timestamps.csv (n = 15 requests), separating approval wait time from rework delays.
skill: process-mapper
---

# Purchase Request Process Review (n = 15 October Requests)

## 1. Observed Cycle-Time Audit (Real Timestamps)
- **Overall turnaround (`n = 15`):** Average **`8.9 days`**, Median **`8.0 days`**.
- **Where time actually sits:**
  - Submission -> Manager Approval: **`4.9 days` average** (more than half of total turnaround, mostly waiting in email inboxes).
  - Manager Approval -> Finance Review: **`3.1 days` average** (spikes sharply when Finance bounces incomplete requests back).
  - Finance Review -> Completion: **`~0.9 days` average** (fast once everything is complete).
- **Clean vs. Reworked Requests (The Biggest Lever):**
  - **Clean requests (`n = 9`, 60%):** **`5.7 days` average** turnaround.
  - **Reworked requests (`n = 6`, 40%):** **`13.7 days` average** turnaround (**+8.0 extra days per bounced request!**).
- **Top 2 Root Causes of Delay:**
  1. Missing second vendor quote on purchases over `$1,000` (5 of 6 reworked requests) and wrong budget codes (2 of 6).
  2. Email approval requests getting buried in manager inboxes (3 clean requests waited 6 days just for a click).

## 2. Current State vs. Improved Future State
- **Current State:** `Staff emails request` -> `Sits in manager inbox (~4.9 days)` -> `Forwarded to Finance` -> `40% bounced back for missing quote/code (+8 days rework)` -> `Completed (8.9 days avg)`.
- **Future State (3 Low-Cost Fixes):**
  1. **Front-Door Intake Form (Required Fields):** A simple Microsoft Form / shared form that requires a dropdown Budget Code and blocks submission over `$1,000` unless 2 quotes are attached.
  2. **48-Hour Approval Nudge:** Automated reminder (Power Automate or shared queue) if a manager has not clicked Approve within 2 business days.
  3. **Fast-Track Under $500:** Pre-approved standard office supplies under `$500` skip multi-step email chains.

## 3. Estimated Impact & 2-Week Pilot Plan
- **Estimated Impact (clearly labeled estimate):** Cutting rework from `40%` to `< 10%` and trimming manager wait time by 2 days could bring average turnaround down from **`8.9 days` to `~4–5 days`**.
- **2-Week Pilot:** Test the required intake checklist on the next 15 requests in November and track the exact same 4 date columns (`Submitted`, `Manager_Approved`, `Finance_Reviewed`, `Completed`) plus `Rework_Count`.
