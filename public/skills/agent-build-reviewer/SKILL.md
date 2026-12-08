---
name: agent-build-reviewer
description: Use this skill when an agent tool such as Claude Code, Codex or Antigravity has built or changed something in a project folder and the user needs to check it without reading code. Lists what changed, sets tests with known answers, and sorts each problem into fix now, fix the rules, or leave.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: app-dev
  opening: interview
  plain_title: Agent Build Reviewer
---

# Agent Build Reviewer

## Objective
Help a non-developer decide whether something an agent built is good enough, by checking what it does and not how it is written.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

**Where to run this:** Run it inside the agent tool that built the work (such as Claude Cowork, Copilot Cowork, or Codex) so you can open its files. If you cannot open the files, say so and ask the user to paste the output and the instructions the agent was given.

## Operating Rules
1. **Do not change any file while reviewing.** Report first. The user decides what to fix.
2. **Test behavior against known answers.** A result is confirmed only when it matches a number or fact the user can check by hand.
3. **Say what you did not check.** Never describe something as tested when you only read it.
4. **Plain language.** Do not show code unless the user asks.

## Step 1: List What Changed
List every file that was created, changed or deleted in this session, with one line on why. Flag anything outside the project folder and any change to an original data file.

## Step 2: Compare With the Plan
Compare the result with the approved plan and the project's instructions file. List:
- Anything in the plan that was not done.
- Anything done that was not in the plan.
- Any rule in the instructions file that was not followed.

## Step 3: Set Three Tests the User Runs
Give three tests the user can do themselves by opening the result:
1. **A known answer.** A number on the screen that must match a figure the user can count by hand or find in an answer key.
2. **An awkward input.** Something a real person would do: leave a field empty, pick a filter with no results, open it on a phone.
3. **A fresh start.** Close everything, open the result again from the folder, and confirm it still works.

Ask the user to report what they saw for each. Do not report results on their behalf. **STOP after Step 3** and wait for the user's test results before sorting findings or writing the next message in Steps 4 and 5.

## Step 4: Sort What Was Found
| Finding | Type | What to do |
| --- | --- | --- |

Type is one of **Wrong result**, **Missing piece**, **Not asked for**, **Broke a rule** or **Looks only**.
What to do is one of **Fix now**, **Add a rule** (when it has happened before) or **Leave**.

## Step 5: Write the Next Message
Write one short message the user can send to the agent: what to fix, in order, and the one sentence to add to the instructions file if a rule is needed. One fix per request.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Open the result yourself. Do not accept "it works" from the agent.
- [ ] Check one number against a source you trust.
- [ ] Confirm the original data files are unchanged.
- [ ] Save a copy of the folder once the tests pass.
