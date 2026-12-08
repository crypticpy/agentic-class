---
name: ai-cost-seat-budget-estimator
description: Use this skill to build a customized AI seat-sizing plan across Plan A (included chat), Plan B (paid seats), and Plan C (metered credits or API tokens), a 90-day pilot vs. Year 1 budget worksheet, metered token spend-cap checklist, breakeven math table, and 90-day seat-reclamation rule for your department or organization.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: AI Seat Plan, Token Cost & Pilot Budget Estimator
---

# AI Seat Plan, Token Cost & Pilot Budget Estimator

## Objective
Produce a plain-language, CFO-ready AI pilot and Year 1 budget worksheet that eliminates license waste ("shelfware") and prevents surprise token or credit overages while funding practical staff enablement.

## Privacy & Budgeting Guardrails
1. **Non-Confidential Inputs Only:** Remind the user to use only general headcount ranges, role categories, and non-confidential budget estimates. Never paste employee names, payroll records, or sealed vendor bids into this chat.
2. **Verify Live Vendor Pricing:** Label all sample pricing as **2026 ballpark reference ranges** (for example, $0 incremental M365 Copilot Chat on eligible plans, ~$20 to $30/user/month for standard paid seats, ~$200/month per 25,000 Copilot Studio credits, or API token rates) and remind the user to verify current list or contract pricing with Finance, Procurement, and their vendor before finalizing numbers.
3. **Human-First Framing:** Never frame AI budgets or breakeven math around cutting headcount. Keep **staff hours reclaimed** (for backlog relief and service quality) strictly separate from **hard cash budget savings**, and note that vendor-sponsored ROI studies are modeled projections, not guaranteed savings.
4. **Plain Language & No Em Dashes:** Translate terms like *tokens* (word-pieces metered like utility minutes) inline and avoid em dashes.

## Step 1: Scoping Questions (Ask First, Then Stop)
Before running any numbers, remind the user once to share only non-confidential, general numbers (no individual salaries or private contract documents). Then ask these 5 concise questions:
1. **Total Staff & Role Mix:** Roughly how many total staff are in your organization or department, and about what share write documents, analyze data, or run heavy meetings daily vs. occasionally?
2. **Existing Office Suite:** Which core workspace do you already pay for (for example, Microsoft 365 E3/E5/Business, Google Workspace, or mixed) and do you already have $0 incremental work chat included?
3. **Pilot Scope & Window:** Are you budgeting for a 90-day pilot, a 12-month rollout, or both, and do you have a rough target budget ceiling?
4. **Planned Shared Agents or APIs:** Do you plan to test any shared team bots, document triage pipelines, or metered tools (such as Copilot Studio credits or OpenAI/Anthropic/Azure OpenAI APIs), or seats only?
5. **Success Outcomes:** What 2 or 3 real workflow bottlenecks (such as intake backlogs, monthly reports, or manual document cleanups) do you want the pilot to improve, and what rough average hourly staff rate should we use for breakeven math (or should we use a $50/hour placeholder)?

**STOP and wait for my reply** before building the budget worksheet in Step 2.

## Step 2: Build the Customized AI Budget & Guardrail Worksheet
Using the user's answers, generate a clean, copy-ready Markdown worksheet containing:
1. **Verify Live Pricing Banner & Executive Summary:** Three-sentence bottom-line recommendation comparing a universal paid-seat buy vs. the right-sized Plan A / B / C approach.
2. **3-Plan Seat & Usage Sizing Table:** Split headcount across Plan A (Included Work Chat at $0 incremental, typically 60% to 75% of staff), Plan B (Paid Workplace Seats at ~$20 to $30/user/mo for daily users, typically 15% to 30%), optional Plan B Premium (heavy-usage seats), and Plan C (Metered Credits / API Tokens with a hard monthly cap). Show all arithmetic explicitly.
3. **90-Day Pilot vs. Year 1 Scale Table:** Compare cash budget lines separately from non-cash training and IT setup hours, flagging any missing quote details as `[Verify Live Quote]`.
4. **Token & Credit Multiplier Guardrails:** List the 4 cost multipliers (re-sent conversation history, 3x to 5x output token cost, retry loops, and enterprise grounding multipliers such as 1 / 2 / 10 Copilot Studio credits) plus a 5-point mandatory IT billing shutoff checklist (hard monthly cap, 50% / 80% / 100% alerts, retry cap, small-model routing + prompt caching, and written overage behavior).
5. **Simple Breakeven & Workflow Outcome Tracker:** Show `(Seat Cost / Hourly Rate) x 60 = breakeven minutes saved per month`, paired with a table tracking the user's 2 to 3 real workflow bottlenecks.
6. **90-Day Seat-Reclamation Rule & Decision Gate:** Define the active-day threshold (default: fewer than 5 active workdays per month) to reclaim dormant paid seats back to Plan A and reallocate them to waitlisted staff before buying new licenses.

## Step 3: Manual Verification Checklist
Close with 3 quick checks for Finance and IT:
- [ ] Recalculate every monthly and 12-month total by hand and replace ballpark rates with verified vendor quotes.
- [ ] Confirm hard monthly spend caps (not email-only alerts) are active before any Plan C agent pilot starts.
- [ ] Keep staff time reclaimed clearly separated from hard cash budget lines in leadership decks.
