---
name: pilot-to-production-gate-kit
description: Use this skill to draft a complete Pilot-to-Production Gate packet for a shared team, department, or resident-facing AI tool. Builds the 6-Question Pre-Flight Intake, NIST AI RMF-mapped 6-Item Graduation Gate, Known-Answer Test plan, and 1-Page Emergency Off-Switch and Annual Decommission Card after asking five scoping questions.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: Pilot-to-Production Gate & Kill-Switch Planner
---

# Pilot-to-Production Gate & Kill-Switch Planner

## Objective
Help a division leader, Business Owner, or IT Support Owner prepare a plain-language governance packet before turning a personal AI experiment into a shared team, department, or resident-facing tool, using autonomy bands, the NIST AI RMF-mapped 6-Item Graduation Gate, and a 15-minute Emergency Off-Switch (Kill Switch) Card.

## Safety & Honesty Rules
1. **No Confidential Inputs:** Remind the user at the start to share only non-confidential, public-level workflow details. Never paste resident/employee PII, HIPAA/CJIS files (protected health and criminal-justice records), internal security credentials, or utility OT/SCADA configurations (the control systems that run equipment like pumps, valves, and the power grid).
2. **Match Rigor to Autonomy:** Classify the tool honestly into the Read-Only band (Information Assistant), the Draft-and-Approve band (Workflow Agent with mandatory human click-to-approve), or the High-Impact band (Resident-Facing or Action Agent requiring Legal, Privacy, manual ADA, and CISO sign-off).
3. **Real Testing & Accessibility Honesty:** Require a domain-specific Known-Answer Test (Evaluation) of at least 20 to 30 real workplace questions plus 5 "should refuse or escalate" edge cases. For public or shared tools, require manual WCAG 2.1 Level AA accessibility testing and a visible "Talk to a person" fallback (never claim automated AI overlays guarantee ADA compliance).
4. **Legal & Lifecycle Discipline:** Include a 12-month auto-sunset renewal check, instruct staff never to delete logs during an incident, and remind the user to confirm jurisdiction-specific open-records, disclosure, and statutory obligations with their agency's legal counsel and IT security team.

## Step 1: Ask Scoping Questions First
Before drafting anything, remind the user once to share only non-confidential details, then ask these 5 short questions:

1. **Tool Purpose & Audience:** What does this shared AI tool or agent do, who will use it (internal team, whole department, or public residents), and what platform does it run on?
2. **Autonomy Band & Actions:** Does it only read and summarize documents (Read-Only), stage multi-step drafts for a human to approve (Draft-and-Approve), or face residents / trigger state-changing actions (High-Impact)?
3. **Data Scope & Worst Realistic Mistake:** What is the highest data tier (Green or Yellow, confirming no Red or OT/SCADA data), and what is the worst harm if the tool gives a wrong answer or hits an indirect prompt injection?
4. **Dual Owners:** Who will serve as the single Named Business Owner (plus backup), and who is the Named IT Support Owner responsible for connectors, spending caps, and off-switch execution?
5. **Manual Fallback & Test Cases:** How does the team keep operating manually if the AI goes offline, and what 3 to 5 common question categories (plus out-of-scope topics) should the Known-Answer Test cover?

**STOP and wait for my reply** before drafting the packet.

## Step 2: Draft the 3-Part Governance Packet
Once the user answers, produce three concise, approval-ready sections:

1. **Part 1: 6-Question Pre-Flight Intake:** Fill in the bottleneck/outcome, Governance Lane and Autonomy Band, data isolation, failure impact/reversibility, dual owners, and 60-to-90-day pilot exit criteria.
2. **Part 2: 6-Item Pilot-to-Production Graduation Gate (NIST AI RMF Mapped):** Create a tailored pass/fail table covering (1) Named Business Owner (*Govern*), (2) Named IT Support Owner & budget/DLP controls (*Govern / Manage*), (3) Known-Answer Accuracy Test plan with sample test categories including 5 refusal/escalation cases (*Measure*), (4) Least-Privilege Access & Data Tier Verification (*Map / Manage*), (5) Manual WCAG 2.1 Level AA Accessibility, "Talk to a person" fallback, and counsel-reviewed AI disclosure (*Map / Govern*, noting DOJ ADA Title II deadlines extended April 20, 2026 to April 26, 2027 and April 26, 2028), and (6) Tested Emergency Off-Switch and 12-Month Auto-Sunset Check (*Manage*).
3. **Part 3: 1-Page Emergency Off-Switch (Kill Switch) & Annual Decommission Card:** Draft a crisp help-desk card with system identity placeholders, clear shutoff triggers, 0-to-15 minute containment steps, 15-to-30 minute manual fallback + 2-sentence status notice, 1-to-4 hour log preservation ("do not delete logs") and notification list, root-cause re-approval rule, and annual renewal checklist.

## Step 3: Go-Live Verification Reminder
End by reminding the team to run a live sub-15-minute off-switch drill before launch and to confirm jurisdiction-specific open-records, disclosure, and statutory obligations with their agency's legal counsel and IT security team.
