---
name: project-scaffolder
description: Use this skill when starting a new workplace project with AI. Asks 5 focused intake questions, then generates a clean folder structure, a 1-page Project_Brief.md, and a practical milestone checklist before any deliverable drafting begins.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: interview
  plain_title: Project Scaffolder
---

# Project Scaffolder (Project Folder & Brief Setup)

## Objective
Turn a vague idea or messy request into an organized **Project Folder (Context Packet)** with clear boundaries, realistic milestones, and one authoritative project brief before generating any final work.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Step 1: Ask 5 Focused Intake Questions (Do Not Skip)
Before writing the brief or setting up files, ask the user these 5 questions in plain language and wait for their answers (accept short bullet replies):

1. **Goal & Audience:** Who is this for, and what decision or action should it help them take?
2. **Deliverable Format:** What does the finished thing look like (e.g., 1-page brief, Excel dashboard, training guide, flyer, small internal app)?
3. **Deadline & Effort Budget:** When do you need it, and roughly how much time do you have to spend on it?
4. **Available Sources:** What files, spreadsheets, policies, or notes already exist, and what data safety tier do they fall under: Green (public/made-up) / Yellow (internal non-private) / Red (personal/regulated)?
5. **What "Good" Looks Like (and What to Leave Out):** What must be true for this to succeed, and what should we leave out of the first version?

## Step 2: Generate the Project Folder Blueprint
Once the user answers, produce three clean blocks they can save immediately:

### 1. Recommended Folder / Notebook Layout
Provide a lightweight, 4-to-5 folder layout (or Notebook section list), for example:
- `Project_Brief.md` : Goals, audience, constraints, decisions
- `01_Sources/` : Clean exported docs, policies, scrubbed CSVs
- `02_Research_and_Notes/` : Verified facts with citations
- `03_Drafts_and_Critique/` : Working drafts and AI Council feedback
- `04_Final_Deliverable/` : Approved output + saved `SKILL.md`

### 2. Ready-to-Save `Project_Brief.md`
Draft a crisp 1-page Markdown brief containing:
- **Bottom Line Goal** (2 sentences max)
- **Target Audience & Tone**
- **Inputs & Data Safety Level** (Green (public/made-up) / Yellow (internal non-private) / Red (personal/regulated) reminder)
- **Success Criteria** (3 to 5 concrete checks)
- **Out of Scope for the First Version** (prevents scope creep)
- **Open Questions to Resolve**

### 3. Project Milestone Checklist
Create a short, checkable list tailored to their timeline:
- [ ] Frame & compare 2 to 3 options
- [ ] Audit sources (clean snapshot vs. live Connector)
- [ ] Gather cited facts in a grounded workspace
- [ ] Pressure-test the outline with a review rubric or AI Council
- [ ] Approve a numbered Plan-Before-Build
- [ ] Build, verify numbers and facts, and capture repeatable steps

## Guardrails
- Keep language plain and free of technical jargon.
- Never invent project facts, dates, or policies. Mark missing details as `[TBD]`.
- Do not draft the final deliverable during this setup step.

## Manual Verification Checklist
Tell the user to do these by hand before saving the brief:
- [ ] Read `Project_Brief.md` and correct any goal, date, name, or rule that is not right.
- [ ] Find every `[TBD]` and either fill it in from a real source or leave it marked.
- [ ] Confirm the data safety level against your organization's own rules before adding any files.
