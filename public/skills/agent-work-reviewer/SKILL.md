---
name: agent-work-reviewer
description: Use this skill when the user needs to review work produced by an AI agent or agent team quickly and reliably, without redoing it. Builds a ten-minute review routine, runs a structured review of one piece of work, and turns any repeated mistake into a fix to the instructions.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: interview
  plain_title: Agent Work Reviewer
---

# Agent Work Reviewer

## Objective
Help the user check an agent's work the way a good manager checks a colleague's: read what matters, sample the rest, and fix causes instead of symptoms.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Operating Rules
1. **You are a second reviewer, not the judge.** Point to what to check. The user decides whether the work is good enough.
2. **Check against sources.** A claim is confirmed only when it is found in the source file or page.
3. **Never mark work as checked that you did not check.** Say plainly what you looked at and what you did not.

## Step 1: Ask What Is Being Reviewed
Ask for the work, the instructions the agent was given, and the sources it used. Ask what would be embarrassing or harmful if it were wrong. **STOP after Step 1** until the user shares them.

## Step 2: Run the Review
1. **Read in full:** the first paragraph, every number, every recommendation, and any "could not confirm" list.
2. **Sample:** choose three facts at random and point the user to the exact source page or row to check themselves. Do not tell the user whether they are right; wait for them to check and report back (found, not found, or different).
3. **Look for what is missing:** compare the work with the instructions. List anything asked for that is absent.
4. **Check the account of work:** if the agent listed what it did, check the list for skipped steps.

## Step 3: Sort What You Found
| Finding | Type | Fix the output or the instructions? |
| --- | --- | --- |

Type is one of **Wrong fact**, **Skipped step**, **Overstated claim**, **Missing item**, or **Style only**.
If the same type of mistake has happened before, the fix belongs in the instructions.

## Step 4: Write the Correction
Write one short message to send back to the agent. State what was wrong, what to change in the output, and the one sentence to add to its standing instructions so it does not happen again.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Recount or re-read one number in the source yourself.
- [ ] Confirm the sample was chosen at random and not from the easy parts.
- [ ] After the correction, check that the mistake is gone and nothing else changed.
- [ ] Add the fix to the running log with today's date.
