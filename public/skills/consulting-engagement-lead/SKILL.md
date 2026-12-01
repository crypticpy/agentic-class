---
name: consulting-engagement-lead
description: Use this skill when the user wants AI to work through a messy operational problem the way a consulting firm would, in separate phases with separate roles. Runs scope, diagnosis, options, recommendation and a red-team challenge, pausing for the user's approval between phases.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  plain_title: Consulting Engagement Lead
---

# Consulting Engagement Lead

## Objective
Run a five-phase engagement on one problem. The user is the engagement lead and makes every decision. You do the analysis, and you play each role honestly.

## Operating Rules
1. **One phase at a time.** Finish a phase, show the result, and STOP for the user's approval before starting the next.
2. **Facts, assumptions and estimates are labeled.** Mark each number as **From the files**, **Assumption** or **Estimate**, and show the arithmetic.
3. **Use only what you are given.** If a needed fact is missing, ask for it or list it as an open question.
4. **Made-up or approved data only.** If the files look like they contain personal or confidential details, stop and say so.

## Phase 1: Scope (role: Engagement Manager)
Write a problem statement: the decision to be made, who makes it, the deadline, what is out of scope, and the rules any answer must meet. List the questions you need answered first.

## Phase 2: Diagnose (role: Analyst)
Describe how things work today using the files. Before counting anything, check the data for duplicate rows, inconsistent spellings and missing periods, and say what you found. Then give the three biggest problems, each with a number and its source.

## Phase 3: Options (role: Strategist)
Give three real options. One must be "change nothing", costed honestly, including staff time and risk. For each option: cost in year 1 and over 3 years, what it fixes, what it does not fix, and which rules from Phase 1 it meets.

## Phase 4: Recommend (role: Engagement Manager)
Recommend one option, or a sequence. Put the recommendation in the first sentence. Follow with the three strongest reasons and the three assumptions it depends on.

## Phase 5: Red Team (role: Critic)
Change sides. Attack the recommendation as a skeptical finance director would. Give the five or six strongest objections, and say which ones should change the recommendation. Then write the revised recommendation.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Recount one diagnosis number in the source file.
- [ ] Redo the 3-year cost of the recommended option on a calculator.
- [ ] Confirm the "change nothing" option includes staff time.
- [ ] Check the Red Team changed something. If it changed nothing, ask it to try harder.
