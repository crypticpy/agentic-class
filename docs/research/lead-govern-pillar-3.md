# Stage 1 Research Brief — Lead & Govern AI, Pillar 3: Governance, IT Partnerships & Scaling Safely

- **Pipeline Stage:** Stage 1 (Source Verification First)
- **Target Section:** Lead & Govern AI — Pillar 3 (Modules 7, 8, and 9 + Templates G and H)
- **Verified Date (`checkedOn`):** `2026-12-02`
- **Primary Audience:** Department directors, division managers, program leads, AI champions, and IT Business Relationship Managers (BRMs) in public-sector, municipal, utility, and regulated organizations
- **Voice & Authoring Handoff Note (for Stage 2):** Follow `AGENTS.md` and `docs/CONTENT_PIPELINE.md`. Translate technical jargon inline (e.g., *Connector = App Keycard*, *DLP = Data Guardrail*, *MCP Server = Standardized Tool Adapter*, *Evaluation = Known-Answer Test*, *Kill Switch = Emergency Off-Switch*). Use warm, calm, human-enablement framing. Avoid em dashes (`—`) in final portal copy, avoid AI-slop words, and use American English.

---

## Executive Research Summary & Cross-Pillar Evidence

Across 2025 and 2026 empirical surveys, one finding repeats across both enterprises and local governments: **workforce AI adoption has raced far ahead of formal governance, IT connector controls, and production graduation discipline.**

- **Shadow AI is expensive and widespread:** IBM's *Cost of a Data Breach Report* (2025/2026) found that roughly **1 in 5 organizations (20%)** experienced data breaches involving shadow AI, shadow AI added an average of **$670,000** to breach costs, and **63% of breached organizations** lacked formal AI governance policies at the time of the incident (`https://www.ibm.com/reports/data-breach`).
- **Public-sector policy-adoption gap:** The *AI Playbook for State and Local Governments* (Jansen Weaver / Hoover Institution, analyzing 194 state, county, and municipal implementations) reports that **46% of public employees** use AI tools at work while only **38%** have received governing policy or training (`https://governmentaiplaybook.org/`).
- **Policies exist on paper, but operational oversight lags:** NASCIO's 2026 State CIO and State AI Officer surveys report that **78% of U.S. states** now use an AI governance framework (up from 65% in 2025) and **98%** have enterprise AI policies or procedures, yet enforcement authority, dedicated staffing, and data readiness remain acute bottlenecks (`https://www.nascio.org/resource/leading-at-lightening-speed-state-ai-officers-navigate-a-new-frontier-the-2026-state-ai-officer-survey/`).
- **Agentic deployment outstrips visibility:** Industry security polling summarized in OWASP 2026 analyses indicates that while **40%** of surveyed organizations run agents in production (and **31%** are piloting them), only **21%** maintain real-time agent registries, and **48%** of cybersecurity professionals rank agentic AI as a top attack vector (`https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/`).
- **Most isolated pilots fail to scale:** MIT Project NANDA's *State of AI in Business 2025* study documented that **95%** of isolated enterprise generative AI pilots failed to deliver measurable business value because they lacked workflow integration, clear business ownership, and production governance (`https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf`).
- **Culture and enablement drive real impact:** Microsoft WorkLab's *2026 Work Trend Index* reports that organizational factors (culture, manager support, and talent practices) account for **67%** of reported AI impact (versus 32% from individual mindset), and psychological safety around experimentation corresponds to **1.4x higher frequency** of agentic AI use (`https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization`).

---

## Module 7: `governance-lanes-and-shadow-ai` — Governance Lanes, Data Tiers & Beating Shadow AI

### Core Thesis
Blanket bans on AI fail because busy staff face real workload pressure and simply move onto personal phones, personal email accounts, and free consumer chatbots ("Shadow AI"). Effective leaders replace blanket bans with **three clear Governance Lanes**, publish a one-page **Green / Yellow / Red Data Tier** chart in plain English, and run a **time-boxed Shadow AI Amnesty** paired with a safe, approved workspace so staff bring experiments into the light without fear of punishment.

### Operational Framework (Stage 2 Pillar / Quadrant Inputs)

#### The 3 Governance Lanes (Plain-English Routing)
1. **Lane 1: Approved Personal Productivity Chat ("Safe Sandbox")**
   - *What it is:* Organization-approved enterprise chat tools with zero-data-retention / no-training contractual guarantees (e.g., enterprise Microsoft Copilot Chat, ChatGPT Enterprise/Edu/Gov, Claude for Enterprise/Gov).
   - *Approval needed:* None beyond standard acceptable-use sign-off and annual AI awareness training.
   - *Permitted data:* Green (public) and approved Yellow (internal non-sensitive) data, depending on agency contract. Never Red data.
2. **Lane 2: Embedded Vendor AI Toggles ("Existing Software Features")**
   - *What it is:* AI features built directly into software the organization already owns (e.g., CRM summaries, ERP drafting assistants, meeting transcription, ticketing triage).
   - *Approval needed:* Lightweight IT + Privacy + Procurement check before toggling on (confirming data-training opt-out, records retention settings, and licensing cost).
   - *Permitted data:* Scoped to the system's existing data classification and contract addendum.
3. **Lane 3: Enterprise IT / Custom Delivery ("Connected & Shared Tools")**
   - *What it is:* Custom agents, Copilot Studio bots, SharePoint/Teams connectors, MCP servers, API integrations, or resident-facing automated tools.
   - *Approval needed:* Formal Business Justification (Template G), IT Security & BRM review, and the Pilot-to-Production Gate (Template H).
   - *Permitted data:* Explicitly scoped least-privilege access verified by IT Security.

#### Plain-English Green / Yellow / Red Data Tiers
- **Green (Public / Low Risk):** Published ordinances, press releases, public web pages, anonymized templates, blank checklists, training outlines. *Rule:* Safe for approved Lane 1 tools; still review outputs for accuracy before publishing.
- **Yellow (Internal / Sensitive Business):** Draft memos, internal SOPs, project budgets, vendor proposals, meeting notes without personal identifiers. *Rule:* Allowed ONLY inside enterprise-contracted Lane 1/2/3 workspaces with confirmed "no training on your data" terms and tenant audit logging; NEVER in free consumer accounts.
- **Red (Restricted / Regulated / Safety-Critical):** Resident or employee PII (SSNs, driver's licenses, bank accounts), HIPAA/health records, CJIS/law-enforcement data, attorney-client privileged files, passwords/API keys, and **critical infrastructure Operational Technology (OT) / SCADA telemetry, PLC configs, or water/utility treatment controls**. *Rule:* Strictly prohibited in general chat tools; requires dedicated legal, CISO, and regulatory sign-off (and for OT/SCADA, strict network segmentation and manual override readiness).

#### Running a Time-Boxed Shadow AI Amnesty (30-Day Playbook)
1. **Announce the safe harbor before enforcing blocks:** Pair a 30-day "no-penalty disclosure window" with immediate access to an approved Lane 1 tool.
2. **Ask two non-punitive questions:** *"Which AI tools have helped you save time this quarter?"* and *"What data or workflow friction pushed you to use them?"*
3. **Triage into Lanes 1, 2, or 3:** Migrate useful consumer-account workflows into the approved workspace, turn on vetted vendor toggles where safe, or log high-value ideas into IT's intake queue.
4. **Retire risky personal habits cleanly:** After day 30, reinforce acceptable-use expectations, block unapproved file uploads via DLP where feasible, and publish a quarterly "Approved Tools List."

### Public-Sector & Regulated-Industry Realities
1. **Open Records / FOIA Discoverability of AI Prompts & Outputs:**
   - Under state public-records statutes (such as Washington's RCW 40.14.010 / 42.56.010, analyzed by MRSC and Washington State Archives) and federal guidance (NARA / Federal Records Act), **AI prompts typed by staff and AI outputs generated to conduct public business are generally considered public records**—even if created on a personal device or consumer account.
   - Retention depends on the **content and function** of the record (e.g., transitory brainstorming vs. drafting an official policy or council memo), not its format.
   - *Operational lesson:* Tell staff a simple rule of thumb: *"Never type anything into an AI prompt that you would not want printed in a public-records response or on the front page of the local paper."*
2. **Resident-Facing AI Disclosure & Transparency Laws:**
   - **Texas TRAIGA (HB 149, 89th Texas Legislature):** Signed June 22, 2025; effective **January 1, 2026**. Enforced exclusively by the Texas Attorney General (no private right of action). Establishes clear disclosure obligations for **government agencies** and **healthcare providers** informing consumers/patients when they are interacting with an AI system, prohibits specific harmful/discriminatory-intent or constitutional-rights-infringing uses (including government social scoring and unauthorized biometric identification), creates a regulatory sandbox, and establishes the Texas Artificial Intelligence Council. *(Flag for Stage 2: Always pair with a "verify exact agency applicability with legal counsel" note.)*
   - **Colorado Legislative Shift (Important 2026 Update):** Colorado's original high-risk AI law (SB 24-205, originally set for Feb 1, 2026 and delayed to June 30, 2026) was **repealed on May 14, 2026 via SB 26-189** and replaced with a narrower consumer Automated Decision-Making Technology (ADMT) disclosure-and-rights framework effective **January 1, 2027**. This illustrates how rapidly state AI disclosure laws evolve and why static checklists cannot substitute for agency counsel review.
   - **EU AI Act Article 50 (Regulation (EU) 2024/1689):** Core transparency obligations took effect **August 2, 2026**, requiring clear disclosure whenever natural persons interact directly with AI chatbots/agents or consume synthetic public-interest content—setting a global transparency norm even for U.S. organizations serving international users.
   - **Municipal Transparency Pioneers:** Cities such as San José (GovAI Coalition AI Inventory & Fact Sheets) and Boston ("Boston Model" generative AI guidelines) publish plain-English resident notices and public AI registries so residents know when AI assists with translation, 311 routing, or drafting.
3. **Critical Infrastructure & Utility OT/SCADA Red-Tier Boundaries:**
   - Under America's Water Infrastructure Act (AWIA) / Safe Drinking Water Act Section 1433, community water systems serving more than 3,300 people have binding statutory duties to address electronic/computer systems (including SCADA/OT) in Risk and Resilience Assessments (RRAs) and Emergency Response Plans (ERPs).
   - CISA, EPA, and international cybersecurity partners (*Principles for the Secure Integration of Artificial Intelligence in Operational Technology*, Dec 2025) warn that AI introduced near OT/SCADA carries physical safety risks (process drift, safety-system bypasses, data poisoning of anomaly detectors). Utilities must maintain strict IT/OT segmentation, zero direct internet exposure of PLCs/HMIs, and tested manual-override operations.
   - *Plain-English boundary:* Keep general generative AI completely separate from SCADA, PLC, HMI, water-treatment, power-grid, and dispatch control networks. Treat all OT diagrams, network maps, IP schemes, and control logic as **Red Tier**.

### Concrete Workplace Failure Modes
- **The Silent Ban Backfire:** A department issues a one-sentence email banning ChatGPT without offering an enterprise alternative; within two weeks, 40% of staff paste resident complaints and draft vendor bids into personal Gmail-linked AI accounts on their phones, creating both a privacy leak and uncaptured public records.
- **The "Free Tool" Records Trap:** An analyst uses a free personal AI account to summarize public-hearing comments; a resident files a public-records request for the prompts and chat log, forcing legal counsel to search a personal account that IT cannot export or audit.
- **The Utility Diagram Leak:** A well-meaning engineer uploads a PDF of a water-plant SCADA network architecture into an unapproved web chatbot to ask for a summary table for a grant application—exposing critical infrastructure topology outside the agency perimeter.

### Verified Citations — Module 7

| # | Source / Resource Title | Publisher / Organization | Date | Exact Live URL | `checkedOn` | Why This Citation Matters (1-Line) |
|---|---|---|---|---|---|---|
| 7.1 | Cost of a Data Breach Report (2025/2026) | IBM & Ponemon Institute | 2025–2026 | `https://www.ibm.com/reports/data-breach` | `2026-12-02` | Quantifies shadow AI risk: 20% of breached orgs involved shadow AI, adding $670K to breach costs, while 63% lacked AI governance policies. |
| 7.2 | 2026 Work Trend Index Annual Report | Microsoft WorkLab | Sep 2026 | `https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization` | `2026-12-02` | Proves organizational support and psychological safety (67% of impact; 1.4x agentic use) beat fear-based bans. |
| 7.3 | AI Playbook for State and Local Governments | Hoover Institution Veteran Fellowship (Jansen Weaver) | 2026 | `https://governmentaiplaybook.org/` | `2026-12-02` | Empirical benchmark across 194 public deployments showing 46% staff AI use vs. 38% policy/training coverage, plus 5-clause vendor addenda. |
| 7.4 | Leading at Lightning Speed: 2026 State AI Officer Survey | NASCIO | 2026 | `https://www.nascio.org/resource/leading-at-lightening-speed-state-ai-officers-navigate-a-new-frontier-the-2026-state-ai-officer-survey/` | `2026-12-02` | Benchmarks state AI governance adoption (98% policies, 78% frameworks) alongside real-world enforcement and staffing gaps. |
| 7.5 | Beyond Generation: The Rise of Agentic AI in State Government | NASCIO | Mar 2026 | `https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf` | `2026-12-02` | Authoritative public-sector guide to governing the shift from chat assistants to multi-step agentic workflows. |
| 7.6 | GovAI Coalition Templates & Resources | City of San José & GovAI Coalition | 2025–2026 | `https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources` | `2026-12-02` | Agency-tested municipal AI policy templates, vendor fact sheets, and embedded-AI inventory tools. |
| 7.7 | San José AI Governance Handbook | City of San José / Digital Government Hub | 2025 | `https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/` | `2026-12-02` | Concrete municipal playbook for standing up tiered review lanes and resident-facing transparency without starting from scratch. |
| 7.8 | AI County Compass Toolkit | National Association of Counties (NACo) | 2024–2025 | `https://www.naco.org/resource/ai-county-compass-comprehensive-toolkit-local-governance-and-implementation-artificial` | `2026-12-02` | Practical county-level governance toolkit covering local ethics, acceptable use, and workforce readiness. |
| 7.9 | How to Write a Generative AI Policy for Your Jurisdiction | InnovateUS (Santiago Garcés / Boston Model) | 2025–2026 | `https://innovate-us.org/generative-ai-policy-for-your-jurisdiction` | `2026-12-02` | Demonstrates the "Boston Model" pairing responsible staff experimentation with clear public accountability. |
| 7.10 | AI Policies and Resources for Local Governments (Public Records) | Municipal Research and Services Center (MRSC) | 2025–2026 | `https://mrsc.org/explore-topics/technology/it/artificial-intelligence` | `2026-12-02` | Clarifies local-government open-records discoverability and content-based retention of AI prompts, chats, and outputs. |
| 7.11 | Texas House Bill 149 (TRAIGA) — 89th Legislature | Texas Legislature Online | Jun 2025 (eff. Jan 1, 2026) | `https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB149` | `2026-12-02` | Official legislative record for Texas TRAIGA, including public-agency and healthcare AI interaction disclosure mandates. |
| 7.12 | EU Artificial Intelligence Act (Regulation (EU) 2024/1689) | European Union (EUR-Lex) | 2024 (Art. 50 eff. Aug 2, 2026) | `https://eur-lex.europa.eu/eli/reg/2024/1689/oj` | `2026-12-02` | Establishes Article 50 baseline transparency duties for direct AI interactions and synthetic public-interest content. |
| 7.13 | Water and Wastewater Sector Cybersecurity Hub | CISA | 2025–2026 | `https://www.cisa.gov/topics/critical-infrastructure-security-and-resilience/water-and-wastewater-cybersecurity` | `2026-12-02` | Authoritative federal guidance on protecting water utility OT/SCADA systems, PLCs, and HMIs from cyber exposure. |
| 7.14 | Cybersecurity for the Water Sector & Planning Resources | U.S. EPA | 2025–2026 | `https://www.epa.gov/cybersecurity/cybersecurity-water-sector` and `https://www.epa.gov/waterresilience/cybersecurity-planning` | `2026-12-02` | Documents AWIA / SDWA Section 1433 risk-assessment and incident-response expectations for water utilities. |
| 7.15 | Principles for the Secure Integration of AI in Operational Technology | CISA, NSA, FBI & International Partners | Dec 2025 | `https://www.cisa.gov/resources-tools/resources/principles-secure-integration-super-intelligence-operational-technology` (Announcement: `https://www.cisa.gov/news-events/news/cisa-australia-and-partners-author-joint-guide-securely-integrating-artificial-intelligence-operational-technology`) | `2026-12-02` | Explains why OT/SCADA environments require hard safety boundaries, segmentation, and manual-override readiness around AI. |
| 7.16 | Concept Note: AI RMF Profile on Trustworthy AI in Critical Infrastructure | NIST | Apr 2026 | `https://www.nist.gov/programs-projects/concept-note-ai-rmf-profile-trustworthy-ai-critical-infrastructure` | `2026-12-02` | Anchors critical-infrastructure AI risk boundaries in NIST's voluntary national standard. |

### Questions IT Security & Directors Will Ask — Module 7 Q&A Bank
1. **"Why shouldn't we just block all AI websites on our network until legal finishes a comprehensive policy?"**
   - *Plain-English Answer:* Network blocks only stop work laptops, not personal smartphones or home computers. IBM's Cost of a Data Breach research shows shadow AI is already involved in 1 in 5 breached organizations and adds $670,000 in average breach costs. The fastest way to reduce risk is to pair a simple 1-page Green/Yellow/Red data rule with one approved Lane 1 enterprise chat workspace so staff have a safe place to work immediately.
2. **"If we run a 30-day Shadow AI Amnesty, aren't we forgiving policy violations?"**
   - *Plain-English Answer:* Amnesty covers *good-faith disclosure of productivity tools*, not intentional theft or exposure of Red-tier regulated data (like SSNs, HIPAA, or SCADA files). Without a safe-harbor window, staff hide what they are doing and IT flies blind. A 30-day migration window surfaces real workflow bottlenecks and moves users into audited enterprise accounts cleanly.
3. **"Are our employees' AI chat prompts subject to public records / FOIA requests?"**
   - *Plain-English Answer:* In most U.S. jurisdictions, yes—if an employee uses AI to conduct public business, both the prompt and the output can be discoverable public records, even if typed on a personal account. Retention depends on the content and business function, not the tool. That is why enterprise accounts with proper retention settings (and clear rules against personal-account work use) protect the agency far better than unmanaged chat tools. *(Confirm exact retention rules with your Records Officer and Agency Counsel.)*
4. **"Can our water or operations staff use our approved enterprise AI chat to summarize SCADA manuals or plant logs?"**
   - *Plain-English Answer:* Generic vendor manuals that are publicly available online are Green-tier. Anything specific to your facility's OT/SCADA architecture, IP addresses, PLC configurations, operational telemetry, or emergency-response vulnerabilities is **Red Tier** under CISA/EPA guidance and must never be pasted into general chat tools or connected to cloud AI without formal CISO and OT engineering review.

---

## Module 8: `working-with-it-connectors` — Partnering With IT: Connectors, Integrations & Business Justifications

### Core Thesis
Business departments routinely hit a brick wall when asking IT to enable Copilot Studio, SharePoint/Teams connectors, Model Context Protocol (MCP) servers, or API access—not because IT hates innovation, but because business sponsors pitch vague wishes (*"Turn on AI for our files!"*) instead of scoped, least-privilege business cases. When managers and champions partner early with IT Security and their IT Business Relationship Manager (BRM) and arrive with the exact data scope, permission boundaries, human-in-the-loop checkpoints, and budget math, "no" turns into a fast, safe "yes, here is how we pilot it."

### Operational Framework (Stage 2 Pillar / Quadrant Inputs)

#### Why IT Says "Wait" — The 4 Core Technical Realities Translated to Plain English
1. **The Oversharing Amplifier (Microsoft 365 & SharePoint Reality):**
   - AI assistants like Microsoft 365 Copilot inherit existing user permissions. Decades of forgotten *"Everyone except external users"* folders or broken SharePoint links suddenly become instantly searchable and synthesizable in seconds.
   - Microsoft's governance stack tackles this in three steps: discover risk via **Microsoft Purview DSPM for AI** data risk assessments and SharePoint Data Access Governance (DAG) reports; contain high-risk sites using **Restricted Content Discovery (RCD)** (note: tenant-wide *Restricted SharePoint Search* [RSS] was blocked for new tenant enablement starting July 31, 2026 in favor of site-level RCD via SharePoint Advanced Management); and remediate long-term with **Purview sensitivity labels and DLP**.
2. **Excessive Agency & Indirect Prompt Injection (OWASP LLM06:2025 & Agentic Top 10 2026):**
   - Giving an AI connector broad permissions creates **Excessive Agency** (OWASP LLM06:2025) and **Tool Misuse / Privilege Abuse** (OWASP Agentic Top 10 2026).
   - Security researcher Johann Rehberger (*Embrace The Red*) has repeatedly demonstrated **indirect prompt injection**: malicious instructions hidden inside an ordinary document, email, or web page can hijack an agent's connected tools to silently exfiltrate data or send unauthorized messages—if the agent is allowed to act without a human checkpoint.
3. **MCP Servers Are Real Software, Not Magic Plugs (Linux Foundation AAIF / OWASP MCP Guidance):**
   - The **Model Context Protocol (MCP)**—now governed under the Linux Foundation's Agentic AI Foundation (AAIF)—standardizes how AI tools connect to databases and APIs (like a universal "App Keycard" adapter).
   - Official MCP security best practices and OWASP's *Practical Guide for Secure MCP Server Development* require treating community MCP servers like untrusted software: sandboxed runtime, strict OAuth 2.1 audience-bound tokens (no raw token passthrough), protection against the "Confused Deputy" proxy bug, and protection against "Tool Poisoning" / manifest rug-pulls.
4. **Power Platform & Copilot Studio Data Policies (DLP Guardrails):**
   - In Microsoft Copilot Studio, IT admins enforce Power Platform **Data Loss Prevention (DLP)** policies that separate **Business**, **Non-Business**, and **Blocked** connectors—preventing an agent from reading internal SharePoint files and pushing them out to an unapproved public connector or external webhook.

#### The Principle of Least Privilege for AI Connectors (4 Golden Rules for Business Sponsors)
1. **Read-Only First:** Always request read-only access for Phase 1 pilots. Prove value on summarization and search before ever asking for write, edit, delete, or send permissions.
2. **Single Site, Single Library, Single Folder:** Never ask for "all of SharePoint" or "our whole department drive." Point the connector to one freshly audited library containing only Green or approved Yellow documents.
3. **Human-in-the-Loop for Every External or State-Changing Action:** Any action that sends an email, updates a database record, files a ticket, or messages a resident must pause for an explicit human click to approve.
4. **Per-User Delegated Identity — Never Shared Admin Keys:** The connector must act strictly with the signed-in user's own permissions (OAuth 2.1 / Entra ID delegated auth), never a tenant-wide service account or hardcoded API key that bypasses access controls.

### Top 8 Risk & Security Questions IT and Senior Leadership ALWAYS Ask (and Exact Evidence to Bring)

| # | Question IT Security / Leadership Will Ask | Why They Ask It | Exact Evidence the Business Sponsor Should Bring |
|---|---|---|---|
| 1 | **"What exact data will this connector touch, and what is its classification tier?"** | Prevents accidental exposure of Red-tier PII, HIPAA, CJIS, legal, or OT/SCADA records. | A completed Green/Yellow/Red inventory naming the exact SharePoint site/library, database table, or folder—plus confirmation that it has been audited for stray Red files. |
| 2 | **"Who currently has access to that folder—is there legacy oversharing?"** | Copilot and connectors surface any file a user technically has read rights to, exposing forgotten broad links. | Confirmation that the business owner reviewed folder permissions, removed "Everyone" links, or requested a single clean pilot library (or site-level Restricted Content Discovery on sensitive sister sites). |
| 3 | **"Is this Read-Only, or can the AI write, delete, or send messages?"** | Mitigates OWASP LLM06 (Excessive Agency) and indirect prompt injection exfiltration. | Explicit statement: *"Phase 1 is 100% read-only."* If write/send is needed later, a workflow diagram showing mandatory human click-to-approve before execution. |
| 4 | **"How does authentication work—does it honor each user's own permissions?"** | Shared admin tokens bypass RBAC and break audit trails. | Confirmation that the tool uses SSO / Entra ID / OAuth 2.1 per-user delegated permissions (no shared service keys, no token passthrough). |
| 5 | **"Where does the data go, and does the vendor train on our prompts or files?"** | Protects confidentiality, IP, and public-sector contract compliance. | Vendor data-processing terms / enterprise contract citation (or GovAI Coalition 5-clause addendum check) confirming zero training on customer data and U.S./approved data residency. |
| 6 | **"How are interactions logged for security audits and public records?"** | Required for incident forensics and open-records / FOIA compliance. | Confirmation that prompts, tool calls, and responses flow into existing tenant audit logs (e.g., Microsoft Purview Activity Explorer / SIEM) with defined retention aligned to records policy. |
| 7 | **"What is the total cost—licenses, message credits, and IT support hours?"** | Hidden consumption costs (Copilot Studio messages, API tokens, SAM licenses) blow budgets fast. | A 1-page budget estimate: pilot user count, license/consumption cap, expected monthly volume, hard spending/rate-limit ceiling, and funding source. |
| 8 | **"What happens when it breaks or gets hijacked—who turns it off?"** | Orphaned bots and unmanaged MCP servers become permanent security debt. | Named Business Owner + IT Support Owner, a documented emergency off-switch (disable connector/unpublish agent), and a 90-day pilot review / sunset date. |

### Concrete Workplace Failure Modes
- **The "Connect Our Whole Shared Drive" Request:** A division asks IT to connect Copilot Studio to a 12-year-old department SharePoint site; during testing, an intern asks about staffing budgets and the bot surfaces a forgotten HR salary spreadsheet left in a subfolder with inherited read permissions.
- **The Unvetted Community MCP Server:** A power user installs a random open-source GitHub MCP server on a work laptop and pastes a personal access token with full read/write repo permissions, exposing internal code and credentials to a tool-poisoning attack.
- **The Unbounded Auto-Reply Bot:** A team hooks an AI workflow directly to a shared citizen inbox with auto-send enabled and no human approval; an adversarial email triggers indirect prompt injection, causing the bot to reply with false policy promises.

### Verified Citations — Module 8

| # | Source / Resource Title | Publisher / Organization | Date | Exact Live URL | `checkedOn` | Why This Citation Matters (1-Line) |
|---|---|---|---|---|---|---|
| 8.1 | Mitigate Microsoft 365 Copilot Oversharing (Blueprint) | Microsoft Learn | 2025–2026 | `https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-oversharing` | `2026-12-02` | Official three-pillar blueprint explaining how Copilot inherits M365 permissions and how to remediate oversharing safely. |
| 8.2 | Microsoft Purview Data Security & Compliance for AI (DSPM for AI) | Microsoft Learn | 2025–2026 | `https://learn.microsoft.com/en-us/purview/ai-microsoft-purview` | `2026-12-02` | Official documentation for Purview DSPM for AI assessments, sensitivity labels, DLP, and audit logging. |
| 8.3 | Restricted Content Discovery for SharePoint Sites | Microsoft Learn | 2026 | `https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery` | `2026-12-02` | Official site-level containment control (replacing retired tenant-wide Restricted SharePoint Search) to keep sensitive sites out of Copilot grounding. |
| 8.4 | Copilot Studio Security and Governance Overview | Microsoft Learn | 2025–2026 | `https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance` | `2026-12-02` | Authoritative architecture for governing Copilot Studio agents across Power Platform, Entra ID, and Purview. |
| 8.5 | Configure Data Policies for Agents in Copilot Studio | Microsoft Learn | 2025–2026 | `https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance-data-policies` | `2026-12-02` | Explains mandatory tenant DLP enforcement over agent connectors, knowledge sources, and channels. |
| 8.6 | Power Platform Data Loss Prevention (DLP) Policies Overview | Microsoft Learn | 2025–2026 | `https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention` | `2026-12-02` | Documents Business vs. Non-Business vs. Blocked connector grouping used by IT admins to stop data mixing. |
| 8.7 | OWASP Top 10 for Agentic Applications (2026) | OWASP GenAI Security Project | Dec 2025 (for 2026) | `https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/` | `2026-12-02` | Peer-reviewed ASI01–ASI10 taxonomy covering Agent Goal Hijack, Tool Misuse, Identity/Privilege Abuse, and Memory Poisoning. |
| 8.8 | OWASP Top 10 for LLM Applications & LLM06:2025 Excessive Agency | OWASP GenAI Security Project | 2025 | `https://genai.owasp.org/llm-top-10/` and `https://genai.owasp.org/llmrisk/llm062025-excessive-agency/` | `2026-12-02` | Defines Prompt Injection and Excessive Agency and mandates least-privilege scoping and human-in-the-loop checkpoints. |
| 8.9 | A Practical Guide for Secure MCP Server Development | OWASP GenAI Security Project | Early 2026 | `https://genai.owasp.org/resource/a-practical-guide-for-secure-mcp-server-development` | `2026-12-02` | Practical security checklist for MCP servers: sandboxing, OAuth delegation, signed tool manifests, and stopping tool poisoning. |
| 8.10 | MCP Architecture & Security Best Practices | Model Context Protocol / Linux Foundation AAIF | 2025–2026 | `https://modelcontextprotocol.io/docs/concepts/architecture`, `https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices`, and `https://aaif.io/projects/model-context-protocol` | `2026-12-02` | Official open-standard rules for OAuth 2.1 audience binding, forbidding token passthrough, and mitigating Confused Deputy proxy attacks. |
| 8.11 | Code Execution with MCP: Building More Efficient Agents | Anthropic Engineering | 2025–2026 | `https://www.anthropic.com/research/code-execution-with-mcp` | `2026-12-02` | Explains how scoped tool loading and deterministic data routing reduce token bloat and keep PII out of model context. |
| 8.12 | Your Agent Works for Me Now (2026 Talk) & Prompt Injection Archive | Johann Rehberger (Embrace The Red) | 2026 | `https://www.youtube.com/watch?v=zVUm23P7ZNg` and `https://embracethered.com/blog/tags/prompt-injection/` | `2026-12-02` | Real-world demonstrations of indirect prompt injection and approval bypasses that prove why least privilege and HITL matter. |

### Questions IT Security & Directors Will Ask — Module 8 Q&A Bank
1. **"We already pay for Microsoft 365—why can't IT just flip on Copilot and Copilot Studio connectors for our whole division this week?"**
   - *Plain-English Answer:* Flipping the switch before cleaning up SharePoint permissions turns AI into an instant searchlight over every old file someone accidentally shared with "Everyone." IT needs a clean, bounded pilot site (or Restricted Content Discovery on sensitive folders) and Power Platform DLP connector rules in place first so the rollout does not create an internal data leak on day one.
2. **"What is an MCP server in plain English, and why does IT treat it differently from a normal browser bookmark?"**
   - *Plain-English Answer:* Think of an MCP server as a standardized "App Keycard" adapter that lets an AI actually read your databases or press buttons in your work apps. Because it carries real credentials and injects tool instructions directly into the AI's context, an unvetted MCP server carries the same risk as installing unknown software with access to your accounts. IT only allows reviewed, sandboxed MCP servers with scoped OAuth permissions.
3. **"Can we give our pilot bot write access to update our CRM or send emails so we measure full time savings?"**
   - *Plain-English Answer:* Not in Phase 1. Under OWASP's Excessive Agency and Agentic security standards, write and send actions multiply the blast radius of hallucinations and indirect prompt injection. Start read-only (or draft-only, where the AI prepares a draft email/record and a human clicks Send/Save). Once known-answer accuracy and audit logs are proven, IT can evaluate narrow, human-approved write actions.
4. **"How do we get IT's attention when they have a 6-month backlog?"**
   - *Plain-English Answer:* Bring a completed 1-Page Business Justification (Template G) to your IT BRM that answers all 8 security, data, cost, and ownership questions up front. IT backlogs are often clogged by half-baked requests that require weeks of back-and-forth discovery; a pre-scoped, read-only, single-library pilot with a named business owner moves to the front of the line.

---

## Module 9: `pilot-to-production-gate` — Governing Agentic Platforms & The Pilot-to-Production Gate

### Core Thesis
*(Strictly a leadership & governance lens on agentic platforms—NOT a hands-on personal agent-building tutorial.)* A personal AI experiment affects one person's draft; the moment a team proposes turning a prompt workflow, Copilot Studio bot, or vendor agent into a **shared team, department, or resident-facing tool**, the risk profile changes completely. Leaders need a clear, lightweight **Pilot-to-Production Graduation Gate** mapped to **NIST AI RMF (Govern, Map, Measure, Manage)**—matching governance rigor to agent autonomy so low-risk helpers move fast while high-impact agents never launch without human ownership, known-answer testing, accessibility review, and an emergency kill switch.

### Operational Framework (Stage 2 Pillar / Quadrant Inputs)

#### What Changes When a Personal Experiment Becomes a Shared Tool?
1. **Blast Radius Multiplies:** One person's occasional hallucination becomes a department-wide standard answer or a resident-facing misinformation event.
2. **Accountability Blurs ("Orphan Bot" Risk):** When the enthusiastic staffer who built a bot changes jobs, nobody knows what data it reads, whether its policies are stale, or who fixes it when an underlying model updates.
3. **Compliance & Accessibility Apply Automatically:** Public-facing or shared internal tools trigger ADA Title II WCAG 2.1 Level AA accessibility obligations, open-records logging, and (where applicable) statutory AI disclosure rules.
4. **Autonomy Shifts From "Saying" to "Doing":** As CSA and IMDA emphasize, agentic governance moves from policing *what a model says* to bounding *what an autonomous system does*—requiring unique agent identities, action bounds, tamper-proof audit trails, and circuit-breaker kill switches.

#### Matching Oversight Rigor to Agent Autonomy (CSA Adoption Tiers + IMDA Action Bounds)
Translate CSA's 9-tier Adoption Tier scale (AT0–AT8) and IMDA's four-pillar framework into **three plain-English executive tiers**:
- **Tier 1: Read-Only Information Assistant (Low Autonomy):** Searches a curated Green/Yellow library and drafts answers for internal staff to verify. *Gate:* Lightweight 6-Question Pre-Flight + named owner + 20-question accuracy check.
- **Tier 2: Draft-and-Approve Workflow Agent (Bounded Autonomy):** Multi-step tool use across internal systems (e.g., summarizes an application, drafts a response, stages a ticket), with **mandatory human approval before any write/send**. *Gate:* Full 6-Item Pilot-to-Production Gate + DLP review + quarterly error audit.
- **Tier 3: High-Impact / Resident-Facing / Autonomous Action Agent (High Risk):** Interacts directly with residents/customers, touches sensitive decisions (benefits, permitting, HR, finance), or executes state-changing API calls. *Gate:* Full 6-Item Gate + Legal/Privacy Impact Assessment + ADA accessibility audit + formal CISO sign-off + automated circuit-breaker/budget cap + continuous post-deployment monitoring.

#### The 6-Item Pilot-to-Production Graduation Gate Mapped to NIST AI RMF

| Gate Item | Plain-English Requirement | NIST AI RMF Function | Pass Criteria (Before Launch) |
|---|---|---|---|
| **1. Named Business Owner** | One accountable manager/director (not a committee or contractor) who owns output quality, policy updates, and business risk. | **GOVERN** (Accountability & Decision Rights) | Named individual + backup recorded in the agency AI/Agent Registry (IMDA / CSA requirement). |
| **2. Named IT Support Owner** | One IT / platform owner responsible for connector health, model updates, license/token caps, and security patching. | **GOVERN / MANAGE** (Operational Stewardship) | Named IT owner + documented SLA and environment placement (dev/test/prod separation). |
| **3. Known-Answer Accuracy Test (Evaluation)** | A plain-English test set of real workplace questions with verified correct answers (including tricky edge cases and "out-of-scope" prompts). | **MEASURE** (Testing & Error Analysis) | Tested on at least 20–30 realistic cases (incl. 5 "should refuse / escalate" cases) with documented accuracy threshold met and zero critical policy errors (aligned with Husain & Shankar error-analysis methodology). |
| **4. Least-Privilege Access & Data Tier Verification** | Technical verification that the agent can ONLY read approved Green/Yellow sources, respects per-user permissions, and enforces HITL on writes. | **MAP / MANAGE** (Risk Scoping & Controls) | IT Security sign-off on data tier, DLP policy, scoped connector/MCP auth, and audit logging. |
| **5. ADA / Accessibility & Disclosure Review** | Confirmation that any shared UI, chatbot, or generated document workflow meets WCAG 2.1 Level AA accessibility and clear AI-disclosure norms. | **MAP / GOVERN** (Legal, Equity & End-User Trust) | Accessibility check passed (keyboard nav, screen-reader labels, plain-language alt path to a human) + visible resident/user AI disclosure banner where applicable. *(Note: DOJ ADA Title II deadlines extended Apr 20, 2026 to Apr 26, 2027 [50k+ pop] and Apr 26, 2028 [<50k / special districts].)* |
| **6. Rollback / Kill Switch & Annual Decommission Check** | A tested 1-click emergency off-switch, manual fallback workflow, incident contact tree, and mandatory 12-month renewal/sunset date. | **MANAGE** (Incident Response & Lifecycle) | Verified "unpublish / revoke key" test completed in under 15 minutes; manual fallback documented; calendar sunset date set (auto-retire if unrenewed). |

#### Paired With the 6-Question Pre-Flight Intake (Before Starting a Pilot)
Before investing staff hours in a new shared pilot, sponsors answer 6 plain-English questions (detailed in Template H):
1. *What concrete workplace bottleneck are we solving, and how will we measure success?*
2. *Which Governance Lane (1, 2, or 3) and Autonomy Tier (1, 2, or 3) does this belong to?*
3. *What is the highest Data Tier (Green, Yellow, or Red) it will touch?*
4. *What happens if the AI gives a wrong answer—who catches it, and is the action reversible?*
5. *Who are the named Business Owner and IT Partner?*
6. *What is our 30-to-90-day pilot exit criteria (graduate, revise, or retire)?*

### Concrete Workplace Failure Modes
- **The 95% Pilot Graveyard (MIT Project NANDA Pattern):** A department launches a shiny demo chatbot built by a vendor without integrating it into daily workflows or assigning an ongoing owner; after 60 days, staff stop using it while licensing fees keep renewing.
- **The Silent Model Drift Breakage:** An underlying cloud model updates its behavior or an agency updates its fee schedule, and an unmonitored shared bot keeps quoting last year's rates to residents for three months because nobody ran a recurring known-answer test.
- **The Inaccessible Resident Chatbot:** A city deploys a third-party AI web chat widget without testing screen-reader navigation or providing an obvious human fallback, triggering an ADA Title II accessibility complaint.
- **The Missing Kill Switch:** A multi-step agent enters a recursive loop sending repeated automated notifications or racking up thousands of dollars in API consumption charges over a weekend because no rate limit, budget cap, or off-switch owner was assigned.

### Verified Citations — Module 9

| # | Source / Resource Title | Publisher / Organization | Date | Exact Live URL | `checkedOn` | Why This Citation Matters (1-Line) |
|---|---|---|---|---|---|---|
| 9.1 | AI Risk Management Framework (AI RMF 1.0) | NIST | Jan 2023 (active hub 2026) | `https://www.nist.gov/itl/ai-risk-management-framework` | `2026-12-02` | Foundational U.S. voluntary standard (Govern, Map, Measure, Manage) anchoring our 6-item Graduation Gate. |
| 9.2 | AI RMF: Generative Artificial Intelligence Profile (NIST AI 600-1) | NIST | Jul 2024 | `https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence` | `2026-12-02` | Translates NIST AI RMF into concrete risk actions for confabulation, data privacy, and human-AI configuration. |
| 9.3 | OWASP's Agentic AI Maturity Model: A CISO Guide | Cloud Security Alliance (CSA) | 2026 | `https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/` | `2026-12-02` | Maps agent autonomy tiers (AT0–AT8) to governance maturity (0–4), shadow agent registries, budget limits, and kill switches. |
| 9.4 | CSA Agentic NIST AI RMF Profile v1 | Cloud Security Alliance (CSA) | 2026 | `https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/` | `2026-12-02` | Bridges NIST AI RMF functions directly to multi-step autonomous agent controls. |
| 9.5 | Model AI Governance Framework for Agentic AI (MGF for Agentic AI) | Singapore IMDA | Jan 2026 (v1.5 2026) | `https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf` | `2026-12-02` | Global benchmark setting 4 pillars: upfront risk bounds, human accountability, unique agent IDs/deny-by-default fail-safes, and end-user transparency. |
| 9.6 | Six AI Governance Priorities for 2026 | Partnership on AI (PAI) | 2026 | `https://partnershiponai.org/resource/six-ai-governance-priorities/` | `2026-12-02` | Cross-sector roadmap recommending agent attribution IDs, regulatory sandboxes, post-deployment monitoring, and circuit-breaker rollbacks. |
| 9.7 | Agent Governance Configuration: Governing Autonomous AI Agents at the Harness | Credo AI (Navrina Singh) | 2025–2026 | `https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness` | `2026-12-02` | Explains binding delegated agent permissions to named business owners and enforcing policy at the execution layer. |
| 9.8 | The GenAI Divide: State of AI in Business 2025 | MIT Project NANDA | Jul 2025 | `https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf` | `2026-12-02` | Documents why 95% of isolated pilots stall without workflow integration and operational ownership. |
| 9.9 | Scaling Enterprise AI Maturity & Decision Rights for AI | MIT CISR (Woerner, Weill & Sebastian) | Mar & Jun 2026 | `https://cisr.mit.edu/publication/2026_0326_ScalingEnterpriseAIMaturity_Woerner` and `https://cisr.mit.edu/publication/2026_0618_TalkingPoints_AIDecisionRights_SebastianWeill` | `2026-12-02` | Empirical framework linking explicit human-vs-AI decision rights to scaled performance across 700+ organizations. |
| 9.10 | Frequently Asked Questions (And Answers) About AI Evals | Parlance Labs (Hamel Husain & Shreya Shankar) | 2025–2026 | `https://hamel.dev/blog/posts/evals-faq/` | `2026-12-02` | Ground-truth practitioner guide for replacing vague "vibe checks" with domain-specific known-answer testing and error analysis. |
| 9.11 | Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps (ADA Title II) | U.S. Department of Justice (ADA.gov) | Apr 2024 (deadlines updated Apr 20, 2026) | `https://www.ada.gov/resources/2024-03-08-web-rule/` | `2026-12-02` | Establishes WCAG 2.1 Level AA compliance requirement for state/local government web and mobile digital tools, including public-facing AI interfaces. |
| 9.12 | AI Playbook for State and Local Governments — 7-Step Roadmap | Hoover Institution Veteran Fellowship (Jansen Weaver) | 2026 | `https://governmentaiplaybook.org/#roadmap` | `2026-12-02` | Shows gated public-sector rollout sequence anchored on human judgment by design and override logging. |

### Questions IT Security & Directors Will Ask — Module 9 Q&A Bank
1. **"Doesn't a 6-item Graduation Gate slow down innovation and turn everything into bureaucracy?"**
   - *Plain-English Answer:* It speeds up safe launches by telling teams the exact rules on day one instead of surprising them with a security block two days before launch. Personal Lane 1 experiments skip the gate entirely; the gate only triggers when a tool is shared with a team, touches connected enterprise data, or faces residents—and a well-scoped Tier 1 pilot can clear all 6 items in a single 45-minute review.
2. **"Why do we need BOTH a Named Business Owner and a Named IT Support Owner?"**
   - *Plain-English Answer:* IT cannot tell whether a policy answer about permitting or HR leave is factually right, and a department manager cannot rotate OAuth tokens, monitor API quotas, or apply DLP patches. Splitting ownership prevents "orphan bots" and matches MIT CISR's finding that explicit decision rights separate scaled value from stalled pilots.
3. **"How do non-technical managers run a 'Known-Answer Accuracy Test' without hiring data scientists?"**
   - *Plain-English Answer:* Pull 20 to 30 real questions your team answered last month (plus 5 trick or out-of-scope questions where the AI *should* say "I don't know, ask a human"). Run them through the pilot tool and score each answer Pass/Fail against your verified ground truth. If it misses critical policy facts or invents rules, fix the source documents or instructions before any team member relies on it.
4. **"Why is an Annual Decommission Check required if the tool works fine?"**
   - *Plain-English Answer:* Source policies change, models update quietly, staff turn over, and unused connectors remain open attack surfaces. CSA and IMDA recommend maintaining a live agent registry with periodic re-certification: once a year, the Business Owner spends 15 minutes confirming the tool is still used, accurate, and needed—otherwise IT archives it cleanly.

---

## Template Field Blueprints (For Stage 2 Markdown Templates & `SKILL.md` Drafting Checklists)

### Template G: 1-Page Business Justification & IT Feature/Connector Request
*Intended Artifact Path (Stage 2):* `public/templates/it-connector-business-justification.md` (+ matching `agentskills.io` interactive drafting skill)
*Purpose:* Equips a non-technical manager or AI champion to walk into an IT BRM or IT Security intake meeting with a crisp, least-privilege request that answers all 8 IT/leadership questions on one page.

#### Blueprint Sections & Exact Fields
1. **Header & Request Summary**
   - Request Title | Requesting Department / Division | Date | Target Pilot Window (e.g., 60 or 90 days)
   - Named Business Sponsor (Manager/Director) | Day-to-Day Business Champion | Assigned IT BRM / Contact
   - Governance Lane: `[ ] Lane 2: Embedded Vendor AI Toggle` | `[ ] Lane 3: Enterprise Connector / Copilot Studio / MCP / API`
   - Autonomy Tier: `[ ] Tier 1: Read-Only Assistant` | `[ ] Tier 2: Draft-and-Approve Workflow` | `[ ] Tier 3: High-Impact / Resident-Facing (requires Legal + CISO)`
2. **The Workplace Problem & Measurable Value (3–4 lines max)**
   - Current bottleneck (what takes too long or creates errors today)
   - Affected staff group & pilot headcount (e.g., *8 program analysts in Permitting*)
   - Baseline vs. target metric (realistic heuristic: e.g., *cut routine FAQ lookup from 15 min to 3 min; save ~2–4 hrs/week per pilot user; zero auto-sent resident replies*)
   - Human-enablement note (explicitly states what higher-value work staff reinvest time into—never headcount replacement)
3. **Exact Data Scope & Classification (Answers IT Q1 & Q2)**
   - Highest Data Tier touched: `[ ] Green (Public)` | `[ ] Yellow (Internal Non-Sensitive)` | `[ ] Red (STOP — requires Legal/CISO exception)`
   - Exact source location(s): *Single SharePoint URL / Document Library / Table name* (no "entire tenant" requests)
   - Oversharing hygiene confirmation: `[ ] Owner audited folder permissions` | `[ ] Removed "Everyone" links` | `[ ] Confirmed zero Red-tier PII/HIPAA/CJIS/OT-SCADA files inside target library`
4. **Technical & Permission Boundaries — Least Privilege (Answers IT Q3, Q4, Q5)**
   - Requested platform / connector / MCP server name & vendor
   - Permission mode: `[ ] Phase 1 Read-Only (Recommended)` | `[ ] Draft-Only` | `[ ] Write/Send (attach HITL approval flow)`
   - Identity model: `[ ] Per-user SSO / Entra ID / OAuth 2.1 delegated permissions` (explicitly confirms *no shared admin keys, no token passthrough*)
   - Vendor data terms: `[ ] Existing enterprise contract with no-training guarantee` | `[ ] Needs Procurement/Legal addendum check`
5. **Auditability, Records & Budget Ceiling (Answers IT Q6 & Q7)**
   - Logging & open-records plan: *Confirm prompts/tool calls log to tenant audit trail (e.g., Purview / SIEM) aligned with agency retention schedule*
   - Cost & consumption estimate (realistic placeholder fields):
     - Existing license coverage vs. incremental licenses (`$___ / user / mo x ___ users`)
     - Estimated monthly usage / message credits / API cap (`Hard ceiling: $___ / mo`)
     - Funding source / cost center (`________________`)
6. **Exit Criteria & Emergency Off-Switch (Answers IT Q8)**
   - 60/90-day success criteria to graduate to Template H (Production Gate)
   - Named rollback / off-switch contact (`Business Owner + IT Admin`)
   - Sign-off lines: Business Sponsor | IT BRM | IT Security Reviewer | Records/Legal (if resident-facing or Yellow/Red edge case)

---

### Template H: Pilot-to-Production Gate, 6-Question Pre-Flight Intake & Incident Response Card
*Intended Artifact Path (Stage 2):* `public/templates/pilot-to-production-gate.md` (+ matching `agentskills.io` interactive review skill)
*Purpose:* Three-part operational packet taking a shared AI workflow or agent safely from idea (Pre-Flight) through production graduation (6-Item Gate) to day-2 safety (1-Page Incident & Kill-Switch Card).

#### Part 1: 6-Question Pre-Flight Intake (Complete Before Pilot Kickoff)
1. **Problem & Outcome:** What specific workflow problem are we solving, and what measurable indicator proves it helped?
2. **Lane & Autonomy Tier:** Lane 2 or 3? Tier 1 (Read-Only), Tier 2 (Draft-and-Approve), or Tier 3 (High-Impact / Resident-Facing)?
3. **Data Tier Ceiling:** What is the highest data classification (Green / Yellow / Red) involved, and how is it isolated?
4. **Failure Impact & Reversibility:** If the AI makes a mistake, what is the worst realistic consequence, who catches it before harm occurs, and can the action be reversed?
5. **Dual Ownership:** Who is the single named Business Owner, and who is the named IT Support Owner?
6. **Pilot Timebox & Exit Rule:** Start date, 60/90-day review date, and exact pass/fail criteria to graduate, iterate, or shut down.

#### Part 2: 6-Item Pilot-to-Production Graduation Gate (NIST AI RMF Mapped)
Checklist table with columns: `Gate Item` | `NIST AI RMF` | `Concrete Evidence Attached` | `Status (Pass / Fix / N/A)` | `Reviewer Initials`
1. **Named Business Owner & Backup** (*GOVERN*): Logged in AI/Agent Registry; commits to quarterly quality checks and annual renewal.
2. **Named IT Support Owner & Environment Controls** (*GOVERN / MANAGE*): Production environment isolated from dev; DLP policies and monthly budget/rate caps enforced.
3. **Known-Answer Accuracy Evaluation** (*MEASURE*):
   - Test set size: `___` real cases (recommended minimum: **20–30** core cases + **5** "should refuse / escalate" edge cases)
   - Pass rate achieved: `___%` against target threshold (e.g., `>= 90%` factual accuracy; `100%` pass on safety/refusal cases; `0` critical policy hallucinations)
   - Date tested & model/version recorded
4. **Least-Privilege Access & Data Tier Verification** (*MAP / MANAGE*): Scoped library/API confirmed; per-user delegated auth verified; HITL click-to-approve tested for any write/send step; audit logging active.
5. **ADA / Accessibility & Disclosure Review** (*MAP / GOVERN*):
   - WCAG 2.1 Level AA check completed for user/resident interface and output templates
   - Plain-English human escalation path ("Talk to a person") clearly visible
   - AI interaction disclosure text reviewed by Legal/Comms (where resident-facing or required by policy/law)
6. **Rollback / Kill Switch & Annual Decommission Check** (*MANAGE*):
   - Emergency disable / revoke procedure tested live (target: `< 15 minutes` to shut off)
   - Manual fallback workflow documented so operations continue smoothly if AI is offline
   - **Mandatory Annual Review / Auto-Sunset Date:** `YYYY-MM-DD` (12 months from go-live)

#### Part 3: 1-Page Incident Response & Circuit-Breaker Kill-Switch Card (Pin for Ops & Help Desk)
- **System Identity:** Tool/Agent Name | Registry ID | Production URL / Environment | Autonomy Tier | Date Live
- **Trigger Conditions (When to Pull the Plug Immediately):**
  - Unauthorized data surfaced or oversharing suspected (PII / Red-tier exposure)
  - Hallucinated policy/legal/safety guidance reaching staff or residents
  - Suspected prompt injection, unexpected tool calls, or runaway message/token spend
  - Accessibility failure or resident complaint requiring immediate takedown
- **Step 1 — Contain (0–15 Minutes):** Exact click-path / admin command to unpublish agent, disable connector/MCP server, or revoke OAuth app registration + named Primary & Backup IT Switch-Pullers (phone/Teams/email).
- **Step 2 — Fallback (15–30 Minutes):** Plain-English fallback procedure for staff/residents (e.g., switch web widget to static FAQ + phone/email contact) + pre-written 2-sentence status notice.
- **Step 3 — Preserve & Notify (Within 1–4 Hours):** Preserve audit logs, prompts, and outputs (do **not** delete logs—needed for security forensics and public-records/legal review); notify Business Owner, IT Security/CISO, Privacy/Records Officer, and Legal Counsel per agency incident policy.
- **Step 4 — Root Cause & Re-Approval (Before Restart):** Document what failed, update the Known-Answer Test Set with the failure case, fix the underlying permission/instruction/data gap, and obtain written Business Owner + IT Security sign-off before re-enabling.

---

## Guardrails & "Do Not Claim" List (Mandatory Legal, IT & Editorial Boundaries)

Stage 2 authors and reviewers MUST obey these guardrails:

1. **No Blanket Legal Advice on State or International AI Statutes:**
   - **Texas TRAIGA (HB 149):** Effective Jan 1, 2026, with specific public-sector and healthcare disclosure duties and exclusive Texas AG enforcement. **Do NOT claim** a single generic banner satisfies TRAIGA for every agency or healthcare context—always include: *"Confirm exact statutory applicability and required disclosure wording with your agency legal counsel."*
   - **Colorado AI Act:** **Do NOT cite SB 24-205 as taking effect in 2026.** It was repealed on May 14, 2026 via SB 26-189 and replaced by a narrower consumer ADMT framework effective Jan 1, 2027. Use this only as an example of why agencies must verify current state rules with counsel.
   - **EU AI Act Article 50:** Effective Aug 2, 2026 for covered EU deployments. **Do NOT claim** U.S. local governments are legally bound by the EU AI Act; cite it strictly as an international transparency benchmark.
2. **No Jurisdiction-Blind Open-Records / FOIA Rules:**
   - Public-records statutes, exemptions, transitory-record rules, and retention schedules vary sharply by state and local charter. **Do NOT claim** a universal retention period (e.g., "keep all AI chats for 3 years"). State the general principle (*prompts and outputs used for public business are commonly discoverable and governed by content/function*) and direct readers to **verify with their Records Officer and Agency Counsel**.
3. **No Outdated Accessibility Deadlines or "AI Fixes ADA" Claims:**
   - Cite the DOJ ADA Title II WCAG 2.1 Level AA rule accurately, including the **April 20, 2026 Interim Final Rule** extending compliance deadlines to **April 26, 2027** (populations 50,000+) and **April 26, 2028** (under 50,000 and special districts). **Do NOT claim** AI accessibility overlays or automated AI checks guarantee ADA compliance; manual testing and human oversight remain required.
4. **No Over-Claiming on Critical Infrastructure / Utility Compliance:**
   - **Do NOT claim** that following a Green/Yellow/Red data chart alone fulfills EPA AWIA / SDWA Section 1433 Risk & Resilience Assessment requirements. Always frame OT/SCADA restrictions as a strict boundary requiring CISO, OT engineering, and regulatory review.
5. **No Outdated Microsoft Feature Guidance or Fabricated Pricing:**
   - **Do NOT recommend enabling tenant-wide Restricted SharePoint Search (RSS) for new deployments**—Microsoft blocked new tenant enablement on July 31, 2026 and transitioned to site-level **Restricted Content Discovery (RCD)** plus **Microsoft Purview DSPM for AI**.
   - **Do NOT invent exact per-seat Microsoft, OpenAI, Anthropic, or vendor SKU dollar amounts** in templates or modules; use blank fillable fields (`$___ / user / mo`) and remind sponsors to confirm current contract/cooperative pricing with Procurement and IT.
6. **No "100% Secure" or Headcount-Replacement Framing:**
   - **Do NOT claim** any guardrail, DLP policy, or MCP sandbox makes an agent "100% immune" to prompt injection or hallucination—emphasize layered defense (*least privilege + human-in-the-loop + kill switch*).
   - **Do NOT frame** IT business justifications or production scaling around reducing headcount or silently speeding up staff quotas; frame around removing administrative friction, improving resident/customer service quality, and protecting staff judgment.
