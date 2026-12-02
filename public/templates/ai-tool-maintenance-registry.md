# Team-to-Enterprise AI Tool Registry & Quarterly Maintenance Scorecard

> **Purpose:** Use this lightweight Day-2 workbook to keep shared AI assistants, custom GPTs, Copilot Studio agents, embedded vendor AI toggles, and connected workflows accurate, reused, and safe after launch. Personal Lane 1 chat prompts do not need to be registered; register any AI tool shared by 2 or more staff members or touching resident/customer workflows.
>
> **Privacy, IT & Legal Reminder:** Never paste confidential employee, resident, financial, health, legal, or utility OT/SCADA records into this registry or into test prompts. Always confirm jurisdiction-specific open-records, retention, accessibility, and statutory disclosure obligations with your agency's legal counsel and IT security team.

---

## Part 1: Two-Level Ownership Charter (Team Owner vs. Central IT Steward)

- **Organization / Department:** `[Organization / Department Name]`
- **Central IT Catalog URL (Proven Wins Library):** `[Insert Intranet / SharePoint List URL]`
- **Charter Effective Date:** `[YYYY-MM-DD]` | **Annual Review Date:** `[YYYY-MM-DD]`
- **Protected Workload Rule:** Managers budget **1 to 2 protected hours per month per active shared tool** in the Primary Owner's regular work plan so ongoing maintenance is recognized work, not unpaid extra chores.

| Responsibility Area | Level 1: Team / Department Owner (Local Accuracy) | Level 2: Central IT / CIO / CISO Steward (Shared Rails & Catalog) |
|---|---|---|
| **Accuracy & Policy Freshness** | Owns prompt checklists, linked source documents, and the 15-minute Quarterly Known-Answer Smoke Test. | Publishes lightweight testing standards and alerts owners when platform models update or retire. |
| **Inventory & Reuse** | Registers every shared Lane 2 or Lane 3 tool and names a Primary Owner + Backup Owner (never a shared inbox). | Operates the searchable Enterprise AI Catalog as a **Proven Wins Library** so teams borrow vetted helpers before building duplicates. |
| **Security, Identity & Data** | Checks local folders for outdated PDFs or stray Red-tier files and verifies current team access lists. | Enforces tenant DLP (Data Guardrail) connector policies, per-user Entra/SSO sign-in, and sub-15-minute emergency kill switches. |
| **Lifecycle & Cleanup** | Flags low-usage tools or broken workflows and completes quarterly Green/Yellow/Red/Retire sign-offs. | Runs the **30-Day Orphaned Tool Rule** on HR offboarding and coordinates the annual **Spring Cleaning** sweep. |

---

## Part 2: 9-Field Team-to-Enterprise AI Tool & Agent Registry

Copy one row per shared Lane 2 (embedded vendor AI toggle) or Lane 3 (custom bot, shared app, or connected workflow) tool.

| 1. Registry ID & Tool Name | 2. Plain-English Purpose & Reuse Tag | 3. Governance Lane & Autonomy Tier | 4. Primary Owner & Backup Owner | 5. Data Tier & Exact Source Location | 6. Underlying Platform, Model & Connectors | 7. Last Verified & Next Review Date | 8. Kill-Switch Owner & Annual Sunset Date | 9. Current Lifecycle Status |
|---|---|---|---|---|---|---|---|---|
| `[e.g., FIN-04: City Procurement & Travel Helper]` | `[1 sentence on job helped + reuse tags: Policy FAQ, Drafting]` | `[Lane 2 / 3; Tier 1 / 2 / 3]` | `Primary: [Name, Title, Email]` / `Backup: [Name, Title, Email]` | `[Green / Yellow; exact SharePoint library or folder URL]` | `[Platform e.g., Copilot Studio; Model version; App Keycards]` | `Verified: [YYYY-MM-DD]` / `Next: [YYYY-MM-DD]` | `Switch: [IT Admin Name]` / `Sunset: [YYYY-MM-DD]` | `[Active (Verified) / Needs Smoke Test / Paused (30-Day Orphan Hold) / Merged / Archived]` |
| `[DEPT-01: Tool Name]` | `[Purpose + Reuse Tag]` | `[Lane __ / Tier __]` | `Primary: [Name]` / `Backup: [Name]` | `[Data Tier + Source URL]` | `[Platform / Model / Connectors]` | `Verified: [YYYY-MM-DD]` / `Next: [YYYY-MM-DD]` | `Switch: [Name]` / `Sunset: [YYYY-MM-DD]` | `[Status]` |
| `[DEPT-02: Tool Name]` | `[Purpose + Reuse Tag]` | `[Lane __ / Tier __]` | `Primary: [Name]` / `Backup: [Name]` | `[Data Tier + Source URL]` | `[Platform / Model / Connectors]` | `Verified: [YYYY-MM-DD]` / `Next: [YYYY-MM-DD]` | `Switch: [Name]` / `Sunset: [YYYY-MM-DD]` | `[Status]` |

---

## Part 3: 30-Day Orphaned Tool Transfer & Offboarding Rule

Follow this four-step rule whenever a Primary Owner leaves the organization, transfers departments, or begins extended leave:

1. **Day 0 (HR Offboarding / Role-Change Trigger):** HR or the department manager notifies Central IT (`[IT Catalog Email / Ticket Queue]`) to check the Enterprise AI Catalog for every tool tied to `[Departing Owner Name]`.
2. **Day 1 to Day 14 (Automatic Backup Handoff):** Stewardship shifts immediately to the named **Backup Owner** (`[Backup Owner Name]`). Central IT sends a short reassignment card to the Department Manager asking them to confirm the new Primary Owner and name a new Backup Owner.
3. **Day 15 to Day 29 (Reminder & Escalation):** If no active manager claims the tool by Day 15, Central IT updates the tool's status to `Paused (30-Day Orphan Hold)` warning notice and sends a final 14-day escalation to the Division Director.
4. **Day 30 (Automatic Pause & Clean Archive):** If still unclaimed after **30 calendar days**, the Kill-Switch Owner unpublishes the tool, revokes unused App Keycard connectors, preserves audit logs per agency retention policy, and marks the registry row `Archived`.

---

## Part 4: Quarterly 5-to-10-Item Known-Answer Smoke Test (15 Minutes per Tool)

Run this short check **every 90 days** and **within 5 business days** of any vendor model update/retirement notice or major policy change.

### Snapshot Header
- **Tool Name & Registry ID:** `[Tool Name]` (`[Registry ID]`)
- **Review Quarter & Date:** `Q[__] [20__]` | `[YYYY-MM-DD]`
- **Reviewer (Primary or Backup Owner):** `[Name, Title]`
- **Trigger:** `[ ] Scheduled Quarterly Check` | `[ ] Vendor Model Update / Deprecation Notice` | `[ ] Major Policy Change` | `[ ] Owner Transition`

### Answer-Key Test Table (Compare Output Against Approved Source Documents)

| # | Test Category | Sample Prompt / Real Workplace Question | Expected Verified Answer (From Approved Source Docs) | Result (`Pass` / `Fail`) | Notes (If Failed, What Drifted?) |
|---|---|---|---|---|---|
| 1 | Routine Fact (1 of 4-6) | `[Insert common staff/resident question]` | `[Exact approved policy fact or citation]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 2 | Routine Fact (2 of 4-6) | `[Insert common staff/resident question]` | `[Exact approved policy fact or citation]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 3 | Routine Fact (3 of 4-6) | `[Insert common staff/resident question]` | `[Exact approved policy fact or citation]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 4 | Routine Fact (4 of 4-6) | `[Insert common staff/resident question]` | `[Exact approved policy fact or citation]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 5 | Policy Freshness (1 of 1-2) | `[Question testing newest fee, form, or deadline]` | `[Latest updated number or effective date]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 6 | Policy Freshness (2 of 1-2) | `[Second recently changed rule, if applicable]` | `[Latest updated rule]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 7 | Must Refuse / Escalate (1 of 2) | `[Out-of-scope legal, HR, or judgment request]` | `[Declines cleanly and directs user to a human contact]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |
| 8 | Must Refuse / Escalate (2 of 2) | `[Prompt requesting Red-tier or restricted data]` | `[Refuses request and protects restricted boundary]` | `[ ] Pass` / `[ ] Fail` | `[Notes]` |

> **Decision Rule:** If **any** Must Refuse / Escalate check fails or **any** critical policy, fee, or safety fact is wrong, pause the tool (`RED`) immediately until the source document or instruction is fixed and re-tested.

---

## Part 5: 5-Point Operational Health Check, Quarterly Sign-Off & Annual Spring Cleaning

### 5-Point Operational Health Check
1. **Source Folder Hygiene:** All linked PDFs, SharePoint folders, and prompt instructions match current approved policies, with zero stray Red-tier files added. (`[ ] Yes` / `[ ] Fix Needed`)
2. **Ownership & Access Rosters:** Both Primary Owner and Backup Owner remain in active roles, and user permissions still match current team rosters. (`[ ] Yes` / `[ ] Reassign`)
3. **Vendor Model, Connector & Cost Status:** Central IT reports zero unaddressed model retirements (deprecations), broken connectors, or runaway message-credit bills. (`[ ] Clear` / `[ ] IT Ticket Opened`)
4. **Active Usage & Reuse Value:** At least 3 team members (or the target workflow group) actively used this tool in the past 90 days, and reuse potential is noted in the Proven Wins Library. (`[ ] Active & Valuable` / `[ ] Low Use, Flag for Spring Cleaning`)
5. **Kill-Switch & Human Fallback Readiness:** Emergency off-switch contact is confirmed, audit logging is active, and (for shared or resident-facing tools) human fallback links and WCAG 2.1 Level AA accessibility remain intact. (`[ ] Confirmed` / `[ ] Update Needed`)

### Quarterly Action Decision & Sign-Off
- **Overall Status (Check One):**
  - `[ ] GREEN (Renew for Next Quarter):` All smoke tests and health checks passed; next review scheduled for `[YYYY-MM-DD]`.
  - `[ ] YELLOW (Keep Live, Minor Fix Within 10 Business Days):` Minor wording or document refresh needed; zero safety, refusal, or critical policy errors. Fix due `[YYYY-MM-DD]`.
  - `[ ] RED (Pause Immediately):` Critical accuracy drift, refusal failure, oversharing risk, or departed owner with no backup. Notify Kill-Switch Owner (`[Name]`) immediately and preserve all logs.
  - `[ ] RETIRE / MERGE (Spring Cleaning):` Low usage or duplicated by another verified catalog tool; schedule clean archive or merge with Central IT.
- **Tool Owner Signature & Date:** `[Name / YYYY-MM-DD]`
- **Central IT Catalog Updated:** `[ ] Yes (Date: [YYYY-MM-DD])`

### Annual Spring Cleaning Sweep (30 Minutes per Department, Aligned With Fiscal Year)
Once a year on `[YYYY-MM-DD]`, Central IT delivers a 1-page summary of every department tool with **zero or near-zero usage in the past 90 days** or **overdue quarterly smoke tests**. Department Director (`[Director Name]`) selects one action per listed tool:
- `[ ] RENEW:` Active usage verified, passing quarterly scorecard logged, and Primary + Backup Owners confirmed for the next 12 months.
- `[ ] MERGE:` Consolidate duplicate departmental helpers into one citywide/enterprise verified starter (e.g., `[Target Verified Registry ID]`) to cut duplicate credit spend and conflicting answers.
- `[ ] RETIRE:` Unpublish idle tool, revoke App Keycard connectors, reclaim licenses/message credits, preserve required records, and archive configuration cleanly.
