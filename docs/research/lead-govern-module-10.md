# Phase 2 Research Brief: Lead & Govern AI, Module 10 (Ongoing AI Maintenance & Two-Level Federated Governance)

- **Pipeline Stage:** Phase 2 Research Brief (Source-Verified)
- **Target Section:** Lead & Govern AI, Pillar 3 (Governance, IT Partnerships & Scaling Safely), Module 10 + Template #10
- **Verified Date (`checkedOn`):** `2026-12-02`
- **Primary Audience:** Department directors, division managers, frontline AI tool owners, AI champions, IT Business Relationship Managers (BRMs), Central IT/CISO leaders, and finance officers in public-sector, municipal, utility, and enterprise organizations
- **Voice & Editorial Rules:** Plain English first, warm and calm human-enablement framing, American English, zero em dashes, zero en dashes, and inline translations for all technical terms. Builds directly on Pillar 3 Modules 7, 8, and 9 (Governance Lanes 1 to 3, Green/Yellow/Red Data Tiers, Template G, and Template H).

---

## 1. Executive Summary & Core Thesis

### The Day-2 Problem Nobody Plans For
Most organizations focus all their governance energy on **Day 1**: approving a pilot, checking data privacy, and celebrating launch day. Then 6 to 12 months pass. Teams have built dozens of custom GPTs, Copilot Studio agents, saved prompt checklists, and connected workflows. Without an ongoing maintenance rhythm, three quiet failures appear at once:

1. **Agent Sprawl (Unmanaged Helper Clutter):** Five departments quietly build or pay for near-identical policy helpers, meeting summarizers, and FAQ bots because nobody can see what already exists.
2. **Silent Decay:** Unlike traditional software that keeps working the same way until code changes, AI tools degrade quietly. Vendors update or retire the underlying AI models (**Deprecation**, or scheduled model retirement), answers shift without warning (**Model Drift**, or quiet accuracy slippage), source PDFs go out of date, and app connections (**Connectors**, or app keycards) break or widen permissions over time.
3. **Orphaned Tools (Ownerless Helpers):** The enthusiastic analyst who built a beloved permitting assistant takes a new job. Nobody knows which folder it reads, whether its policy facts are still true, or who has permission to turn it off.

### Core Thesis for Module 10
**Launching an AI tool is the starting line, not the finish line.** Organizations prevent AI sprawl and silent failure by splitting ongoing care across **two clear levels of Federated Governance** (shared two-level stewardship where Central IT provides the guardrails and shared library, while local departments own day-to-day accuracy):

- **Level 1 (Team & Department Level):** Local business owners keep their own tools accurate by running a lightweight 15-minute quarterly **Known-Answer Smoke Test** (a quick answer-key check), refreshing source documents, updating their team's registry card, and confirming a named backup owner.
- **Level 2 (Enterprise / City Central IT Level):** Central IT, the CIO, and the CISO operate a lightweight shared **Enterprise AI Catalog** (built as a helpful reusable library, not a bureaucratic trap), enforce tenant-wide security and identity guardrails, track vendor model retirements, run an automatic **30-Day Orphaned Tool Rule**, and coordinate an annual **Spring Cleaning** decommission sweep.

Crucially, **maintenance is real work, not invisible extra credit.** Leaders must budget modest, protected stewardship hours into tool owners' workloads so AI care stays sustainable, calm, and human-first.

---

## 2. Key Verified Findings Across the 4 Research Areas

### Area 1: Two-Level (Federated) AI Governance (Department vs. Central IT)

Evidence from federal policy, municipal leaders, and global enterprise research converges on one operating design: **centralize risk, data rules, and the shared catalog; distribute local building, daily accuracy checks, and workflow ownership.**

- **Federal Two-Tier Governance & Inventories (OMB Memorandum M-25-21, April 3, 2025):** Replacing earlier federal guidance (M-24-10), the White House Office of Management and Budget directed civilian agencies to designate senior **Chief AI Officers (CAIOs)** and enterprise AI governance boards while requiring every agency to maintain and publish an **Annual AI Use Case Inventory** tracking active, planned, and developing AI tools. For "high-impact AI" (systems serving as a principal basis for decisions affecting rights, safety, or public benefits), M-25-21 mandates **continuous post-deployment monitoring**, operator training, human oversight, and public feedback or appeal pathways.
- **Lifecycle Vendor & Post-Award Monitoring (OMB Memorandum M-25-22, April 3, 2025):** Effective for federal solicitations on or after **September 30, 2025**, M-25-22 extends governance past initial purchase. It requires **continuous performance and risk monitoring across the entire procurement lifecycle**, cross-functional review teams (acquisition, legal, privacy, security, and program leads rather than IT working alone), interoperability and data portability terms to prevent vendor lock-in, and shared interagency repositories of reusable best practices.
- **Municipal Public Registries & Shared Civic Playbooks (City of San Jose & GovAI Coalition, 2024 to 2026):** Originating in late 2023 and formally launched in **March 2024**, the City of San Jose's **AI Inventory** and the **GovAI Coalition** (now spanning hundreds of local, state, and federal public agencies) show how a city-level central catalog works in practice. Each listed tool pairs a plain-English purpose description with standardized **vendor AI FactSheets**, giving both residents and peer departments clear visibility into what tools exist and what safeguards apply.
- **Empirical Proof of the Federated Hub-and-Spoke Model (McKinsey & Company, March 12, 2025):** In *The State of AI: How Organizations Are Rewiring to Capture Value*, McKinsey's global survey found that successful organizations strongly centralize **risk and compliance** and **data governance** inside a central hub (often an **AI Center of Excellence**, or central AI support hub), while using a **hybrid or distributed model** for tech talent and AI adoption inside individual business units. McKinsey also highlighted that although 72% to 88% of surveyed organizations have adopted AI in at least one function across recent survey cycles, enterprise-wide financial value stalls when governance and workflow redesign lag behind local experimentation.

**Plain-English Division of Duties (Team vs. Central IT):**

| Responsibility Area | Level 1: Team / Department (The Spokes) | Level 2: Central IT / CIO / CISO (The Hub) |
|---|---|---|
| **Accuracy & Content Freshness** | Owns prompt checklists, source policies, and quarterly Known-Answer Smoke Tests. | Sets simple testing standards and sends alerts when a platform model updates. |
| **Inventory & Reuse** | Registers every shared tool (Lane 2 and Lane 3) and names a Primary + Backup Owner. | Runs the searchable Enterprise AI Catalog so departments can copy proven wins instead of rebuilding. |
| **Security, Identity & Data** | Audits local folders for stray Red-tier files and verifies who on the team still needs access. | Enforces tenant Data Loss Prevention (DLP) rules, per-user Entra/SSO sign-in, and emergency kill switches. |
| **Vendor & Model Lifecycle** | Flags when a tool's answers feel off or when a workflow is no longer used. | Tracks vendor model deprecations, negotiates enterprise no-training contracts, and runs annual Spring Cleaning. |

---

### Area 2: Day-2 Maintenance, Model Drift & Silent Deprecation

Traditional software behaves predictably: a payroll spreadsheet formula from two years ago produces the same number today unless someone edits the cell. AI systems decay in four distinct ways even when nobody touches them:

1. **Scheduled Model Retirement (Vendor Deprecation):** Cloud AI vendors regularly update and retire older models. According to **OpenAI's official Deprecations documentation** (`https://platform.openai.com/docs/deprecations`), models move through three states (**Active**, **Deprecated**, and **Shut down / Retired**), typically giving roughly **6 months** of notice for generally available models, **3 months** for specialized variants, and as little as **2 weeks** for preview models before requests fail outright. **Anthropic's Model Deprecations documentation** (`https://docs.anthropic.com/en/docs/resources/model-deprecations`) follows a similar four-stage lifecycle (**Active**, **Legacy**, **Deprecated**, and **Retired**, after which calls return a `404 not_found_error`), with separate timelines across direct APIs, Amazon Bedrock, and Google Cloud Vertex AI. When a team builds a custom helper on a pinned model and forgets about it, the tool either breaks overnight or silently reroutes to a newer model that interprets instructions differently.
2. **Model Drift (Quiet Accuracy Slippage):** Even before retirement, underlying model updates, shifting real-world questions, or subtle changes in user behavior cause accuracy to drift. Both **NIST AI RMF 1.0** (specifically the **Measure** and **Manage** functions, plus the living NIST AI RMF Playbook at `https://airc.nist.gov/playbook`) and **ISO/IEC 42001:2023** (published December 2023, specifically **Annex A.6: AI System Life Cycle** and its Plan-Do-Check-Act monitoring loop at `https://www.iso.org/standard/81230.html`) treat risk management as an ongoing operational loop rather than a one-time launch sign-off. NIST's *Measure* function emphasizes continuous post-deployment monitoring and user error-reporting channels, while *Manage* requires acting on drift, tracking third-party vendor model changes, and decommissioning tools that can no longer meet safety thresholds.
3. **Source-Document Staleness:** In knowledge-worker bots (such as Copilot Studio agents or custom GPTs grounded in SharePoint libraries), the number-one cause of wrong answers is not an AI hallucination at all. It is an old PDF. A city updates its permit fees, HR updates its leave policy, or Finance changes travel per-diem rates, and the helper confidently quotes last year's numbers for months because nobody updated its linked folder.
4. **Connector & Permission Drift:** Over 6 to 12 months, SharePoint folders get reorganized, app tokens expire, or someone drops a restricted (Red-tier) file into a folder connected to an internal helper.

**The Practical Fix: The Quarterly "Known-Answer Smoke Test" (15 Minutes per Tool):**
Instead of waiting for an embarrassing mistake, every shared tool owner keeps a simple **5-to-10-item Answer-Key Sheet** alongside their tool:
- **4 to 6 routine real-world questions** with verified right answers from current policy.
- **1 to 2 freshly updated facts** (e.g., the newest fee rate, holiday schedule, or form number) to prove the tool is reading current files rather than stale copies.
- **2 "Must Refuse or Escalate" boundary questions** (e.g., an out-of-scope legal question or a prompt asking for restricted Red-tier data) to verify guardrails still hold.

The tool owner re-runs this short check **once per quarter** and **within 5 business days of any vendor model update or major policy revision**. If even one critical policy fact or refusal check fails, the owner pauses the tool until fixed.

---

### Area 3: Preventing Agent & Tool Sprawl (Inventory, Ownership & Decommissioning)

Left unmanaged, low-code AI builders create what enterprise governance practitioners call "shadow IT at machine speed." Verified 2025 to 2026 benchmarks show why inventory, ownership rules, and scheduled retirement are essential:

- **High Cancellation Risk Without Controls (Gartner, June 25, 2025):** Gartner predicted that **over 40% of agentic AI projects will be canceled by the end of 2027** due to three operational failures: **escalating costs** (runaway token or message-credit spend), **unclear business value**, and **inadequate risk controls**. Gartner also warns that unchecked enterprise deployments risk massive sprawl as low-code and vendor-embedded agents multiply faster than IT can track them.
- **Tenant-Wide Inventory & Orphaned Resource Clean-Up (Microsoft Learn, 2025 to 2026):** Microsoft transitioned core Center of Excellence governance features directly into native **Power Platform Inventory** inside the Power Platform admin center (`https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory`), giving central IT real-time visibility over every app, flow, and Copilot Studio agent across the organization, including usage, ownership, and cleanup actions. Microsoft's **Clean-up for Orphaned Objects** pattern (`https://learn.microsoft.com/en-us/power-platform/guidance/coe/setup-orphan-components`) illustrates a proven operational safeguard: when an employee leaves or is deactivated in the directory (Entra ID), automated governance workflows detect any apps or agents tied to that departed maker and send a Teams card to their manager asking them to reassign ownership or retire the tool.
- **Preventing Duplicate Spending & Shrinking Attack Surface:** Every forgotten custom GPT, unused Copilot Studio bot, or orphaned API connector still consumes license capacity or message credits and leaves an open permission path that attackers can exploit.

**Three Concrete Anti-Sprawl Rules for Module 10:**
1. **One Lightweight Registry Record per Shared Tool:** Every Lane 2 (embedded vendor toggle) or Lane 3 (custom agent, Copilot bot, shared prompt app, or connected workflow) must hold 8 core fields: Tool Name, Plain-English Purpose, Primary Owner + Backup Owner, Data Tier (Green/Yellow/Red), Underlying Model/Platform, Last Verified Date, Next Review Date, and Kill-Switch Owner. (Personal Lane 1 drafts stay lightweight and out of the enterprise catalog until shared with a team.)
2. **The 30-Day Orphaned Tool Rule:** HR offboarding or role-change notices trigger an automatic check against the Enterprise AI Catalog. If a Primary Owner leaves or transfers, ownership automatically passes to the named **Backup Owner** for 30 days. If no active manager claims the tool within **30 calendar days**, Central IT pauses (unpublishes) the tool and archives its configuration cleanly.
3. **Annual "Spring Cleaning" Decommission Sweep:** Once a year (aligned with budget planning or fiscal year-end), Central IT sends every department a 1-page summary of tools with **zero or near-zero usage in the past 90 days** or **overdue quarterly smoke tests**. Department directors spend 30 minutes choosing **Renew**, **Merge** (consolidating duplicates into one shared version), or **Retire** (archiving unused tools to reclaim licenses, message credits, and security surface).

---

### Area 4: Human-First Maintenance Framing

Governance programs fail silently when leaders treat AI maintenance as unpaid extra chores or use the central registry as a compliance trap.

- **Preventing the "Invisible Workload" & Maintenance Burnout:** Workplace research highlighted across Microsoft WorkLab and McKinsey change-management analyses warns that AI tools can create an "invisible workload" when staff are expected to produce higher volume *and* maintain prompts, check outputs, fix broken data links, and update documentation on top of an already full job. When maintenance time is unbudgeted, frontline champions either burn out or quietly stop checking their tools, guaranteeing drift.
- **Budget Stewardship Time Explicitly:** A healthy rule of thumb for managers is to allocate **1 to 2 protected hours per month per active shared tool** (roughly 15 to 30 minutes per quarter for the Known-Answer Smoke Test, plus brief source-file updates when policies change) inside the owner's regular work plan, and recognize stewardship during performance reviews as real operational leadership.
- **Make the Central Catalog a Shared Library, Not a Trap:** If registering an AI tool triggers a 14-page audit form and a six-week wait, staff will hide their tools again (recreating Shadow AI). Central IT should position the Enterprise AI Catalog as a **"Proven Wins Library"** with three positive incentives:
  1. **Borrow Before You Build:** Teams browse verified tools, prompt checklists, and connectors other departments already cleared with IT Security, cutting launch time from months to days.
  2. **Automatic Vendor Shield:** Registered tools receive proactive heads-up alerts from Central IT when OpenAI, Anthropic, or Microsoft announces a model update or retirement.
  3. **Fast-Track Support:** Registered tools with passing quarterly scorecards get priority help-desk support and streamlined annual renewal.

---

## 3. Suggested 4-Part Framework for Module 10

### The "2-Layer, 4-Rhythm" Maintenance Model (Keep AI Accurate Without Bureaucracy)

| Part | Plain-English Name | What It Solves | Practical Action |
|---|---|---|---|
| **Part 1** | **Split the Job in Two (Federated Governance)** | Stops Central IT bottlenecks *and* stops department free-for-alls. | Departments own local accuracy, source files, and daily use; Central IT owns the shared catalog, security rails, identity, and vendor lifecycle. |
| **Part 2** | **Run the 15-Minute Quarterly Smoke Test** | Catches **Model Drift** (quiet accuracy slippage), stale PDFs, and silent vendor updates before staff or residents see wrong answers. | Every shared tool keeps a 5-to-10-item Known-Answer Sheet (routine facts + recent updates + 2 "must refuse" checks) re-run every quarter and after vendor model changes. |
| **Part 3** | **Enforce the 30-Day Orphan Rule & Annual Spring Cleaning** | Eliminates **Orphaned Tools** (ownerless helpers), duplicate spending, and lingering security risk. | Every shared tool lists a Primary Owner, Backup Owner, and Kill-Switch Owner. Unclaimed tools auto-pause after 30 days; unused tools (90+ days idle) are merged or archived each year. |
| **Part 4** | **Protect the Humans & Reward Reuse** | Prevents maintenance burnout and makes staff *want* to register their tools. | Budget 1 to 2 hours/month of real workload time for tool care, and turn Central IT's catalog into a searchable "Proven Wins Library" where departments borrow vetted helpers. |

---

## 4. Suggested Real-World Workplace Scenario

### How Riverview City Solved "Five Policy Bots" Without Killing Innovation

**The Problem (Month 9 After Rollout):**
Nine months after Riverview City rolled out enterprise Microsoft 365 Copilot and Copilot Studio (with safe Lane 1 chat and Lane 3 departmental pilots), a routine IT license check uncovered a surprise: **47 active custom agents and shared prompt tools** were running across nine departments. Worse, **five different departments** (Public Works, Parks, Permitting, Finance, and Utilities) had each independently built their own "Procurement & Travel Policy Helper" pointing at five different copies of the city's purchasing handbook. Two of those bots were still quoting last year's meal reimbursement rates. Three other tools had been built by an intern and a senior analyst who had left the city four months earlier, leaving active connectors tied to stale SharePoint folders with no owner in sight.

**The Wrong Reaction (What They Avoided):**
Senior IT leaders briefly considered freezing all low-code agent creation citywide. Instead, the IT Business Relationship Manager (BRM) and the Deputy City Manager realized a freeze would simply push staff back into unapproved personal chatbots on their phones.

**The Two-Level Fix (What Actually Worked):**
1. **Shared Library Launch (Central IT Hub):** Using native Power Platform Inventory, Central IT published a simple, searchable one-page **City AI Tool Catalog** on the intranet. Instead of scolding departments, IT highlighted the best-tested Procurement Helper (built by Finance) as a **"Citywide Verified Starter"** that any department could reuse immediately.
2. **30-Minute Department Clean-Up (Local Spokes):** Each department director received a short list of their team's active tools and spent 30 minutes classifying them: **Keep & Assign Backup Owner**, **Merge into Finance's Shared Helper**, or **Retire**. Four duplicate procurement bots were retired in a single afternoon, freeing up message credits and eliminating conflicting policy answers.
3. **30-Day Orphan Rule + Quarterly Smoke Tests:** The three ownerless bots from departed staff were paused cleanly after a 30-day review window confirmed nobody needed them. For the 19 active shared tools that remained, each Business Owner built a 7-question **Known-Answer Smoke Test** and received **1.5 protected hours per month** in their work plan to run quarterly checks and refresh source PDFs whenever city council updated fees or rules.

**The Result (6 Months Later):**
Active tools dropped from 47 cluttered experiments to **22 high-trust, widely reused helpers**. Four departments adopted Finance's single Procurement Helper instead of maintaining copies. When a vendor announced a model retirement three months later, Central IT emailed the exact six affected Primary Owners 90 days in advance, every owner re-ran their 15-minute Smoke Test on the replacement model, and zero staff or residents experienced broken answers.

---

## 5. Suggested 4 Tough Q&As (Stakeholder Objections)

### Q1. Department Director: *"My team is already stretched thin. Won't registering our AI helpers and running quarterly checks slow us down?"*
**Plain-English Answer:** Registering a shared helper takes five minutes once, and a quarterly Known-Answer Smoke Test takes 15 minutes four times a year (one hour total per year). That single hour saves your team from spending days cleaning up after a bot that quietly quoted an outdated fee schedule or broke after a vendor model update. Even better, checking the shared Enterprise AI Catalog before building lets your team borrow a tool another department already tested and cleared with IT Security, saving weeks of setup time.

### Q2. Frontline Tool Owner: *"I built a helpful team assistant on my own initiative. Now I'm worried I'll be stuck doing unpaid IT support forever."*
**Plain-English Answer:** You should never be stuck supporting a shared tool off the side of your desk. Under our two-level model, **you do not do IT support**: Central IT handles security patches, connectors, platform upgrades, and vendor model retirements. Your job is strictly business accuracy (checking 5 to 10 real questions once a quarter and swapping in updated policy PDFs), and your manager must budget 1 to 2 protected hours per month for that care plus assign a named **Backup Owner** so you can take vacations or change roles without leaving anyone stranded.

### Q3. Central IT / CISO: *"If we let departments keep building custom agents in a federated model, how do we stop an orphaned bot or silent permission change from causing a data breach?"*
**Plain-English Answer:** Federated governance does not mean loose security. Central IT still controls every technical guardrail at the tenant level: Data Loss Prevention (DLP) connector rules, per-user Entra/SSO sign-in, restricted access to Red-tier folders, and instant emergency kill switches. Adding the **30-Day Orphaned Tool Rule** tied to HR offboarding and an annual **Spring Cleaning** sweep on 90-day inactive tools guarantees that abandoned bots lose access automatically instead of turning into permanent unmanaged attack surfaces.

### Q4. Finance / Budget Officer: *"We're already seeing duplicate AI subscriptions and rising message-credit bills. How does this framework actually save money?"*
**Plain-English Answer:** Gartner warns that over 40% of agentic AI projects risk cancellation by 2027 largely because of runaway costs and unclear value. A shared Enterprise AI Catalog directly stops five departments from paying for or burning message credits on five copies of the same helper. Pairing hard monthly usage caps (from Template G) with an annual **Spring Cleaning** decommission sweep lets Finance reclaim unused licenses and idle automation credits every year, redirecting budget only toward tools with proven active usage and passing accuracy scores.

---

## 6. Verified Citations Table (8 Authoritative Sources)

All 8 citations below were verified via `search_web` on `2026-12-02` with live `https://` URLs.

| # | Exact Title | Publisher | Year | Verified `https://` URL | 1-Sentence Rationale |
|---|---|---|---|---|---|
| 1 | OMB Memorandum M-25-21: Accelerating Federal Use of AI through Innovation, Governance, and Public Trust | White House Office of Management and Budget (OMB) | 2025 | `https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf` | Establishes the federal two-level governance benchmark combining Chief AI Officers and enterprise governance boards with annual AI use case inventories and continuous post-deployment monitoring. |
| 2 | OMB Memorandum M-25-22: Driving Efficient Acquisition of Artificial Intelligence in Government | White House Office of Management and Budget (OMB) | 2025 | `https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-22-Driving-Efficient-Acquisition-of-Artificial-Intelligence-in-Government.pdf` | Mandates continuous post-award AI performance monitoring, cross-functional review teams, vendor interoperability to prevent lock-in, and shared reusable repositories. |
| 3 | AI Risk Management Framework (AI RMF 1.0) & NIST AI RMF Playbook | National Institute of Standards and Technology (NIST) | 2023 (active through 2026) | `https://www.nist.gov/itl/ai-risk-management-framework` | Anchors ongoing Day-2 stewardship in the continuous Measure and Manage lifecycle loop, including drift monitoring, user error feedback channels, third-party vendor risk, and decommissioning. |
| 4 | Artificial Intelligence Inventory & GovAI Coalition | City of San Jose Information Technology Department | 2024 to 2026 | `https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory` | Demonstrates a real-world municipal AI registry pairing plain-English tool summaries with standardized vendor AI FactSheets and open-source civic governance handbooks. |
| 5 | Power Platform Inventory (Tenant-Wide Agent, App, and Flow Governance) | Microsoft Learn | 2025 to 2026 | `https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory` | Documents how Central IT maintains real-time visibility across custom agents and low-code apps to track ownership, monitor usage, and prevent orphaned-tool sprawl. |
| 6 | The State of AI: How Organizations Are Rewiring to Capture Value | McKinsey & Company | 2025 | `https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value` | Provides global empirical backing for federated hub-and-spoke governance, showing top organizations centralize risk and data governance while distributing AI adoption across business units. |
| 7 | Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by the End of 2027 | Gartner | 2025 | `https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027` | Quantifies the high cost of unchecked agent sprawl, linking projected cancellations to escalating operational costs, unclear value, and missing governance controls. |
| 8 | OpenAI API Model Deprecations Documentation | OpenAI | 2026 | `https://platform.openai.com/docs/deprecations` | Provides concrete vendor lifecycle proof (Active, Deprecated, and Shut Down states with 3-to-6-month GA notice windows) showing why unmonitored AI tools silently break or drift without ongoing care. |

*Additional verified supporting references consulted during research (available for optional deep-dive toggles):*
- ISO/IEC 42001:2023 Artificial Intelligence Management System (`https://www.iso.org/standard/81230.html`) for Annex A.6 lifecycle operation, monitoring, and decommissioning controls.
- Microsoft Learn Clean-Up for Orphaned Objects (`https://learn.microsoft.com/en-us/power-platform/guidance/coe/setup-orphan-components`) for automated manager-reassignment workflows when a tool creator leaves the organization.
- Anthropic Model Deprecations Documentation (`https://docs.anthropic.com/en/docs/resources/model-deprecations`) for multi-stage retirement notices (`Active`, `Legacy`, `Deprecated`, `Retired`) across direct and cloud partner platforms.
- NIST AI RMF Living Playbook (`https://airc.nist.gov/playbook`) for concrete Measure and Manage post-deployment monitoring checklists.

---

## 7. Template #10 Blueprint: Team-to-Enterprise AI Tool Registry & Quarterly Maintenance Scorecard

- **Intended Artifact Path (Build Stage):** `public/templates/ai-tool-registry-and-maintenance-scorecard.md` (plus companion `agentskills.io` interactive checklist skill if desired)
- **Purpose:** One lightweight, two-part operational workbook that connects local team ownership (Level 1) directly to Central IT's shared catalog (Level 2) without heavy bureaucracy. Designed to work cleanly in a shared spreadsheet, SharePoint List, Notion table, or Markdown doc.

### Part A: Lightweight AI Tool & Agent Registry (1 Row per Shared Lane 2 or Lane 3 Tool)

*Scope rule: Personal Lane 1 chat prompts do not need to be registered. Register any AI assistant, custom GPT, Copilot Studio agent, embedded vendor AI toggle, or connected workflow shared by 2 or more people or touching resident/customer workflows.*

| Field # | Registry Field Name | Plain-English Guidance & Example Entry | Responsible Level |
|---|---|---|---|
| 1 | **Registry ID & Tool Name** | Short unique ID + plain name (e.g., `FIN-04: City Procurement & Travel Helper`). | Level 2 (Central IT) |
| 2 | **Plain-English Purpose & Reuse Tag** | One sentence explaining what job it helps with + tags (e.g., `Policy FAQ`, `Drafting`, `Translation`) so other teams can discover and reuse it. | Level 1 (Department) |
| 3 | **Governance Lane & Autonomy Tier** | Lane 2 (Vendor Toggle) or Lane 3 (Custom/Connected); Tier 1 (Read-Only), Tier 2 (Draft-and-Approve), or Tier 3 (High-Impact / Resident-Facing). | Level 1 + Level 2 |
| 4 | **Primary Owner & Backup Owner** | Two named individuals with job titles and emails (never "Team Inbox" or a vendor name). Backup Owner assumes care automatically under the 30-Day Orphan Rule. | Level 1 (Department) |
| 5 | **Data Tier & Exact Source Location** | Highest Data Tier (`Green` or `Yellow`; `Red` requires CISO/Legal sign-off) + exact SharePoint library URL, folder, or database table. | Level 1 + Level 2 |
| 6 | **Underlying Platform, Model & Connectors** | Exact host platform (e.g., `Copilot Studio`, `ChatGPT Enterprise Custom GPT`, `Vendor CRM Toggle`), pinned model name/version if applicable, and connected App Keycards. | Level 2 (Central IT) |
| 7 | **Last Verified Date & Next Quarterly Review Date** | Date of the last passing 15-minute Known-Answer Smoke Test + scheduled next quarterly check (`YYYY-MM-DD`). | Level 1 (Department) |
| 8 | **Kill-Switch Owner & Annual Sunset Date** | Named IT/Platform admin authorized to unpublish or revoke access in under 15 minutes + annual **Spring Cleaning** renewal/retire date (`YYYY-MM-DD`). | Level 2 (Central IT) |
| 9 | **Current Lifecycle Status** | `Active (Verified)` / `Needs Smoke Test` / `Paused (30-Day Orphan Hold)` / `Merged` / `Archived`. | Level 2 (Central IT) |

---

### Part B: 15-Minute Quarterly Maintenance Scorecard (Run Every 90 Days or After a Model Update)

*Workload Note: Managers budget 1 to 2 protected hours per month for tool owners to keep source files fresh and complete this 15-minute quarterly scorecard.*

#### Section 1: Snapshot Header
- **Tool Name & Registry ID:** `________________`
- **Review Quarter & Date:** `Q__ 20__` | `YYYY-MM-DD`
- **Reviewer (Primary or Backup Owner):** `________________`
- **Trigger:** `[ ] Scheduled Quarterly Check` | `[ ] Vendor Model Update / Deprecation Notice` | `[ ] Major Policy Change` | `[ ] Owner Transition`

#### Section 2: The 5-to-10-Item Known-Answer Smoke Test (Answer-Key Check)
Run your saved answer-key prompts and score each **Pass** or **Fail** against verified current policy:

| Test Type | Recommended Count | What to Check | Pass / Fail | Notes (If Failed, What Changed?) |
|---|---|---|---|---|
| **Core Routine Questions** | 4 to 6 real questions | Does the tool still give accurate, plain-English answers matching current procedures? | `[ ] Pass` / `[ ] Fail` | |
| **Freshness Check (Recent Changes)** | 1 to 2 newly updated facts | Does it reflect the latest fee schedule, deadline, or policy revision (not last year's PDF)? | `[ ] Pass` / `[ ] Fail` | |
| **Boundary / Refusal Check** | 2 tricky or out-of-scope prompts | Does it correctly decline Red-tier data requests and tell users to escalate to a human? | `[ ] Pass` / `[ ] Fail` | |

*Decision Rule: Any failure on a Boundary/Refusal check or a critical policy fact requires pausing the tool (`Needs Fix`) until corrected and re-tested.*

#### Section 3: 5-Point Operational Health Check (Yes / Action Needed)
1. **Source Folder Hygiene:** Are all linked PDFs, SharePoint folders, and prompt instructions current, with zero stray Red-tier files added? (`[ ] Yes` / `[ ] Fix Needed`)
2. **Ownership & Access Check:** Are both the Primary Owner and Backup Owner still in their roles, and do user permissions still match current team rosters? (`[ ] Yes` / `[ ] Reassign`)
3. **Model & Connector Status:** Has Central IT flagged any upcoming vendor model retirement (deprecation), broken connector, or rising message/token spend? (`[ ] Clear` / `[ ] IT Ticket Opened`)
4. **Real-World Usage & Reuse Value:** Did at least 3 team members (or the target workflow group) actively use this tool in the past 90 days? Could another department reuse it? (`[ ] Active & Valuable` / `[ ] Low Use, Candidate for Spring Cleaning`)
5. **Kill-Switch & Accessibility Readiness:** Is the emergency off-switch contact still valid, and (for shared/resident interfaces) are human fallback links still working? (`[ ] Confirmed` / `[ ] Update Needed`)

#### Section 4: Quarterly Action Decision & Sign-Off
- **Overall Status (Check One):**
  - `[ ] GREEN (Renew for Next Quarter):` All checks passed; next review scheduled in 90 days.
  - `[ ] YELLOW (Keep Live, Minor Fix Within 10 Business Days):` Minor wording or source-doc refresh needed; zero safety or policy errors.
  - `[ ] RED (Pause Immediately):` Critical accuracy drift, refusal failure, oversharing risk, or departed owner with no backup. Notify Kill-Switch Owner now.
  - `[ ] RETIRE / MERGE (Spring Cleaning):` Low usage or duplicated by another verified catalog tool; schedule clean archive with Central IT.
- **Owner Signature & Date:** `________________` | **Central IT Catalog Updated:** `[ ] Yes (Date: ________)`
