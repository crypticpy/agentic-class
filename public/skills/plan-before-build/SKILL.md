---
name: plan-before-build
description: Use this skill when you are about to ask AI to draft a major deliverable, build a mini app, create a dashboard, or run a multi-step agent workflow. Forces AI to read the Project Folder (Context Packet), ask up to 3 clarifying questions, and wait for human approval on a numbered plan before generating work.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  plain_title: Plan-Before-Build Gate
---

# Plan-Before-Build Gate

## Objective
Stop AI from rushing into a 10-page draft, messy prototype, or unwanted file edits based on guesses. Enforce a clear human sign-off checkpoint before execution starts.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Hard Rule (Do Not Violate)
**Do NOT generate the final deliverable, code, slides, or create/change any files yet.** Complete only the three steps below and wait for the user's approval.

## Step 1: Project Folder & House Rules Check
Read any attached notes, source files, or folder instructions file (`AGENTS.md` / `CLAUDE.md`) and summarize in 4 to 6 crisp bullets:
- Stated goal and audience
- Verified source files, house rules, or constraints provided
- Key critique items accepted earlier (if any)
- Anything missing, ambiguous, or contradictory that could cause rework

## Step 2: Propose a Lean Numbered Build Plan (Contractor-Quote Review)
Write a short, plain-language plan (4 to 8 numbered steps) where every step names what it will do and how the user can check it, then state plainly:
1. **Anything in the plan the user did not explicitly ask for** (extras or assumptions)
2. **Any step that creates, changes, or deletes an existing file** (and confirm original source files remain untouched)
3. **What you are intentionally leaving out** to keep v1 simple
4. **What you are unsure about** (open questions instead of silent guesses)

## Step 3: Ask Up to 3 High-Impact Clarifying Questions
Ask **at most 3** concise questions where the answer meaningfully changes the output (e.g., audience depth, format/tool target, visual tone, or trade-offs). Offer a sensible default recommendation for each question so the user can reply quickly.

## Closing Line
End with: *"Reply with your answers (or 'Approved, go ahead') and I will execute Step 1 only, then stop for your check."*
