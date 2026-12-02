# Stage 1 Research Brief — Lead & Govern AI, Pillar 2: Accountability, Costs & Procuring Tools

- **Prepared for:** Stage 2 Curriculum Writer & Template Agent (`Getting Started with AI at Work`)
- **Pillar Scope:** Module 4 (`accountability-and-mistakes`), Module 5 (`costs-licenses-and-tokens`), Module 6 (`procurement-and-embedded-ai`) + Templates D, E, and F
- **Verification Date (`checkedOn`):** `2026-12-02`
- **Source Policy:** Every URL, date, legal precedent, and pricing figure below was verified via live web search or the vetted workspace reference directory (`docs/reference/agentic-ai-enablement-directory/AgenticAIEnablementDirectory.md`) on `2026-12-02`. No URLs, statistics, or regulatory deadlines are guessed.

---

## Pillar 2 Executive Summary & Audience Framing

Leaders, finance officers, procurement staff, and everyday managers do not stall on AI because they lack enthusiasm; they stall on three concrete operational questions:
1. **Accountability:** *"If AI hallucinates, leaks data, or ships an inaccessible document to a resident or client, who is on the hook—and what do we do?"* (Module 4)
2. **Budget & Economics:** *"Why are we paying $30/seat for people who open AI twice a month, and why did one team's automated agent burn through a quarter's budget in two weeks?"* (Module 5)
3. **Procurement & Hidden Vendor AI:** *"We haven't even bought an AI tool yet—wait, why did our existing CRM/ERP/HR platform just turn an AI assistant on for every employee?"* (Module 6)

**Framing Note for Stage 2 Authoring:** Keep all guidance calm, plain-English, and human-centered. Frame governance as **protecting staff and public/customer trust**, never as punishing experimentation or chasing headcount reduction. Translate technical jargon inline (e.g., *Tokens = word-pieces metered like utility minutes*, *Sub-processor = behind-the-scenes subcontractor*, *HITL = Human Sign-Off Checkpoint*).

---

## Module 4: `accountability-and-mistakes` — Accountability, Quality & "What If AI Makes a Mistake?"

### Core Thesis
The #1 anxiety among everyday staff and cautious managers is organizational liability and reputational risk: *"What happens if we use AI and it makes a mistake, or does something we did not intend?"* Courts, tribunals, and public-sector audits have already answered the legal question: **there is no "robot shield."** The organization and the human reviewer who signs off remain responsible for every published claim, decision, and file. The operational solution is not banning AI; it is establishing clear **human sign-off tiers**, mandatory **accuracy and accessibility checks**, and a calm, **blameless 4-step mistake response protocol** that catches errors fast and turns them into stronger team checklists.

### Verified Research & Citations (`checkedOn: 2026-12-02`)

| Source / Title | Publisher / Author | Date | Verified Live URL | Why This Citation Matters |
| :--- | :--- | :--- | :--- | :--- |
| **NIST AI Risk Management Framework (AI RMF 1.0, NIST AI 100-1)** | National Institute of Standards and Technology (NIST) | Jan 2023 | https://www.nist.gov/itl/ai-risk-management-framework (PDF DOI: https://doi.org/10.6028/NIST.AI.100-1) | Establishes the U.S. baseline four-function cycle (Govern, Map, Measure, Manage), grounding human oversight, stop authorities, and incident response in the Measure and Manage functions. |
| **NIST Generative AI Profile (NIST AI 600-1)** | NIST | Jul 2024 | https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence (DOI: https://doi.org/10.6028/NIST.AI.600-1) | Extends AI RMF specifically to generative AI risks including confabulation (hallucination), content provenance, human-AI interaction boundaries, and incident recovery. |
| **NIST AI RMF Playbook** | NIST Trustworthy & Responsible AI Resource Center | Ongoing (2023–2026) | https://airc.nist.gov/playbook | Translates Measure and Manage categories into plain-action checklists, including pre-planned incident response, deactivation pathways, and post-mortem feedback loops. |
| **GovAI Coalition Templates & AI Incident Response Plan** | City of San José & GovAI Coalition | 2024–2026 | https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources | Supplies agency-tested open-source AI Incident Response Plan templates, severity triage criteria, escalation paths, and rollback/sunset procedures. |
| **San José AI Governance Handbook** | City of San José (via Digital Government Hub) | 2025 | https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/ | Demonstrates how a real municipality connects human review, public registries, and incident management into day-to-day operations. |
| **AI Playbook for State and Local Governments (Human-in-the-Loop Override Log)** | Jansen Weaver / Hoover Institution Veteran Fellowship | 2025–2026 | https://governmentaiplaybook.org/ | Synthesizes 194 real state and local AI deployments and provides a plug-and-play Human-in-the-Loop Override Log to document human review and exceptions. |
| **Decision Rights for AI** | MIT Center for Information Systems Research (MIT CISR) | Jun 2026 | https://cisr.mit.edu/publication/2026_0618_TalkingPoints_AIDecisionRights_SebastianWeill | Clarifies how leadership allocates explicit decision rights between humans and AI systems so accountability never blurs in a workflow. |
| **Six AI Governance Priorities for 2026** | Partnership on AI (PAI) | 2026 | https://partnershiponai.org/resource/six-ai-governance-priorities/ | Recommends practical operational controls for agents, including attribution IDs, post-deployment monitoring, and circuit-breaker rollbacks. |
| **2026 Work Trend Index Annual Report** | Microsoft WorkLab | Sep 2026 | https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization | Finds that psychological safety around experimentation corresponds to 1.4x higher agentic AI use and manager modeling lifts critical thinking about AI outputs by 22 points—proving blameless culture improves quality and safety. |
| ***Moffatt v. Air Canada*, 2024 BCCRT 149** | British Columbia Civil Resolution Tribunal (CanLII) | Feb 2024 | https://www.canlii.org/en/bc/bccrt/doc/2024/2024bccrt149/2024bccrt149.html | Landmark ruling rejecting the claim that a chatbot is a separate legal entity; established that organizations are fully liable for negligent misrepresentation by their AI tools. |
| **NYC's AI Chatbot Tells Businesses to Break the Law** | The Markup | Mar 29, 2024 | https://themarkup.org/artificial-intelligence/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law | Real-world municipal cautionary case: NYC's MyCity business chatbot dispensed illegal labor and housing advice despite beta/pilot disclaimers, showing disclaimers do not substitute for verification and guardrails. |
| ***Mata v. Avianca, Inc.*, No. 22-cv-1461 (SDNY)** | U.S. District Court, Southern District of New York (CourtListener) | Jun 2023 | https://www.courtlistener.com/docket/63107798/mata-v-avianca-inc/ | Federal Rule 11 sanctions imposed after attorneys filed fabricated ChatGPT case citations—cementing the non-delegable human duty to verify sources before signing off. |
| **DOJ ADA Title II Web & Mobile App Accessibility Final Rule Fact Sheet** | U.S. Department of Justice (ADA.gov) | Apr 2024 | https://www.ada.gov/resources/2024-03-08-web-rule/ (First Steps Guide: https://www.ada.gov/resources/web-rule-first-steps/) | Establishes WCAG 2.1 Level AA as the legally binding technical standard for state and local government websites, mobile apps, and public digital documents (including PDFs and flyers). |
| **DOJ Interim Final Rule Extending ADA Title II Compliance Dates (91 FR 20902)** | U.S. Department of Justice (Federal Register) | Apr 20, 2026 | https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web | Critical 2026 legal update: extends original April 2026 / April 2027 compliance dates by one year to **April 26, 2027** (entities >= 50,000 pop.) and **April 26, 2028** (entities < 50,000 pop. and special districts). |
| **Web Content Accessibility Guidelines (WCAG) 2.1** | W3C | 2018 (Current Standard for ADA Title II) | https://www.w3.org/TR/WCAG21/ | Official technical specification for Level AA accessibility (alt text, heading hierarchy, color contrast >= 4.5:1 for normal text, keyboard navigation, readable labels). |
| **Create Accessible PDFs (Section 508 Guide)** | U.S. General Services Administration (Section508.gov) | Ongoing | https://www.section508.gov/create/pdfs/ | Actionable plain-English checklist for remediating AI-generated flyers, brochures, and PDFs (document tags, reading order, alt text, bookmarks, metadata) before publishing. |

### Key Concepts & Operational Frameworks for Module 4

#### 1. The "No Robot Shield" Rule (3 Real-World Cautionary Lessons)
- **Customer/Resident Advice (*Moffatt v. Air Canada*, 2024):** A company argued its chatbot was a separate entity responsible for its own mistake on bereavement fares. The tribunal rejected that outright: an AI tool on your website is part of your official communications.
- **Public-Sector Pilot Disclaimers (NYC MyCity Chatbot, 2024):** A "beta / not legal advice" banner did not protect public trust when an official municipal chatbot told small businesses they could take workers' tips or fire employees who reported harassment.
- **Unverified Citations (*Mata v. Avianca*, 2023):** Professionals who paste AI-generated citations, policy numbers, or statistics into official documents without verifying primary sources face sanctions and reputational damage.

#### 2. Clear Human Sign-Off Tiers (Calibration by Stakes)
| Risk Tier | Example Outputs | Required Human Verification | Sign-Off & Logging |
| :--- | :--- | :--- | :--- |
| **Tier 1: Internal Working Drafts** | Meeting summaries, brainstorms, rough outlines for internal use | Creator skims for accuracy, missing context, and no sensitive data leakage | Creator owns; no formal log required |
| **Tier 2: External Comms & Published Assets** | Event flyers, newsletters, web pages, resident FAQs, training slides, PDFs | Fact-check every date, number, link, and policy claim + **WCAG 2.1 AA accessibility check** (alt text, contrast, heading order, tagged PDF) | Peer or supervisor sign-off before publication |
| **Tier 3: High-Impact Decisions & Regulated Advice** | Benefits eligibility, permitting/zoning interpretations, HR evaluations, legal/compliance notices, financial calculations | Independent verification against authoritative source records; AI used only for prep/structuring, never as sole decision-maker | Named human decision-maker signs off + record any overrides in **Human-in-the-Loop Override Log** |

#### 3. ADA Title II & WCAG 2.1 AA Accessibility Gate for AI-Generated Content
- **Why AI outputs frequently fail accessibility:** Image generators bake text into flat PNG/JPG flyers with zero screen-reader text; AI-generated HTML/web helpers often omit keyboard focus states, form labels, and ARIA roles; Word-to-PDF exports from AI drafts frequently lack proper heading tags (`H1`/`H2`), table headers, reading order, and color contrast (`4.5:1` for normal text, `3:1` for large text).
- **Compliance Timeline (Updated April 2026):** DOJ's April 2024 Final Rule adopted **WCAG 2.1 Level AA** for state and local governments. On **April 20, 2026**, DOJ issued an Interim Final Rule extending compliance dates by one year:
  - **April 26, 2027:** Public entities serving populations of **50,000 or more** (and most public universities).
  - **April 26, 2028:** Public entities serving populations of **under 50,000**, plus all **special district governments**.
- **Practical Rule for Staff:** Never publish an AI-generated flyer, PDF, infographic, or web widget to residents or the public without running a 3-minute accessibility check (alt text present, live selectable text rather than text-only images, verified color contrast, proper heading structure, and built-in Accessibility Checker in Word/Acrobat/browser).

#### 4. The 4-Step Blameless AI Mistake & Data Spill Response Protocol
Aligned with NIST AI RMF (`Manage` -> `Govern`) and GovAI Coalition Incident Response patterns:
1. **Contain (First 15 Minutes):** Stop the error from spreading. Unpublish or recall the flawed email/web page/flyer; pause the automated workflow or toggle off the agent; take a screenshot or save the exact prompt/output for diagnosis. **Critical rule:** If sensitive data (PII, HR, financial, health) was pasted into an unapproved tool, close the session immediately and do *not* paste the same data into another AI tool to troubleshoot.
2. **Report to IT / Supervisor (Same Day, Blameless):** Notify your supervisor and IT/Privacy lead using a plain, fact-based incident note (what tool, what data or output, who saw it, when it happened). **Why blameless matters:** If staff fear punishment for honest mistakes, they hide data spills and errors—turning a 10-minute fix into a public crisis.
3. **Fix & Verify (Before Republishing):** Issue a clear correction directly to anyone who received inaccurate information; verify the corrected asset against primary sources and accessibility standards; if an AI recommendation was overturned in a high-stakes workflow, record why in the **Human-in-the-Loop Override Log**.
4. **Update the Checklist (Within 1 Week):** Hold a brief 15-minute post-mortem focused on the *process*, not the person. Update the team's saved checklist (`SKILL.md`), acceptable-use FAQ, or tool permission boundary so nobody hits the same trap twice.

### Module 4 — "Questions Leadership & Staff Will Ask" Q&A Bank

1. **Q: "If an employee uses AI to draft a notice and it contains a legal or policy error, who is legally responsible—the vendor, the employee, or the organization?"**
   - **Plain-English Answer:** The organization is responsible, and the human who approved and sent the document is accountable for its accuracy—just as if they had copied a typo from an old memo or an intern's draft. Courts and tribunals (*Moffatt v. Air Canada*, *Mata v. Avianca*) have made clear that organizations cannot blame software or hide behind "beta" disclaimers. That is why every external document needs a named human reviewer verifying facts against official sources before release.
2. **Q: "Won't a blameless mistake protocol make staff sloppy?"**
   - **Plain-English Answer:** The opposite happens. "Blameless" does not mean "zero standards"—it means we separate honest early reporting from willful policy violations. When staff know they can flag a data spill or hallucination right away without being shamed, IT can contain exposures in minutes instead of discovering them months later. Microsoft WorkLab's 2026 research backs this up: teams with psychological safety and active manager modeling show stronger critical thinking about AI outputs (+22 points) and safer adoption.
3. **Q: "Can we just put a 'Generated with AI — may contain errors' disclaimer on public flyers and chatbots to protect ourselves?"**
   - **Plain-English Answer:** No. Disclaimers are helpful for transparency, but they do not excuse inaccurate guidance or inaccessible files. New York City's MyCity business chatbot carried prominent pilot disclaimers and still created a major public-trust failure when it gave residents illegal advice. Use disclaimers to be honest about *how* a draft or helper works, while relying on human review and accessibility checks to guarantee *quality*.
4. **Q: "Why does AI-generated content create ADA accessibility risk if our website already has an accessibility template?"**
   - **Plain-English Answer:** Because AI makes it effortless to spin up PDF flyers, image graphics, charts, and mini web apps in minutes—and those standalone files routinely bypass your website's built-in accessibility guardrails. AI-generated poster images lock text inside pictures that screen readers cannot read, and AI-exported PDFs often lack tags and reading order. Under DOJ's ADA Title II rule (WCAG 2.1 Level AA, with compliance deadlines of April 26, 2027 for entities >= 50,000 population and April 26, 2028 for smaller/special districts), public documents and digital tools must meet accessibility standards before reaching residents.

---

## Module 5: `costs-licenses-and-tokens` — Managing AI Budgets, Seat Licenses & Token Economics

### Core Thesis
AI software does not behave like traditional flat-rate office software. Leaders and finance teams need plain-English literacy across three distinct billing models—**included work chat ($0 incremental)**, **paid workplace seats (~$20–$30/user/month)**, and **metered token/credit consumption**—so they neither waste tens of thousands of dollars buying paid licenses for occasional users nor get blindsided by runaway token bills from automated agents.

### Verified Research & Citations (`checkedOn: 2026-12-02`)

| Source / Title | Publisher / Author | Date | Verified Live URL | Why This Citation Matters |
| :--- | :--- | :--- | :--- | :--- |
| **FinOps for AI — Framework Capability & Cost Estimation Guides** | FinOps Foundation | 2025–2026 | https://www.finops.org/framework/capabilities/finops-for-ai/ (Workload Estimation: https://www.finops.org/working-groups/cost-estimation-of-ai-workloads/) | Defines the industry standard for governing AI spend across both metered tokens (input/output, caching, routing) and SaaS seats (dormant license reclamation, unit cost per task). |
| **The Pulse: Token Spend Breaks Budgets – What Next?** | Gergely Orosz (*The Pragmatic Engineer*) | Apr 30, 2026 | https://blog.pragmaticengineer.com/the-pulse-token-spend-breaks-budgets/ | Real-world reporting across 15 tech organizations documenting how unchecked agent/coding usage ("tokenmaxxing") caused 10x–15x spikes in token spend in 2–3 months, forcing budget caps and model routing. |
| **The Pulse: Smart Model Routing** | Gergely Orosz (*The Pragmatic Engineer*) | 2026 | https://blog.pragmaticengineer.com/the-pulse-smart-model-routing/ | Explains how organizations cut AI bills sharply by routing routine requests to fast, low-cost models while reserving flagship models for complex tasks. |
| **You Are Not a Model. Don't Price Per Token.** | Tugce Erten & Sarah Wang (Andreessen Horowitz / a16z) | Aug 27, 2026 | https://a16z.com/you-are-not-a-model-dont-price-per-token/ | Clarifies the three AI pricing layers (raw tokens for model APIs, credits/value units for workflow apps, outcome pricing) and explains why raw token pass-through creates unpredictable buyer bills. |
| **Welcome to LLMflation** | Andreessen Horowitz (a16z) | 2024–2025 | https://a16z.com/welcome-to-llmflation-llm-inference-cost-is-going-down-fast/ | Documents rapid inference price declines over time—reminding finance leaders not to sign rigid multi-year over-commitments on rapidly repricing token rates. |
| **Code Execution with MCP: Building More Efficient Agents** | Anthropic Engineering | 2025–2026 | https://www.anthropic.com/research/code-execution-with-mcp | Shows concretely why naive agent designs (preloading many tool schemas and passing bulky 50,000-token transcripts through the model repeatedly) inflate token costs, latency, and copy mistakes. |
| **The State of AI in 2026: On the Road to ROI** | McKinsey & Company (QuantumBlack) | 2026 | https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-in-2026-on-the-road-to-roi | Reports that 80% of workers see individual productivity gains, yet only 37% of organizations see enterprise financial impact and 6% achieve high-performer ROI—demonstrating that buying seats without workflow redesign wastes budget. |
| **Projected Total Economic Impact (TEI) of Microsoft Copilot for Microsoft 365** | Forrester Consulting | 2024–2025 | https://www.forrester.com/report/new-technology-the-projected-total-economic-impact-of-microsoft-copilot-for-microsoft-365/RES181344 | Widely cited seat-ROI study used in CFO business cases (must be cited with the caveat that vendor-commissioned TEI models are composite projections, not guaranteed savings). |
| **Microsoft Copilot Pricing & Plans + Requirements** | Microsoft (Official Docs) | Verified Dec 2026 | https://www.microsoft.com/en-us/copilot/copilot-pricing-and-plans (Licensing prereqs: https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-copilot-requirements) | Confirms Copilot Chat is included at **$0 incremental cost** for eligible Entra-backed M365 plans (E3/E5/Business), while full M365 Copilot Enterprise is **$30/user/month** (annual) and Copilot Business (<=300 users) is **$21/user/month** (annual). |
| **Microsoft Copilot Studio Pricing & Billing Rates** | Microsoft Learn (Official Docs) | Verified Dec 2026 | https://www.microsoft.com/en-us/microsoft-copilot/copilot-studio/pricing (Metering rates: https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-rates-management; Cost mgmt: https://learn.microsoft.com/en-us/microsoft-365/admin/manage/usage-based-billing-copilot-credits) | Documents Copilot Studio tenant capacity packs (**$200/pack/month for 25,000 Copilot Credits**) and differentiated action costs (classic answer = 1 credit, generative answer = 2 credits, tenant graph grounding = 10 credits/message) plus Azure pay-as-you-go billing. |
| **OpenAI ChatGPT Business Overview & API Pricing** | OpenAI (Official Docs) | Verified Dec 2026 | https://help.openai.com/en/articles/9329002-chatgpt-business-overview (API: https://openai.com/api/pricing/) | Confirms ChatGPT Business (formerly Team) pricing (**$20/user/month annual** or **$25 monthly** for Standard seats; **$100/$125** for Premium seats) with no-training-by-default business terms, and separate per-token API billing. |
| **Anthropic Claude Plans & API Pricing** | Anthropic (Official Docs) | Verified Dec 2026 | https://claude.com/pricing (API docs: https://platform.claude.com/docs/en/about-claude/pricing) | Confirms Claude Team pricing (**$20/user/month annual** or **$25 monthly** Standard; **$100/$125** Premium) and per-million-token API pricing (e.g., Sonnet tier ~$2 input / ~$10 output per MTok; Opus tier ~$4 input / ~$20 output per MTok; Haiku tier far lower; plus Prompt Caching and 50% Batch API discounts). |
| **Azure OpenAI Service Pricing** | Microsoft Azure (Official Docs) | Verified Dec 2026 | https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/ | Reference for pay-as-you-go token billing and Provisioned Throughput Units (PTUs) inside enterprise Azure compliance and cost-alert boundaries. |

### Realistic 2026 Ballpark Pricing Landscape *(Always Verify Live Vendor Pricing Before Budgeting)*

| Pricing Tier | Plain-English Translation | Verified 2026 Ballpark Range | Best Fit | Hidden Cost / Trap |
| :--- | :--- | :--- | :--- | :--- |
| **1. Included Work Chat** | Secure web-grounded chat already bundled in your existing office suite | **$0 incremental** (e.g., M365 Copilot Chat with Entra work login on eligible E3/E5/Business plans) | **60%–75% of staff** (occasional drafting, summarizing uploaded files, brainstorming) | Staff think they need a paid add-on when included chat already covers 80% of their tasks. |
| **2. Paid Workplace Seat** | Fixed monthly license per person with deeper app integration & shared workspaces | **~$20–$30 / user / month** annual (e.g., ChatGPT Business / Claude Team ~$20–$25; M365 Copilot Business ~$21; M365 Copilot Enterprise ~$30; Premium heavy-usage tiers ~$100–$125) | **15%–30% of staff** (daily writers, policy analysts, project managers, heavy Office/workspace users) | **"Shelfware":** Buying 500 seats at $30/mo = **$180,000/year**; if half are barely used, $90,000/year evaporates silently. |
| **3. Metered Credits / API Tokens** | Utility-style billing ("pay per gallon / per word-piece / per agent action") | **$200/month** per 25,000 Copilot Studio credits (2–10 credits per grounded message) OR **~$0.10–$20 per million tokens** on APIs (OpenAI / Anthropic / Azure OpenAI) | **Shared team agents, automations, document triage pipelines, developer/builder tools** | **Runaway Loops:** Long chat histories, bulky documents, reasoning tokens, and stuck retries can turn pennies into hundreds/thousands of dollars fast. |

### Plain-English Guide: Why Token & Agent Bills Multiply Unexpectedly
1. **Every follow-up turn re-sends the whole conversation:** In most AI chats and APIs, the model has no built-in memory—so on Turn 10, you pay input tokens to re-read Turns 1 through 9 plus every attached PDF. Starting a fresh thread for a new task saves real money (and improves accuracy).
2. **Output tokens cost 3x–5x more than input tokens:** Generating long essays, verbose JSON, or extended "thinking/reasoning" steps burns budget much faster than reading input text.
3. **Autonomous loops & retries compound silently:** As reported by *The Pragmatic Engineer* (April 2026), an agent iterating through code or retrying a failing connector 15 times in a loop can consume 10x–15x more tokens than a single human-guided prompt.
4. **Heavy connectors / enterprise grounding cost extra credits:** In tools like Copilot Studio, a classic FAQ response uses 1 credit, a standard generative answer uses 2 credits, and a tenant-graph-grounded message uses 10 credits—a 5x jump simply from toggling on SharePoint/Graph grounding.

### The 3-Tier Right-Sizing Framework (FinOps for Everyday Leaders)
- **Tier 1 — Broad Baseline ($0 Incremental):** Roll out included enterprise-protected chat (e.g., M365 Copilot Chat) with clear acceptable-use rules to *everyone* first. Track real demand for 60 days before buying add-on seats.
- **Tier 2 — Targeted Paid Seats (~$20–$30/user/mo) + 90-Day Reclamation Rule:** Issue paid seats only to roles with documented daily use cases (writing, synthesis, data analysis, heavy Office/meeting load). Run a **90-day usage review**: any seat with fewer than ~5 active days per month (or zero saved workflow hours) gets reclaimed and reallocated to a waitlisted colleague.
- **Tier 3 — Capped Shared Agent / API Budget:** Never attach an uncapped credit card or open Azure subscription to a new agent pilot. Set **hard monthly spend caps**, automated alerts at **50% / 80% / 100%**, **model routing** (use fast/cheap models like Haiku/mini for classification and routing, flagship models only for complex synthesis), and **prompt caching** for repeated system instructions.

### Module 5 — "Questions Leadership & Finance Will Ask" Q&A Bank

1. **Q: "Should we buy paid AI licenses for every employee right away so nobody feels left out?"**
   - **Plain-English Answer:** Almost never. Buying 200 Enterprise Copilot seats at $30/month costs $72,000/year before you know which workflows actually benefit. Start everyone on your $0-incremental enterprise-protected chat (such as M365 Copilot Chat) for universal access, fund a targeted 20–30 seat pilot for daily heavy users, and expand paid seats only when 90-day usage logs prove sustained value.
2. **Q: "How do we calculate whether a $20–$30/month paid seat is actually worth it?"**
   - **Plain-English Answer:** Use simple breakeven math instead of hype. At a fully loaded staff cost of ~$50/hour, a $30/month license breaks even if it saves just **36 minutes per month** (less than 10 minutes a week) of genuine rework—*provided* that saved time goes toward higher-value service, backlog reduction, or better quality rather than busywork. Pair breakeven math with McKinsey's 2026 lesson: track concrete workflow outcomes (faster turnaround, fewer errors, cleared backlog), not just "did people log in?"
3. **Q: "What stops an experimental AI agent or API integration from running up a $10,000 surprise bill over a weekend?"**
   - **Plain-English Answer:** Four simple technical guardrails IT sets up *before* launch: (1) a **hard monthly spending limit** at the provider or cloud billing level (not just an email warning), (2) billing alerts at 50%, 80%, and 100%, (3) a **maximum step/retry cap** on any automated loop, and (4) routing routine tasks to smaller, lower-cost models. Treat metered AI exactly like a utility meter with an automatic shutoff valve.
4. **Q: "Why is our vendor quoting 'credits' or 'message packs' instead of flat per-seat pricing?"**
   - **Plain-English Answer:** Because autonomous agents do work even when no human is logged in, so flat seat pricing does not cover the vendor's underlying compute costs. As a16z (2026) and FinOps Foundation point out, credits can be fair *only if* the vendor clearly maps credits to recognizable business actions (e.g., "10 credits per grounded query") and lets you cap overages. Never sign a consumption contract without asking: *"What happens when we hit 100% of our monthly credit pack—does it pause gracefully or auto-bill at steep overage rates?"*

---

## Module 6: `procurement-and-embedded-ai` — Procuring AI Tools & Auditing Embedded Vendor AI

### Core Thesis
Most organizations picture AI procurement as evaluating a flashy new AI startup. In reality, **the biggest and fastest-growing AI risk is already inside your building**: **embedded vendor AI**—existing SaaS, ERP, CRM, GIS, HR, ticketing, or maintenance software vendors quietly enabling generative AI sidebars, auto-summarizers, or agentic features through routine product updates and default-on admin toggles. Safe procurement requires both a fast **5-Point Vendor Smell Test** for new tools and an **Embedded-AI Admin Audit + 5-Clause AI Contract Addendum** for existing vendors.

### Verified Research & Citations (`checkedOn: 2026-12-02`)

| Source / Title | Publisher / Author | Date | Verified Live URL | Why This Citation Matters |
| :--- | :--- | :--- | :--- | :--- |
| **AI Playbook for State and Local Governments (7-Step Roadmap & 5-Clause AI Contract Addendum)** | Jansen Weaver / Hoover Institution Veteran Fellowship | 2025–2026 | https://governmentaiplaybook.org/ (Roadmap: https://governmentaiplaybook.org/#roadmap) | Built from 194 real city/county/state implementations; enforces pre-procurement problem/data gates to avoid vendor-first traps and provides a plug-and-play 5-clause AI Contract Addendum. |
| **GovAI Coalition Templates, Vendor AI FactSheet & Procurement Suite** | City of San José & GovAI Coalition | 2024–2026 | https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources (Hub summary: https://digitalgovernmenthub.org/library/govai-coalition-templates-and-resources/) | Provides the public-sector gold-standard Vendor AI FactSheet (modeled on IBM FactSheets 360), RFP solicitation language, Data Sharing Agreements, and Algorithmic Impact Assessments. |
| **OMB Memorandum M-25-22: Driving Efficient Acquisition of Artificial Intelligence in Government** | White House Office of Management and Budget (OMB) | Apr 3, 2025 | https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-22-Driving-Efficient-Acquisition-of-Artificial-Intelligence-in-Government.pdf | Establishes a 6-phase federal AI acquisition lifecycle emphasizing cross-functional review teams, anti-vendor-lock-in/data portability, and contractual bans on training commercial models with non-public government data. |
| **GSA AI Guide for Government** | U.S. General Services Administration (Centers of Excellence) | Ongoing | https://coe.gsa.gov/ai-guide-for-government/ | Practical plain-language federal playbook linking problem definition, data readiness, acquisition, and ongoing monitoring. |
| **Beyond Generation: The Rise of Agentic AI in State Government** | National Association of State Chief Information Officers (NASCIO) | Mar 2026 | https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf (AI Hub: https://www.nascio.org/resources/resource-center/artificial-intelligence/) | Benchmarks state AI governance (78% of states use an AI governance framework; 98% have enterprise AI policies) and details emerging procurement, privacy, and agentic oversight gaps. |
| **AI-Powered Procurement (NASPO & NASCIO Joint Resource)** | National Association of State Procurement Officials (NASPO) | 2024–2026 | https://www.naspo.org/research-innovation/ai-powered-procurement/ | Supplies procurement-officer guidance on evaluating AI vendor claims, structuring solicitations, and governing AI embedded in state procurement and ERP suites. |
| **AI for Public-Sector Procurement Workshop Series (Fall 2026)** | InnovateUS (Burnes Center, Northeastern University) | Fall 2026 | https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026 (Responsible AI Course: https://innovate-us.org/course/responsible-ai-for-public-organizations) | Free, zero-prerequisite training built specifically for non-technical legal, finance, and operations staff scoping RFPs and auditing AI-enabled ERP modules. |
| **Microsoft 365 US Government (GCC) Service Description** | Microsoft Learn | Ongoing (Verified Dec 2026) | https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government | Official specification of the U.S. Government Community Cloud (GCC) boundary—essential when verifying whether an AI add-on stays inside government compliance perimeters. |
| **FedRAMP Marketplace** | U.S. General Services Administration (FedRAMP) | Ongoing | https://www.fedramp.gov/marketplace | Authoritative registry to verify whether a cloud/AI product actually holds a FedRAMP Authorization (Low, Moderate, or High) rather than merely claiming "FedRAMP-aligned." |
| **GovRAMP (formerly StateRAMP)** | GovRAMP | Ongoing (Rebranded 2025) | https://govramp.org/ | Standardized cloud security verification program built specifically for state and local governments to reuse vetted security assessments across agencies. |
| **TX-RAMP (Texas Risk and Authorization Management Program)** | Texas Department of Information Resources (DIR) | Ongoing | https://dir.texas.gov/information-security/tx-ramp | Concrete example of a state-level statutory cloud security authorization program required before state agencies (and many public institutions) can process regulated data in cloud/AI tools. |
| **AICPA SOC Suite of Services (SOC 2 Type II)** | AICPA & CIMA | Ongoing | https://www.aicpa-cima.com/topic/audit-assurance/audit-assurance-soc-suite | Clarifies what SOC 2 Type II actually proves (audited operational security controls over time) and what it does *not* prove (it is not a substitute for no-training clauses, public-records support, or FedRAMP/GovRAMP). |

### Key Concepts & Operational Frameworks for Module 6

#### 1. Why Embedded Vendor AI Is Your Highest-Probability Blind Spot
- **Silent Rollouts & Default-On Toggles:** Existing ERP, CRM, HRIS, GIS, permitting, and maintenance platforms routinely push AI features during minor updates, sometimes toggled **ON by default** or governed by a broad *"Allow access to new preview features"* admin switch.
- **The "Trusted App" Fallacy:** Storing data in a vetted CRM or HR system is very different from sending that data through an external LLM API sub-processor. An existing SaaS contract signed in 2022 almost never contains AI no-training, sub-processor disclosure, or AI audit-log clauses.
- **Legacy Over-Permissioning Amplified:** Embedded AI assistants inherit whatever files a user can technically access. If your SharePoint, ERP, or CRM has stale permissions (e.g., an old folder containing HR evaluations or draft bids left open to "All Staff"), an embedded AI search assistant will surface those restricted records immediately.
- **Immediate Action for IT & Department Heads:** Run a 30-day **Embedded-AI Admin Toggle Sweep** across your top 10 existing SaaS systems: (1) set new AI features to **Default-Off** until reviewed, (2) disable global "auto-enable preview features" switches, and (3) audit folder/record permissions before turning on AI search.

#### 2. Cloud & Compliance Boundaries — Plain-English Cheat Sheet
| Label You'll Hear | Plain-English Meaning | What It Covers | Common Misconception to Avoid |
| :--- | :--- | :--- | :--- |
| **SOC 2 Type II** | An independent auditor verified the vendor's security controls worked over several months | Baseline operational security hygiene for SaaS vendors | **Does NOT guarantee** no-training on your data, U.S. data residency, or government compliance. |
| **FedRAMP** | Federal government's rigorous cloud security stamp (Low / Moderate / High) | Cloud infrastructure & SaaS hosting federal data; verifiable on `fedramp.gov/marketplace` | Watch out for vague marketing phrases like *"FedRAMP-ready"* or *"hosted on FedRAMP cloud"*—hosting on AWS/Azure Gov does **not** automatically make the vendor's app FedRAMP authorized. |
| **GovRAMP** *(formerly StateRAMP)* | State & local government version of FedRAMP | Standardized security verification shared across states, counties, and cities | Verify the vendor's *specific AI module* is included in the authorized boundary, not just their legacy core app. |
| **TX-RAMP** *(and state equivalents)* | State-mandated cloud security certification (e.g., Texas DIR) | Required for qualifying Texas state agencies & public higher ed cloud contracts | Other states/jurisdictions have their own rules—always confirm local IT/procurement mandates. |
| **Microsoft 365 GCC** | Government Community Cloud tenant isolated for U.S. public-sector entities | U.S.-based data residency, screened personnel, CJIS/IRS/FedRAMP alignment | Always verify whether third-party plugins, connectors, or web-grounding toggles route data *outside* the GCC boundary. |

#### 3. The 5-Point Vendor Smell Test (15-Minute Screening Before a Demo Turns Into a Contract)
1. **No-Training Proof in Writing:** Can the vendor point to an explicit *contractual* clause (not just a marketing FAQ or blog post) stating your prompts, uploads, and outputs are **never** used to train models for other customers?
2. **Sub-Processor Transparency:** Will the vendor name the exact underlying AI model providers (e.g., Azure OpenAI, Anthropic, AWS Bedrock) and commit to advance notice before swapping models or adding sub-processors?
3. **Admin Off-Switch & Granular Rollout:** Can your IT admin turn the AI feature completely **OFF** globally, or enable it only for a small pilot group, without paying for or exposing every employee?
4. **Compliance Boundary Match:** Does the *AI feature itself* run inside the same compliance boundary (e.g., M365 GCC, GovRAMP/FedRAMP, SOC 2 Type II, U.S. residency) as the core platform—or does it quietly ship data out to a commercial API?
5. **Public Records, Audit & Exit Clarity:** Can you export interaction logs (for audits, discovery, or public-records/FOIA requests) and get written confirmation that your data and custom fine-tuned indexes will be purged cleanly when the contract ends?

#### 4. The 5-Clause AI Contract Addendum (Adapted from Hoover Government AI Playbook, GovAI Coalition & OMB M-25-22)
Non-technical managers should bring these 5 plain-English requirements to Legal & Procurement before signing any new AI contract—or renewing any existing SaaS contract that now bundles AI:
1. **Contractual No-Training & Data Ownership Warranty:** All agency/organization inputs, prompts, context files, and outputs remain 100% owned by the customer and may never be used to train, fine-tune, or improve foundation or third-party models without explicit written opt-in.
2. **Sub-Processor Disclosure & Advance Change Notice:** Vendor must disclose all underlying AI model providers/sub-processors, hosting regions, and retention windows, and provide **30–60 days advance written notice** before enabling new AI features, changing model providers, or altering data-use terms.
3. **Exportable Audit Logs & Public-Records / Discovery Support:** System must maintain timestamped, exportable logs of AI inputs, outputs, model versions, and human overrides in a standard format to support internal audits, legal discovery, and public-records (FOIA/Sunshine) obligations.
4. **Human Override, Kill-Switch & Disclosure Hooks:** Customer retains an administrative kill-switch to disable AI modules without losing core software functionality; high-impact workflows must support mandatory human review/override checkpoints and clear AI-use disclosures to end users.
5. **Clean Data-Purge, Portability & Exit Terms:** Upon termination or non-renewal, vendor must export all customer data, prompts, knowledge bases, and configurations in open/standard formats (preventing vendor lock-in per OMB M-25-22) and certify permanent deletion from all caches, vector stores, and sub-processors within a defined window (e.g., 30 days).

### Module 6 — "Questions Leadership & Procurement Will Ask" Q&A Bank

1. **Q: "Our existing ERP/CRM vendor just turned on an AI assistant 'for free' in our latest update. Do we really need to review it since we already vetted the vendor years ago?"**
   - **Plain-English Answer:** Yes—immediately. Your original contract was vetted for storing database records, not for routing sensitive HR, finance, or resident data through third-party language models. Free "preview" or embedded AI features frequently operate under different terms, call external model sub-processors, or surface over-permissioned internal files. Have IT toggle the feature off globally until the vendor answers the 5-Point Vendor Smell Test and signs an AI contract addendum.
2. **Q: "A vendor told us they are 'SOC 2 compliant' and 'built on AWS/Azure GovCloud.' Isn't that enough?"**
   - **Plain-English Answer:** Not by itself. SOC 2 Type II is good baseline hygiene, but it does not stop a vendor from training on your data or silently swapping AI sub-processors. Likewise, running on AWS or Azure Government infrastructure does not automatically make the vendor's application FedRAMP or GovRAMP authorized. Verify official listings on `fedramp.gov/marketplace` or `govramp.org`, and get no-training and sub-processor rules in the contract.
3. **Q: "We're a small municipality or lean organization—won't large software vendors just ignore our AI contract addendum?"**
   - **Plain-English Answer:** You have more leverage than you think when you use standardized public-sector templates instead of inventing clauses from scratch. Hundreds of agencies use the **GovAI Coalition Vendor AI FactSheet** and the **Hoover Government AI Playbook** contract addendum, so major vendors are already familiar with these exact five clauses. Even when a giant SaaS vendor resists custom redlines, demanding their written enterprise zero-data-retention (ZDR) addendum and keeping admin toggles off until they provide it protects your organization.
4. **Q: "How do we avoid getting trapped in 'vendor lock-in' when AI tools are changing every six months?"**
   - **Plain-English Answer:** Follow OMB M-25-22 and the Hoover Playbook's portability rule: keep your knowledge base, saved checklists (`SKILL.md`), prompts, and clean data in *your own* standard file formats (Markdown, CSV, SharePoint/Drive), never trapped inside one vendor's proprietary database. Favor annual pilots with clean data-export and data-purge exit clauses over rigid 3-to-5-year AI commitments.

---

## Template Field Blueprints (For Stage 2 Markdown Templates & Matching `SKILL.md` Files)

### Template D: `Leadership & Staff Risk Q&A Talking Points`
- **Purpose:** A calm, ready-to-share internal briefing and town-hall Q&A pack managers can customize in 10 minutes to answer staff and executive worries about AI mistakes, accountability, accessibility, and reporting spills.
- **Target File Path (Stage 2):** `public/templates/risk-qa-talking-points.md` (+ matching skill `public/skills/risk-qa-talking-points/SKILL.md`)
- **Required Fields & Structure:**
  1. **Header Block:** Organization / Department Name, Policy Owner, IT/Privacy Incident Contact, Effective Date, Next Review Date.
  2. **Our 3 Ground Rules (Plain-English Box):** (1) Human signs off on every external or high-stakes output ("No Robot Shield"), (2) Approved work tools only for non-public data, (3) Speak up early—blameless reporting for honest mistakes.
  3. **Human Sign-Off Matrix (Customizable Table):** Tier 1 (Internal Drafts), Tier 2 (External Comms / Flyers / Web — includes WCAG 2.1 AA accessibility check), Tier 3 (High-Impact Decisions — named reviewer + Override Log).
  4. **Pre-Publish Quality & Accessibility 60-Second Check:** Facts/numbers/citations verified against primary source? Live selectable text (no flat text-only flyers)? Alt text + contrast + tagged PDF checked?
  5. **4-Step Blameless AI Mistake & Data Spill Protocol:** Fill-in-the-blank escalation table (`Contain` -> `Report to [Name/Email/Ticket]` -> `Fix & Verify` -> `Update Checklist`).
  6. **Top 8 Staff & Leadership Q&As (Editable Talking Points):** Covering liability, disclaimers, job-security anxiety (warm enablement framing), accidental PII paste, accessibility deadlines, and when *not* to use AI.
  7. **Human-in-the-Loop Override Log (Mini-Tracker Table):** Columns: `Date | Workflow / Tool | AI Suggestion | Human Decision / Override | Reason | Reviewer Initials`.

### Template E: `AI Seat-Tier, Token Cost & Pilot Budget Estimator`
- **Purpose:** A plain-English budgeting worksheet that helps department heads and finance leads model a 90-day pilot and 12-month rollout across Tier 1 (Included), Tier 2 (Paid Seats), and Tier 3 (Metered Credits/APIs) while enforcing hard spend caps and seat-reclamation rules.
- **Target File Path (Stage 2):** `public/templates/ai-budget-estimator.md` (+ matching skill `public/skills/ai-budget-estimator/SKILL.md`)
- **Required Fields & Structure:**
  1. **Header & Disclaimer Banner:** Department, Pilot Window (e.g., 90-day pilot + Year 1 projection), Finance/IT Approvers, and explicit *"Verify current vendor list/contract pricing before final budget submission"* box.
  2. **Staffing & Tier Allocation Table:**
     - `Tier 1 — Included Work Chat ($0 incremental)`: Headcount, Eligible Platform (e.g., M365 Copilot Chat), Primary Use Cases.
     - `Tier 2 — Paid Workplace Seats (~$20–$30/user/mo)`: Headcount, Role Criteria (daily writers/analysts), Unit Monthly Cost, Annualized Cost, 90-Day Reclamation Threshold (e.g., `< 5 active days/mo`).
     - `Tier 3 — Metered Agents / APIs / Credits`: Workflow Name, Billing Unit (Copilot Credits vs. API Tokens), Estimated Monthly Volume, **Hard Monthly Cap ($)**, Alert Thresholds (`50% / 80% / 100%`), Model Routing Rule (Small model default / Flagship escalation).
  3. **Hidden Cost & Multiplier Checklist:** Training/enablement hours, IT security/admin setup, connector/grounding credit multipliers (e.g., 10 credits vs. 2 credits), annual commitment lock-in check.
  4. **Simple Breakeven & Outcome Tracker (Not Vanity Metrics):**
     - `Breakeven Minutes/Month` formula: `(Seat Cost / Fully Loaded Hourly Rate) * 60`
     - Concrete Pilot Success Metrics: 2–3 measurable workflow outcomes (e.g., turnaround time reduced, backlog cleared, error/rework rate, accessibility compliance pass rate).
  5. **90-Day Review Gate & Reallocation Sign-Off:** Keep / Expand / Reclaim Dormant Seats / Pause decision table.

### Template F: `Vendor & Embedded-AI Procurement Review Scorecard`
- **Purpose:** A structured 1-page due-diligence scorecard for screening *both* brand-new AI vendors and *existing* SaaS/ERP/CRM/HR vendors that have quietly added embedded AI toggles.
- **Target File Path (Stage 2):** `public/templates/vendor-ai-scorecard.md` (+ matching skill `public/skills/vendor-ai-scorecard/SKILL.md`)
- **Required Fields & Structure:**
  1. **Request Intake Header:** Vendor Name, Product/Module Name, Review Type (`[ ] New AI Tool` vs. `[ ] Embedded AI in Existing SaaS/ERP/CRM`), Business Owner, Data Sensitivity Level (`Public / Internal / Sensitive-Regulated`), Target User Group.
  2. **Embedded-AI Admin Toggle Check (If Existing Vendor):** Is the AI feature currently ON by default? Can IT disable globally or restrict to a pilot group? Have underlying folder/record permissions been audited?
  3. **The 5-Point Vendor Smell Test Scorecard (Pass / Needs Mitigation / Disqualify):**
     1. Contractual No-Training & Data Ownership Warranty
     2. Sub-Processor & Model Disclosure + Advance Notice (30–60 days)
     3. Admin Kill-Switch & Pilot-Group Scoping
     4. Compliance Boundary Match (SOC 2 Type II / FedRAMP / GovRAMP / State RAMP / M365 GCC as applicable)
     5. Audit Logs, Public-Records/FOIA Export & Clean Data Purge on Exit
  4. **Accessibility & Human-Oversight Check:** Does any resident/public-facing output meet WCAG 2.1 AA? Are human review/override hooks built in?
  5. **5-Clause AI Contract Addendum Checklist (For Legal & Procurement):** Checkboxes mapping each of the 5 clauses to vendor contract section numbers or redline status.
  6. **Final Governance Decision & Review Cadence:** `Approve for Pilot (90 Days)` / `Approve with Conditions` / `Hold — Keep Toggle Off` / `Reject`, plus Named Owner, IT/Security Sign-Off, Legal/Procurement Sign-Off, and Annual Renewal Re-Check Date.

---

## Guardrails & "Do Not Claim" List (Mandatory Checks for Stage 2 & Stage 4)

1. **Always include a "Verify Live Vendor Pricing" notice:** AI seat prices, Copilot Credit multipliers, and per-million-token API rates change frequently (often quarterly). Label all dollar figures as *verified 2026 ballpark ranges* and instruct readers to confirm live pricing with Finance, Procurement, or their vendor rep before locking in budgets.
2. **Do NOT cite outdated ADA Title II deadlines without the April 2026 update:** DOJ's original April 2024 rule set April 24, 2026 and April 26, 2027 deadlines, **but DOJ's April 20, 2026 Interim Final Rule (91 FR 20902) extended them by one year to April 26, 2027 (>= 50,000 pop.) and April 26, 2028 (< 50,000 pop. and special districts).** Also remind public entities to confirm status and any state/local accessibility mandates with Legal/ADA Coordinator.
3. **Do NOT claim SOC 2 Type II or "hosted on GovCloud" equals full compliance:** Explicitly note that SOC 2 Type II is baseline security hygiene (not a no-training or government-cloud guarantee) and that hosting on AWS/Azure GovCloud does not automatically grant a vendor's app FedRAMP or GovRAMP authorization.
4. **Do NOT present commissioned vendor ROI studies as guaranteed savings:** When referencing Forrester's Microsoft 365 Copilot TEI study, frame it as a *composite modeled projection* and pair it with independent empirical findings (McKinsey 2026, MIT NANDA 2025, Pragmatic Engineer 2026) showing ROI depends on workflow redesign and usage discipline.
5. **Do NOT give formal legal advice:** Include a calm *"Confirm jurisdiction-specific procurement thresholds, public-records/FOIA retention rules, labor/union rules, and ADA timelines with your Legal, Privacy, and Procurement teams"* guardrail in Modules 4 and 6 and Templates D and F.
6. **Do NOT frame cost optimization around headcount reduction:** Per `CONTENT_PIPELINE.md` Stage 4 voice rules, never frame seat ROI or AI budgeting as replacing staff or quietly accelerating workload expectations. Frame it as eliminating waste ("shelfware" and runaway token loops) so budgets fund real enablement, service quality, and backlog relief.
7. **Stage 2 Voice Reminder:** When translating this research brief into portal copy, follow all Stage 4 style gates (plain English first, zero em dashes `—` in final portal copy, American English spelling, warm educational voice, and standalone Coach/Checklist prompts).
