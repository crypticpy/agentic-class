# 3 Governance Lanes Map & 30-Day Shadow AI Amnesty Plan

- **Organization / Department:** `[Insert Name]`
- **Executive Sponsor:** `[Name, Title]`
- **IT & Security Partner:** `[Name, Title]`
- **Records / Legal Contact:** `[Name, Title]`
- **Effective Date:** `[YYYY-MM-DD]` | **Next Quarterly Review:** `[YYYY-MM-DD]`

> **Enablement First:** This plan gives busy staff a safe, approved workspace and clear data rules so helpful experiments stay visible instead of moving to personal phones or free consumer accounts.
>
> **Legal & Compliance Note:** Statutory disclosure rules, public-records retention schedules, and critical-infrastructure regulations vary by jurisdiction. Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team before publishing this plan.

---

## 1. The 3 Governance Lanes (Plain-English Routing Map)

Use this table to route every AI tool, software feature, or project to the right review path without slowing down low-risk work.

| Governance Lane | Plain-English Meaning | Examples | Required Approval | Permitted Data Tiers |
|---|---|---|---|---|
| **Lane 1: Approved Personal Productivity Chat** ("Safe Sandbox") | Organization-approved enterprise chat workspace with contractual zero-data-retention and no-training terms. | Enterprise Microsoft Copilot Chat, ChatGPT Enterprise/Edu/Gov, Claude for Enterprise/Gov (confirm your agency's approved tool). | Standard acceptable-use sign-off + brief annual AI awareness training. | **Green** (public) and approved **Yellow** (internal non-sensitive), per agency contract. **Never Red.** |
| **Lane 2: Embedded Vendor AI Toggles** ("Existing Software Features") | AI features added inside software the agency already owns and pays for. | CRM case summaries, ERP drafting helpers, meeting transcription, ticketing triage toggles. | Lightweight IT + Privacy + Procurement check before enabling (verify no-training opt-out, records retention, and cost). | Scoped to the software's existing data tier and signed contract addendum. |
| **Lane 3: Enterprise IT & Custom Delivery** ("Connected & Shared Tools") | Custom bots, Copilot Studio agents, SharePoint/Teams Connectors (App Keycards), MCP servers (Universal Plugs), API workflows, or resident-facing tools. | Department policy Q&A bot, connected intake assistant, automated drafting workflow, public web assistant. | 1-Page Business Justification + IT BRM/Security review + 6-Item Pilot-to-Production Gate. | Explicitly scoped, least-privilege access verified by IT Security. |

### Agency Approved Tools Snapshot (Update Quarterly)
- **Approved Lane 1 Workspace(s):** `[e.g., Enterprise Microsoft Copilot Chat via work SSO]`
- **Approved Lane 2 Vendor Toggles:** `[List approved software features and scope]`
- **Prohibited for Work Data:** Free consumer AI accounts, personal Gmail/Apple logins, unvetted browser extensions, and unreviewed community MCP servers.

---

## 2. Plain-English Data Tier Chart (Green / Yellow / Red / OT-SCADA)

Post this one-page chart on your intranet and include it in team onboarding.

| Data Tier | What Belongs Here (Everyday Examples) | Allowed Tools & Rules |
|---|---|---|
| **Green (Public / Low Risk)** | Published ordinances, press releases, public web pages, generic vendor manuals, anonymized templates, blank checklists, public training outlines. | Safe inside approved Lane 1 tools. Always review outputs for accuracy and plain language before publishing. |
| **Yellow (Internal / Sensitive Business)** | Draft memos, internal SOPs, department project budgets, vendor proposals, meeting notes without personal identifiers. | Allowed **only** inside enterprise-contracted Lane 1, 2, or 3 workspaces with confirmed no-training terms and tenant audit logging. **Never** paste into free consumer accounts. |
| **Red (Restricted / Regulated)** | Resident or employee PII (SSNs, driver's licenses, bank accounts), HIPAA health records, CJIS law-enforcement data, HR personnel files, attorney-client privileged records, passwords, API keys. | **Strictly prohibited** in general chat tools. Requires dedicated CISO, Privacy, and Legal sign-off inside a purpose-built, approved boundary. |
| **Red: Critical Infrastructure OT / SCADA** | Facility SCADA network maps, IP schemes, PLC configurations, HMI screenshots, water/utility treatment controls, operational telemetry, emergency vulnerability details. | **Strictly prohibited** in general cloud AI tools. Maintain strict IT/OT network segmentation and manual-override readiness per CISA and EPA guidance. Requires formal CISO, OT Engineering, and regulatory review (note: this chart alone does not fulfill EPA AWIA / SDWA Section 1433 Risk and Resilience Assessment duties). |

---

## 3. 30-Day Shadow AI Amnesty Rollout Checklist

Pair safe harbor with immediate access to your approved Lane 1 workspace before tightening browser blocks.

### Scope of Safe Harbor (State Clearly Up Front)
- **Covered:** Good-faith disclosure of everyday productivity AI tools, browser extensions, or embedded software features staff tried to save time on routine work.
- **Not Covered:** Intentional theft, external sharing, or deliberate exposure of Red-tier regulated data (PII, HIPAA, CJIS, legal privilege, credentials, or OT/SCADA files).

### 4-Week Execution Checklist

#### Week 1: Prepare & Publish the Safe Path
- [ ] Confirm your approved Lane 1 workspace is live, SSO-enabled, and covered by contractual no-training terms.
- [ ] Finalize the 1-page Green/Yellow/Red/OT-SCADA chart with IT Security, Records, and Legal Counsel.
- [ ] Brief division managers so they model supportive, non-punitive curiosity rather than fear.
- [ ] Launch a short, 2-question intake form (anonymous option available for trend spotting, named option for migration help).

#### Week 2: Announce the 30-Day Amnesty & Listen
- [ ] Send a calm, plain-English announcement from the Director and CIO explaining the 30-day migration window.
- [ ] Ask staff the two core non-punitive questions:
  1. *"Which AI tools or software features have helped you save time over the past quarter?"*
  2. *"What workflow bottleneck or missing feature pushed you to try them?"*
- [ ] Run a quick software audit with department leads to uncover any Lane 2 Embedded Vendor AI Toggles turned on automatically by existing vendors.

#### Week 3: Triage Disclosures Into Lanes 1, 2, or 3
- [ ] **Migrate to Lane 1:** Show staff how to move useful personal-account prompts and templates into the approved enterprise workspace (with 20-minute office hours).
- [ ] **Review for Lane 2:** Route existing vendor AI toggles to IT, Privacy, and Procurement for a quick contract and opt-out check.
- [ ] **Queue for Lane 3:** Log high-value shared workflow ideas into IT's Business Justification intake queue (`it-business-justification-request.md`).
- [ ] **Stop Red-Tier Exposure Immediately:** If any submission reveals Red-tier or OT/SCADA data entered into an unapproved tool, partner with IT Security and Privacy immediately under agency incident procedures.

#### Week 4 (Day 30 Transition): Close Window Cleanly & Sustain
- [ ] Publish a plain-English summary back to staff: *"Here is what we heard, here is what we enabled safely, and here is what is on the roadmap."*
- [ ] Reinforce acceptable-use expectations for personal accounts after Day 30 and apply browser DLP (Data Guardrail) upload blocks where feasible.
- [ ] Publish the quarterly "Approved Tools List" and schedule the next 90-day check-in.

---

## 4. Public Records, Retention & Resident Disclosure Review Checklist

Complete this review with your Records Officer and Agency Legal Counsel before launch:

- [ ] **Open-Records / FOIA Rule of Thumb Communicated:** Staff know that in most U.S. jurisdictions, AI prompts and outputs created to conduct public business can be discoverable public records governed by content and function, even on a personal device. Simple rule for staff: *"Never type anything into an AI prompt that you would not want printed in a public-records response or on the front page of the local paper."*
- [ ] **Tenant Logging & Retention Configured:** Enterprise Lane 1, 2, and 3 audit logs and retention settings align with your agency's official records schedule (never invent a universal retention period without Records Officer sign-off).
- [ ] **Resident-Facing Disclosure Checked:** Any public-facing AI chatbot, translation helper, or automated decision workflow has been reviewed against applicable local, state, and federal rules (for example, Texas TRAIGA / HB 149 for covered Texas public agencies and healthcare providers, evolving state consumer disclosure laws, and international transparency norms such as EU AI Act Article 50 where relevant).
- [ ] **Legal & IT Security Sign-Off Recorded:**
  - Records Officer: `[Name / Date]`
  - Agency Legal Counsel: `[Name / Date]`
  - IT Security / CISO Representative: `[Name / Date]`
