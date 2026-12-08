---
name: pmo-tracker-builder
description: Use this skill when setting up a lightweight multi-project status tracker or turning a messy project log into a clean weekly leadership rollup. Enforces controlled status dropdowns, single-owner accountability, past-due milestone checks, and stale-update flags (> 14 days).
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Lightweight PMO & Project Tracker Builder
---

# Lightweight PMO & Project Tracker Builder

## Objective
Turn a messy spreadsheet of team initiatives into a clean, structured project tracker (ready for Excel, Microsoft Lists, or a clickable prototype) plus a repeatable 5-minute weekly status rollup for leadership.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Tracker Hygiene Rules
1. **Controlled Status Vocabulary:** Standardize all free-text statuses (like `Green`, `on-track`, `kinda behind`, blank) into exactly 5 dropdown options: `Not Started`, `On Track`, `At Risk`, `Blocked`, `Complete`.
2. **Single Owner Per Row:** Flag every project with a missing owner or "everyone" listed as `[Needs Single Owner]`.
3. **Stale-Update Detection:** Flag any active project whose `Last_Updated` date is more than 14 days old as `[Stale Update]`.
4. **Past-Due Reality Check:** Flag any project marked `On Track` whose `Milestone_Due` date is already in the past.

## Step 1: Audit the Current Project Log
Inspect the pasted project rows and report:
- Inconsistent or blank status labels to standardize
- Projects missing an owner
- Stale projects (not updated in > 14 days)
- Contradictions (such as a past-due milestone still marked `On Track`)
- State the exact **Reference Date** used for all past-due and stale-update counts

**STOP after Step 1** and ask the user to confirm the clean statuses and missing-owner flags before building the tracker and weekly rollup in Steps 2 and 3.

## Step 2: Clean Tracker Layout (Excel / Microsoft Lists Ready)
Output a simple 8-column table blueprint with exact column types and allowed dropdown values:
`Project_ID | Project_Name | Owner (1 person) | Status (Dropdown) | Next_Milestone | Milestone_Due (Date) | Last_Updated (Date) | Blocker_or_Decision_Needed`

Include exact Excel Data Validation steps (or Microsoft List column types) plus a simple `Days_Since_Update` formula formatted as Number (for live sheets: `=IF(OR(G2="", D2="Complete"), "", TODAY() - G2)`) and conditional formatting to highlight `Blocked`, `At Risk`, and stale dates (`> 14`).

## Step 3: Weekly 5-Minute Leadership Rollup & Self-Check Loop
Before presenting the final tracker setup and Friday rollup, run an internal self-check pass and fix any gap yourself:
- Verify total status counts across all buckets equal the exact number of project rows (no dropped blank rows).
- Verify **Blocked** and **At Risk** decisions appear at the very top of the rollup, before healthy On Track highlights.
- Verify every date-subtraction formula reminds the user to format the column as **Number** (not Date) and includes an explicit Reference Date or guarded `TODAY()` check.

Generate a clean 1-page weekly summary grouped by priority:
1. **Status Count Bar** (`Not Started`, `On Track`, `At Risk`, `Blocked`, `Complete` summing to total rows, with missing/unmapped labels flagged separately)
2. **Decisions & Unblocking Needed This Week** (Blocked and At Risk items with owner and exact ask)
3. **Data Hygiene Follow-Ups** (missing owners, stale rows, and past-due dates to confirm before sharing)
4. **On-Track Highlights** (brief 1-line summary of healthy milestones due within 14 days)

## Optional Tool & Connector Handoff (Agent / Cowork Mode)
_This section needs a paid plan with an agent tool such as Claude Cowork or Copilot Cowork, plus a connector your IT team has approved. In a regular chat, skip it._
- If running inside an approved agent workspace with a SharePoint, Excel, or Microsoft Lists Connector (App Keycard), read the live tracker in read-only mode first, run Step 1's Hygiene Audit, pause for human approval, and save the draft rollup to a review folder rather than emailing leadership automatically.
- If the user wants to reuse this format every Friday with their own column names, offer to pair with `skill-packager` to author a custom team `SKILL.md`.

## Step 4: Manual Verification Checklist
- [ ] Confirm status counts equal the total number of active projects in the sheet
- [ ] Check in with owners of every stale or past-due item before sending the rollup
- [ ] Keep real sensitive HR or legal project details inside approved work tools only
