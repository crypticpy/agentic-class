# 1-Page Business Justification & IT Feature/Connector Request

> **Purpose:** Use this 1-page intake form when requesting a **Lane 2 Embedded Vendor AI Toggle** or a **Lane 3 Enterprise Connector (App Keycard), Copilot Studio agent, MCP server (Universal Plug), or API integration**. Answering IT Security's core questions up front turns vague wishes into fast, safe pilots.
>
> **Legal & Compliance Note:** Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team before connecting enterprise data or launching external workflows.

---

## 1. Request Summary & Ownership

| Field | Your Entry |
|---|---|
| **Request Title** | `[e.g., Permitting Zoning Ordinance Read-Only Q&A Pilot]` |
| **Department / Division** | `[Insert Department]` |
| **Date Submitted** | `[YYYY-MM-DD]` |
| **Target Pilot Window** | `[e.g., 60 days or 90 days]` |
| **Named Business Sponsor (Manager/Director)** | `[Name, Title, Email]` |
| **Day-to-Day Business Champion** | `[Name, Title, Email]` |
| **Assigned IT BRM / Security Contact** | `[Name, Title]` |

- **Governance Lane:** `[ ] Lane 2: Embedded Vendor AI Toggle` | `[ ] Lane 3: Enterprise Connector / Copilot Studio / MCP / API`
- **Autonomy Tier:** `[ ] Tier 1: Read-Only Assistant` | `[ ] Tier 2: Draft-and-Approve Workflow` | `[ ] Tier 3: High-Impact / Resident-Facing (requires Legal + CISO + ADA review)`

---

## 2. The Workplace Bottleneck, Value & Human-Impact Statement

- **Current Bottleneck (2 to 3 sentences max):** `[Describe the repetitive task, lookup delay, or error-prone step today.]`
- **Pilot User Group & Headcount:** `[e.g., 8 permitting analysts and 2 supervisors]`
- **Baseline vs. Target Metric (Keep staff hours separate from cash savings):**
  - Baseline today: `[e.g., Average 15 minutes per routine code lookup across ~40 requests/week]`
  - Pilot target: `[e.g., Cut lookup prep to ~3 to 5 minutes; save ~2 to 4 hours/week per pilot user; zero auto-sent resident replies]`
- **Human-Impact Statement (Required):** `[State explicitly how staff will reinvest reclaimed time into higher-value resident service, quality checks, or complex case work. This pilot is designed for workload support and service quality, never headcount reduction.]`

---

## 3. Exact Data Scope & Oversharing Hygiene (Answers IT Q1 & Q2)

- **Highest Data Tier Touched:**
  - `[ ] Green (Public / Low Risk)`
  - `[ ] Yellow (Internal Non-Sensitive, enterprise workspace only)`
  - `[ ] Red (STOP: PII, HIPAA, CJIS, legal privilege, or OT/SCADA requires formal CISO + Legal exception)`
- **Exact Source Location(s) (Single Site, Single Library, Single Table Only):**
  - `[Insert exact SharePoint site URL, single document library name, or database view. Do not request "all of SharePoint" or "entire department drive."]`
- **Oversharing Hygiene Checklist (Complete Before IT Review):**
  - `[ ]` Business Owner audited folder permissions and removed legacy "Everyone" or "Everyone except external users" links.
  - `[ ]` Confirmed zero Red-tier PII, HR, HIPAA, CJIS, legal privilege, or OT/SCADA files exist inside the target library.
  - `[ ]` Identified any sensitive sister SharePoint sites that IT should protect with site-level **Restricted Content Discovery (RCD)** or Purview sensitivity labels.

---

## 4. Least-Privilege Technical Boundaries (Answers IT Q3, Q4 & Q5)

- **Requested Platform, Connector (App Keycard), or MCP Server (Universal Plug):** `[Exact tool/vendor name and version]`
- **Permission Mode:**
  - `[ ] Phase 1 Read-Only (Recommended)`
  - `[ ] Draft-Only (AI stages drafts; human saves/sends)`
  - `[ ] Write / Send Action (Attach workflow diagram showing mandatory human click-to-approve before execution)`
- **Authentication & Identity Model:**
  - `[ ]` Confirmed per-user **SSO / Entra ID / OAuth 2.1 delegated permissions** (agent only sees what the signed-in user is authorized to see).
  - `[ ]` Confirmed **no shared admin keys, no hardcoded service accounts, and no raw token passthrough**.
  - `[ ]` If requesting an MCP server: confirmed vendor/internal source only (no unvetted community servers) and subject to IT sandbox and manifest review.
- **Vendor Data & Contract Terms:**
  - `[ ] Existing enterprise contract with contractual zero-training guarantee`
  - `[ ] Needs Procurement / Legal addendum check before enabling`
- **Power Platform / DLP (Data Guardrail) Compatibility:** `[Confirm whether all requested connectors stay inside IT's approved Business connector group with no external webhooks.]`

---

## 5. Auditability, Budget Ceiling & Fallback Plan (Answers IT Q6, Q7 & Q8)

- **Audit Logging & Open Records:** `[Confirm prompts, tool calls, and outputs log into tenant audit trails such as Microsoft Purview / SIEM aligned with agency retention rules.]`
- **Seat, Credit & Consumption Budget Estimate (Confirm exact pricing with Procurement and IT):**
  - Incremental Licenses: `$___ / user / mo x ___ users = $___ / mo`
  - Estimated Consumption / Message Credits / API Usage: `___ units / mo (~$___ / mo)`
  - **Hard Monthly Spending / Rate-Limit Ceiling:** `$___ / mo` (auto-pause or alert IT Owner before exceeding)
  - **Funding Source / Cost Center:** `[Insert budget code]`
- **Fallback Plan If Denied or Paused:** `[e.g., Export monthly static PDF/CSV snapshots of Green/Yellow SOPs into our approved Lane 1 enterprise workspace until broader SharePoint cleanup finishes.]`
- **60/90-Day Pilot Exit Criteria & Off-Switch:**
  - Graduate to Production Gate (`pilot-to-production-gate-kit.md`) only if: `[e.g., >= 90% accuracy on 25 known-answer checks, positive staff feedback, zero oversharing incidents.]`
  - Named Emergency Off-Switch Contacts: `Business Owner: [Name]` | `IT Admin: [Name]`

---

## 6. Sign-Offs

| Role | Name | Decision (Approve Pilot / Revise / Defer) | Date |
|---|---|---|---|
| **Business Sponsor** | | | |
| **IT BRM** | | | |
| **IT Security Reviewer** | | | |
| **Records / Legal (if Yellow edge case or public-facing)** | | | |

---

## Appendix: IT Security & Leadership Q&A Prep Sheet (Bring This Evidence)

| # | Question IT Security / Leadership Always Asks | Exact Evidence to Bring to the Meeting |
|---|---|---|
| 1 | *"What exact data will this connector touch, and what is its classification tier?"* | Completed Green/Yellow/Red list naming the exact SharePoint library or table, plus confirmation zero Red files are inside. |
| 2 | *"Who currently has access to that folder? Is there legacy oversharing?"* | Confirmation you audited folder permissions, removed "Everyone" links, or created a clean single pilot library (with site-level RCD noted for sensitive sister sites). |
| 3 | *"Is this Read-Only, or can the AI write, delete, or send messages?"* | Explicit Phase 1 Read-Only commitment (or draft-only workflow showing mandatory human click-to-approve) to prevent Excessive Agency and indirect prompt injection. |
| 4 | *"How does authentication work? Does it honor each user's own permissions?"* | Confirmation of SSO / Entra ID / OAuth 2.1 per-user delegated auth with zero shared admin keys or token passthrough. |
| 5 | *"Where does the data go, and does the vendor train on our prompts or files?"* | Citation of existing enterprise contract terms (no-training warranty and approved data residency) or Procurement addendum request. |
| 6 | *"How are interactions logged for security audits and public records?"* | Confirmation that prompts, tool calls, and responses flow into existing tenant audit logs (e.g., Purview / SIEM) aligned with records policy. |
| 7 | *"What is the total cost (licenses, message credits, IT support hours)?"* | Filled budget lines above with pilot user count, hard monthly spending ceiling, and confirmed cost center. |
| 8 | *"What happens when it breaks or gets hijacked? Who turns it off?"* | Named Business Owner + IT Support Owner, documented off-switch path, fallback plan, and 60/90-day sunset review date. |
