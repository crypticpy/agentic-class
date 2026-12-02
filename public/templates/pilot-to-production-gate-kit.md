# Pilot-to-Production Gate, Pre-Flight Intake & Kill-Switch Kit

> **Purpose:** Use this 3-part operational packet whenever a personal AI experiment is proposed to become a **shared team, department, or resident-facing tool**. Personal Lane 1 drafts skip this gate; shared workflows and agentic platforms use it to match oversight rigor to autonomy.
>
> **Legal & Compliance Note:** Statutory disclosure rules, public-records duties, and accessibility obligations vary by jurisdiction and agency size. Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team before go-live.

---

## Quick Reference: Autonomy Tiers (Match Rigor to Risk)

- **Tier 1: Read-Only Information Assistant (Low Autonomy)** -> Searches a curated Green/Yellow library and drafts answers for internal staff to verify. *Requires:* Pre-Flight Intake + Named Owners + 20-to-30 case Known-Answer Test + 45-minute Gate Review.
- **Tier 2: Draft-and-Approve Workflow Agent (Bounded Autonomy)** -> Multi-step tool use across internal systems (summarizes inputs, stages a draft email or ticket) with **mandatory human click-to-approve** before any write/send. *Requires:* Full 6-Item Graduation Gate + DLP (Data Guardrail) check + quarterly accuracy check.
- **Tier 3: High-Impact / Resident-Facing / Action Agent (High Risk)** -> Interacts directly with residents/customers, supports sensitive decisions (benefits, permitting, HR, finance), or executes state-changing API calls. *Requires:* Full 6-Item Gate + Legal & Privacy Impact Assessment + Manual WCAG 2.1 Level AA Accessibility Audit + Formal CISO Sign-Off + Automated Budget/Rate Circuit-Breaker + Continuous Monitoring.

---

## Part 1: 6-Question Pre-Flight Intake (Complete Before Starting a Shared Pilot)

Complete these six plain-English questions before investing staff time in a shared pilot:

1. **Problem & Measurable Outcome:** What concrete workplace bottleneck are we solving, and what specific metric proves it helped (keeping staff hours saved separate from cash budget savings)?
   - *Answer:* `[Insert bottleneck, baseline metric, and target metric]`
2. **Governance Lane & Autonomy Tier:** Is this Lane 2 (Embedded Vendor Toggle) or Lane 3 (Enterprise IT / Connected Agent), and is it Tier 1, Tier 2, or Tier 3?
   - *Answer:* `[Lane __ / Tier __]`
3. **Highest Data Tier & Isolation:** What is the highest data classification (Green, Yellow, or Red) involved, and which single audited folder, library, or API view isolates it?
   - *Answer:* `[Data Tier + exact bounded source]`
4. **Failure Impact & Reversibility:** If the AI gives a wrong answer or gets tricked by hidden text (indirect prompt injection), what is the worst realistic harm, who catches it before impact, and can the action be reversed?
   - *Answer:* `[Worst case, human reviewer, and undo method]`
5. **Dual Ownership:** Who is the single **Named Business Owner** (manager/director), and who is the **Named IT Support Owner**?
   - *Answer:* `Business Owner: [Name, Title]` | `IT Owner: [Name, Title]`
6. **Pilot Timebox & Exit Rule:** What are the pilot start date, 60-to-90-day review date, and exact pass/fail criteria to graduate, revise, or retire?
   - *Answer:* `Start: [YYYY-MM-DD]` | `Review: [YYYY-MM-DD]` | `Exit Criteria: [Specify]`

---

## Part 2: 6-Item Pilot-to-Production Graduation Gate (NIST AI RMF Mapped)

Every shared tool must pass all six checks before moving from pilot to production.

| # | Gate Item | NIST AI RMF Function | Required Evidence & Pass Criteria | Status (`Pass` / `Fix` / `N/A`) | Reviewer Initials |
|---|---|---|---|---|---|
| **1** | **Named Business Owner & Backup** | **GOVERN** (Accountability & Decision Rights) | Single accountable manager/director (not a committee or contractor) + backup logged in the agency AI/Agent Registry; commits to quarterly policy checks and annual renewal. | `[ ]` | `[ ]` |
| **2** | **Named IT Support Owner & Environment Controls** | **GOVERN / MANAGE** (Operational Stewardship) | Named IT owner; production separated from dev/test; Power Platform / DLP (Data Guardrail) policies enforced; hard monthly license/message/API budget cap configured (`$___/mo`). | `[ ]` | `[ ]` |
| **3** | **Known-Answer Accuracy Test (Evaluation)** | **MEASURE** (Testing & Error Analysis) | Tested on at least **20 to 30 real workplace questions** plus **5 "should refuse or escalate" edge cases**, scored Pass/Fail against verified answers. Record: Test size `___`, Pass rate `___%` (target e.g. `>= 90%` factual; `100%` refusal/safety; `0` critical policy errors), Date `YYYY-MM-DD`, Model/Version `________`. | `[ ]` | `[ ]` |
| **4** | **Least-Privilege Access & Data Tier Verification** | **MAP / MANAGE** (Risk Scoping & Controls) | IT Security verified Green/Yellow source scope, zero Red-tier or OT/SCADA data exposure, per-user SSO/Entra ID/OAuth 2.1 delegated auth (no shared admin keys), mandatory human click-to-approve on any write/send step, and active tenant audit logging. | `[ ]` | `[ ]` |
| **5** | **ADA / Accessibility & Disclosure Review** | **MAP / GOVERN** (Legal, Equity & End-User Trust) | Manual **WCAG 2.1 Level AA** check passed (keyboard navigation, screen-reader labels, color contrast, output templates; automated AI overlays alone do not qualify); clear **"Talk to a person"** human fallback visible; counsel-reviewed AI interaction disclosure displayed where required. *(Note: DOJ ADA Title II deadlines were extended April 20, 2026 to April 26, 2027 [pop. 50,000+] and April 26, 2028 [<50,000 and special districts].)* | `[ ]` | `[ ]` |
| **6** | **Emergency Off-Switch (Kill Switch) & Annual Decommission Check** | **MANAGE** (Incident Response & Lifecycle) | Live disable/revoke drill completed in **under 15 minutes**; manual fallback workflow documented; **Mandatory 12-Month Renewal / Auto-Sunset Date** set to `[YYYY-MM-DD]` (auto-archive if unrenewed). | `[ ]` | `[ ]` |

### Production Go-Live Sign-Off
- **Business Owner:** `[Name / Date]`
- **IT Support Owner:** `[Name / Date]`
- **IT Security Reviewer:** `[Name / Date]`
- **Legal / Accessibility Reviewer (Required for Tier 3):** `[Name / Date]`

---

## Part 3: 1-Page Emergency Off-Switch (Kill Switch) & Annual Decommission Card

*Pin this single page for the IT Help Desk, Business Owner, and Operations Team.*

### System Identity
- **Tool / Agent Name:** `[Insert Name]` | **AI Registry ID:** `[ID]`
- **Production URL / Environment:** `[URL / Prod Environment]`
- **Autonomy Tier:** `[Tier 1 / 2 / 3]` | **Go-Live Date:** `[YYYY-MM-DD]`
- **Named Business Owner:** `[Name, Phone, Email]` | **Backup:** `[Name, Phone]`
- **Named IT Switch-Puller:** `[Name, Phone, Email]` | **Backup IT On-Call:** `[Name, Phone]`

### Trigger Conditions (Pull the Plug Immediately If Any Occur)
- Unauthorized data surfaced or oversharing suspected (any PII, HR, legal, or Red-tier exposure).
- Fabricated or outdated policy, legal, financial, or safety guidance reaching staff or residents.
- Suspected indirect prompt injection, unexpected tool calls, or runaway message/API spend hitting the budget ceiling.
- Accessibility failure or resident complaint requiring immediate takedown.

### 4-Step Incident Playbook
1. **Contain (0 to 15 Minutes):**
   - Exact Admin Path / Command to Unpublish Agent, Disable Connector/MCP Server, or Revoke OAuth App: `[Write exact click-path or admin portal link here]`
   - Confirm status reads `Disabled / Unpublished` and log exact shutoff timestamp.
2. **Switch to Manual Fallback (15 to 30 Minutes):**
   - Fallback Workflow: `[e.g., Replace web widget with static FAQ page + phone/email contact; route staff lookups back to official intranet folder.]`
   - Pre-Approved 2-Sentence Status Notice: *"This digital assistant is temporarily offline for maintenance. Please use our standard [FAQ page / phone number / email] so a staff member can help you directly."*
3. **Preserve Evidence & Notify (1 to 4 Hours):**
   - **DO NOT delete prompt logs, chat transcripts, or connector audit logs.** Preserve them for IT Security forensics and public-records/legal review.
   - Notify: Business Owner, IT Security / CISO, Privacy & Records Officer, and Agency Legal Counsel per agency incident policy.
4. **Root Cause & Re-Approval (Before Turning Back On):**
   - Document what failed, add the failure scenario to the **Known-Answer Test Set**, fix the underlying data/permission/instruction gap, and capture written re-approval from both Business Owner and IT Security before re-enabling.

### Mandatory Annual Decommission & Renewal Check (Every 12 Months)
- **Scheduled Renewal Date:** `[YYYY-MM-DD]` (If not signed within 30 days of due date, IT archives and disables the tool.)
- [ ] Still actively used by staff/residents (active monthly usage verified: `___` users/mo)
- [ ] Business Owner and IT Owner are still in current roles (updated if changed)
- [ ] Known-Answer Accuracy Test re-run after latest model and policy updates (Pass rate: `___%`)
- [ ] Permissions, DLP (Data Guardrail) rules, ADA accessibility, and budget ceiling re-verified
- **Annual Decision:** `[ ] Renew for 12 Months` | `[ ] Pause for Remediation` | `[ ] Decommission & Archive Cleanly`
- **Owner Sign-Off & Date:** `[Business Owner / IT Owner / YYYY-MM-DD]`
