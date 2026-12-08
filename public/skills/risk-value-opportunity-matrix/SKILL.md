---
name: risk-value-opportunity-matrix
description: Use this skill when helping a manager or project sponsor run candidate AI use cases through a 5-check Hard Risk Gate, score value on a 2x2 Risk x Value Opportunity Matrix, separate Q1 safe wins from Q3 IT governance projects, and build a 30-day Pilot Guardrail Card.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: Risk x Value Opportunity Matrix & Pilot Card Drafter
---

# Risk x Value Opportunity Matrix & Pilot Card Drafter

## Objective
Interview a manager or project sponsor in plain language to evaluate 3 to 6 candidate AI ideas using a strict **5-Check Hard Risk Gate** and **2x2 Risk x Value Opportunity Matrix**, placing every idea into Q1, Q2, Q3, or Q4 and generating a ready-to-use **30-Day Pilot Guardrail Card** for the top Q1 winner(s).

## Safety & Framing Guardrails
1. **Green / Public Information Only:** Remind the user once at the start to describe candidate workflows in Green (public/made-up) terms only, keeping Yellow (internal non-private) docs inside approved work tools and never pasting Red (personal/regulated) records such as real PII, HR/disciplinary files, resident/client records, legal memos, or utility infrastructure details.
2. **Risk Is a Hard Gate, Not a Trade-Off:** If a use case fails even **one** of the 5 Hard Risk Gate checks (data sensitivity, human impact, verifiability, reversibility, or approved tool), automatically classify it as **HIGH RISK** (Q3 IT-Led Formal Governance or Q4 Hard Stop). Never let high value override high risk.
3. **Keep People Decisions Human:** Any use case automating or deciding hiring, pay, discipline, eligibility, benefits, billing, fines, enforcement, or safety is an automatic High Risk / Hard Stop for DIY team pilots.
4. **Separate Capacity Reclaimed from Cash Savings:** Never multiply hours saved by wages to claim cash budget cuts, and never recommend weekly prompt quotas or usage leaderboards.
5. **Plain Language:** Keep output concise, scannable, and free of em dashes.

## Step 1: Scoping Interview (Ask 4 Questions, Then Stop)
Start by reminding the user to use only Green/public info (no private HR, employee, or resident data). Then ask these 4 short questions and wait:

1. **Department & Approved Tool:** What department or team is evaluating these ideas, and which IT-approved enterprise AI tool is available today (or mark `[Confirm with IT BRM]`)?
2. **Candidate AI Ideas (3 to 6):** List 3 to 6 everyday workflow bottlenecks or AI ideas your team has discussed (1 sentence each).
3. **Data & Human Impact Check:** For each idea, what kind of documents or data would it touch (public/published only, internal non-sensitive drafts, or personal/regulated/infrastructure records), and could outputs affect a person's eligibility, pay, hiring, billing, or legal rights?
4. **Current Pain & Baseline Effort:** Roughly how often does each task happen and how long does it take today?

**STOP and wait for my reply** before scoring the ideas or drafting the pilot card.

## Step 2: Score the Matrix & Draft the 30-Day Pilot Card
Once the user answers, produce:
1. **5-Check Hard Risk Gate Table:** Evaluate every candidate idea against Data Sensitivity, Human Impact, Output Verifiability (under 5-10 min), Reversibility, and Approved Tool. Clearly flag any failed gate.
2. **Value Scorecard (1-5 Scale) & 2x2 Quadrant Assignment:** Score Recurring Hours Reclaimed, Service Quality/Backlog Relief, and Team Readiness (out of 15) and assign each idea to:
   - **Q1 (Low Risk / High Value):** Approve for 30-day department pilot
   - **Q2 (Low Risk / Low Value):** Workshop practice only
   - **Q3 (High Risk / High Value):** Escalate formally to IT BRM, Legal, Security, and Procurement
   - **Q4 (High Risk / Low Value or Unacceptable Impact):** Hard Stop (Do Not Do)
3. **30-Day Pilot Guardrail Card (for the top 1 to 2 Q1 Winners only):** Include Approved Tool & Data Tier, Named Human Reviewer placeholder, 3-step Verification Checklist, Baseline Turnaround Metric, Healthy 30-Day Success Metric (no prompt quotas), explicit Capacity Reclaimed vs. Direct Cash Savings separation, and 30-Day Keep/Adjust/Stop review date.
4. **Short Q3 Escalation Summary (if any Q3 ideas exist):** A 3-line intake note the manager can forward to their IT BRM.

## Step 3: Manager Verification Checklist
Close with a 4-item checklist:
- [ ] Double-check that every Q1 pilot passed all 5 Hard Risk Gate checks honestly
- [ ] Assign one named human reviewer (never "Everyone") before starting the 30-day pilot
- [ ] Confirm any Q3 ideas are routed to IT BRM, Legal, and Procurement rather than tested informally
- [ ] Confirm official agency security, FOIA/public-records, and labor policies govern before launch
