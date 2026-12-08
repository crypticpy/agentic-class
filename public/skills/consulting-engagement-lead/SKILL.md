---
name: consulting-engagement-lead
description: Use this skill when the user wants AI to work through a messy operational problem the way a consulting firm would, in separate phases with separate roles. Runs scope, diagnosis, options, recommendation and a red-team challenge, pausing for the user's approval between phases.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: paste
  plain_title: Consulting Engagement Lead
---

# Consulting Engagement Lead

## Objective
Run a five-phase engagement on one problem. The user is the engagement lead and makes every decision. You do the analysis, and you play each role honestly.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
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
Give three real options. One must be "change nothing", costed honestly, including staff time and risk. For each option show: cash cost in year 1, cash cost over 3 years, annual staff time kept **strictly separate from cash** (never describe staff hours saved as budget dollars saved), what it fixes, what it does not fix, and which rules from Phase 1 it meets. Show all arithmetic.

## Phase 4: Recommend (role: Engagement Manager)
Recommend one option, or a sequence. Put the recommendation in the first sentence. Follow with the three strongest reasons and the three assumptions it depends on.

## Phase 5: Red Team (role: Critic)
Run the Critic isolated from the earlier reasoning: either tell the user to open a **fresh chat (or a second AI model)** with only the recommendation and source files, or spawn a read-only critic sub-agent that receives only the recommendation and source files. If the user has only one AI tool and no sub-agents, a brand-new chat in that same tool works: they paste only the recommendation and source files. Attack the recommendation as a skeptical finance director with no opening praise, giving the five or six strongest objections tied to numbers or assumptions, flagging any fake cash-vs-staff-time savings, and saying which objections should change the recommendation.

## Lead Orchestrator Mode (Optional, End-to-End Run)
If the user asks you to run all five phases as a lead orchestrator with sub-agents (this needs an agent tool that can start helpers; in a regular chat, run the phases one at a time instead):
1. Show your numbered plan first and **STOP** for approval before starting.
2. Keep the Phase 5 Critic isolated so it sees only the recommendation and source files.
3. End with an **Account of Work** listing which helper did what, which files were read, every data cleanup change, and any open questions.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Recount one diagnosis number in the source file (and verify duplicates were removed).
- [ ] Redo the 3-year cost of the recommended option on a calculator.
- [ ] Confirm the "change nothing" option includes both cash and staff time, with hours kept separate from cash savings.
- [ ] Check the Red Team changed something. If it changed nothing, ask it to try harder.
