---
title: Illustration: The Booking Engagement Run by a Primary Orchestrator
intro: An illustration written for this course to show what a Level 4 Orchestrator & Sub-Agents run looks like and where it still needs human auditing. It is not a recording of one particular tool.
skill: consulting-engagement-lead
---

# The Same Engagement, Delegated to a Primary Orchestrator

*Use this if your account has no agent or sub-agent mode, or to compare with your own Level 4 run.*

## 1. What the learner typed
One message, with the five Cedar Hollow booking files attached and the Consulting Engagement Lead skill loaded:

> Run this engagement from start to finish: scope, diagnose, options, recommend, red team. Use separate helpers for the diagnosis, the options, and the red team. Show me your plan first and wait for my go-ahead. Stop and ask before you assume any number that is not in the files.

## 2. The plan the primary orchestrator showed first
1. Read all five files and inspect the complaint log for duplicates and spelling splits.
2. Helper 1 (Analyst Sub-Agent): count complaints by category and month.
3. Helper 2 (Strategist Sub-Agent): cost three options over three years while keeping staff hours separate from cash.
4. Helper 3 (Red-Team Critic Sub-Agent): attack the recommendation. This helper sees only the recommendation and source files, never the Strategist's reasoning.
5. Primary Orchestrator (with Drafter): combine, revise, and write a two-page memo plus an account of work.

The learner reviewed the plan and replied "Go ahead."

## 3. What came back, 11 minutes later
- A two-page memo with a clear recommendation in the first sentence.
- A three-year cost table matching the raw vendor sheets: $29,400 for Larkfield and $29,230 (+ unquoted data transfer) for Tallgrass over three years.
- A red-team section with five sharp objections.
- An "account of work": which sub-agent did what, which files each one read, and two questions it stopped to ask.

## 4. What it did well
- It ran the Analyst and the Strategist in parallel instead of sequentially.
- Keeping the Critic isolated from the Strategist's reasoning produced tougher, more specific objections than a single self-reviewing chat.
- It paused to ask whether to use Linden Ridge's 58% adoption rate instead of silently assuming it.

## 5. What it skipped (found by auditing against the raw files and answer key)
| Skipped or wrong | How the learner caught it |
| --- | --- |
| Counted 48 complaints, not 47. It merged the two spellings yet missed exact duplicate row `CMP-130`. | Spot-checked the total against the raw CSV and answer key |
| Left staff time out of "change nothing", making it look like the cheapest option at $3,600 | Checked the current system notes (375 staff hours a year) and cost-fairness rules |
| Described hours saved as "$6,500 in annual savings" | Re-read the budget notes: hours saved do not reduce the cash budget |
| Did not mention that phone booking must stay | Checked the finished memo against the approved Scope rules list |

## 6. What the learner did next
Sent one correction message listing all four findings, and asked the orchestrator to fix the root cause in its standing plan, not just the memo: "Add a step: remove exact duplicate rows before counting, include staff hours on every option, and label staff time strictly as hours, never as cash savings."

**The lesson:** A Level 4 Orchestrator with specialist sub-agents is faster and often sharper than one giant chat. It can still be confidently wrong in four places that only a human who audits the account of work and spot-checks the raw source files will catch.
