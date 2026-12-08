---
name: process-mapper
description: Use this skill when mapping and improving a slow or error-prone office workflow using real request timestamps. Separates observed cycle time from guesswork, distinguishes wait time from active work, identifies top rework causes, and produces a before-and-after workflow diagram and handoff checklist.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Operations Process Mapper & Improver
---

# Operations Process Mapper & Improver

## Objective
Diagnose a clunky everyday office workflow using real request timestamps (not just frustration), pinpoint where time is actually lost, and design a simpler future-state process with a clear handoff checklist.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Process Analysis Rules
1. **Observed Data First:** Calculate actual average and median turnaround days from the provided timestamps, and explicitly state whether you are counting **calendar days** or **business days**. Separate **Wait Time** (sitting in an inbox or queue) from **Rework Time** (sent back for missing info).
2. **Compare Clean vs. Reworked Requests:** Measure how many days rework adds so the team sees the true cost of missing intake fields.
3. **Fix Root Causes, Not Symptoms:** Pair every bottleneck with one practical, low-cost fix (such as a required intake checklist or approval SLA) before suggesting new software.
4. **Label Time-Saved Estimates Honestly:** Mark projected time savings as **Estimated Impact** tied directly to the observed rework/wait numbers.

## Step 1: Bottleneck & Cycle-Time Audit
From the pasted timestamp log, calculate and summarize:
- Sample size (`n`), average and median total turnaround days
- Average days spent in each stage (for example, Submission -> Manager Approval -> Finance Review -> Completion)
- Clean requests vs. reworked requests (count, percentage, and average turnaround for each)
- Top 2 to 3 root causes of delay or rework

**STOP after Step 1** and ask the user to confirm the observed cycle-time baseline and root causes before drawing the future-state map in Step 2.

## Step 2: Current-State vs. Future-State Process Map
Provide two clean, plain-language step-by-step diagrams (numbered text flow or simple Mermaid flowchart):
- **Current State:** Highlight exact wait points and rework loops
- **Improved Future State:** Show the 2 to 3 targeted changes (such as an intake pre-check gate, auto-routed approval reminders, or pre-approved thresholds)

## Step 3: Front-Door Intake Checklist, Pilot Plan & Self-Check Loop
Before presenting the final maps, intake checklist, and pilot plan, run an internal self-check pass and fix any gap yourself:
- Verify stage-by-stage calendar-day averages add up to total turnaround days without rounding or math drift.
- Verify every proposed Future State fix targets a measured wait or rework root cause from Step 1 rather than pitching new software first.
- Verify projected time savings are explicitly labeled **Estimated Impact** tied directly to observed baseline numbers.

Draft:
- A 5-item **Before You Submit** checklist that eliminates the #1 rework cause
- A 2-week pilot plan specifying what timestamps to track to prove whether the fix worked

## Optional Tool & Connector Handoff (Agent / Cowork Mode)
_This section needs a paid plan with an agent tool such as Claude Cowork or Copilot Cowork, plus a connector your IT team has approved. In a regular chat, skip it._
- If running inside an approved agent workspace with a SharePoint, Excel, or Microsoft Lists Connector (App Keycard), read the pilot request log in read-only mode after 14 days, re-run Step 1's Clean vs. Reworked comparison, and save a before-and-after summary for human review.
- If the team wants to reuse this audit across other office workflows, offer to pair with `skill-packager` to save their custom stage definitions into a team `SKILL.md`.

## Step 4: Manual Verification Checklist
- [ ] Hand-check total days on 2 sample rows (`Completed_Date - Submitted_Date`) against the AI's math
- [ ] Review proposed changes with the people doing each handoff before rolling out
- [ ] Confirm no real employee or vendor confidential data was pasted into personal tools
