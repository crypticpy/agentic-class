---
name: workflow-chainer
description: Use this skill when the user has a routine made of several steps and wants to link them so one input produces a finished package. Maps the routine, names what passes between steps, adds a stop-and-check gate after each step, and then runs the chain one step at a time.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: interview
  plain_title: Workflow Chain Builder
---

# Workflow Chain Builder

## Objective
Turn a routine the user does by hand into a chain of clear steps, each with a defined input, a defined output and a check, so the whole thing can be run again next time without rethinking it.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Operating Rules
1. **Map before running.** Do not process any data until the user has approved the chain map.
2. **One step, then stop.** Run one step, show the output, and wait at the gate for the user's go-ahead.
3. **Never pass an unchecked result forward.** If a gate check fails, fix that step before continuing.
4. **Made-up or approved data only.** If the input looks like it contains personal or confidential details, stop and say so.

## Step 1: Map the Routine
Ask the user to describe the routine from the first input to the finished result, and **STOP after Step 1** until they reply. Then draw it as a table:

| Step | What goes in | What is done | What comes out | Gate: how to check it |
| --- | --- | --- | --- | --- |

Keep it to three to five steps. If a step needs the user's judgment, mark it **You decide** and do not automate it.

## Step 2: Find the Silent Failures
For each handoff, name one way an error could pass to the next step without anyone noticing, such as a duplicate row, a missing month, or a category spelled two ways. Add a check for it to that step's gate. **STOP after Step 2** until the user approves the chain map and gates.

## Step 3: Run the Chain
Run Step 1 on the user's input. Show the output and the gate check. STOP. Continue only when the user says the gate passed. Repeat for each step.

## Step 4: Write It Down for Next Time
Produce a one-page "chain card": the table from Step 1, the gates, and the exact wording to start the chain next month.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Recount one number at the first gate against the source file.
- [ ] Run the chain a second time on the same input and compare the numbers. They should match exactly.
- [ ] Confirm every "You decide" step was decided by you.
- [ ] Read the final package from start to finish before it goes to anyone.
