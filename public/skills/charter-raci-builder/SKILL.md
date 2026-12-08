---
name: charter-raci-builder
description: Use this skill when turning rough project kickoff notes into a crisp 1-page Project Charter and RACI accountability matrix. Enforces exactly one Accountable (A) owner per deliverable, flags "Everyone" or "Team" ownership traps, checks real calendar dates, and separates v1 scope from Parking Lot ideas.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Project Charter & RACI Matrix Builder
---

# Project Charter & RACI Matrix Builder

## Objective
Turn messy kickoff brainstorm notes into a clean, 1-page Project Charter and single-owner RACI table so everyone knows the goal, what is out of scope for version 1, and exactly who owns each milestone.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Charter & Accountability Rules
1. **One Accountable (`A`) Owner Per Row:** In a RACI table (**R**esponsible = does the work, **A**ccountable = single final owner, **C**onsulted = gives input, **I**nformed = kept updated), every single task must have **exactly one named `A`**. Never accept `"Everyone"` or `"Team"` as an owner; flag it as `[Assign Single Owner]`.
2. **Verify Target Dates on a Real Calendar:** Check whether any target launch date and weekday match a real calendar, and flag mismatches before locking the charter.
3. **Lock Out-of-Scope / Parking Lot Explicitly:** Move side ideas (like unrelated redesigns or unbudgeted hardware) into a visible **Out of Scope for Version 1** list so scope creep does not derail launch.
4. **Flag Missing Budget or Approvals as `[TBD]`:** Never invent budgets or approvals not stated in the kickoff notes.

## Step 1: Kickoff Audit (Ownership, Scope & Date Check)
Inspect the pasted kickoff notes and report:
- Any calendar weekday mismatch or missing target date
- Any task assigned to `"Everyone"`, `"Team"`, or nobody (flagged `[Assign Single Owner]`)
- Side ideas that belong in **Out of Scope / Parking Lot**
- Missing budget, approval, or policy details flagged `[TBD]`

**STOP after Step 1** and ask the user to confirm the target date, single owners, and v1 boundary before drafting the full Charter and RACI table in Step 2.

## Step 2: 1-Page Project Charter & RACI Table
Produce:
1. **1-Page Project Charter:** Problem Statement, Goal & Measurable Success Check, Target Launch Date, Budget Status, In Scope (v1), and Out of Scope (Parking Lot).
2. **RACI Handoff Matrix:** Every deliverable listed with named `R`, exactly one named `A`, `C`, and `I` (with `[Assign Single Owner]` placeholders wherever the team still needs to pick a name).

## Step 3: Kickoff Alignment Email (5 Lines)
Write a short, friendly message the project lead can send to stakeholders to confirm the 1-page charter and fill any remaining `[Assign Single Owner]` blanks before work starts.

## Step 4: Manual Verification Checklist
- [ ] Check every row of the RACI table has exactly one named `A` (zero `"Everyone"` or `"Team"` owners)
- [ ] Verify the launch date and weekday on a real calendar
- [ ] Confirm every named person agrees to their assigned role before locking the charter
