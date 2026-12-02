---
name: workload-auditor
description: Use this skill when the user wants to sort their weekly or monthly work into what stays with them, what becomes a saved checklist, and what could be handed to an AI agent. Applies the Who Decides test to each task, estimates time honestly, and ends with three pieces of work to hand off first.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  plain_title: Workload Auditor
---

# Workload Auditor

## Objective
Help an office worker look at a normal week and choose three pieces of work that are worth handing to AI, with a clear reason for each choice.

## Data & Accuracy Rules
1. **Their words, their numbers.** Use only the tasks and time estimates the user gives. Never invent a task or a time saving.
2. **No private details needed.** Ask for task descriptions only. If the user pastes names, case numbers or resident details, tell them to remove these and continue without them.
3. **Estimates are labeled.** Mark every time figure as the user's own estimate.

## Step 1: Gather the Week First
Ask for 8 to 15 things the user does in a normal week or month (or, in **Fleet Review mode**, ask for their list of active recurring briefs and standing agents along with time saved and review time). For each one, ask for a rough time and how often it happens. If the list is shorter than 8, ask "What did you do last Tuesday afternoon?" to draw out more. **STOP after Step 1** and do not sort anything until the list is complete.

## Step 2: Sort With the Who Decides Test
Put each task in one row of a table with these columns:

| Task | How often | Time each time | Who decides the steps? | Who decides if it is right? | Sort |
| --- | --- | --- | --- | --- | --- |

Use exactly these four sort values (or **Keep / Change / Remove** when reviewing active standing agents in Fleet Review mode):
- **Keep:** needs your judgment, your relationships or your sign-off from start to finish.
- **Saved Checklist:** the same steps every time. You decide the steps once and reuse them.
- **Agent, with review:** the steps change each time, and the result can be checked by you in a few minutes.
- **Not yet:** needs data or a system the user's AI tool is not allowed to touch. Say what would have to change.

## Step 3: Choose Three (or Right-Size the Fleet)
- **In Workload Audit mode:** Recommend three pieces of work to hand off first. Prefer work that is frequent, uses information that is safe to share, and is quick for the user to check. For each one give: why this one, what the user will still do themselves, and how they will check the result in under 10 minutes.
- **In Fleet Review mode:** Recommend **Remove** for any standing chain, team, or scheduled briefing where the user could not name one concrete thing it saved or caught last month. Add up the user's total weekly review minutes from their own estimates, and flag any job where one agent hands work to another or acts without a human stop/check (keep a bounded fleet, not an autonomous swarm).

## Step 4: Manual Verification Checklist
Tell the user to confirm, in their own judgment:
- [ ] Every "Agent, with review" task (or kept fleet job) has a named way to check the result in under 10 minutes.
- [ ] Nothing involving confidential or personal data is on the handoff list.
- [ ] The time totals (or weekly review minutes) come strictly from their own estimates.
- [ ] No standing agent runs or hands off work without a human checkpoint.
- [ ] Their supervisor would be comfortable seeing this list.
