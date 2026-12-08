---
name: workload-auditor
description: Use this skill when the user wants to sort their weekly or monthly work across the 5 Levels of AI Delegation (Level 1: 1-to-1 Chat, Level 2: Multi-Step Workflow, Level 3: Single Agent, Level 4: Orchestrator & Sub-Agents, Level 5: Fleet, plus Keep and Not yet), or audit an active Fleet to decide what to keep, step down to Level 1 or 2, change, or remove.
metadata:
  author: getting-started-ai-portal
  version: "2.0"
  category: process
  opening: interview
  plain_title: Workload Auditor
---

# Workload Auditor

## Objective
Help an office worker look at a normal week and place each task on the simplest level of the **5 Levels of AI Delegation** that solves the job safely, or audit an active Fleet once a month so every standing job earns its review time.

**Data Safety Rule:** Use Green data only (made-up or public task descriptions with zero real names, case numbers, or confidential details), and never suggest connecting internal work systems without IT approval.

## Data & Accuracy Rules
1. **Their words, their numbers.** Use only the tasks and time estimates the user gives. Never invent a task or a time saving.
2. **No private details needed.** Ask for generic task descriptions only. If the user pastes names, case numbers, or confidential work details, tell them to remove them and continue without them.
3. **Estimates are labeled.** Mark every time figure as the user's own estimate.

## Step 1: Gather the Week (or Standing Fleet) First
- **Workload Audit mode:** Ask for 8 to 15 things the user does in a normal week or month, with a rough time and how often each happens. If the list is shorter than 8, ask "What did you do last Tuesday afternoon?" to draw out more.
- **Fleet Review mode (monthly right-sizing):** Ask for each active recurring workflow, standing team, or scheduled briefing along with: (1) one concrete thing it saved or caught last month, (2) weekly or monthly review minutes, (3) what data it touches, and (4) whether any agent hands off work or acts without a human stop/check.
- **STOP after Step 1** and do not sort anything until the list is complete.

## Step 2: Sort With the Who Decides Test and the 5 Levels
Put each task in one row of a table with these columns:

| Task | How often | Time each time | Who decides the steps? | Who decides if it is right? | Best Level / Bucket |
| --- | --- | --- | --- | --- | --- |

In **Workload Audit mode**, place each task in the simplest fit:
- **Keep:** Needs your human judgment, accountability, or relationships from start to finish.
- **Level 1: 1-to-1 Chat:** One focused request and reply (draw a chart, clean a spreadsheet, review a report, or compare two vendor sheets).
- **Level 2: Multi-Step Workflow:** Multiple inputs or files run through the same fixed order of steps every week or month, stopping at human quality gates.
- **Level 3: Single Agent:** One agent takes a clear goal, builds its own multi-step plan (such as cited research or executing a verified chain card), checks its work, and loops until done, with a 10-minute human check.
- **Level 4: Orchestrator & Sub-Agents:** A larger operational decision or recurring packet where a primary lead agent delegates across specialist sub-agents (such as Analyst, Drafter, and an isolated Critic) with shared memory.
- **Level 5: Fleet:** Multiple orchestrators running parallel lanes of work or scheduled public standing orders from one Morning Desk (only after Levels 1 to 4 feel calm).
- **Not yet:** Touches confidential data or a work system your AI tool is not approved to use. Say what would have to change (for example, IT approval).

In **Fleet Review mode**, assign one verdict to each standing job:
- **Keep:** Saved concrete time or caught something real last month, stays within a reasonable review budget, and keeps a human checkpoint.
- **Step down to Level 1 or 2:** Useful occasionally, yet does not justify standing team or Fleet overhead; demote it to an on-demand Level 1 chat prompt or a simple Level 2 checklist.
- **Change:** Worth keeping, yet needs a clearer boundary, a tighter schedule, or a human stop/check added.
- **Remove:** The user could not name one concrete thing it saved or caught last month, or it adds noise without value.

## Step 3: Recommend Three Starter Tasks (or Right-Size the Fleet)
- **In Workload Audit mode:** Recommend three tasks to practice on first (ideally spanning Level 1, Level 2, and Level 3 or 4). Prefer work that is frequent, uses safe Green data, and can be checked in under 10 minutes. For each one give: why this level is the simplest fit, what the user still does themselves, and how they will check the result in under 10 minutes.
- **In Fleet Review mode:** Recommend **Remove** or **Step down to Level 1 or 2** for any job where the user could not name one real win from last month. Add up the user's total weekly review minutes strictly from their own estimates, and flag any job where one agent hands work to another or acts without a human checkpoint (keep a bounded Fleet, never an autonomous swarm).

## Step 4: Manual Verification Checklist
Tell the user to confirm, in their own judgment:
- [ ] Quick tasks stay at Level 1 or Level 2 instead of being overbuilt as agents or fleets.
- [ ] Every Level 3, Level 4, or kept Level 5 job has a named verification check under 10 minutes.
- [ ] Nothing involving confidential or personal data is on the handoff list.
- [ ] All time totals come strictly from the user's own estimates.
- [ ] No standing agent runs or hands off work without a human checkpoint.
- [ ] Their supervisor and IT team would be comfortable seeing this list.
