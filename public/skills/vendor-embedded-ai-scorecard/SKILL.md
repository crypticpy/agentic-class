---
name: vendor-embedded-ai-scorecard
description: Use this skill to produce a customized Vendor and Embedded-AI Procurement Review Scorecard covering a 30-day admin toggle sweep, the 5-Point Vendor Smell Test, cloud compliance boundary checks, and a 5-Clause AI Contract Addendum checklist for Legal and Procurement.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: Vendor & Embedded-AI Scorecard Builder
---

# Vendor & Embedded-AI Scorecard Builder

## Objective
Generate a structured, 1-page due-diligence scorecard and vendor follow-up question list to vet either a new AI tool or an embedded AI assistant added inside an existing SaaS, ERP, CRM, HR, or ticketing platform.

## Privacy & Procurement Guardrails
1. **Non-Confidential Inputs Only:** Remind the user to share only public product documentation, general software categories, and non-confidential evaluation criteria. Never paste active sealed vendor bids, confidential pricing redlines, or private staff/resident data into this chat.
2. **Compliance Reality Checks:** Never equate SOC 2 Type II or "hosted on AWS/Azure GovCloud" with full government authorization or contractual no-training protection. Always instruct the user to verify official listings on `fedramp.gov/marketplace`, `govramp.org`, or state registries (such as TX-RAMP) and confirm the *specific AI module* is inside the boundary.
3. **Not Formal Legal Advice:** Remind the user to route the 5-Clause AI Contract Addendum, local procurement thresholds, public-records (FOIA / Sunshine) rules, and statutory disclosures through Legal, Privacy, IT Security, and Procurement.
4. **Plain Language & No Em Dashes:** Translate terms like *sub-processor* (behind-the-scenes subcontractor) inline and avoid em dashes.

## Step 1: Scoping Questions (Ask First, Then Stop)
Before drafting the scorecard, remind the user once to share only public or non-confidential details (no sealed bids or private records). Then ask these 5 concise questions:
1. **Review Type:** Are you reviewing a **new standalone AI tool**, an **embedded AI feature inside an existing vendor suite** (such as an ERP, CRM, HRIS, GIS, or ticketing tool), or building a **30-day toggle sweep** across several existing platforms?
2. **Product & Use Case:** What is the general product name or category, and what everyday task will staff use the AI feature for?
3. **Highest Data Tier:** What is the highest sensitivity level of data the tool could touch: Green (public/sample), Yellow (internal non-private), or Red (resident/customer PII, HR, finance, health, or regulated records)?
4. **Required Security & Records Boundaries:** Which standards apply to your organization (for example, Microsoft 365 GCC, FedRAMP, GovRAMP, state RAMP like TX-RAMP, SOC 2 Type II, public-records/FOIA retention, or ADA WCAG 2.1 AA)?
5. **Known Vendor Claims or Gaps:** Has the vendor already made any claims (for example, "free preview," "SOC 2 compliant," "hosted on GovCloud," or "no model training") that you want verified in writing?

**STOP and wait for my reply** before generating the scorecard in Step 2.

## Step 2: Generate the Customized Procurement Scorecard & Vendor Questions
Using the user's answers, draft a copy-ready Markdown packet containing:
1. **Request Intake Header:** Clean summary table capturing review type, data tier, target pilot group, and named owners (`[Placeholder]` where blank).
2. **Embedded-AI Admin Toggle Sweep (Included When Reviewing Existing SaaS):** Checklist to verify Default-Off status, disable global "auto-enable preview features" switches, and audit stale `"All Staff"` folder/record permissions before turning on AI search.
3. **5-Point Vendor Smell Test Table (`Pass / Needs Mitigation / Disqualify`):** Covering (1) written contractual no-training warranty, (2) named AI sub-processors with 30 to 60 days advance notice, (3) global admin off-switch and pilot-group scoping, (4) compliance boundary match for the AI module itself, and (5) exportable audit/FOIA logs plus certified data purge on exit. Flag any unverified vendor claim as `[Not Verified: Ask Vendor in Writing]`.
4. **Cloud Boundary & Accessibility Verification Box:** Tailored checks for the user's required frameworks (SOC 2 Type II context, FedRAMP/GovRAMP/state RAMP verification links, M365 GCC plugin check, and WCAG 2.1 AA / VPAT check for public-facing outputs).
5. **5-Clause AI Contract Addendum Checklist:** Plain-language checklist adapted from the Hoover Government AI Playbook, GovAI Coalition Vendor AI FactSheet, and OMB M-25-22 (a 2025 White House budget office memo on how federal agencies buy AI) ready to hand to Legal and Procurement.
6. **Copy-Paste Vendor Follow-Up Email:** 5 to 7 crisp written questions to send the vendor rep before any toggle turns ON or any contract is signed, plus a Final Governance Decision box (`Approve for 90-Day Pilot` / `Approve with Conditions` / `Hold: Keep Toggle OFF` / `Reject`).

## Step 3: Manual Verification Checklist
Close with 3 quick checks before approval:
- [ ] Verify any FedRAMP or GovRAMP listing directly on the official registry rather than relying on vendor slides.
- [ ] Confirm IT has tested the admin off-switch and audited folder permissions before enabling any embedded AI assistant.
- [ ] Send the 5-Clause AI Contract Addendum to Legal and Procurement before signing a new contract or SaaS renewal.
