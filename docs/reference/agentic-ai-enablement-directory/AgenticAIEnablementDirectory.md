# Agentic AI Thought Leaders, Trainers, Courses & Organizational Enablement Directory (2025–2026)

This vetted directory catalogs 55 high-signal practitioners, frameworks, courses, keynote speakers, and media channels shaping agentic AI engineering and organizational enablement across 2025 and 20261. Built for direct ingestion into an e-learning web portal, every resource is mapped to a standardized 10-field metadata schema across five pillars: Governance & Strategy (10 entries), Municipal & Public Sector (11 entries), AI-Centered Teams (10 entries), Hands-On Agentic Engineering (11 entries), and Courses, Speakers & Media (13 entries). Selection prioritizes working builders, empirical researchers, standards bodies, and public-sector operators tackling modern agentic patterns—including Model Context Protocol (MCP) integrations, deterministic agent harnesses, trace-driven evaluations, human-agent workflow redesign, and procurement guardrails—while excluding engagement-farming social accounts and generic prompt lists5.

Across the 55 entries, 40 resources (nearly 73%) are completely free, 11 (20%) operate on a freemium model (such as free audit videos or open-source repositories paired with paid books or certificates), 2 (about 4%) are paid books or live cohorts, and 2 (about 4%) represent custom executive or workforce speaking engagements3. Portal administrators importing this catalog should account for two late-2026 platform transitions: Anthropic has consolidated its free training catalog onto academy.claude.com, with course-tracking guides noting that its legacy Skilljar portal (anthropic.skilljar.com) is scheduled to close in early December 202614, and the MIT Center for Information Systems Research (CISR) concluded active operations on October 31, 2026 after 52 years, leaving its 2025–2026 Enterprise AI Maturity and Decision Rights briefings as archival benchmarks16.

## 1. Portal Information Architecture

Designing an effective agentic AI learning portal requires solving an acute organizational readiness gap rather than merely aggregating technical tutorials. Surveys and telemetry from 2025 and 2026 show that individual tool adoption has outpaced institutional governance, workflow redesign, and verification practices: while Google Cloud and IT Revolution's 2025 DORA survey of nearly 5,000 technology professionals found AI use at work at 90%19, a July 2025 MIT Project NANDA study (State of AI in Business 2025) reported across industry analyses that 95% of enterprise generative AI pilots failed to deliver measurable business value22. Security and public-sector data reflect similar gaps: Dark Reading and industry polling summarized in a March 2026 consultancy analysis of OWASP's security landscape indicate that 48% of cybersecurity professionals rank agentic AI as the top attack vector heading into 2026, and that while 40% of surveyed organizations run agents in production (with another 31% piloting them), only 21% maintain real-time agent registries26. Likewise, IBM research cited in a 2026 workflow-vendor risk analysis reports that 63% of organizations lack formal AI governance policies27, while the June 2026 Government AI Playbook (analyzing 194 state and local implementations) notes that 46% of public employees use AI tools at work compared to 38% who have received governing policy or training5.

![](images/image2.png)

Because Microsoft WorkLab's 2026 global survey analysis indicates that organizational factors—culture, manager support, and talent practices—account for 67% of reported AI impact compared to 32% from individual mindset and behavior4, an e-learning portal should not drop learners into an undifferentiated catalog grid. Instead, the portal should organize navigation across five discovery layers mapped directly to the 10-field database schema: a top-level Persona Switcher, horizontal Domain Pillar Channels, sequential Maturity Stage Pathways, and sidebar Format and Budget filters.

| Portal Architecture Layer | Recommended UI Implementation | Underlying Schema Field & Values (Catalog Count, N = 55) | UX Rationale & Discovery Goal |
| --- | --- | --- | --- |
| 1. Primary Role Switcher (Hero Navigation) | 4 prominent persona tabs on the portal home screen that pre-filter the catalog and surface a curated 6-step Starter Playlist | Target Audience: Technical Builder & Engineer (23) · Executive & Policy (16) · People Manager & Change Lead (10) · General / Non-Technical Staff (6) | Prevents technical overload for civil servants and executives while giving software engineers immediate access to code-level MCP, harness, and eval material2. |
| 2. Domain Pillar Browse (Topic Taxonomy) | 5 horizontal category channels with featured "Standout Pick" cards pinned at the top of each channel | Pillar: Courses, Speakers & Media (13) · Municipal & Public Sector (11) · Hands-On Agentic Engineering (11) · Governance & Strategy (10) · AI-Centered Teams (10) | Encourages cross-disciplinary discovery—such as helping an engineering lead pair OWASP agentic security frameworks with SDLC change management research29. |
| 3. Organizational Maturity Track (Learning Goal) | 3 sequential progression tabs: Stage 1: Literacy & Guardrails -> Stage 2: Workflow & Pilot Redesign -> Stage 3: Production Harnesses & Evals | Mapped from Skill Level: Foundational (17) -> Intermediate (29) -> Advanced (9) | Mirrors real deployment gates (problem scoping and policy before vendor procurement or autonomous code execution) so teams match governance maturity to agent autonomy5. |
| 4. Format & Time Commitment Facet (Left Sidebar) | Multi-select checkboxes separating structured credentials, reference playbooks, hands-on trainers, and ongoing feeds | Entry Type: Thought Leader (17) · Playbook/Framework (15) · Course (10) · Hands-On Trainer (6) · Podcast/Newsletter/Channel (5) · Speaker (2) | Separates immediate operational templates (contract addenda, GitHub repos) from multi-hour badge courses and event keynote booking5. |
| 5. Budget & Procurement Filter (Left Sidebar) | Toggle switch for "Zero-Budget / Immediate Access" vs. "Budgeted Cohort / Enterprise Advisory" | Access / Cost: Free (40) · Freemium (11) · Paid (2) · Custom/Speaking (2) | Essential for municipal agencies and lean teams that need no-cost, zero-procurement training before committing discretionary budgets15. |

To maximize learner follow-through, each catalog card in the UI should render two distinct action buttons: a primary "Start Here" button wired to the Best Starting Point URL (dropping the user directly into a flagship workshop, architecture guide, or repository) and a secondary "Explore Hub" link wired to Primary URL for deeper browsing.

## 2. Master Directory by Pillar

### Pillar 1: AI Governance, Leadership & Strategy

Modern agentic governance has shifted from policing what models say in isolated chat windows to bounding what autonomous systems do across external APIs, persistent memory, and delegated machine identities26. The ten entries in Pillar 1 anchor executive strategy and security architecture around operational controls: maintaining real-time agent registries, calibrating oversight tiers to action reversibility, defending against indirect prompt injection and recursive tool abuse, and tying AI capital allocation to back-office workflow integration rather than disconnected pilots24.

| Name / Resource Title | Affiliation / Organization | Entry Type | Target Audience | Skill Level | Access / Cost | Card Summary | Best Starting Point | Primary URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OWASP Top 10 for Agentic Applications (2026) | OWASP GenAI Security Project | Playbook/Framework | Technical Builder & Engineer | Intermediate | Free | Identifies the ten most critical security vulnerabilities in autonomous agent systems, including goal hijacking, tool misuse, privilege abuse, and memory poisoning1. Security architects and builders use this peer-reviewed taxonomy to design least-agency guardrails and secure Model Context Protocol servers27. | [OWASP Agentic Top 10 (2026)](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)1 | [Agentic Security Initiative](https://genai.owasp.org/initiatives/agentic-security-initiative/)29 |
| NIST AI Risk Management Framework (AI RMF) & Profiles | National Institute of Standards and Technology (NIST) | Playbook/Framework | Executive & Policy | Foundational | Free | Provides the foundational U.S. voluntary standard for governing, mapping, measuring, and managing risks across the AI lifecycle39. Its generative AI companion profile and April 2026 critical infrastructure concept note establish shared compliance baselines for both enterprises and public agencies39. | [Critical Infrastructure AI RMF Profile Note](https://www.nist.gov/programs-projects/concept-note-ai-rmf-profile-trustworthy-ai-critical-infrastructure)44 | [NIST AI RMF Hub](https://www.nist.gov/itl/ai-risk-management-framework)39 |
| Cloud Security Alliance (CSA) Agentic AI Safety Initiative | Cloud Security Alliance | Playbook/Framework | Executive & Policy | Advanced | Free | Translates NIST risk functions and OWASP threat taxonomies into concrete enterprise maturity tiers for autonomous agents36. CISOs use its nine-tier Adoption Tier model to inventory shadow agents, enforce repository-layer controls, and require human sign-off on high-risk actions36. | [OWASP Agentic Maturity Model: A CISO Guide](https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/)36 | [CSA Agentic NIST Profile](https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/)45 |
| Ken Huang | Cloud Security Alliance & DistributedApps.ai | Thought Leader | Technical Builder & Engineer | Advanced | Free | Created the MAESTRO seven-layer threat-modeling framework built specifically for multi-agent environments, tool invocation, and inter-agent trust boundaries46. His practical guides show security and DevOps teams how to embed agentic threat modeling directly into CI/CD pipelines49. | [Applying MAESTRO to CI/CD Pipelines](https://cloudsecurityalliance.org/blog/2026/02/11/applying-maestro-to-real-world-agentic-ai-threat-models-from-framework-to-ci-cd-pipeline)49 | [CSA MAESTRO Portal](https://labs.cloudsecurityalliance.org/maestro/)46 |
| Navrina Singh | Credo AI | Thought Leader | Executive & Policy | Intermediate | Freemium | Leads enterprise AI governance strategy focused on moving policy enforcement directly to the agent action layer and execution harness37. Her work equips executives to uncover shadow AI risk, align with global regulations like the EU AI Act, and govern delegated agent permissions at scale52. | [Agent Governance at the Harness](https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness)37 | [Credo AI](https://www.credo.ai/)52 |
| Johann Rehberger (Embrace The Red) | Embrace The Red | Thought Leader | Technical Builder & Engineer | Advanced | Free | Conducts offensive red-team research demonstrating real-world prompt injection, data exfiltration, and approval-bypass exploits across commercial coding agents and enterprise assistants55. Following his disclosures gives defenders an unvarnished view of how attackers hijack agent memory and tool access in practice59. | [Your Agent Works for Me Now (2026 Talk)](https://www.youtube.com/watch?v=zVUm23P7ZNg)56 | [Embrace The Red Blog](https://embracethered.com/blog/tags/prompt-injection/)60 |
| Stephanie L. Woerner & Peter Weill | MIT Center for Information Systems Research (CISR) | Thought Leader | Executive & Policy | Intermediate | Free | Developed an empirical four-stage Enterprise AI Maturity model backed by survey data from over 700 companies linking governed AI scaling to above-average financial performance61. Their 2025 and 2026 briefings clarify how boards and executives should allocate decision rights between humans and AI systems17. | [Scaling Enterprise AI Maturity (2026)](https://cisr.mit.edu/publication/2026_0326_ScalingEnterpriseAIMaturity_Woerner)17 | [MIT CISR AI Maturity Model](https://cisr.mit.edu/content/update-enterprise-ai-maturity-model)63 |
| MIT Project NANDA | MIT Media Lab | Playbook/Framework | Executive & Policy | Intermediate | Free | Researches the architectural and economic shift from content-generating models to networked agents capable of planning, communicating, and transacting25. Its landmark 2025 enterprise study diagnoses why 95% of isolated pilots stall and shows why back-office workflow integration drives durable returns24. | [State of AI in Business 2025 Report](https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf)23 | [MIT Project NANDA](https://nanda.media.mit.edu/)64 |
| Partnership on AI (PAI) — Agent Governance Agenda | Partnership on AI | Playbook/Framework | Executive & Policy | Intermediate | Free | Convened over 30 cross-sector experts to define an evidence-based governance roadmap covering agent attribution IDs, regulatory sandboxes, post-deployment monitoring, and circuit-breaker rollbacks66. Policy leaders use its 2026 priorities to test agentic assurance mechanisms before locking in rigid rules66. | [Six AI Governance Priorities for 2026](https://partnershiponai.org/resource/six-ai-governance-priorities/)66 | [PAI 2026 Governance Priorities](https://partnershiponai.org/resource/six-ai-governance-priorities/)66 |
| Bruce Schneier | Harvard Kennedy School & Munk School of Global Affairs | Thought Leader | Executive & Policy | Foundational | Freemium | Examines how autonomous AI agents reshape institutional trust, regulatory enforcement, democratic participation, and cybersecurity power balances68. His 2025 book Rewiring Democracy and ongoing policy essays give public and private leaders clear mental models for keeping AI accountable to human agency68. | [Reclaiming AI for the Public Good](https://www.schneier.com/blog/archives/2026/11/reclaiming-ai-for-the-public-good.html)68 | [Schneier on AI & Democracy](https://www.schneier.com/news/archives/2026/01/how-artificial-intelligence-is-rewiring-democracy.html)72 |

#### Standout Profiles: Pillar 1

OWASP Top 10 for Agentic Applications (2026) — OWASP GenAI Security Project (Playbook/Framework · Technical Builder & Engineer · Intermediate · Free) Released in December 2025 through OWASP's Agentic Security Initiative, this peer-reviewed framework codifies the ASI01–ASI10 risk taxonomy—spanning Agent Goal Hijack, Tool Misuse and Exploitation, Agent Identity and Privilege Abuse, Memory Poisoning, and Cascading Agent Failures35. Beyond vulnerability definitions, the project publishes companion guides such as Securing Agentic Applications V2 and A Practical Guide for Secure MCP Server Development to help DevOps and SecOps teams enforce runtime guardrails29. Start here: [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) | Hub: [Agentic Security Initiative](https://genai.owasp.org/initiatives/agentic-security-initiative/)1.

Cloud Security Alliance (CSA) Agentic AI Safety Initiative — Cloud Security Alliance (Playbook/Framework · Executive & Policy · Advanced · Free) CSA bridges executive risk governance and engineering operations by mapping the NIST AI RMF and OWASP ASI01–ASI10 categories into a concrete nine-tier Adoption Tier scale (AT0 through AT8) alongside a 0-to-4 Governance Maturity assessment36. Its CISO guidance emphasizes placing controls outside the agent's influence—such as enforcing branch protection at the repository layer, rotating credentials before tool attachment, and installing budget limits and kill switches for autonomous runs36. Start here: [OWASP's Agentic AI Maturity Model: A CISO Guide](https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/) | Hub: [CSA Agentic NIST AI RMF Profile](https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/)36.

Ken Huang — Cloud Security Alliance & DistributedApps.ai (Thought Leader · Technical Builder & Engineer · Advanced · Free) As CEO of DistributedApps.ai and a research lead within CSA's AI Safety Initiative, Ken Huang authored the MAESTRO (Multi-Agent Environment, Security, Threat, Risk, and Outcome) threat-modeling methodology in early 2025 and expanded its operational playbooks through 202646. His writing moves security teams beyond static application threat models to evaluate multi-agent delegation chains and automate agent red-teaming inside CI/CD workflows47. Start here: [Applying MAESTRO to Real-World Agentic AI Threat Models: From Framework to CI/CD Pipeline](https://cloudsecurityalliance.org/blog/2026/02/11/applying-maestro-to-real-world-agentic-ai-threat-models-from-framework-to-ci-cd-pipeline) | Hub: [CSA MAESTRO Portal](https://labs.cloudsecurityalliance.org/maestro/)46.

Navrina Singh — Credo AI (Thought Leader · Executive & Policy · Intermediate · Freemium) Credo AI founder and CEO Navrina Singh focuses on translating regulatory mandates—such as the EU AI Act and NIST standards—into automated controls at the agent execution harness37. Her 2025–2026 governance briefings and webinars with enterprise practitioners detail how to surface unmonitored shadow AI agents, bind permissions to explicit business owners, and maintain continuous observability37. Start here: [Agent Governance Configuration: A Framework for Governing Autonomous AI Agents at the Harness](https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness) | Hub: [Credo AI](https://www.credo.ai/)37.

### Pillar 2: Municipal & Public-Sector AI Enablement

State agencies, counties, and municipalities operate under structural realities that generic enterprise AI advice overlooks: public-records laws, strict procurement rules, lean IT staffing, algorithmic impact mandates, and non-delegable democratic accountability5. While NASCIO's 2026 State CIO Survey reports that 78% of U.S. states now use an AI governance framework (up from 65% in 2025) and 98% have enterprise AI policies or procedures, dedicated oversight staffing and local municipal readiness remain uneven5. The eleven resources in Pillar 2 supply public-sector contract clauses, workflow boundary maps, free procurement training for non-technical civil servants, and verified local case studies—ranging from Honolulu reducing permit prescreening from six months to roughly three days to Sullivan County cutting routine 311 call volume by 62% while preserving human authority over complex cases5.

| Name / Resource Title | Affiliation / Organization | Entry Type | Target Audience | Skill Level | Access / Cost | Card Summary | Best Starting Point | Primary URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AI Playbook for State and Local Governments (Jansen Weaver) | Hoover Institution Veteran Fellowship Program | Playbook/Framework | Executive & Policy | Foundational | Free | Synthesizes 194 real city, county, and state AI deployments into a gated seven-step implementation roadmap anchored on human judgment by design5. Includes role-specific guides for elected officials, city managers, CIOs, and procurement officers alongside 16 plug-and-play contract addenda and boundary templates5. | [7-Step Implementation Roadmap](https://governmentaiplaybook.org/#roadmap)5 | [Government AI Playbook](https://governmentaiplaybook.org/)5 |
| GovAI Coalition Templates & Municipal Governance Suite | City of San José & GovAI Coalition | Playbook/Framework | Executive & Policy | Intermediate | Free | Offers an open-source repository of agency-tested AI governance policies, vendor assessments, system inventories, and elected-official checklists led by the City of San José80. Local governments use these templates to establish procurement guardrails without drafting legal and technical standards from scratch82. | [San José AI Governance Handbook](https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/)83 | [GovAI Coalition Templates](https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources)82 |
| Beth Simone Noveck | Burnes Center for Social Change & InnovateUS | Thought Leader | Executive & Policy | Foundational | Free | Directs Northeastern University's Burnes Center and founded InnovateUS, which has trained more than 250,000 public-sector workers in practical digital and AI skills84. Her Reboot Democracy research and Fall 2026 Observatory of Public Sector AI track how civil servants turn AI curiosity into governed capability86. | [From Curiosity to Capability Report](https://rebootdemocracy.ai/blog/public-sector-ai-observatory-curiosity-to-capability)87 | [InnovateUS Home](https://innovate-us.org/)88 |
| InnovateUS: Responsible AI & Public-Sector Procurement Courses | InnovateUS | Course | General / Non-Technical Staff | Foundational | Free | Delivers free, self-paced courses and live workshops built specifically for state, county, and municipal employees with no technical prerequisites33. Its Fall 2026 procurement series walks legal, finance, and operations staff through scoping RFPs and evaluating vendor AI tools responsibly28. | [AI for Public-Sector Procurement (Fall 2026)](https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026)33 | [Responsible AI Course](https://innovate-us.org/course/responsible-ai-for-public-organizations)28 |
| Santiago "Santi" Garcés | City of Boston & Burnes Center for Social Change | Hands-On Trainer | People Manager & Change Lead | Foundational | Free | Spearheaded Boston's early municipal generative AI guidelines and leads practical workshops for public agencies on policy design and procurement evaluation33. He teaches department managers how to pair safe staff experimentation with clear accountability for public service delivery90. | [GenAI Policy for Your Jurisdiction Workshop](https://innovate-us.org/generative-ai-policy-for-your-jurisdiction)91 | [Burnes Center Profile](https://burnes.northeastern.edu/people/santi-garces-2/)94 |
| NACo AI County Compass | National Association of Counties (NACo) | Playbook/Framework | Executive & Policy | Foundational | Free | Equips county commissioners, executives, and agency leads with a comprehensive toolkit covering county-level AI ethics, policy adoption, infrastructure, and workforce readiness95. Its companion case-study library documents practical county deployments across health, human services, permitting, and administration98. | [County Innovations and Use Cases](https://www.naco.org/resource/artificial-intelligence-and-genai-motion-county-innovations-and-use-cases)98 | [NACo AI County Compass](https://www.naco.org/resource/ai-county-compass-comprehensive-toolkit-local-governance-and-implementation-artificial)95 |
| NASCIO State CIO & Agentic AI Resource Center | National Association of State Chief Information Officers (NASCIO) | Playbook/Framework | Executive & Policy | Intermediate | Free | Benchmarks enterprise AI governance, Chief AI Officer authority, data readiness, and emerging agentic AI deployments across U.S. states and territories78. Public-sector IT leaders rely on its 2026 surveys and dedicated agentic AI report to align state-local cybersecurity, privacy, and workforce priorities100. | [NASCIO 2026 Agentic AI Report](https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf)100 | [NASCIO AI Resource Center](https://www.nascio.org/resources/resource-center/artificial-intelligence/)103 |
| City AI Connect | Bloomberg Philanthropies & Johns Hopkins GovEx | Playbook/Framework | General / Non-Technical Staff | Foundational | Free | Connects municipal staff across hundreds of cities in a peer-learning community and experimentation sandbox launched with Johns Hopkins Center for Government Excellence104. Members compare real resident-service pilots, such as proactive multilingual assistants and 311 workflow tools, to accelerate safe local adoption105. | [Advancing Mayoral Ambition & Innovation](https://bloombergcities.jhu.edu/news/advancing-mayoral-ambition-and-public-innovation-2025)107 | [City AI Connect](https://cityaiconnect.jhu.edu/)105 |
| Data-Smart City Solutions (Stephen Goldsmith) | Ash Center, Harvard Kennedy School | Podcast/Newsletter/Channel | Executive & Policy | Intermediate | Free | Serves as a municipal research clearinghouse and podcast led by former Mayor Stephen Goldsmith examining data architecture, civic trust, and local AI operations108. Its 2025 and 2026 analyses show how cross-functional city teams prepare civic data infrastructure for agentic workflows that reduce resident bureaucracy111. | [AI-Ready Civic Infrastructure](https://datasmart.hks.harvard.edu/ai-ready-civic-infra)111 | [Data-Smart AI Hub](https://datasmart.hks.harvard.edu/artificial-intelligence)112 |
| Beeck Center for Social Impact + Innovation | Georgetown University | Playbook/Framework | People Manager & Change Lead | Intermediate | Free | Operates the open-access Digital Government Hub and runs applied state and local research on human-centered public service delivery114. Its experiments with AI-powered "Rules as Code" demonstrate how agencies can modernize complex public-benefits administration without sacrificing accuracy or equity117. | [AI-Powered Rules as Code Report](https://beeckcenter.georgetown.edu/report/ai-powered-rules-as-code-experiments-with-public-benefits-policy/)117 | [Beeck Center](https://beeckcenter.georgetown.edu/)116 |
| AI Center for Government | Partnership for Public Service | Hands-On Trainer | People Manager & Change Lead | Foundational | Freemium | Builds AI leadership, literacy, and operational talent across federal, state, and local agencies through cohorts, webinars, and its annual Public Service AI Summit119. Agency managers can adapt its published internal AI use guidelines and case-study briefings to structure people-centered public-sector rollouts122. | [Public Service AI Use Policy & Guidelines](https://aicenterforgovernment.org/2025/08/28/partnership-for-public-service-ai-use-policy-and-guidelines/)123 | [AI Center for Government](https://aicenterforgovernment.org/)119 |

#### Standout Profiles: Pillar 2

AI Playbook for State and Local Governments (Jansen Weaver) — Hoover Institution Veteran Fellowship Program (Playbook/Framework · Executive & Policy · Foundational · Free) Developed as an independent 2025–2026 capstone at the Hoover Institution based on 194 documented state, county, and municipal AI implementations, this operational toolkit prevents vendor-driven mistakes by enforcing strict prerequisite gates before procurement5. It pairs standalone guides for elected officials, city/county managers, CIOs, and legal/procurement officers with 16 editable templates—including a five-clause AI Contract Addendum (covering data ownership, training prohibition, audit/override access, output liability, and update notice), a Workflow Integration & Boundary Map, and a Human-in-the-Loop Override Log5. Start here: [The 7-Step Implementation Roadmap](https://governmentaiplaybook.org/#roadmap) | Hub: [Government AI Playbook](https://governmentaiplaybook.org/)5.

GovAI Coalition Templates & Municipal Governance Suite — City of San José & GovAI Coalition (Playbook/Framework · Executive & Policy · Intermediate · Free) Coordinated by the City of San José alongside thousands of public-sector practitioners across municipal and county agencies, the GovAI Coalition maintains an open suite of policy templates, vendor fact sheets, system registries, and the 2025 San José AI Governance Handbook80. Paired with its AI Governance Checklist for Elected Officials (co-developed with the Center for Democracy & Technology), it enables resource-constrained cities to stand up transparent review processes immediately81. Start here: [San José AI Governance Handbook](https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/) | Hub: [GovAI Coalition Templates & Resources](https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources)82.

InnovateUS: Responsible AI & Public-Sector Procurement Courses — InnovateUS (Course · General / Non-Technical Staff · Foundational · Free) Built specifically for civil servants across state and local agencies—including jurisdictions like Washington, D.C. that mandate workforce-wide responsible AI training—InnovateUS delivers zero-cost, plain-language asynchronous courses and recorded practitioner workshops28. Its Fall 2026 AI for Public-Sector Procurement series brings together municipal innovators such as Santiago Garcés and state procurement leaders to evaluate contract analytics, RFP drafting assistants, and AI-enabled ERP modules33. Start here: [AI for Public-Sector Procurement Workshop Series (Fall 2026)](https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026) | Hub: [Responsible AI for Public Organizations](https://innovate-us.org/course/responsible-ai-for-public-organizations)28.

NASCIO State CIO & Agentic AI Resource Center — National Association of State Chief Information Officers (NASCIO) (Playbook/Framework · Executive & Policy · Intermediate · Free) Artificial intelligence, generative AI, and agentic AI top NASCIO's 2026 State CIO Top 10 Priorities across 51 surveyed state and territory CIOs101. NASCIO's March 2026 Agentic AI Report and 2026 State AI Officer Survey provide candid empirical visibility into how state governments structure Chief AI Officer authority, close data-readiness gaps, and govern autonomous workflows across agency boundaries77. Start here: [NASCIO 2026 Agentic AI Report](https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf) | Hub: [NASCIO AI Resource Center](https://www.nascio.org/resources/resource-center/artificial-intelligence/)100.

### Pillar 3: AI-Centered Teams & Organizational Change

Placing agents at the center of daily operations exposes what Microsoft WorkLab's 2026 Work Trend Index calls the Transformation Paradox: 65% of surveyed AI users fear falling behind if they do not adapt quickly, yet 45% report it feels safer to focus on existing goals rather than redesign work, and only 13% say they are rewarded for reinventing workflows when early experiments miss targets4. In software engineering, Google Cloud's 2025 DORA report identifies a parallel dynamic, describing AI as an organizational amplifier that magnifies high-performing teams' strengths while compounding instability and failed-deployment recovery friction in fragmented systems21. Similarly, Gergely Orosz's industry reporting warns engineering leaders against "tokenmaxxing" leaderboards and top-down AI usage targets that incentivize visible token burn over maintainable software126.

![](images/image4.png)

Observational survey findings from Microsoft's global study of 1,800 workers reinforce these cohort gaps: when people managers actively modeled AI use, employees reported a 17-point lift in perceived AI value, a 22-point lift in critical thinking about AI outputs, and a 30-point lift in trust in agentic AI, while psychological safety around experimentation corresponded to 1.4x higher frequency of agentic AI use4. Across product and engineering teams, Birgitta Böckeler, Marty Cagan, and Teresa Torres highlight a complementary shift in role craft: as coding and research agents accelerate execution, human responsibility concentrates on upstream problem discovery, specification clarity, and automated verification harnesses ("guides and sensors")8.

| Name / Resource Title | Affiliation / Organization | Entry Type | Target Audience | Skill Level | Access / Cost | Card Summary | Best Starting Point | Primary URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ethan Mollick (One Useful Thing & Wharton GAIL) | Wharton School, University of Pennsylvania | Thought Leader | People Manager & Change Lead | Foundational | Free | Co-directs Wharton Generative AI Labs and writes One Useful Thing, translating empirical studies on human-AI collaboration into actionable workplace guidance131. His work on the "jagged frontier" helps managers identify which tasks to delegate to agents and how AI reshapes team expertise133. | [Where AI Stands Heading into 2026](https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/)137 | [One Useful Thing](https://www.oneusefulthing.org/)132 |
| DORA — AI-Assisted SDLC Research | Google Cloud DORA | Playbook/Framework | People Manager & Change Lead | Intermediate | Free | Investigates how AI adoption impacts software delivery throughput, stability, failed-deployment recovery, and developer well-being across thousands of engineering teams20. Engineering leaders use its 2025 report and ROI framework to fix verification and platform bottlenecks amplified by AI coding tools30. | [2025 DORA AI-Assisted SDLC Report](https://dora.dev/dora-report-2025/)30 | [DORA AI Research Hub](https://dora.dev/ai/)138 |
| Microsoft WorkLab — Work Trend Index | Microsoft WorkLab | Playbook/Framework | Executive & Policy | Foundational | Free | Combines global worker surveys and productivity telemetry to define the "Frontier Firm" blueprint built around human-agent teams and outcome-based Work Charts139. Its 2025 and 2026 annual reports quantify how manager modeling, psychological safety, and shared team standards unlock workforce agency4. | [2026 Work Trend Index Annual Report](https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization)4 | [Work Trend Index Hub](https://www.microsoft.com/en-us/worklab/work-trend-index)142 |
| Birgitta Böckeler | Thoughtworks & martinfowler.com | Thought Leader | Technical Builder & Engineer | Advanced | Free | Leads AI-assisted software delivery analysis at Thoughtworks, writing deeply practical essays on martinfowler.com about coding agents in real engineering loops143. She coined key mental models around "harness engineering" and "guides and sensors" to help teams supervise autonomous code changes safely8. | [Harness Engineering](https://martinfowler.com/articles/harness-engineering.html)8 | [Exploring GenAI Series](https://martinfowler.com/articles/exploring-gen-ai.html)143 |
| Marty Cagan | Silicon Valley Product Group (SVPG) | Thought Leader | People Manager & Change Lead | Intermediate | Free | Advises product executives on how generative and agentic AI alter empowered product teams, rapid experimentation, and cross-functional autonomy129. His 2025 and 2026 essays explain why AI collapses traditional handoffs and elevates discovery skills in the emerging "Product Creator" role129. | [AI and the Future of the Product Role](https://www.svpg.com/ai-and-the-future-of-the-product-role/)129 | [Marty Cagan Archive](https://www.svpg.com/author/marty/)148 |
| Karim R. Lakhani | HBS AI Institute, Harvard Business School | Thought Leader | Executive & Policy | Intermediate | Free | Chairs the HBS AI Institute (formerly the Digital Data Design Institute at Harvard), leading field experiments on how AI shifts from an individual tool to a cross-functional teammate149. His research demonstrates how AI breaks down R&D and business silos while requiring executives to redesign operating models139. | [The Jagged Frontier of Deployment (2026 Talk)](https://www.youtube.com/watch?v=Umopg_AxR_Y)154 | [HBS AI Institute Profile](https://aiinstitute.hbs.edu/our-team/karim-r-lakhani/)151 |
| Gergely Orosz (The Pragmatic Engineer) | The Pragmatic Engineer | Podcast/Newsletter/Channel | People Manager & Change Lead | Intermediate | Freemium | Reports from inside technology companies on how engineering teams build, evaluate, and govern coding agents across production codebases127. He challenges vanity token-spending targets and explains why orchestrating coding agents pushes engineers toward broader product and architectural ownership127. | [State of Software Engineering 2026 Talk](https://www.youtube.com/watch?v=kuiXa1YmJME)156 | [The Pragmatic Engineer](https://blog.pragmaticengineer.com/author/gergely/)155 |
| Teresa Torres (Product Talk) | Product Talk | Hands-On Trainer | People Manager & Change Lead | Intermediate | Freemium | Trains product managers, designers, and tech leads to integrate Claude Code workflows and AI-assisted opportunity solution trees into continuous discovery157. She teaches a disciplined workflow where humans synthesize customer interviews first before comparing insights with AI to prevent blind shipping130. | [AI Opportunity Solution Trees](https://www.producttalk.org/ai-opportunity-solution-trees/)159 | [Product Talk](https://www.producttalk.org/)161 |
| Gene Kim & Steve Yegge | IT Revolution | Thought Leader | People Manager & Change Lead | Intermediate | Paid | Co-authored Vibe Coding, examining how chat and coding agents transform developer workflows from manual line-by-line typing to intent-driven software creation12. Drawing on DevOps history and large-scale systems experience, they show engineering leaders how modularity and fast feedback loops keep AI-generated software production-grade12. | [Vibe Coding Overview Article](https://itrevolution.com/articles/vibe-coding-the-revolutionary-approach-transforming-software-development/)165 | [Vibe Coding Book Page](https://itrevolution.com/product/vibe-coding-book/)12 |
| Building Effective Human-Agent Teams (Claude Academy) | Anthropic | Course | People Manager & Change Lead | Intermediate | Free | Guides team leads and change managers through a focused 45-minute curriculum on structuring shared human-agent workflows and oversight norms11. Learners earn a free completion badge while establishing practical rules for task delegation, review checkpoints, and team-wide AI fluency11. | [Building Effective Human-Agent Teams](https://academy.claude.com/courses/building-effective-human-agent-teams)14 | [Claude Academy AI Fluency](https://academy.claude.com/collections/ai-fluency)14 |

#### Standout Profiles: Pillar 3

Ethan Mollick (One Useful Thing & Wharton GAIL) — Wharton School, University of Pennsylvania (Thought Leader · People Manager & Change Lead · Foundational · Free) Wharton professor and Generative AI Labs co-director Ethan Mollick pairs peer-reviewed organizational research—examining how AI alters performance enhancement, expertise integration, and social collaboration—with widely read essays for managers131. Moving beyond early chatbot prompting, his 2025–2026 commentary focuses on delegating multi-step tasks to agentic workflows across an uneven "jagged frontier" of capability135. Start here: [Where Artificial Intelligence Stands Heading into 2026](https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/) | Hub: [One Useful Thing](https://www.oneusefulthing.org/)132.

DORA — AI-Assisted SDLC Research — Google Cloud DORA (Playbook/Framework · People Manager & Change Lead · Intermediate · Free) Rather than evaluating coding assistants strictly by lines of code generated, DORA's 2025 State of AI-Assisted Software Development and companion ROI of AI-Assisted Software Development frameworks measure end-to-end software delivery stability, deployment recovery times, and organizational tensions21. Its ongoing insights (including essays on balancing AI tensions and avoiding "tokenmaxxing") give engineering VPs empirical guardrails for redesigning code review and CI verification19. Start here: [2025 DORA State of AI-Assisted Software Development Report](https://dora.dev/dora-report-2025/) | Hub: [DORA AI Research Hub](https://dora.dev/ai/)30.

Birgitta Böckeler — Thoughtworks & martinfowler.com (Thought Leader · Technical Builder & Engineer · Advanced · Free) As a Distinguished Engineer and AI-assisted delivery specialist at Thoughtworks, Birgitta Böckeler authors the flagship Exploring GenAI series on martinfowler.com143. Her 2025–2026 articles—covering context engineering for coding agents, "guides and sensors," harness engineering, and humans-and-agents in software loops—give senior engineers rigorous architectural vocabulary for increasing agent autonomy without sacrificing codebase integrity8. Start here: [Harness Engineering](https://martinfowler.com/articles/harness-engineering.html) | Hub: [Exploring GenAI Series on martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai.html)8.

Microsoft WorkLab — Work Trend Index — Microsoft WorkLab (Playbook/Framework · Executive & Policy · Foundational · Free) Combining global worker surveys, LinkedIn Economic Graph labor data, and aggregated Microsoft 365 telemetry, WorkLab's 2025 (The Year the Frontier Firm Is Born) and 2026 (Agents, Human Agency, and the Opportunity for Every Organization) annual reports map how human-agent teams reshape organizational design139. They introduce actionable planning concepts—including the "human-agent ratio," outcome-driven Work Charts, and team-level Communities of Practice—that change leads can adapt across business functions4. Start here: [2026 Work Trend Index Annual Report](https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization) | Hub: [Microsoft Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index)4.

### Pillar 4: Hands-On Agentic Engineering & Development

Across 2025 and 2026, production agentic engineering converged around a pragmatic architectural consensus: reliable systems rarely rely on unconstrained, black-box autonomous loops2. Instead, experienced builders prioritize simplicity first (starting with deterministic workflows before escalating to open-ended agents), context engineering (preventing context-window bloat and "context rot" via isolated subagents and on-demand tool loading), standardized connectivity via the Model Context Protocol (donated by Anthropic to the Linux Foundation's vendor-neutral Agentic AI Foundation in December 2025), strict schema validation (PydanticAI, Instructor), and trace-level evaluations gated before every model or harness change2.

![](images/image3.png)

Anthropic's engineering guides explain why this layered architecture matters operationally: naive MCP clients that preload hundreds of tool definitions and pass bulky intermediate transcripts (such as a 50,000-token meeting log) repeatedly through the model inflate cost, latency, and copy mistakes, whereas pairing MCP with sandboxed code execution lets agents load tools on demand and route sensitive PII deterministically without exposing it to the model171. The eleven working builders and open-source maintainers below provide field-tested playbooks for implementing, typing, orchestrating, and evaluating these systems.

| Name / Resource Title | Affiliation / Organization | Entry Type | Target Audience | Skill Level | Access / Cost | Card Summary | Best Starting Point | Primary URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Simon Willison | Datasette (Independent Open-Source Developer) | Thought Leader | Technical Builder & Engineer | Intermediate | Free | Documents daily experiments with coding agents, CLI harnesses, Model Context Protocol tools, and prompt-injection defenses on one of software engineering's highest-signal blogs6. He draws a sharp practical boundary between disciplined "agentic engineering" backed by automated tests and unreviewed vibe coding176. | [2026 in LLMs So Far](https://simonwillison.net/2026/Sep/27/2026-in-llms-so-far/)179 | [Simon Willison Weblog](https://simonwillison.net/entries/)180 |
| Anthropic Engineering Guides: Building Effective Agents & Tools | Anthropic | Playbook/Framework | Technical Builder & Engineer | Intermediate | Free | Defines the industry's core compositional patterns—from prompt chaining, routing, and orchestrator-workers to open-ended coding agents—while advocating minimal framework bloat2. Companion deep dives teach developers how to design ergonomic agent-computer interfaces and cut token overhead using code execution with MCP2. | [Code Execution with MCP](https://www.anthropic.com/research/code-execution-with-mcp)171 | [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)2 |
| Model Context Protocol (MCP) & Agentic AI Foundation | Agentic AI Foundation (Linux Foundation) | Playbook/Framework | Technical Builder & Engineer | Intermediate | Free | Maintains the universal open standard and official Python/TypeScript SDKs for connecting AI agents to external databases, repositories, and enterprise APIs9. Governed under the Linux Foundation since December 2025, its 2026 roadmap advances transport scalability, enterprise authentication, and inter-agent communication173. | [MCP Official GitHub & SDKs](https://github.com/modelcontextprotocol)9 | [AAIF MCP Project Hub](https://aaif.io/projects/model-context-protocol)186 |
| Dex Horthy (12-Factor Agents & Context Engineering) | HumanLayer | Hands-On Trainer | Technical Builder & Engineer | Advanced | Free | Authored the widely adopted 12-Factor Agents open-source blueprint and coined practical workflows for context engineering in complex production codebases32. He teaches engineers to break black-box agent frameworks into explicit state, structured outputs, small deterministic loops, and isolated research subagents170. | [12-Factor Agents GitHub Repo](https://github.com/humanlayer/12-factor-agents)32 | [HumanLayer Resources](https://www.humanlayer.dev/blog/humanlayer-resources)187 |
| Hamel Husain & Shreya Shankar (AI Evals) | Parlance Labs & UC Berkeley | Hands-On Trainer | Technical Builder & Engineer | Intermediate | Freemium | Trained over 5,000 engineers and product managers—including teams at frontier labs—on systematic error analysis and domain-specific AI evaluations7. Their open FAQ, free email series, and O'Reilly book Evals for AI Engineers replace generic benchmark scores with production trace debugging and validated LLM judges7. | [Comprehensive AI Evals FAQ](https://hamel.dev/blog/posts/evals-faq/)7 | [AI Evals Resource Hub](https://ai-evals.com/)195 |
| Chip Huyen | Independent Author & Educator | Thought Leader | Technical Builder & Engineer | Intermediate | Freemium | Wrote the bestselling 2025 O'Reilly reference AI Engineering, establishing a rigorous systems-design blueprint for building applications atop foundation models172. Her work gives developers enduring engineering patterns for evaluation gates, non-determinism, RAG, agent loops, latency optimization, and dataset quality172. | [AI Engineering GitHub & Study Notes](https://github.com/chiphuyen/aie-book)197 | [Chip Huyen Books](https://huyenchip.com/books/)196 |
| Harrison Chase | LangChain | Thought Leader | Technical Builder & Engineer | Intermediate | Free | Co-founded LangChain and leads the architectural evolution of LangGraph stateful orchestration, proactive "ambient agents," and long-horizon "Deep Agents"199. His technical writing and reference implementations demonstrate how background event-driven agents coordinate human-in-the-loop approvals without blocking workflows199. | [Introducing Ambient Agents](https://www.langchain.com/blog/introducing-ambient-agents)201 | [LangChain Engineering Blog](https://www.langchain.com/blog)203 |
| Samuel Colvin (PydanticAI) | Pydantic | Thought Leader | Technical Builder & Engineer | Intermediate | Free | Created Pydantic and PydanticAI (shipping v2.0 in June 2026), bringing type-safe Python engineering, schema validation, and dependency injection to agent development204. His tools pair agent tool-calling and sandboxed execution with real-time OpenTelemetry tracing in Pydantic Logfire205. | [Pydantic AI Architecture & V2 Overview](https://pydantic.dev/articles/pydantic-ai-v1)204 | [Samuel Colvin Profile](https://pydantic.dev/authors/samuel-colvin)206 |
| Jason Liu | Instructor (jxnl.co) | Hands-On Trainer | Technical Builder & Engineer | Advanced | Freemium | Created the open-source Instructor library for typed, schema-validated LLM outputs and advises engineering teams on measurable retrieval and agentic RAG209. His 2025–2026 technical indexes dissect how production coding agents manage context retrieval, tool ergonomics, and user feedback loops212. | [Context Engineering Index](https://jxnl.co/writing/2025/08/28/context-engineering-index/)212 | [jxnl.co](https://jxnl.co/)209 |
| Philipp Schmid | Google DeepMind | Thought Leader | Technical Builder & Engineer | Intermediate | Free | Works as a Staff Engineer on Gemini agents at Google DeepMind and publishes clear architectural tutorials on MCP servers, agent skills, and harness design215. His engineering guides show builders how to prevent context rot across multi-agent handoffs and add self-verification loops so agents require less babysitting174. | [Context Engineering Part 2](https://www.philschmid.de/context-engineering-part-2)174 | [Philipp Schmid Blog](https://www.philschmid.de/)215 |
| Jerry Liu (LlamaIndex) | LlamaIndex | Thought Leader | Technical Builder & Engineer | Intermediate | Freemium | Co-founded LlamaIndex and pioneered "Agentic Document Workflows" that combine multimodal OCR parsing with event-driven orchestration over complex enterprise files220. Follow his talks and architecture posts to move beyond brittle naive RAG toward multi-step agents that extract, cross-check, and act on unstructured documents220. | [Adopting Agentic Document Workflows](https://www.llamaindex.ai/blog/beyond-chatbots-adopting-agentic-document-workflows-for-enterprises)220 | [Jerry Liu Speaker Profile](https://ai.engineer/speakers/jerry-liu)225 |

#### Standout Profiles: Pillar 4

Anthropic Engineering Guides: Building Effective Agents & Tools — Anthropic (Playbook/Framework · Technical Builder & Engineer · Intermediate · Free) Anthropic's technical guides (Building Effective Agents, Writing Effective Tools for Agents — With Agents, and Code Execution with MCP) serve as a foundational engineering trilogy for agent architecture2. They show developers how to progress methodically from single augmented LLM calls and five composable workflow patterns (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer) to poka-yoked tool interfaces and token-efficient MCP execution2. Start here: [Code Execution with MCP: Building More Efficient Agents](https://www.anthropic.com/research/code-execution-with-mcp) | Hub: [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)2.

Dex Horthy (12-Factor Agents & Context Engineering) — HumanLayer (Hands-On Trainer · Technical Builder & Engineer · Advanced · Free) HumanLayer CEO Dex Horthy published the open-source 12-Factor Agents manifesto in April 2025—helping popularize the discipline of "Context Engineering" (Factor 3)—and followed it with Advanced Context Engineering for Coding Agents32. His workshops and conference talks ("No Vibes Allowed") demonstrate how to strip away opaque framework magic in favor of structured model outputs, explicit control flow, deterministic execution, and scoped research subagents170. Start here: [12-Factor Agents GitHub Repository](https://github.com/humanlayer/12-factor-agents) | Hub: [HumanLayer Engineering Resources](https://www.humanlayer.dev/blog/humanlayer-resources)32.

Hamel Husain & Shreya Shankar (AI Evals) — Parlance Labs & UC Berkeley (Hands-On Trainer · Technical Builder & Engineer · Intermediate · Freemium) Drawing on hands-on experience across more than 35 AI products and training over 5,000 practitioners (including engineers at OpenAI, Anthropic, Google, and Meta), Hamel Husain and Shreya Shankar teach the Analyze-Measure-Improve evaluation lifecycle7. Learners can start free via their extensive Evals FAQ and email course before advancing to their O'Reilly book (Evals for AI Engineers) or live cohort7. Start here: [Frequently Asked Questions (And Answers) About AI Evals](https://hamel.dev/blog/posts/evals-faq/) | Hub: [AI Evals Resource Hub](https://ai-evals.com/)7.

Model Context Protocol (MCP) & Agentic AI Foundation — Agentic AI Foundation (Linux Foundation) (Playbook/Framework · Technical Builder & Engineer · Intermediate · Free) Originally introduced by Anthropic in late 2024 and donated in December 2025 to the Linux Foundation's vendor-neutral Agentic AI Foundation (AAIF), MCP has become the universal connector standard for AI IDEs, enterprise assistants, and custom agents9. Its official repositories and 2026 roadmap cover Python and TypeScript SDKs, release-candidate migration guides, transport scalability, and enterprise governance9. Start here: [Model Context Protocol Official GitHub Organization](https://github.com/modelcontextprotocol) | Hub: [AAIF MCP Project Hub](https://aaif.io/projects/model-context-protocol)9.

Simon Willison — Datasette (Independent Open-Source Developer) (Thought Leader · Technical Builder & Engineer · Intermediate · Free) Creator of Datasette and the llm CLI ecosystem, Simon Willison writes daily link-blogs, PyCon talks, and architectural syntheses documenting real-world coding-agent harnesses (such as Claude Code and Codex), MCP tool-testing loops, and the "lethal trifecta" of prompt-injection data exfiltration6. His writing gives working developers an honest, hype-free filter on which agentic patterns hold up in daily production work175. Start here: [2026 in LLMs So Far](https://simonwillison.net/2026/Sep/27/2026-in-llms-so-far/) | Hub: [Simon Willison Weblog](https://simonwillison.net/entries/)179.

### Pillar 5: Courses, Keynote Speakers & Curated Learning Media

A complete organizational enablement portal pairs structured courses with credible keynote speakers who can align skeptical boards or non-technical workforces, alongside low-noise media channels that keep practitioners current after onboarding. Note that while university research centers and faculty figure prominently across Pillars 1–3 (such as Northeastern's InnovateUS, Wharton GAIL, Harvard Business School's AI Institute, and Georgetown's Beeck Center)84, standalone paid university degree certificates dedicated specifically to agentic AI were not represented in the vetted 2025–2026 practitioner sources; instead, hands-on technical and non-technical upskilling is led by open lab academies, open-source GitHub curricula, and intensive practitioner cohorts3. Pillar 5 clearly distinguishes free vs. freemium/paid and technical vs. non-technical options so portal users can filter by budget and coding background.

| Name / Resource Title | Affiliation / Organization | Entry Type | Target Audience | Skill Level | Access / Cost | Card Summary | Best Starting Point | Primary URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Agentic AI (DeepLearning.AI — Andrew Ng) | DeepLearning.AI | Course | Technical Builder & Engineer | Intermediate | Freemium | Teaches intermediate Python developers how to implement reflection, tool use, MCP connections, planning, and multi-agent patterns in plain Python without heavy framework lock-in3. Updated in fall 2026, the curriculum weaves trace-based error analysis and component evaluations throughout its labs while allowing free video auditing3. | [Module 1 & Syllabus on Coursera](https://www.coursera.org/learn/dlai-agentic-ai)234 | [DeepLearning.AI Agentic AI](https://www.deeplearning.ai/courses/agentic-ai)3 |
| AI Fluency: Framework and Foundations (Claude Academy) | Anthropic | Course | General / Non-Technical Staff | Foundational | Free | Equips non-technical staff, educators, and nonprofit teams with a structured 4D framework for collaborating with AI systems effectively, ethically, and safely11. Learners complete 14 self-paced lessons and a quiz to earn a free completion badge, with companion role tracks tailored for small businesses, educators, and builders11. | [AI Fluency Core Course](https://academy.claude.com/courses/ai-fluency-framework-foundations)14 | [Claude Academy Catalog](https://academy.claude.com/courses)14 |
| Introduction to Model Context Protocol (Claude Academy) | Anthropic | Course | Technical Builder & Engineer | Intermediate | Free | Walks developers through building Model Context Protocol servers and clients from scratch in Python using MCP's three core primitives: tools, resources, and prompts167. Completing this 1-hour self-paced course and assessment unlocks a free badge and prepares engineers for the advanced production MCP module11. | [Introduction to MCP Course](https://academy.claude.com/courses/introduction-to-model-context-protocol)14 | [Claude Academy Home](https://academy.claude.com/)166 |
| Build with Andrew & AI Prompting for Everyone | DeepLearning.AI | Course | General / Non-Technical Staff | Foundational | Freemium | Pairs Andrew Ng's beginner-friendly 30-minute Build with Andrew app-creation tutorial for zero-code learners with his 7-hour AI Prompting for Everyone workflow course237. Non-technical staff gain hands-on confidence turning plain-English specifications into working tools and structured research outputs237. | [DeepLearning.AI Full Course Videos](https://www.youtube.com/playlist?list=PLkDaE6sCZn6Fowk0hfL5O5uZWWQegaQz5)239 | [DeepLearning.AI Course Catalog](https://www.deeplearning.ai/courses)237 |
| Hugging Face AI Agents Course | Hugging Face | Course | Technical Builder & Engineer | Intermediate | Free | Guides learners with basic Python skills through a free, interactive ~14-hour curriculum covering agent reasoning loops, tool use, and agentic RAG240. Participants build and deploy working agents across smolagents, LlamaIndex, and LangGraph to earn a free certificate of completion230. | [Unit 1: Understanding Agents](https://huggingface.co/learn/agents-course/en/unit1/introduction)244 | [Hugging Face Agents Course](https://huggingface.co/agents-course)230 |
| AI Agents for Beginners (Microsoft) | Microsoft | Course | Technical Builder & Engineer | Foundational | Free | Organizes 18 self-paced GitHub lessons that pair short video explainers with runnable code covering tool use, planning, MCP, multi-agent design, and local/cloud models231. Dedicated production modules introduce agent observability and evaluation tracing so beginners build safe habits early248. | [Lesson 10: Agents in Production](https://microsoft.github.io/ai-agents-for-beginners/10-ai-agents-production/)248 | [Microsoft AI Agents Repo](https://github.com/microsoft/ai-agents-for-beginners)231 |
| Ambient Agents with LangGraph (LangChain Academy) | LangChain | Course | Technical Builder & Engineer | Intermediate | Free | Teaches developers how to build, orchestrate, and evaluate a stateful background email agent from scratch using LangGraph and LangSmith249. The free project-based curriculum emphasizes human-in-the-loop interrupt patterns, persistent memory, and event-driven triggers over chat-only interfaces201. | [LangChain Academy GitHub Modules](https://github.com/langchain-ai/langchain-academy)251 | [Ambient Agents Course](https://academy.langchain.com/courses/ambient-agents)249 |
| AI Evals for Engineers & PMs (Parlance Labs Cohort) | Parlance Labs (Maven) | Course | Technical Builder & Engineer | Advanced | Paid | Delivers an intensive cohort-based training program led by Hamel Husain and Shreya Shankar for product and engineering teams shipping high-stakes AI agents10. Participants master the Analyze-Measure-Improve lifecycle, build custom code and LLM-as-a-judge evaluators, and debug multi-step production traces10. | [Definitive Guide to AI Evals Walkthrough](https://www.youtube.com/watch?v=J7N9FMouSKg)253 | [Maven AI Evals Cohort](https://maven.com/parlance-labs/evals)10 |
| Sol Rashidi | Sol Rashidi Advisory | Speaker | Executive & Policy | Foundational | Custom/Speaking | Served as the enterprise world's first Chief AI Officer in 2016, holds 10 patents, and wrote the executive handbook Your AI Survival Guide254. Boards and C-suites book her keynotes and readiness workshops for candid operational playbooks on selecting high-ROI AI deployments and preserving human critical thinking13. | [TEDxStanford & Keynote Videos](https://www.solrashidi.com/keynotes/)257 | [Sol Rashidi Official Site](https://www.solrashidi.com/)254 |
| Conor Grennan | AI Mindset (Former Chief AI Architect, NYU Stern) | Speaker | General / Non-Technical Staff | Foundational | Custom/Speaking | Founded Generative AI at NYU Stern and leads AI Mindset, training non-technical workforces and leaders to adopt AI through behavioral habit change rather than rigid prompt scripts258. Organizations engage him for high-energy keynotes and workshops that turn employee hesitation into everyday collaborative fluency259. | [Conor Grennan Behavioral AI Talk](https://www.youtube.com/watch?v=BGi6Jbc9wdU)263 | [AI Mindset About Page](https://www.ai-mindset.com/about)261 |
| Latent Space: The AI Engineer Podcast & Newsletter | Latent Space (Shawn "swyx" Wang) | Podcast/Newsletter/Channel | Technical Builder & Engineer | Advanced | Free | Hosted by Shawn "swyx" Wang and technical co-hosts, serving as the flagship long-form podcast and daily briefing network for working AI engineers264. Episodes feature unscripted architectural deep dives with lab researchers, coding-agent creators, and infrastructure leads without marketing fluff264. | [AI Engineer World's Fair 2026 Trends](https://latent.space/p/aiewf26trends/)269 | [Latent Space](https://latent.space/)267 |
| How I AI with Claire Vo | ChatPRD / How I AI | Podcast/Newsletter/Channel | General / Non-Technical Staff | Foundational | Free | Hosted by product leader Claire Vo, featuring weekly live screen-share tutorials where builders, managers, and operators demonstrate exactly how they use AI tools at work270. Viewers walk away with concrete, copyable multi-step workflows for document drafting, personal automation, prototyping, and team rollouts270. | [How I AI Video Workflow Library](https://www.youtube.com/@howiaipodcast/videos)271 | [How I AI Hub](https://www.chatprd.ai/how-i-ai)270 |
| AI Engineer YouTube Channel & World's Fair Archive | AI Engineer | Podcast/Newsletter/Channel | Technical Builder & Engineer | Advanced | Free | Publishes full technical sessions, workshops, and paper clubs from the AI Engineer World's Fair (7,500+ attendees in 2026) and AI Engineer Europe127. Engineering teams use this free video library to study real-world production postmortems on agent harnesses, model swaps, MCP security, and evals269. | [World's Fair 2026 Main Stage Stream](https://www.youtube.com/watch?v=htM02KMNZnk)279 | [AI Engineer Hub](https://ai.engineer/)280 |

#### Standout Profiles: Pillar 5

Agentic AI (DeepLearning.AI — Andrew Ng) — DeepLearning.AI (Course · Technical Builder & Engineer · Intermediate · Freemium) Updated in September–October 2026, Andrew Ng's five-module curriculum teaches intermediate Python developers how reflection, tool calling, MCP integrations, planning, and multi-agent workflows operate in plain Python before introducing high-level abstractions3. Learners can watch the ~10 hours of video lessons free on DeepLearning.AI, or unlock graded labs, interactive assignments, and a completion certificate (~23 hours total study time on Coursera, or 
![](images/image1.png)
30/month via DeepLearning.AI Pro)3. Start here: [Agentic AI Syllabus & Module 1 on Coursera](https://www.coursera.org/learn/dlai-agentic-ai) | Hub: [DeepLearning.AI Agentic AI](https://www.deeplearning.ai/courses/agentic-ai)3.

AI Fluency: Framework and Foundations (Claude Academy) — Anthropic (Course · General / Non-Technical Staff · Foundational · Free) Part of Anthropic's 27-to-28-course free catalog on academy.claude.com, AI Fluency: Framework and Foundations (~4 hours, 14 lessons plus quiz) teaches a tool-agnostic 4D framework for collaborating with AI systems effectively, efficiently, ethically, and safely11. Portal curators can also link learners directly to eight role-adapted versions—including tracks for educators, nonprofits, small businesses, students, creative professionals, builders, and facilitators—all awarding free completion badges without requiring a paid subscription14. Start here: [AI Fluency: Framework and Foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations) | Hub: [Claude Academy Course Catalog](https://academy.claude.com/courses)14.

Sol Rashidi — Sol Rashidi Advisory (Speaker · Executive & Policy · Foundational · Custom/Speaking) Having served as an enterprise Chief AI Officer starting in 2016 alongside executive leadership roles across Fortune 100 companies and AWS, Sol Rashidi brings pragmatic operational scrutiny to boardroom and C-suite events254. Her keynotes (including her TEDxStanford talk on thinking better rather than faster with AI) and executive readiness workshops focus on escaping low-value pilot traps, safeguarding workforce judgment, and tying deployments to measurable P&L outcomes13. Start here: [TEDxStanford & Executive Keynote Archive](https://www.solrashidi.com/keynotes/) | Hub: [Sol Rashidi Official Site](https://www.solrashidi.com/)254.

Latent Space: The AI Engineer Podcast & Newsletter — Latent Space (Shawn "swyx" Wang) (Podcast/Newsletter/Channel · Technical Builder & Engineer · Advanced · Free) Curated by Shawn "swyx" Wang—whose essay The Rise of the AI Engineer helped define the modern foundation-model engineering role—Latent Space combines daily technical news briefings with deep-dive interviews featuring frontier lab researchers, coding-agent architects, and evaluation specialists264. It provides senior builders a single high-signal feed for tracking harness engineering, context management, and benchmark trade-offs265. Start here: [AI Engineer World's Fair 2026 Engineering Trends Synthesis](https://latent.space/p/aiewf26trends/) | Hub: [Latent Space](https://latent.space/)267.

## 3. Role-Based Starter Playlists

To streamline onboarding on the e-learning portal, the four curated learning paths below sequence six directory entries per role in progressive order—guiding learners from foundational mental models and governance guardrails to workflow implementation and ongoing peer communities.

### Playlist 1: Municipal Executives & Policy Makers

City managers, county commissioners, agency directors, and municipal CIOs face a critical sequencing discipline: as documented in the Government AI Playbook, the most damaging public-sector AI failures occur when agencies engage vendors before defining workflow bottlenecks or launch pilots before establishing acceptable-use boundaries and enforceable contract provisions5. This 100% free learning path equips public-sector leaders to establish pre-procurement gates, adopt agency-tested legal templates, benchmark county and state agentic rollouts, and modernize civic data infrastructure.

| Step | Directory Resource | Pillar & Entry Type | Access | Sequencing Goal & Actionable Takeaway | Direct Starting Link |
| --- | --- | --- | --- | --- | --- |
| 1 | AI Playbook for State and Local Governments (Jansen Weaver) | Municipal & Public Sector (Playbook/Framework) | Free | Adopt the 7-gate implementation sequence, review the Elected Officials & City Manager guides, and mandate the 5 vendor contract provisions5. | [7-Step Roadmap](https://governmentaiplaybook.org/#roadmap)5 |
| 2 | GovAI Coalition Templates & Municipal Governance Suite | Municipal & Public Sector (Playbook/Framework) | Free | Download municipal policy templates, embedded-AI inventory sheets, and the San José AI Governance Handbook to accelerate legal review82. | [San José Handbook](https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/)83 |
| 3 | Santiago "Santi" Garcés | Municipal & Public Sector (Hands-On Trainer) | Free | Complete a 90-minute practitioner workshop on drafting a local generative AI policy that pairs public accountability with safe staff experimentation90. | [Jurisdiction Policy Workshop](https://innovate-us.org/generative-ai-policy-for-your-jurisdiction)91 |
| 4 | NACo AI County Compass | Municipal & Public Sector (Playbook/Framework) | Free | Review county-tested use cases across permitting, 311 triage, and human services to scope bounded, high-value initial pilots95. | [County Use Cases](https://www.naco.org/resource/artificial-intelligence-and-genai-motion-county-innovations-and-use-cases)98 |
| 5 | NASCIO State CIO & Agentic AI Resource Center | Municipal & Public Sector (Playbook/Framework) | Free | Align local plans with how state CIOs and Chief AI Officers govern autonomous agents, privacy, and intergovernmental cybersecurity in 202678. | [2026 Agentic AI Report](https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf)100 |
| 6 | Data-Smart City Solutions (Stephen Goldsmith) | Municipal & Public Sector (Podcast/Newsletter/Channel) | Free | Follow ongoing municipal case studies on building cross-functional data teams and AI-ready civic infrastructure111. | [AI-Ready Civic Infra](https://datasmart.hks.harvard.edu/ai-ready-civic-infra)111 |

### Playlist 2: Team Leads & Change Managers

People managers, product directors, engineering leads, and Community of Practice facilitators sit at the fulcrum of organizational AI adoption4. This six-step track helps team leads resolve the Transformation Paradox, establish psychological safety and output quality standards, avoid counterproductive token-usage quotas, and redesign discovery and delivery loops.

| Step | Directory Resource | Pillar & Entry Type | Access | Sequencing Goal & Actionable Takeaway | Direct Starting Link |
| --- | --- | --- | --- | --- | --- |
| 1 | Microsoft WorkLab — Work Trend Index | AI-Centered Teams (Playbook/Framework) | Free | Diagnose where your team sits on the Frontier readiness spectrum and adopt the manager-modeling and CoP habits associated with higher AI impact4. | [2026 Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization)4 |
| 2 | Building Effective Human-Agent Teams (Claude Academy) | AI-Centered Teams (Course) | Free | Complete a focused 45-minute interactive course to set clear human-agent delegation boundaries, handoffs, and review checkpoints11. | [Human-Agent Teams Course](https://academy.claude.com/courses/building-effective-human-agent-teams)14 |
| 3 | Ethan Mollick (One Useful Thing & Wharton GAIL) | AI-Centered Teams (Thought Leader) | Free | Build intuition for the "jagged frontier" so your team delegates tasks where models excel while maintaining human scrutiny where models falter135. | [Where AI Stands for 2026](https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/)137 |
| 4 | DORA — AI-Assisted SDLC Research | AI-Centered Teams (Playbook/Framework) | Free | For engineering and ops managers: track downstream delivery stability and deployment recovery rather than raw AI output volume21. | [2025 DORA Report](https://dora.dev/dora-report-2025/)30 |
| 5 | Teresa Torres (Product Talk) | AI-Centered Teams (Hands-On Trainer) | Freemium | Institute human-first synthesis rituals so product and research teams accelerate discovery with AI without losing customer grounding130. | [AI Opportunity Trees](https://www.producttalk.org/ai-opportunity-solution-trees/)159 |
| 6 | Gergely Orosz (The Pragmatic Engineer) | AI-Centered Teams (Podcast/Newsletter/Channel) | Freemium | Stay current on real-world engineering rollouts and avoid adoption anti-patterns such as token-spending leaderboards127. | [2026 Industry State Talk](https://www.youtube.com/watch?v=kuiXa1YmJME)156 |

### Playlist 3: Non-Technical Staff Getting Started

Program analysts, HR and procurement specialists, administrative coordinators, and frontline civil servants do not need programming experience to collaborate effectively with AI assistants and workspace agents—they need realistic mental models of how language models fail, safe data-handling habits, and concrete workflow demonstrations33. Every core course, workshop, and video feed in this starter playlist can be accessed immediately at zero cost.

| Step | Directory Resource | Pillar & Entry Type | Access | Sequencing Goal & Actionable Takeaway | Direct Starting Link |
| --- | --- | --- | --- | --- | --- |
| 1 | AI Fluency: Framework and Foundations (Claude Academy) | Courses, Speakers & Media (Course) | Free | Build a structured 4D foundation in delegating, steering, verifying, and safely applying AI across everyday writing and analysis (awards free badge)11. | [AI Fluency Foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations)14 |
| 2 | Conor Grennan | Courses, Speakers & Media (Speaker) | Custom/Speaking (Free Video) | Overcome blank-page hesitation by adopting conversational, behavioral AI habits suited to non-technical specialists259. | [Behavioral AI Intro Video](https://www.youtube.com/watch?v=BGi6Jbc9wdU)263 |
| 3 | Build with Andrew & AI Prompting for Everyone | Courses, Speakers & Media (Course) | Freemium | Watch Andrew Ng's 30-minute zero-code app tutorial to practice turning plain-English task descriptions into working mini-applications237. | [Course Video Playlist](https://www.youtube.com/playlist?list=PLkDaE6sCZn6Fowk0hfL5O5uZWWQegaQz5)239 |
| 4 | InnovateUS: Responsible AI & Public-Sector Procurement Courses | Municipal & Public Sector (Course) | Free | Learn practical guardrails for using AI in administrative drafting, contract review, and RFP preparation without exposing sensitive records28. | [Procurement AI Series](https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026)33 |
| 5 | How I AI with Claire Vo | Courses, Speakers & Media (Podcast/Newsletter/Channel) | Free | Watch weekly live screen-shares showing how operators automate document prep, research synthesis, and multi-step workflows270. | [How I AI Video Library](https://www.youtube.com/@howiaipodcast/videos)271 |
| 6 | City AI Connect | Municipal & Public Sector (Playbook/Framework) | Free | For municipal employees: join a global peer community to compare safe frontline experiments and resident-service workflows105. | [City AI Connect Portal](https://cityaiconnect.jhu.edu/)105 |

### Playlist 4: Developers Transitioning to Agentic Engineering

Software engineers moving from deterministic backend services to agentic applications frequently over-complicate early architectures—adopting heavy multi-agent frameworks before writing a baseline evaluation suite or threat model2. This six-step technical track moves developers systematically from plain-Python workflow patterns and MCP server construction to deterministic harness engineering, trace-driven evaluations, and OWASP security hardening.

| Step | Directory Resource | Pillar & Entry Type | Access | Sequencing Goal & Actionable Takeaway | Direct Starting Link |
| --- | --- | --- | --- | --- | --- |
| 1 | Anthropic Engineering Guides: Building Effective Agents & Tools | Hands-On Agentic Engineering (Playbook/Framework) | Free | Learn when to choose composable workflows over autonomous agents, how to poka-yoke tool specs, and how to pair MCP with code execution2. | [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)2 |
| 2 | Agentic AI (DeepLearning.AI — Andrew Ng) | Courses, Speakers & Media (Course) | Freemium | Implement reflection, tool calling, planning, and multi-agent loops in plain Python so you understand the mechanics beneath any framework3. | [Agentic AI Syllabus](https://www.deeplearning.ai/courses/agentic-ai)3 |
| 3 | Introduction to Model Context Protocol (Claude Academy) | Courses, Speakers & Media (Course) | Free | Build working MCP servers and clients in Python using tools, resources, and prompts to standardize external data and API integrations14. | [Intro to MCP Course](https://academy.claude.com/courses/introduction-to-model-context-protocol)14 |
| 4 | Dex Horthy (12-Factor Agents & Context Engineering) | Hands-On Agentic Engineering (Hands-On Trainer) | Free | Refactor brittle agent prototypes into explicit state machines, structured outputs, controlled loops, and clean subagent context windows32. | [12-Factor Agents Repo](https://github.com/humanlayer/12-factor-agents)32 |
| 5 | Hamel Husain & Shreya Shankar (AI Evals) | Hands-On Agentic Engineering (Hands-On Trainer) | Freemium | Stand up trace-driven error analysis, component gates, and validated LLM judges before shipping model or prompt updates to production7. | [AI Evals FAQ Guide](https://hamel.dev/blog/posts/evals-faq/)7 |
| 6 | OWASP Top 10 for Agentic Applications (2026) | Governance & Strategy (Playbook/Framework) | Free | Audit your agent tools, memory stores, and privileges against goal hijacking, recursive tool abuse, and indirect prompt injection1. | [OWASP Agentic Top 10](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)1 |

## 4. Portal-Ready Data Export

The JSON array below contains all 55 vetted directory entries using the exact 10 standardized metadata fields (Name / Resource Title, Affiliation / Organization, Pillar, Entry Type, Target Audience, Skill Level, Access / Cost, Card Summary, Best Starting Point, and Primary URL). Every categorical value conforms to its specified schema enum, and Best Starting Point pairs the specific resource title and direct URL with — so frontend templates can split label text from the href target cleanly.

JSON

[
  {
    "Name / Resource Title": "OWASP Top 10 for Agentic Applications (2026)",
    "Affiliation / Organization": "OWASP GenAI Security Project",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Identifies the ten most critical security vulnerabilities in autonomous agent systems, including goal hijacking, tool misuse, privilege abuse, and memory poisoning. Security architects and builders use this peer-reviewed taxonomy to design least-agency guardrails and secure Model Context Protocol servers.",
    "Best Starting Point": "OWASP Top 10 for Agentic Applications for 2026 — https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/",
    "Primary URL": "https://genai.owasp.org/initiatives/agentic-security-initiative/"
  },
  {
    "Name / Resource Title": "NIST AI Risk Management Framework (AI RMF) & Profiles",
    "Affiliation / Organization": "National Institute of Standards and Technology (NIST)",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Provides the foundational voluntary standard in the United States for governing, mapping, measuring, and managing risks across the AI lifecycle. Its generative AI companion profile and April 2026 critical infrastructure concept note establish shared compliance baselines for both enterprises and public agencies.",
    "Best Starting Point": "Concept Note: AI RMF Profile on Trustworthy AI in Critical Infrastructure — https://www.nist.gov/programs-projects/concept-note-ai-rmf-profile-trustworthy-ai-critical-infrastructure",
    "Primary URL": "https://www.nist.gov/itl/ai-risk-management-framework"
  },
  {
    "Name / Resource Title": "Cloud Security Alliance (CSA) Agentic AI Safety Initiative",
    "Affiliation / Organization": "Cloud Security Alliance",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Translates NIST risk functions and OWASP threat taxonomies into concrete enterprise maturity tiers for autonomous agents. CISOs use its nine-tier Adoption Tier model to inventory shadow agents, enforce repository-layer controls, and require human sign-off on high-risk actions.",
    "Best Starting Point": "OWASP's Agentic AI Maturity Model: A CISO Guide — https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/",
    "Primary URL": "https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/"
  },
  {
    "Name / Resource Title": "Ken Huang",
    "Affiliation / Organization": "Cloud Security Alliance & DistributedApps.ai",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Created the MAESTRO seven-layer threat-modeling framework built specifically for multi-agent environments, tool invocation, and inter-agent trust boundaries. His practical guides show security and DevOps teams how to embed agentic threat modeling directly into CI/CD pipelines.",
    "Best Starting Point": "Applying MAESTRO to Real-World Agentic AI Threat Models: From Framework to CI/CD Pipeline — https://cloudsecurityalliance.org/blog/2026/02/11/applying-maestro-to-real-world-agentic-ai-threat-models-from-framework-to-ci-cd-pipeline",
    "Primary URL": "https://labs.cloudsecurityalliance.org/maestro/"
  },
  {
    "Name / Resource Title": "Navrina Singh",
    "Affiliation / Organization": "Credo AI",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Thought Leader",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Leads enterprise AI governance strategy focused on moving policy enforcement directly to the agent action layer and execution harness. Her work equips executives to uncover shadow AI risk, align with global regulations like the EU AI Act, and govern delegated agent permissions at scale.",
    "Best Starting Point": "Agent Governance Configuration: A Framework for Governing Autonomous AI Agents at the Harness — https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness",
    "Primary URL": "https://www.credo.ai/"
  },
  {
    "Name / Resource Title": "Johann Rehberger (Embrace The Red)",
    "Affiliation / Organization": "Embrace The Red",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Conducts offensive red-team research demonstrating real-world prompt injection, data exfiltration, and approval-bypass exploits across commercial coding agents and enterprise assistants. Following his disclosures gives defenders an unvarnished view of how attackers hijack agent memory and tool access in practice.",
    "Best Starting Point": "Your Agent Works for Me Now ([un]prompted 2026 Talk) — https://www.youtube.com/watch?v=zVUm23P7ZNg",
    "Primary URL": "https://embracethered.com/blog/tags/prompt-injection/"
  },
  {
    "Name / Resource Title": "Stephanie L. Woerner & Peter Weill",
    "Affiliation / Organization": "MIT Center for Information Systems Research (CISR)",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Thought Leader",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Developed an empirical four-stage Enterprise AI Maturity model backed by survey data from over 700 companies linking governed AI scaling to above-average financial performance. Their 2025 and 2026 briefings clarify how boards and executives should allocate decision rights between humans and AI systems.",
    "Best Starting Point": "Scaling Enterprise AI Maturity (March 2026) — https://cisr.mit.edu/publication/2026_0326_ScalingEnterpriseAIMaturity_Woerner",
    "Primary URL": "https://cisr.mit.edu/content/update-enterprise-ai-maturity-model"
  },
  {
    "Name / Resource Title": "MIT Project NANDA",
    "Affiliation / Organization": "MIT Media Lab",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Researches the architectural and economic shift from content-generating models to networked agents capable of planning, communicating, and transacting. Its landmark 2025 enterprise study diagnoses why 95% of isolated pilots stall and shows why back-office workflow integration drives durable returns.",
    "Best Starting Point": "The GenAI Divide: State of AI in Business 2025 Report — https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf",
    "Primary URL": "https://nanda.media.mit.edu/"
  },
  {
    "Name / Resource Title": "Partnership on AI (PAI) — Agent Governance Agenda",
    "Affiliation / Organization": "Partnership on AI",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Convened over 30 cross-sector experts to define an evidence-based governance roadmap covering agent attribution IDs, regulatory sandboxes, post-deployment monitoring, and circuit-breaker rollbacks. Policy leaders use its 2026 priorities to test agentic assurance mechanisms before locking in rigid rules.",
    "Best Starting Point": "Six AI Governance Priorities for 2026 — https://partnershiponai.org/resource/six-ai-governance-priorities/",
    "Primary URL": "https://partnershiponai.org/resource/six-ai-governance-priorities/"
  },
  {
    "Name / Resource Title": "Bruce Schneier",
    "Affiliation / Organization": "Harvard Kennedy School & Munk School of Global Affairs",
    "Pillar": "Governance & Strategy",
    "Entry Type": "Thought Leader",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Freemium",
    "Card Summary": "Examines how autonomous AI agents reshape institutional trust, regulatory enforcement, democratic participation, and cybersecurity power balances. His 2025 book Rewiring Democracy and ongoing policy essays give public and private leaders clear mental models for keeping AI accountable to human agency.",
    "Best Starting Point": "Reclaiming AI for the Public Good — https://www.schneier.com/blog/archives/2026/11/reclaiming-ai-for-the-public-good.html",
    "Primary URL": "https://www.schneier.com/news/archives/2026/01/how-artificial-intelligence-is-rewiring-democracy.html"
  },
  {
    "Name / Resource Title": "AI Playbook for State and Local Governments (Jansen Weaver)",
    "Affiliation / Organization": "Hoover Institution Veteran Fellowship Program",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Synthesizes 194 real city, county, and state AI deployments into a gated seven-step implementation roadmap anchored on human judgment by design. Includes role-specific guides for elected officials, city managers, CIOs, and procurement officers alongside 16 plug-and-play contract addenda and boundary templates.",
    "Best Starting Point": "The 7-Step Implementation Roadmap — https://governmentaiplaybook.org/#roadmap",
    "Primary URL": "https://governmentaiplaybook.org/"
  },
  {
    "Name / Resource Title": "GovAI Coalition Templates & Municipal Governance Suite",
    "Affiliation / Organization": "City of San José & GovAI Coalition",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Offers an open-source repository of agency-tested AI governance policies, vendor assessments, system inventories, and elected-official checklists led by the City of San José. Local governments use these templates to establish procurement guardrails without drafting legal and technical standards from scratch.",
    "Best Starting Point": "San José AI Governance Handbook — https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/",
    "Primary URL": "https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources"
  },
  {
    "Name / Resource Title": "Beth Simone Noveck",
    "Affiliation / Organization": "Burnes Center for Social Change & InnovateUS",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Thought Leader",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Directs Northeastern University's Burnes Center and founded InnovateUS, which has trained more than 250,000 public-sector workers in practical digital and AI skills. Her Reboot Democracy research and Fall 2026 Observatory of Public Sector AI track how civil servants turn AI curiosity into governed capability.",
    "Best Starting Point": "Observatory of Public Sector AI: From Curiosity to Capability — https://rebootdemocracy.ai/blog/public-sector-ai-observatory-curiosity-to-capability",
    "Primary URL": "https://innovate-us.org/"
  },
  {
    "Name / Resource Title": "InnovateUS: Responsible AI & Public-Sector Procurement Courses",
    "Affiliation / Organization": "InnovateUS",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Course",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Delivers free, self-paced courses and live workshops built specifically for state, county, and municipal employees with no technical prerequisites. Its Fall 2026 procurement series walks legal, finance, and operations staff through scoping RFPs and evaluating vendor AI tools responsibly.",
    "Best Starting Point": "AI for Public-Sector Procurement Workshop Series (Fall 2026) — https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026",
    "Primary URL": "https://innovate-us.org/course/responsible-ai-for-public-organizations"
  },
  {
    "Name / Resource Title": "Santiago \"Santi\" Garcés",
    "Affiliation / Organization": "City of Boston & Burnes Center for Social Change",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Spearheaded Boston's early municipal generative AI guidelines and leads practical workshops for public agencies on policy design and procurement evaluation. He teaches department managers how to pair safe staff experimentation with clear accountability for public service delivery.",
    "Best Starting Point": "Generative AI Policy for Your Jurisdiction Workshop — https://innovate-us.org/generative-ai-policy-for-your-jurisdiction",
    "Primary URL": "https://burnes.northeastern.edu/people/santi-garces-2/"
  },
  {
    "Name / Resource Title": "NACo AI County Compass",
    "Affiliation / Organization": "National Association of Counties (NACo)",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Equips county commissioners, executives, and agency leads with a comprehensive toolkit covering county-level AI ethics, policy adoption, infrastructure, and workforce readiness. Its companion case-study library documents practical county deployments across health, human services, permitting, and administration.",
    "Best Starting Point": "Artificial Intelligence and GenAI in Motion: County Innovations and Use Cases — https://www.naco.org/resource/artificial-intelligence-and-genai-motion-county-innovations-and-use-cases",
    "Primary URL": "https://www.naco.org/resource/ai-county-compass-comprehensive-toolkit-local-governance-and-implementation-artificial"
  },
  {
    "Name / Resource Title": "NASCIO State CIO & Agentic AI Resource Center",
    "Affiliation / Organization": "National Association of State Chief Information Officers (NASCIO)",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Benchmarks enterprise AI governance, Chief AI Officer authority, data readiness, and emerging agentic AI deployments across state and territory governments. Public-sector IT leaders rely on its 2026 surveys and dedicated agentic AI report to align state-local cybersecurity, privacy, and workforce priorities.",
    "Best Starting Point": "NASCIO 2026 Agentic AI Report — https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf",
    "Primary URL": "https://www.nascio.org/resources/resource-center/artificial-intelligence/"
  },
  {
    "Name / Resource Title": "City AI Connect",
    "Affiliation / Organization": "Bloomberg Philanthropies & Johns Hopkins GovEx",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Connects municipal staff across hundreds of cities in a peer-learning community and experimentation sandbox launched with Johns Hopkins Center for Government Excellence. Members compare real resident-service pilots, such as proactive multilingual assistants and 311 workflow tools, to accelerate safe local adoption.",
    "Best Starting Point": "Advancing Mayoral Ambition and Public Innovation — https://bloombergcities.jhu.edu/news/advancing-mayoral-ambition-and-public-innovation-2025",
    "Primary URL": "https://cityaiconnect.jhu.edu/"
  },
  {
    "Name / Resource Title": "Data-Smart City Solutions (Stephen Goldsmith)",
    "Affiliation / Organization": "Ash Center, Harvard Kennedy School",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Podcast/Newsletter/Channel",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Serves as a municipal research clearinghouse and podcast led by former Mayor Stephen Goldsmith examining data architecture, civic trust, and local AI operations. Its 2025 and 2026 analyses show how cross-functional city teams prepare civic data infrastructure for agentic workflows that reduce resident bureaucracy.",
    "Best Starting Point": "AI-Ready Civic Infrastructure — https://datasmart.hks.harvard.edu/ai-ready-civic-infra",
    "Primary URL": "https://datasmart.hks.harvard.edu/artificial-intelligence"
  },
  {
    "Name / Resource Title": "Beeck Center for Social Impact + Innovation",
    "Affiliation / Organization": "Georgetown University",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Operates the open-access Digital Government Hub and runs applied state and local research on human-centered public service delivery. Its experiments with AI-powered Rules as Code demonstrate how agencies can modernize complex public-benefits administration without sacrificing accuracy or equity.",
    "Best Starting Point": "AI-Powered Rules as Code: Experiments with Public Benefits Policy — https://beeckcenter.georgetown.edu/report/ai-powered-rules-as-code-experiments-with-public-benefits-policy/",
    "Primary URL": "https://beeckcenter.georgetown.edu/"
  },
  {
    "Name / Resource Title": "AI Center for Government",
    "Affiliation / Organization": "Partnership for Public Service",
    "Pillar": "Municipal & Public Sector",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Foundational",
    "Access / Cost": "Freemium",
    "Card Summary": "Builds AI leadership, literacy, and operational talent across federal, state, and local agencies through cohorts, webinars, and its annual Public Service AI Summit. Agency managers can adapt its published internal AI use guidelines and case-study briefings to structure people-centered public-sector rollouts.",
    "Best Starting Point": "Partnership for Public Service AI Use Policy and Guidelines — https://aicenterforgovernment.org/2025/08/28/partnership-for-public-service-ai-use-policy-and-guidelines/",
    "Primary URL": "https://aicenterforgovernment.org/"
  },
  {
    "Name / Resource Title": "Ethan Mollick (One Useful Thing & Wharton GAIL)",
    "Affiliation / Organization": "Wharton School, University of Pennsylvania",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Thought Leader",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Co-directs Wharton Generative AI Labs and writes One Useful Thing, translating empirical studies on human-AI collaboration into actionable workplace guidance. His work on the jagged frontier helps managers identify which tasks to delegate to agents and how AI reshapes team expertise.",
    "Best Starting Point": "Where Artificial Intelligence Stands Heading into 2026 — https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/",
    "Primary URL": "https://www.oneusefulthing.org/"
  },
  {
    "Name / Resource Title": "DORA — AI-Assisted SDLC Research",
    "Affiliation / Organization": "Google Cloud DORA",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Investigates how AI adoption impacts software delivery throughput, stability, failed-deployment recovery, and developer well-being across thousands of engineering teams. Engineering leaders use its 2025 report and ROI framework to fix verification and platform bottlenecks amplified by AI coding tools.",
    "Best Starting Point": "2025 DORA State of AI-Assisted Software Development Report — https://dora.dev/dora-report-2025/",
    "Primary URL": "https://dora.dev/ai/"
  },
  {
    "Name / Resource Title": "Microsoft WorkLab — Work Trend Index",
    "Affiliation / Organization": "Microsoft WorkLab",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Combines global worker surveys and productivity telemetry to define the Frontier Firm blueprint built around human-agent teams and outcome-based Work Charts. Its 2025 and 2026 annual reports quantify how manager modeling, psychological safety, and shared team standards unlock workforce agency.",
    "Best Starting Point": "2026 Work Trend Index: Agents, Human Agency, and the Opportunity for Every Organization — https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization",
    "Primary URL": "https://www.microsoft.com/en-us/worklab/work-trend-index"
  },
  {
    "Name / Resource Title": "Birgitta Böckeler",
    "Affiliation / Organization": "Thoughtworks & martinfowler.com",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Leads AI-assisted software delivery analysis at Thoughtworks, writing deeply practical essays on martinfowler.com about coding agents in real engineering loops. She coined key mental models around harness engineering and guides and sensors to help teams supervise autonomous code changes safely.",
    "Best Starting Point": "Harness Engineering — https://martinfowler.com/articles/harness-engineering.html",
    "Primary URL": "https://martinfowler.com/articles/exploring-gen-ai.html"
  },
  {
    "Name / Resource Title": "Marty Cagan",
    "Affiliation / Organization": "Silicon Valley Product Group (SVPG)",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Thought Leader",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Advises product executives on how generative and agentic AI alter empowered product teams, rapid experimentation, and cross-functional autonomy. His 2025 and 2026 essays explain why AI collapses traditional handoffs and elevates discovery skills in the emerging Product Creator role.",
    "Best Starting Point": "AI and the Future of the Product Role — https://www.svpg.com/ai-and-the-future-of-the-product-role/",
    "Primary URL": "https://www.svpg.com/author/marty/"
  },
  {
    "Name / Resource Title": "Karim R. Lakhani",
    "Affiliation / Organization": "HBS AI Institute, Harvard Business School",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Thought Leader",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Chairs the HBS AI Institute (formerly the Digital Data Design Institute at Harvard), leading field experiments on how AI shifts from an individual tool to a cross-functional teammate. His research demonstrates how AI breaks down R&D and business silos while requiring executives to redesign operating models.",
    "Best Starting Point": "The Jagged Frontier of Deployment (ADIA Lab Symposium 2026) — https://www.youtube.com/watch?v=Umopg_AxR_Y",
    "Primary URL": "https://aiinstitute.hbs.edu/our-team/karim-r-lakhani/"
  },
  {
    "Name / Resource Title": "Gergely Orosz (The Pragmatic Engineer)",
    "Affiliation / Organization": "The Pragmatic Engineer",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Podcast/Newsletter/Channel",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Reports from inside technology companies on how engineering teams build, evaluate, and govern coding agents across production codebases. He challenges vanity token-spending targets and explains why orchestrating coding agents pushes engineers toward broader product and architectural ownership.",
    "Best Starting Point": "The State of the Software Engineering Industry (LDX3 New York 2026) — https://www.youtube.com/watch?v=kuiXa1YmJME",
    "Primary URL": "https://blog.pragmaticengineer.com/author/gergely/"
  },
  {
    "Name / Resource Title": "Teresa Torres (Product Talk)",
    "Affiliation / Organization": "Product Talk",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Trains product managers, designers, and tech leads to integrate Claude Code workflows and AI-assisted opportunity solution trees into continuous discovery. She teaches a disciplined workflow where humans synthesize customer interviews first before comparing insights with AI to prevent blind shipping.",
    "Best Starting Point": "AI Opportunity Solution Trees — https://www.producttalk.org/ai-opportunity-solution-trees/",
    "Primary URL": "https://www.producttalk.org/"
  },
  {
    "Name / Resource Title": "Gene Kim & Steve Yegge",
    "Affiliation / Organization": "IT Revolution",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Thought Leader",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Paid",
    "Card Summary": "Co-authored Vibe Coding, examining how chat and coding agents transform developer workflows from manual line-by-line typing to intent-driven software creation. Drawing on DevOps history and large-scale systems experience, they show engineering leaders how modularity and fast feedback loops keep AI-generated software production-grade.",
    "Best Starting Point": "Vibe Coding: The Revolutionary Approach Transforming Software Development — https://itrevolution.com/articles/vibe-coding-the-revolutionary-approach-transforming-software-development/",
    "Primary URL": "https://itrevolution.com/product/vibe-coding-book/"
  },
  {
    "Name / Resource Title": "Building Effective Human-Agent Teams (Claude Academy)",
    "Affiliation / Organization": "Anthropic",
    "Pillar": "AI-Centered Teams",
    "Entry Type": "Course",
    "Target Audience": "People Manager & Change Lead",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Guides team leads and change managers through a focused 45-minute curriculum on structuring shared human-agent workflows and oversight norms. Learners earn a free completion badge while establishing practical rules for task delegation, review checkpoints, and team-wide AI fluency.",
    "Best Starting Point": "Building Effective Human-Agent Teams (Beta) — https://academy.claude.com/courses/building-effective-human-agent-teams",
    "Primary URL": "https://academy.claude.com/collections/ai-fluency"
  },
  {
    "Name / Resource Title": "Simon Willison",
    "Affiliation / Organization": "Datasette (Independent Open-Source Developer)",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Documents daily experiments with coding agents, CLI harnesses, Model Context Protocol tools, and prompt-injection defenses on one of software engineering's highest-signal blogs. He draws a sharp practical boundary between disciplined agentic engineering backed by automated tests and unreviewed vibe coding.",
    "Best Starting Point": "2026 in LLMs So Far — https://simonwillison.net/2026/Sep/27/2026-in-llms-so-far/",
    "Primary URL": "https://simonwillison.net/entries/"
  },
  {
    "Name / Resource Title": "Anthropic Engineering Guides: Building Effective Agents & Tools",
    "Affiliation / Organization": "Anthropic",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Defines the industry's core compositional patterns—from prompt chaining, routing, and orchestrator-workers to open-ended coding agents—while advocating minimal framework bloat. Companion deep dives teach developers how to design ergonomic agent-computer interfaces and cut token overhead using code execution with MCP.",
    "Best Starting Point": "Code Execution with MCP: Building More Efficient Agents — https://www.anthropic.com/research/code-execution-with-mcp",
    "Primary URL": "https://www.anthropic.com/research/building-effective-agents"
  },
  {
    "Name / Resource Title": "Model Context Protocol (MCP) & Agentic AI Foundation",
    "Affiliation / Organization": "Agentic AI Foundation (Linux Foundation)",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Playbook/Framework",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Maintains the universal open standard and official Python and TypeScript SDKs for connecting AI agents to external databases, repositories, and enterprise APIs. Governed under the Linux Foundation since December 2025, its 2026 roadmap advances transport scalability, enterprise authentication, and inter-agent communication.",
    "Best Starting Point": "Model Context Protocol Official GitHub Organization — https://github.com/modelcontextprotocol",
    "Primary URL": "https://aaif.io/projects/model-context-protocol"
  },
  {
    "Name / Resource Title": "Dex Horthy (12-Factor Agents & Context Engineering)",
    "Affiliation / Organization": "HumanLayer",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Authored the widely adopted 12-Factor Agents open-source blueprint and coined practical workflows for context engineering in complex production codebases. He teaches engineers to break black-box agent frameworks into explicit state, structured outputs, small deterministic loops, and isolated research subagents.",
    "Best Starting Point": "12-Factor Agents GitHub Repository — https://github.com/humanlayer/12-factor-agents",
    "Primary URL": "https://www.humanlayer.dev/blog/humanlayer-resources"
  },
  {
    "Name / Resource Title": "Hamel Husain & Shreya Shankar (AI Evals)",
    "Affiliation / Organization": "Parlance Labs & UC Berkeley",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Trained over 5,000 engineers and product managers—including teams at frontier labs—on systematic error analysis and domain-specific AI evaluations. Their open FAQ, free email series, and O'Reilly book Evals for AI Engineers replace generic benchmark scores with production trace debugging and validated LLM judges.",
    "Best Starting Point": "Frequently Asked Questions (And Answers) About AI Evals — https://hamel.dev/blog/posts/evals-faq/",
    "Primary URL": "https://ai-evals.com/"
  },
  {
    "Name / Resource Title": "Chip Huyen",
    "Affiliation / Organization": "Independent Author & Educator",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Wrote the bestselling 2025 O'Reilly reference AI Engineering, establishing a rigorous systems-design blueprint for building applications atop foundation models. Her work gives developers enduring engineering patterns for evaluation gates, non-determinism, RAG, agent loops, latency optimization, and dataset quality.",
    "Best Starting Point": "AI Engineering Companion Repository & Study Notes — https://github.com/chiphuyen/aie-book",
    "Primary URL": "https://huyenchip.com/books/"
  },
  {
    "Name / Resource Title": "Harrison Chase",
    "Affiliation / Organization": "LangChain",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Co-founded LangChain and leads the architectural evolution of LangGraph stateful orchestration, proactive ambient agents, and long-horizon Deep Agents. His technical writing and reference implementations demonstrate how background event-driven agents coordinate human-in-the-loop approvals without blocking workflows.",
    "Best Starting Point": "Introducing Ambient Agents — https://www.langchain.com/blog/introducing-ambient-agents",
    "Primary URL": "https://www.langchain.com/blog"
  },
  {
    "Name / Resource Title": "Samuel Colvin (PydanticAI)",
    "Affiliation / Organization": "Pydantic",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Created Pydantic and PydanticAI (shipping version 2.0 in June 2026), bringing type-safe Python engineering, schema validation, and dependency injection to agent development. His tools pair agent tool-calling and sandboxed execution with real-time OpenTelemetry tracing in Pydantic Logfire.",
    "Best Starting Point": "Pydantic AI Framework Overview & V2 Update — https://pydantic.dev/articles/pydantic-ai-v1",
    "Primary URL": "https://pydantic.dev/authors/samuel-colvin"
  },
  {
    "Name / Resource Title": "Jason Liu",
    "Affiliation / Organization": "Instructor (jxnl.co)",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Hands-On Trainer",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Freemium",
    "Card Summary": "Created the open-source Instructor library for typed, schema-validated LLM outputs and advises engineering teams on measurable retrieval and agentic RAG. His 2025 and 2026 technical indexes dissect how production coding agents manage context retrieval, tool ergonomics, and user feedback loops.",
    "Best Starting Point": "Context Engineering Index — https://jxnl.co/writing/2025/08/28/context-engineering-index/",
    "Primary URL": "https://jxnl.co/"
  },
  {
    "Name / Resource Title": "Philipp Schmid",
    "Affiliation / Organization": "Google DeepMind",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Works as a Staff Engineer on Gemini agents at Google DeepMind and publishes clear architectural tutorials on MCP servers, agent skills, and harness design. His engineering guides show builders how to prevent context rot across multi-agent handoffs and add self-verification loops so agents require less babysitting.",
    "Best Starting Point": "Context Engineering Part 2: Managing Context Rot & Multi-Agent Coordination — https://www.philschmid.de/context-engineering-part-2",
    "Primary URL": "https://www.philschmid.de/"
  },
  {
    "Name / Resource Title": "Jerry Liu (LlamaIndex)",
    "Affiliation / Organization": "LlamaIndex",
    "Pillar": "Hands-On Agentic Engineering",
    "Entry Type": "Thought Leader",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Co-founded LlamaIndex and pioneered Agentic Document Workflows that combine multimodal OCR parsing with event-driven orchestration over complex enterprise files. Follow his talks and architecture posts to move beyond brittle naive RAG toward multi-step agents that extract, cross-check, and act on unstructured documents.",
    "Best Starting Point": "Beyond Chatbots: Adopting Agentic Document Workflows for Enterprises — https://www.llamaindex.ai/blog/beyond-chatbots-adopting-agentic-document-workflows-for-enterprises",
    "Primary URL": "https://ai.engineer/speakers/jerry-liu"
  },
  {
    "Name / Resource Title": "Agentic AI (DeepLearning.AI — Andrew Ng)",
    "Affiliation / Organization": "DeepLearning.AI",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Freemium",
    "Card Summary": "Teaches intermediate Python developers how to implement reflection, tool use, MCP connections, planning, and multi-agent patterns in plain Python without heavy framework lock-in. Updated in fall 2026, the curriculum weaves trace-based error analysis and component evaluations throughout its labs while allowing free video auditing.",
    "Best Starting Point": "Agentic AI Course Syllabus & Module 1 on Coursera — https://www.coursera.org/learn/dlai-agentic-ai",
    "Primary URL": "https://www.deeplearning.ai/courses/agentic-ai"
  },
  {
    "Name / Resource Title": "AI Fluency: Framework and Foundations (Claude Academy)",
    "Affiliation / Organization": "Anthropic",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Equips non-technical staff, educators, and nonprofit teams with a structured 4D framework for collaborating with AI systems effectively, ethically, and safely. Learners complete 14 self-paced lessons and a quiz to earn a free completion badge, with companion role tracks tailored for small businesses, educators, and builders.",
    "Best Starting Point": "AI Fluency: Framework and Foundations — https://academy.claude.com/courses/ai-fluency-framework-foundations",
    "Primary URL": "https://academy.claude.com/courses"
  },
  {
    "Name / Resource Title": "Introduction to Model Context Protocol (Claude Academy)",
    "Affiliation / Organization": "Anthropic",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Walks developers through building Model Context Protocol servers and clients from scratch in Python using MCP's three core primitives: tools, resources, and prompts. Completing this 1-hour self-paced course and assessment unlocks a free badge and prepares engineers for the advanced production MCP module.",
    "Best Starting Point": "Introduction to Model Context Protocol — https://academy.claude.com/courses/introduction-to-model-context-protocol",
    "Primary URL": "https://academy.claude.com/"
  },
  {
    "Name / Resource Title": "Build with Andrew & AI Prompting for Everyone",
    "Affiliation / Organization": "DeepLearning.AI",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Freemium",
    "Card Summary": "Pairs Andrew Ng's beginner-friendly 30-minute Build with Andrew app-creation tutorial for zero-code learners with his 7-hour AI Prompting for Everyone workflow course. Non-technical staff gain hands-on confidence turning plain-English specifications into working tools and structured research outputs.",
    "Best Starting Point": "DeepLearning.AI Courses Playlist (Build Your Own App in 30 Minutes) — https://www.youtube.com/playlist?list=PLkDaE6sCZn6Fowk0hfL5O5uZWWQegaQz5",
    "Primary URL": "https://www.deeplearning.ai/courses"
  },
  {
    "Name / Resource Title": "Hugging Face AI Agents Course",
    "Affiliation / Organization": "Hugging Face",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Guides learners with basic Python skills through a free, interactive 14-hour curriculum covering agent reasoning loops, tool use, and agentic RAG. Participants build and deploy working agents across smolagents, LlamaIndex, and LangGraph to earn a free certificate of completion.",
    "Best Starting Point": "Unit 1: Understanding Agents — https://huggingface.co/learn/agents-course/en/unit1/introduction",
    "Primary URL": "https://huggingface.co/agents-course"
  },
  {
    "Name / Resource Title": "AI Agents for Beginners (Microsoft)",
    "Affiliation / Organization": "Microsoft",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Organizes 18 self-paced GitHub lessons that pair short video explainers with runnable code covering tool use, planning, MCP, multi-agent design, and local or cloud models. Dedicated production modules introduce agent observability and evaluation tracing so beginners build safe habits early.",
    "Best Starting Point": "Lesson 10: AI Agents in Production — Observability & Evaluation — https://microsoft.github.io/ai-agents-for-beginners/10-ai-agents-production/",
    "Primary URL": "https://github.com/microsoft/ai-agents-for-beginners"
  },
  {
    "Name / Resource Title": "Ambient Agents with LangGraph (LangChain Academy)",
    "Affiliation / Organization": "LangChain",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Intermediate",
    "Access / Cost": "Free",
    "Card Summary": "Teaches developers how to build, orchestrate, and evaluate a stateful background email agent from scratch using LangGraph and LangSmith. The free project-based curriculum emphasizes human-in-the-loop interrupt patterns, persistent memory, and event-driven triggers over chat-only interfaces.",
    "Best Starting Point": "LangChain Academy Open-Source Modules Repository — https://github.com/langchain-ai/langchain-academy",
    "Primary URL": "https://academy.langchain.com/courses/ambient-agents"
  },
  {
    "Name / Resource Title": "AI Evals for Engineers & PMs (Parlance Labs Cohort)",
    "Affiliation / Organization": "Parlance Labs (Maven)",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Course",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Paid",
    "Card Summary": "Delivers an intensive cohort-based training program led by Hamel Husain and Shreya Shankar for product and engineering teams shipping high-stakes AI agents. Participants master the Analyze-Measure-Improve lifecycle, build custom code and LLM-as-a-judge evaluators, and debug multi-step production traces.",
    "Best Starting Point": "Definitive Guide to AI Evals: Production Data Walkthrough — https://www.youtube.com/watch?v=J7N9FMouSKg",
    "Primary URL": "https://maven.com/parlance-labs/evals"
  },
  {
    "Name / Resource Title": "Sol Rashidi",
    "Affiliation / Organization": "Sol Rashidi Advisory",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Speaker",
    "Target Audience": "Executive & Policy",
    "Skill Level": "Foundational",
    "Access / Cost": "Custom/Speaking",
    "Card Summary": "Served as the enterprise world's first Chief AI Officer in 2016, holds 10 patents, and wrote the executive handbook Your AI Survival Guide. Boards and C-suites book her keynotes and readiness workshops for candid operational playbooks on selecting high-ROI AI deployments and preserving human critical thinking.",
    "Best Starting Point": "TEDxStanford & Executive Keynote Archive — https://www.solrashidi.com/keynotes/",
    "Primary URL": "https://www.solrashidi.com/"
  },
  {
    "Name / Resource Title": "Conor Grennan",
    "Affiliation / Organization": "AI Mindset (Former Chief AI Architect, NYU Stern)",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Speaker",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Custom/Speaking",
    "Card Summary": "Founded Generative AI at NYU Stern and leads AI Mindset, training non-technical workforces and leaders to adopt AI through behavioral habit change rather than rigid prompt scripts. Organizations engage him for high-energy keynotes and workshops that turn employee hesitation into everyday collaborative fluency.",
    "Best Starting Point": "Conor Grennan Behavioral AI Framework Introduction — https://www.youtube.com/watch?v=BGi6Jbc9wdU",
    "Primary URL": "https://www.ai-mindset.com/about"
  },
  {
    "Name / Resource Title": "Latent Space: The AI Engineer Podcast & Newsletter",
    "Affiliation / Organization": "Latent Space (Shawn \"swyx\" Wang)",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Podcast/Newsletter/Channel",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Hosted by Shawn \"swyx\" Wang and technical co-hosts, serving as the flagship long-form podcast and daily briefing network for working AI engineers. Episodes feature unscripted architectural deep dives with lab researchers, coding-agent creators, and infrastructure leads without marketing fluff.",
    "Best Starting Point": "AI Engineer World's Fair 2026 Engineering Trends Synthesis — https://latent.space/p/aiewf26trends/",
    "Primary URL": "https://latent.space/"
  },
  {
    "Name / Resource Title": "How I AI with Claire Vo",
    "Affiliation / Organization": "ChatPRD / How I AI",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Podcast/Newsletter/Channel",
    "Target Audience": "General / Non-Technical Staff",
    "Skill Level": "Foundational",
    "Access / Cost": "Free",
    "Card Summary": "Hosted by product leader Claire Vo, featuring weekly live screen-share tutorials where builders, managers, and operators demonstrate exactly how they use AI tools at work. Viewers walk away with concrete, copyable multi-step workflows for document drafting, personal automation, prototyping, and team rollouts.",
    "Best Starting Point": "How I AI Video Workflow Library — https://www.youtube.com/@howiaipodcast/videos",
    "Primary URL": "https://www.chatprd.ai/how-i-ai"
  },
  {
    "Name / Resource Title": "AI Engineer YouTube Channel & World's Fair Archive",
    "Affiliation / Organization": "AI Engineer",
    "Pillar": "Courses, Speakers & Media",
    "Entry Type": "Podcast/Newsletter/Channel",
    "Target Audience": "Technical Builder & Engineer",
    "Skill Level": "Advanced",
    "Access / Cost": "Free",
    "Card Summary": "Publishes full technical sessions, workshops, and paper clubs from the AI Engineer World's Fair (7,500+ attendees in 2026) and AI Engineer Europe. Engineering teams use this free video library to study real-world production postmortems on agent harnesses, model swaps, MCP security, and evals.",
    "Best Starting Point": "AI Engineer World's Fair 2026 Main Stage Sessions — https://www.youtube.com/watch?v=htM02KMNZnk",
    "Primary URL": "https://ai.engineer/"
  }
]

#### Works cited

- OWASP Top 10 for Agentic Applications for 2026, [https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)
- Building effective AI agents - Anthropic, [https://www.anthropic.com/research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents)
- Agentic AI - DeepLearning.AI, [https://www.deeplearning.ai/courses/agentic-ai](https://www.deeplearning.ai/courses/agentic-ai)
- 2026 Work Trend Index report: Agents, human agency ... - Microsoft, [https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization](https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization)
- Government AI Playbook, [https://governmentaiplaybook.org/](https://governmentaiplaybook.org/)
- Archive for 2025 - Simon Willison's Weblog, [https://simonwillison.net/2025/](https://simonwillison.net/2025/)
- AI Evals: Everything You Need to Know - Hamel Husain's Blog, [https://hamel.dev/blog/posts/evals-faq/](https://hamel.dev/blog/posts/evals-faq/)
- Harness engineering for coding agent users - Martin Fowler, [https://martinfowler.com/articles/harness-engineering.html](https://martinfowler.com/articles/harness-engineering.html)
- Model Context Protocol - GitHub, [https://github.com/modelcontextprotocol](https://github.com/modelcontextprotocol)
- AI Evals For Engineers & PMs by Hamel Husain and ... - Maven, [https://maven.com/parlance-labs/evals](https://maven.com/parlance-labs/evals)
- Anthropic Academy 2026: 27 Free Claude Courses + Certificate, [https://coursiv.io/blog/claude-academy](https://coursiv.io/blog/claude-academy)
- Vibe Coding: Production-Grade Software with AI | Kim & Yegge, [https://itrevolution.com/product/vibe-coding-book/](https://itrevolution.com/product/vibe-coding-book/)
- Sol Rashidi Keynote Speaking, Advisory and Courses, [https://www.solrashidi.com/services](https://www.solrashidi.com/services)
- Courses - Claude Academy, [https://academy.claude.com/courses](https://academy.claude.com/courses)
- Anthropic Claude Free Online Courses 2026 - Mindship Global, [https://mindshipglobal.com/opportunities/anthropic-claude-free-online-courses-2026/](https://mindshipglobal.com/opportunities/anthropic-claude-free-online-courses-2026/)
- Enduring Lessons from Fifty-Two Years of MIT CISR Research, [https://cisr.mit.edu/publication/2026_1001_EnduringLessonsfrom52Years_WeillWoerner_Audio](https://cisr.mit.edu/publication/2026_1001_EnduringLessonsfrom52Years_WeillWoerner_Audio)
- Scaling Enterprise AI Maturity for Bottom-Line Impact—Session, [https://cisr.mit.edu/publication/2026_0326_ScalingEnterpriseAIMaturity_Woerner](https://cisr.mit.edu/publication/2026_0326_ScalingEnterpriseAIMaturity_Woerner)
- Decision Rights for AI | MIT CISR, [https://cisr.mit.edu/publication/2026_0618_TalkingPoints_AIDecisionRights_SebastianWeill](https://cisr.mit.edu/publication/2026_0618_TalkingPoints_AIDecisionRights_SebastianWeill)
- Balancing AI tensions: Moving from AI adoption to effective SDLC use, [https://dora.dev/insights/balancing-ai-tensions/](https://dora.dev/insights/balancing-ai-tensions/)
- Are DORA Metrics Still Right in 2026? DORA & SPACE + AI - Larridin, [https://larridin.com/blog/dora-space-metrics-ai?hs_amp=true](https://larridin.com/blog/dora-space-metrics-ai?hs_amp=true)
- State of AI-assisted Software Development - Google, [https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf)
- Where should our local government start with AI? - GovAI, [https://govai.com/resources/blog/where-should-our-local-government-start-with-ai/](https://govai.com/resources/blog/where-should-our-local-government-start-with-ai/)
- The GenAI Divide: State of AI in Business 2025 - MLQ.ai, [https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf](https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf)
- MIT Report Finds 95% of AI Pilots Fail to Deliver ROI ... - Legal.io, [https://www.legal.io/blog/5719519/MIT-Report-Finds-95-of-AI-Pilots-Fail-to-Deliver-ROI-Exposing-GenAI-Divide](https://www.legal.io/blog/5719519/MIT-Report-Finds-95-of-AI-Pilots-Fail-to-Deliver-ROI-Exposing-GenAI-Divide)
- The AI Divide - DX, [https://getdx.com/blog/the-ai-divide/](https://getdx.com/blog/the-ai-divide/)
- Agentic AI Security Solutions: OWASP 2026 Guide - Elevate Consult, [https://elevateconsult.com/insights/agentic-ai-security-solutions-owasp-2026-guide/](https://elevateconsult.com/insights/agentic-ai-security-solutions-owasp-2026-guide/)
- 7 agentic AI security risks you need to know in 2026 | Moxo, [https://www.moxo.com/blog/agentic-ai-security-risks](https://www.moxo.com/blog/agentic-ai-security-risks)
- Responsible AI for Public Organizations - InnovateUS Course, [https://innovate-us.org/course/responsible-ai-for-public-organizations](https://innovate-us.org/course/responsible-ai-for-public-organizations)
- Agentic Security Initiative - OWASP Gen AI Security Project, [https://genai.owasp.org/initiatives/agentic-security-initiative/](https://genai.owasp.org/initiatives/agentic-security-initiative/)
- State of AI-assisted Software Development 2025 - DORA, [https://dora.dev/dora-report-2025/](https://dora.dev/dora-report-2025/)
- Agentic AI Governance: The 2026 Enterprise Deployment Framework, [https://www.practicallogix.com/agentic-ai-governance-the-2026-enterprise-deployment-framework?action=genpdf&id=86433](https://www.practicallogix.com/agentic-ai-governance-the-2026-enterprise-deployment-framework?action=genpdf&id=86433)
- GitHub - humanlayer/12-factor-agents: What are the principles we, [https://github.com/humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents)
- AI for Public-Sector Procurement - Workshop Series - InnovateUS, [https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026](https://innovate-us.org/workshop-series/ai-for-public-sector-procurement-fall-2026)
- AI Governance Framework: A Practical Guide for Enterprises (2026), [https://saigontechnology.com/blog/ai-governance-framework/](https://saigontechnology.com/blog/ai-governance-framework/)
- OWASP Top 10 for Agents 2026 - The LLM Evaluation Framework, [https://deepeval.com/docs/frameworks-owasp-top-10-for-agentic-applications](https://deepeval.com/docs/frameworks-owasp-top-10-for-agentic-applications)
- OWASP's Agentic AI Maturity Model: A CISO Guide – Lab Space, [https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/](https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-agentic-ai-governance-maturity-v2-20/)
- Agent Governance Configuration: A Framework for ... - Credo AI, [https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness](https://www.credo.ai/blog/agent-governance-configuration-a-framework-for-governing-autonomous-ai-agents-at-the-harness)
- MODEL AI GOVERNANCE FRAMEWORK FOR AGENTIC AI - IMDA, [https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf](https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf)
- AI Risk Management Framework - NIST, [https://www.nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
- NIST AI Risk Management Framework: What It Is and How It Works, [https://www.cyberhaven.com/infosec-essentials/nist-ai-risk-management-framework](https://www.cyberhaven.com/infosec-essentials/nist-ai-risk-management-framework)
- NIST AI Risk Management Framework: Implementation Guide (2026), [https://aisecurityandsafety.org/en/guides/nist-ai-rmf-guide/](https://aisecurityandsafety.org/en/guides/nist-ai-rmf-guide/)
- Risk Management Framework for Generative AI and AI Agents, [https://www.openlayer.com/blog/ai-risk-management-framework-llms](https://www.openlayer.com/blog/ai-risk-management-framework-llms)
- Artificial Intelligence Risk Management Framework - NIST, [https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
- AI RMF Profile on Trustworthy AI in Critical Infrastructure - NIST, [https://www.nist.gov/programs-projects/concept-note-ai-rmf-profile-trustworthy-ai-critical-infrastructure](https://www.nist.gov/programs-projects/concept-note-ai-rmf-profile-trustworthy-ai-critical-infrastructure)
- NIST AI Risk Management Framework: Agentic Profile – Lab Space, [https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/](https://labs.cloudsecurityalliance.org/agentic/agentic-nist-ai-rmf-profile-v1/)
- Welcome to MAESTRO – Lab Space - Cloud Security Alliance, [https://labs.cloudsecurityalliance.org/maestro/](https://labs.cloudsecurityalliance.org/maestro/)
- Agentic AI Threat Modeling - ResearchGate, [https://www.researchgate.net/publication/396047356_Agentic_AI_Threat_Modeling](https://www.researchgate.net/publication/396047356_Agentic_AI_Threat_Modeling)
- MAESTRO Threat Modeling: A Framework for Securing Agentic AI, [https://www.threatmodeler.ai/resources/blog/maestro-threat-modeling](https://www.threatmodeler.ai/resources/blog/maestro-threat-modeling)
- Applying MAESTRO to Real-World Agentic AI Threat Models, [https://cloudsecurityalliance.org/blog/2026/02/11/applying-maestro-to-real-world-agentic-ai-threat-models-from-framework-to-ci-cd-pipeline](https://cloudsecurityalliance.org/blog/2026/02/11/applying-maestro-to-real-world-agentic-ai-threat-models-from-framework-to-ci-cd-pipeline)
- Agentic AI Threat Modeling Framework: MAESTRO | CSA, [https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro](https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro)
- Introducing Credo AI Agent Governor, [https://www.credo.ai/blog/introducing-credo-ai-agent-governor](https://www.credo.ai/blog/introducing-credo-ai-agent-governor)
- Credo AI - The Trusted Leader in AI Governance, [https://www.credo.ai/](https://www.credo.ai/)
- Credo AI 2025 Year In Review, [https://www.credo.ai/blog/credo-ai-2025-year-in-review](https://www.credo.ai/blog/credo-ai-2025-year-in-review)
- Credo AI CEO Navrina Singh On Governing AI at Scale - AI Magazine, [https://aimagazine.com/news/credo-ai-ceo-navrina-singh-on-governing-ai-at-scale](https://aimagazine.com/news/credo-ai-ceo-navrina-singh-on-governing-ai-at-scale)
- “AI Is the Security Debt Collector”: Researcher Johann Rehberger, [https://securew2.com/signal/ai-is-the-security-debt-collector-researcher-johann-rehberger-on-exposing-vulnerabilities-in-llms-and-agentic-systems](https://securew2.com/signal/ai-is-the-security-debt-collector-researcher-johann-rehberger-on-exposing-vulnerabilities-in-llms-and-agentic-systems)
- Johann Rehberger - Your Agent Works for Me Now - YouTube, [https://www.youtube.com/watch?v=zVUm23P7ZNg](https://www.youtube.com/watch?v=zVUm23P7ZNg)
- Prompt injection to RCE in AI agents - The Trail of Bits Blog, [https://blog.trailofbits.com/2025/10/22/prompt-injection-to-rce-in-ai-agents/](https://blog.trailofbits.com/2025/10/22/prompt-injection-to-rce-in-ai-agents/)
- Your Agent Has Root | sysid blog, [https://sysid.github.io/your-agent-has-root/](https://sysid.github.io/your-agent-has-root/)
- Agent Commander: Promptware Turns AI Agents into C2 Infrastructure, [https://labs.cloudsecurityalliance.org/research/csa-research-note-promptware-agent-commander-c2-20260317-csa/](https://labs.cloudsecurityalliance.org/research/csa-research-note-promptware-agent-commander-c2-20260317-csa/)
- Prompt Injection - Embrace The Red, [https://embracethered.com/blog/tags/prompt-injection/](https://embracethered.com/blog/tags/prompt-injection/)
- Grow Enterprise AI Maturity for Bottom-Line Impact, [https://cisr.mit.edu/publication/2025_0801_EnterpriseAIMaturityUpdate_WoernerSebastianWeillKaganer](https://cisr.mit.edu/publication/2025_0801_EnterpriseAIMaturityUpdate_WoernerSebastianWeillKaganer)
- How to boost your organization's AI maturity level - MIT Sloan, [https://mitsloan.mit.edu/ideas-made-to-matter/how-to-boost-your-organizations-ai-maturity-level](https://mitsloan.mit.edu/ideas-made-to-matter/how-to-boost-your-organizations-ai-maturity-level)
- Update on the Enterprise AI Maturity Model | MIT CISR, [https://cisr.mit.edu/content/update-enterprise-ai-maturity-model](https://cisr.mit.edu/content/update-enterprise-ai-maturity-model)
- Overview ‹ Nanda — MIT Media Lab, [https://nanda.media.mit.edu/](https://nanda.media.mit.edu/)
- STATE OF AI IN BUSINESS 2025 - AI Governance Library, [https://www.aigl.blog/state-of-ai-in-business-2025/](https://www.aigl.blog/state-of-ai-in-business-2025/)
- Six AI Governance Priorities for 2026 - Partnership on AI, [https://partnershiponai.org/resource/six-ai-governance-priorities/](https://partnershiponai.org/resource/six-ai-governance-priorities/)
- Preparing for AI Agent Governance (Partnership on AI, 2025), [https://www.aigl.blog/preparing-for-ai-agent-governance-partnership-on-ai-2025/](https://www.aigl.blog/preparing-for-ai-agent-governance-partnership-on-ai-2025/)
- Reclaiming AI for the Public Good - Schneier on Security -, [https://www.schneier.com/blog/archives/2026/11/reclaiming-ai-for-the-public-good.html](https://www.schneier.com/blog/archives/2026/11/reclaiming-ai-for-the-public-good.html)
- Democrats must unite on AI regulation. Here’s our three-point plan, [https://www.theguardian.com/commentisfree/2026/nov/25/democrats-ai-regulation-plan](https://www.theguardian.com/commentisfree/2026/nov/25/democrats-ai-regulation-plan)
- New Book: Rewiring Democracy: How AI Will Transform Our Politics, [https://electionlawblog.org/2025/new-book-rewiring-democracy-how-ai-will-transform-our-politics-government-and-citizenship/](https://electionlawblog.org/2025/new-book-rewiring-democracy-how-ai-will-transform-our-politics-government-and-citizenship/)
- A Three-Point Plan for AI Regulation - Schneier on Security -, [https://www.schneier.com/blog/archives/2026/12/a-three-point-plan-for-ai-regulation.html](https://www.schneier.com/blog/archives/2026/12/a-three-point-plan-for-ai-regulation.html)
- How Artificial Intelligence Is Rewiring Democracy, [https://www.schneier.com/news/archives/2026/01/how-artificial-intelligence-is-rewiring-democracy.html](https://www.schneier.com/news/archives/2026/01/how-artificial-intelligence-is-rewiring-democracy.html)
- A Framework for Securing AI Agents in 2026, [https://www.legitsecurity.com/aspm-knowledge-base/agentic-security-a-framework-for-securing-ai-agents-in-2026](https://www.legitsecurity.com/aspm-knowledge-base/agentic-security-a-framework-for-securing-ai-agents-in-2026)
- Securing Agentic Applications V2 - OWASP Gen AI Security Project, [https://genai.owasp.org/resource/securing-agentic-applications-v2/](https://genai.owasp.org/resource/securing-agentic-applications-v2/)
- MAESTRO Strengthens AI Security Roadmap | CSA, [https://cloudsecurityalliance.org/blog/2026/10/15/i-love-google-s-agentic-ai-security-roadmap-adding-maestro-will-make-it-more-powerful-an-open-letter-to-google](https://cloudsecurityalliance.org/blog/2026/10/15/i-love-google-s-agentic-ai-security-roadmap-adding-maestro-will-make-it-more-powerful-an-open-letter-to-google)
- AI Governance Webinars & Expert Talks, [https://www.credo.ai/resources/webinars](https://www.credo.ai/resources/webinars)
- As states move quickly to govern AI, dedicated oversight remains a, [https://statescoop.com/as-states-move-quickly-to-govern-ai-dedicated-oversight-remains-a-challenge/](https://statescoop.com/as-states-move-quickly-to-govern-ai-dedicated-oversight-remains-a-challenge/)
- Leading at Lightening Speed | State AI Officers Navigate a New, [https://www.nascio.org/resource/leading-at-lightening-speed-state-ai-officers-navigate-a-new-frontier-the-2026-state-ai-officer-survey/](https://www.nascio.org/resource/leading-at-lightening-speed-state-ai-officers-navigate-a-new-frontier-the-2026-state-ai-officer-survey/)
- State CIOs on the Forces Reshaping Government Technology, [https://www.nascio.org/news/state-cios-on-the-forces-reshaping-government-technology/](https://www.nascio.org/news/state-cios-on-the-forces-reshaping-government-technology/)
- GovAI Coalition Templates and Resources - Digital Government Hub, [https://digitalgovernmenthub.org/library/govai-coalition-templates-and-resources/](https://digitalgovernmenthub.org/library/govai-coalition-templates-and-resources/)
- Artificial Intelligence (AI) Policies and Resources for Local ... - MRSC, [https://mrsc.org/explore-topics/technology/it/artificial-intelligence](https://mrsc.org/explore-topics/technology/it/artificial-intelligence)
- Templates & Resources | City of San José, [https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources](https://www.sanjoseca.gov/your-government/departments-offices/information-technology/artificial-intelligence-inventory/govai-coalition/templates-resources)
- San Jose AI Governance Handbook, [https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/](https://digitalgovernmenthub.org/library/san-jose-ai-governance-handbook/)
- Upcoming Events - The Burnes Center for Social Change, [https://burnes.northeastern.edu/upcoming-events/](https://burnes.northeastern.edu/upcoming-events/)
- Beth Simone Noveck - AI Speaker & Advisor - Stellant Group, [https://stellantgroup.com/speakers/beth-simone-noveck/](https://stellantgroup.com/speakers/beth-simone-noveck/)
- From Curiosity to Capability - Imagining the Digital Future Center, [https://imaginingthedigitalfuture.org/wp-content/uploads/2026/10/FINALObservatory-Report-Fall-2026.pdf](https://imaginingthedigitalfuture.org/wp-content/uploads/2026/10/FINALObservatory-Report-Fall-2026.pdf)
- From Curiosity to Capability: What We Learned From Training, [https://rebootdemocracy.ai/blog/public-sector-ai-observatory-curiosity-to-capability](https://rebootdemocracy.ai/blog/public-sector-ai-observatory-curiosity-to-capability)
- Innovate US, [https://innovate-us.org/](https://innovate-us.org/)
- Responsible AI for Public Professionals | ImpactOpen Training, [https://impactopen.org/training/innovateus-responsible-ai-public-professionals](https://impactopen.org/training/innovateus-responsible-ai-public-professionals)
- The "Boston Model": Responsible Experimentation in Generative AI, [https://www.gobe.studio/en/insights/generative-ai-boston-model-experimentation-innovation-services](https://www.gobe.studio/en/insights/generative-ai-boston-model-experimentation-innovation-services)
- How to Write a Generative AI Policy for Your Jurisdiction - Innovate US, [https://innovate-us.org/generative-ai-policy-for-your-jurisdiction](https://innovate-us.org/generative-ai-policy-for-your-jurisdiction)
- Making AI Work for the Public: An ALT Perspective - New America, [https://www.newamerica.org/insights/making-ai-work-for-the-public/](https://www.newamerica.org/insights/making-ai-work-for-the-public/)
- Redefining City Governance with Generative AI, [https://datasmart.hks.harvard.edu/redefining-city-governance-generative-ai](https://datasmart.hks.harvard.edu/redefining-city-governance-generative-ai)
- Santiago “Santi” Garces - The Burnes Center for Social Change, [https://burnes.northeastern.edu/people/santi-garces-2/](https://burnes.northeastern.edu/people/santi-garces-2/)
- AI County Compass: A Comprehensive Toolkit for Local Governance, [https://www.naco.org/resource/ai-county-compass-comprehensive-toolkit-local-governance-and-implementation-artificial](https://www.naco.org/resource/ai-county-compass-comprehensive-toolkit-local-governance-and-implementation-artificial)
- AI County Compass: A Comprehensive Toolkit for Local Governance, [https://library.naswa.org/doi/abs/10.5555/20.500.11941/5395](https://library.naswa.org/doi/abs/10.5555/20.500.11941/5395)
- Artificial Intelligence Exploratory Committee, [https://www.naco.org/program/ai-exploratory-committee](https://www.naco.org/program/ai-exploratory-committee)
- Artificial Intelligence and GenAI In Motion: County Innovations and, [https://www.naco.org/resource/artificial-intelligence-and-genai-motion-county-innovations-and-use-cases](https://www.naco.org/resource/artificial-intelligence-and-genai-motion-county-innovations-and-use-cases)
- AI County Compass, [https://www.naco.org/sites/default/files/2024-12/NACo%20AI%20County%20Compass_update_7_FINAL_120524_0.pdf](https://www.naco.org/sites/default/files/2024-12/NACo%20AI%20County%20Compass_update_7_FINAL_120524_0.pdf)
- Beyond Generation: The Rise of Agentic AI in State Government, [https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf](https://www.nascio.org/wp-content/uploads/2026/03/NASCIO_Agentic-AI-Report_2026_.a11y.pdf)
- State CIO Top Ten Policy and Technology Priorities for 2026 - NASCIO, [https://www.nascio.org/resource/state-cio-top-ten-policy-and-technology-priorities-for-2026/](https://www.nascio.org/resource/state-cio-top-ten-policy-and-technology-priorities-for-2026/)
- 2026 STATE CIO TOP 10 PRIORITIES - NASCIO, [https://www.nascio.org/wp-content/uploads/2025/12/NASCIO-2026-State-Top-10-Priorities_a11y.pdf](https://www.nascio.org/wp-content/uploads/2025/12/NASCIO-2026-State-Top-10-Priorities_a11y.pdf)
- Artificial Intelligence Collection - NASCIO, [https://www.nascio.org/resources/resource-center/artificial-intelligence/](https://www.nascio.org/resources/resource-center/artificial-intelligence/)
- AI is catching on in government. The Beeck Center wants to help, [https://statescoop.com/state-local-government-ai-beeck-center/](https://statescoop.com/state-local-government-ai-beeck-center/)
- Welcome to City AI Connect, [https://cityaiconnect.jhu.edu/](https://cityaiconnect.jhu.edu/)
- Bloomberg Cities: Homepage, [https://bloombergcities.jhu.edu/](https://bloombergcities.jhu.edu/)
- Advancing mayoral ambition and public innovation in 2025, [https://bloombergcities.jhu.edu/news/advancing-mayoral-ambition-and-public-innovation-2025](https://bloombergcities.jhu.edu/news/advancing-mayoral-ambition-and-public-innovation-2025)
- Rethinking Government in 2026 | Data-Smart City Solutions, [https://datasmart.hks.harvard.edu/rethinking-gov-2026](https://datasmart.hks.harvard.edu/rethinking-gov-2026)
- Data-Smart City Solutions - Harvard University, [https://datasmart.hks.harvard.edu/](https://datasmart.hks.harvard.edu/)
- Data-Smart City Pod - Apple Podcasts, [https://podcasts.apple.com/us/podcast/data-smart-city-pod/id1599371423](https://podcasts.apple.com/us/podcast/data-smart-city-pod/id1599371423)
- You Can't Build AI-Ready Cities Without Civic Infrastructure, [https://datasmart.hks.harvard.edu/ai-ready-civic-infra](https://datasmart.hks.harvard.edu/ai-ready-civic-infra)
- Artificial Intelligence | Data-Smart City Solutions - Harvard University, [https://datasmart.hks.harvard.edu/artificial-intelligence](https://datasmart.hks.harvard.edu/artificial-intelligence)
- Local governments could deploy AI for good. Here's how., [https://datasmart.hks.harvard.edu/local-government-ai-for-good](https://datasmart.hks.harvard.edu/local-government-ai-for-good)
- Delivering From Day One: Digital Government & State Capacity, [https://beeckcenter.georgetown.edu/delivering-from-day-one-digital-government-resources-for-incoming-administrations/](https://beeckcenter.georgetown.edu/delivering-from-day-one-digital-government-resources-for-incoming-administrations/)
- Digital Government Hub - Beeck Center - Georgetown University, [https://beeckcenter.georgetown.edu/report/digital-government-hub/](https://beeckcenter.georgetown.edu/report/digital-government-hub/)
- Beeck Center - Georgetown University, [https://beeckcenter.georgetown.edu/](https://beeckcenter.georgetown.edu/)
- AI-Powered Rules as Code: Experiments with Public Benefits Policy, [https://beeckcenter.georgetown.edu/report/ai-powered-rules-as-code-experiments-with-public-benefits-policy/](https://beeckcenter.georgetown.edu/report/ai-powered-rules-as-code-experiments-with-public-benefits-policy/)
- Beeck Center Launches Integrated Data Systems Learning Forum, [https://beeckcenter.georgetown.edu/beeck-center-launches-integrated-data-systems-learning-forum-with-nine-states/](https://beeckcenter.georgetown.edu/beeck-center-launches-integrated-data-systems-learning-forum-with-nine-states/)
- Home • AI Center for Government, [https://aicenterforgovernment.org/](https://aicenterforgovernment.org/)
- About Us - AI Center for Government, [https://aicenterforgovernment.org/about/about-us/](https://aicenterforgovernment.org/about/about-us/)
- Public Service AI Summit 2026 - AI Center for Government, [https://aicenterforgovernment.org/2026-public-service-ai-summit/](https://aicenterforgovernment.org/2026-public-service-ai-summit/)
- Videos - AI Center for Government, [https://aicenterforgovernment.org/read-watch-and-listen/videos/](https://aicenterforgovernment.org/read-watch-and-listen/videos/)
- Partnership for Public Service AI Use Policy and Guidelines, [https://aicenterforgovernment.org/2025/08/28/partnership-for-public-service-ai-use-policy-and-guidelines/](https://aicenterforgovernment.org/2025/08/28/partnership-for-public-service-ai-use-policy-and-guidelines/)
- Artificial Intelligence (AI) Policy [Agency], [https://mccmeetingspublic.blob.core.usgovcloudapi.net/losgatos-meet-8a148cc1b83e413ebf1bc2a746fdc314/ITEM-Attachment-002-6166fc78901a4483b2604594b8eca6f7.pdf](https://mccmeetingspublic.blob.core.usgovcloudapi.net/losgatos-meet-8a148cc1b83e413ebf1bc2a746fdc314/ITEM-Attachment-002-6166fc78901a4483b2604594b8eca6f7.pdf)
- NASCIO Survey Finds Gaps in AI Governance, Data Readiness, [https://www.cdomagazine.tech/aiml/nascio-survey-finds-gaps-in-ai-governance-data-readiness-across-state-governments](https://www.cdomagazine.tech/aiml/nascio-survey-finds-gaps-in-ai-governance-data-readiness-across-state-governments)
- DORA Insights, [https://dora.dev/insights/](https://dora.dev/insights/)
- Gergely Orosz: Bio, Work & Ideas - AI Engineer, [https://ai.engineer/speakers/gergely-orosz](https://ai.engineer/speakers/gergely-orosz)
- What Is Agentic Coding? Definition and Evidence | re:cinq, [https://re-cinq.com/topics/agentic-coding](https://re-cinq.com/topics/agentic-coding)
- AI and the Future of the Product Role - Silicon Valley Product Group, [https://www.svpg.com/ai-and-the-future-of-the-product-role/](https://www.svpg.com/ai-and-the-future-of-the-product-role/)
- Continuous Product Discovery with AI: A 2026 Guide | EduinX Blog, [https://eduinx.in/blog-repository/continuous-product-discovery-with-AI-A-2026-guide.php](https://eduinx.in/blog-repository/continuous-product-discovery-with-AI-A-2026-guide.php)
- Ethan Mollick - Wharton Management Department, [https://mgmt.wharton.upenn.edu/profile/emollick/](https://mgmt.wharton.upenn.edu/profile/emollick/)
- One Useful Thing | Ethan Mollick | Substack, [https://www.oneusefulthing.org/](https://www.oneusefulthing.org/)
- The Cybernetic Teammate: A Field Experiment on Generative AI and, [https://pubsonline.informs.org/doi/10.1287/orsc.2025.20702](https://pubsonline.informs.org/doi/10.1287/orsc.2025.20702)
- Wharton Generative AI Labs, [https://gail.wharton.upenn.edu/](https://gail.wharton.upenn.edu/)
- Wharton's Ethan Mollick: Agentic AI will rise in 2026 - YouTube, [https://www.youtube.com/shorts/M257ESTQLrs](https://www.youtube.com/shorts/M257ESTQLrs)
- The jagged frontier of generative AI: A conversation with Ethan Mollick, [https://www.insightpartners.com/ideas/generative-ai-ethan-mollick/](https://www.insightpartners.com/ideas/generative-ai-ethan-mollick/)
- AI in 2026: What's Next? - Knowledge at Wharton, [https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/](https://knowledge.wharton.upenn.edu/podcast/this-week-in-business/where-artificial-intelligence-stands-heading-into-2026/)
- Artificial Intelligence - DORA, [https://dora.dev/ai/](https://dora.dev/ai/)
- 2025: The year the Frontier Firm is born - Microsoft, [https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born](https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born)
- Research Report: Work Trend Index - Microsoft, [https://learnworkecosystemlibrary.com/initiatives/research-report-work-trend-index-microsoft/](https://learnworkecosystemlibrary.com/initiatives/research-report-work-trend-index-microsoft/)
- 2026 Work Trend Index Annual Report, [https://assets-c4akfrf5b4d3f4b7.z01.azurefd.net/assets/2026/09/2026_Work_Trend_Index_Annual_Report_090326_6a99e3f096b6e.pdf](https://assets-c4akfrf5b4d3f4b7.z01.azurefd.net/assets/2026/09/2026_Work_Trend_Index_Annual_Report_090326_6a99e3f096b6e.pdf)
- Work Trend Index: Microsoft's latest research on the ways we work., [https://www.microsoft.com/en-us/worklab/work-trend-index](https://www.microsoft.com/en-us/worklab/work-trend-index)
- Exploring Generative AI - Martin Fowler, [https://martinfowler.com/articles/exploring-gen-ai.html](https://martinfowler.com/articles/exploring-gen-ai.html)
- Context Engineering for Coding Agents - Martin Fowler, [https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html)
- What is harness engineering? | Thoughtworks United States, [https://www.thoughtworks.com/en-us/insights/podcasts/technology-podcasts/what-harness-engineering](https://www.thoughtworks.com/en-us/insights/podcasts/technology-podcasts/what-harness-engineering)
- Content: Product Teams Articles : Silicon Valley Product Group, [https://www.svpg.com/insights/product-teams-articles/](https://www.svpg.com/insights/product-teams-articles/)
- Empowered Product Teams - Silicon Valley Product Group, [https://www.svpg.com/empowered-product-teams/](https://www.svpg.com/empowered-product-teams/)
- Marty Cagan, Author at Silicon Valley Product Group, [https://www.svpg.com/author/marty/](https://www.svpg.com/author/marty/)
- Harvard's Karim Lakhani on AI as a “teammate” - Microsoft, [https://www.microsoft.com/en-us/worklab/harvard-karim-lakhani-on-how-ai-is-shifting-from-tool-to-teammate](https://www.microsoft.com/en-us/worklab/harvard-karim-lakhani-on-how-ai-is-shifting-from-tool-to-teammate)
- The Digital Data Design Institute at Harvard and Microsoft Launch, [https://www.prnewswire.com/news-releases/the-digital-data-design-institute-at-harvard-and-microsoft-launch-accelerated-ai-research-initiative-mapping-the-journey-from-ai-promise-to-enterprise-performance-302617781.html](https://www.prnewswire.com/news-releases/the-digital-data-design-institute-at-harvard-and-microsoft-launch-accelerated-ai-research-initiative-mapping-the-journey-from-ai-promise-to-enterprise-performance-302617781.html)
- Karim R. Lakhani | Harvard Business School AI Institute, [https://aiinstitute.hbs.edu/our-team/karim-r-lakhani/](https://aiinstitute.hbs.edu/our-team/karim-r-lakhani/)
- Karim R. Lakhani - Faculty & Research - Harvard Business School, [https://www.hbs.edu/faculty/Pages/profile.aspx?facId=240491&utm_medium=paid-social&utm_content=remarketing_mie&utm_campaign=mie-2&fbclid=executiveducation.novasbe.pt?utm_source=facebook](https://www.hbs.edu/faculty/Pages/profile.aspx?facId=240491&utm_medium=paid-social&utm_content=remarketing_mie&utm_campaign=mie-2&fbclid=executiveducation.novasbe.pt?utm_source%3Dfacebook)
- Karim Lakhani | Academic Blog, [https://klakhani.academic.blog/](https://klakhani.academic.blog/)
- The Jagged Frontier of Deployment | Karim Lakhani - YouTube, [https://www.youtube.com/watch?v=Umopg_AxR_Y](https://www.youtube.com/watch?v=Umopg_AxR_Y)
- Gergely Orosz - The Pragmatic Engineer, [https://blog.pragmaticengineer.com/author/gergely/](https://blog.pragmaticengineer.com/author/gergely/)
- An Evening with the Pragmatic Engineer @ WorkOS - YouTube, [https://www.youtube.com/watch?v=kuiXa1YmJME](https://www.youtube.com/watch?v=kuiXa1YmJME)
- Exploring What's Just Now Possible: How AI-Powered Discovery, [https://www.producttalk.org/my-2026-roadmap/](https://www.producttalk.org/my-2026-roadmap/)
- Upcoming Events - May 2026 - Product Talk, [https://www.producttalk.org/upcoming-events-may-2026/](https://www.producttalk.org/upcoming-events-may-2026/)
- From Customer Interviews to an Opportunity Solution Tree—In Minutes, [https://www.producttalk.org/ai-opportunity-solution-trees/](https://www.producttalk.org/ai-opportunity-solution-trees/)
- Teresa Torres' Step-by-Step Guide to AI Product Discovery, [https://podcasts.apple.com/us/podcast/teresa-torres-step-by-step-guide-to-ai-product-discovery/id1763555775?i=1000721712081](https://podcasts.apple.com/us/podcast/teresa-torres-step-by-step-guide-to-ai-product-discovery/id1763555775?i=1000721712081)
- Product Talk | Make better product decisions., [https://www.producttalk.org/](https://www.producttalk.org/)
- Vibe Coding (IT Revolution) - I Programmer, [https://www.i-programmer.info/book-watch-archive/18459-vibe-coding-it-revolution.html](https://www.i-programmer.info/book-watch-archive/18459-vibe-coding-it-revolution.html)
- Vibe Coding - Apple Books, [https://books.apple.com/us/book/vibe-coding/id6745790151](https://books.apple.com/us/book/vibe-coding/id6745790151)
- Book Review: Vibe Coding by Gene Kim and Steve Yegge, [https://mikehadlow.com/posts/2026-02-23-vibe-coding/](https://mikehadlow.com/posts/2026-02-23-vibe-coding/)
- Vibe Coding: The Revolutionary Approach Transforming Software, [https://itrevolution.com/articles/vibe-coding-the-revolutionary-approach-transforming-software-development/](https://itrevolution.com/articles/vibe-coding-the-revolutionary-approach-transforming-software-development/)
- Claude Academy · Learn to work and build with Claude, [https://academy.claude.com/](https://academy.claude.com/)
- Free Claude Courses: All 24 Anthropic Academy Courses, [https://godofprompt.ai/free-ai-courses/claude](https://godofprompt.ai/free-ai-courses/claude)
- Co-Existence: The Next Phase of AI · Ethan Mollick, [https://co-existence.ai/](https://co-existence.ai/)
- DORA Research: 2025 Overview, [https://dora.dev/research/2025/](https://dora.dev/research/2025/)
- 12-Factor Agents: Patterns of reliable LLM applications - AI Engineer, [https://ai.engineer/talks/8kMaTybvDUw-12-factor-agents](https://ai.engineer/talks/8kMaTybvDUw-12-factor-agents)
- Code execution with MCP: Building more efficient agents - Anthropic, [https://www.anthropic.com/research/code-execution-with-mcp](https://www.anthropic.com/research/code-execution-with-mcp)
- AI Engineering by Chip Huyen: 2026 Review for Agent Builders, [https://felipefontoura.com/articles/ai-engineering-chip-huyen/](https://felipefontoura.com/articles/ai-engineering-chip-huyen/)
- Model Context Protocol - Wikipedia, [https://en.wikipedia.org/wiki/Model_Context_Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol)
- Context Engineering for AI Agents: Part 2 - Philschmid, [https://www.philschmid.de/context-engineering-part-2](https://www.philschmid.de/context-engineering-part-2)
- Newsletters: 2026 - Simon Willison's Weblog, [https://simonwillison.net/newsletters/2026/](https://simonwillison.net/newsletters/2026/)
- 2025: The year in LLMs - Simon Willison's Weblog, [https://simonwillison.net/2025/Dec/31/the-year-in-llms/](https://simonwillison.net/2025/Dec/31/the-year-in-llms/)
- Simon Willison on llm-tool-use, [https://simonwillison.net/tags/llm-tool-use/](https://simonwillison.net/tags/llm-tool-use/)
- Fragments: April 29 - Martin Fowler, [https://martinfowler.com/fragments/2026-04-29.html](https://martinfowler.com/fragments/2026-04-29.html)
- 2026 in LLMs (so far) - Simon Willison's Weblog, [https://simonwillison.net/2026/Sep/27/2026-in-llms-so-far/](https://simonwillison.net/2026/Sep/27/2026-in-llms-so-far/)
- Entries - Simon Willison's Weblog, [https://simonwillison.net/entries/](https://simonwillison.net/entries/)
- Writing effective tools for AI agents - Anthropic, [https://www.anthropic.com/research/writing-tools-for-agents](https://www.anthropic.com/research/writing-tools-for-agents)
- Introducing the Model Context Protocol - Anthropic, [https://www.anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol)
- MCP 2026-07-28: What's Changing and How to Migrate, [https://aaif.io/blog/mcp-2026-07-28-whats-changing-and-how-to-migrate](https://aaif.io/blog/mcp-2026-07-28-whats-changing-and-how-to-migrate)
- Model Context Protocol Blog, [https://blog.modelcontextprotocol.io/](https://blog.modelcontextprotocol.io/)
- The Agentic AI Foundation Explained: MCP and Agent Standards, [https://safeguard.sh/resources/blog/agentic-ai-foundation-explained-linux-foundation-governance-for-mcp-and-agent-standards](https://safeguard.sh/resources/blog/agentic-ai-foundation-explained-linux-foundation-governance-for-mcp-and-agent-standards)
- Model Context Protocol - Agentic AI Foundation (AAIF), [https://aaif.io/projects/model-context-protocol](https://aaif.io/projects/model-context-protocol)
- HumanLayer - All Resources, [https://www.humanlayer.dev/blog/humanlayer-resources](https://www.humanlayer.dev/blog/humanlayer-resources)
- No Vibes Allowed: Solving Hard Problems in Complex Codebases, [https://www.youtube.com/watch?v=rmvDxxNubIg](https://www.youtube.com/watch?v=rmvDxxNubIg)
- Dex dexhorthy - GitHub, [https://github.com/dexhorthy](https://github.com/dexhorthy)
- context-engineering-human-ai-collaboration.md - GitHub, [https://github.com/The-Focus-AI/2025-11-20-ai-engineering-code-summit/blob/main/2025-11-21/themes/context-engineering-human-ai-collaboration.md](https://github.com/The-Focus-AI/2025-11-20-ai-engineering-code-summit/blob/main/2025-11-21/themes/context-engineering-human-ai-collaboration.md)
- AI Evals Masterclass with Hamel & Shreya - by Aakash Gupta, [https://www.news.aakashg.com/p/hamel-shreya-podcast-2](https://www.news.aakashg.com/p/hamel-shreya-podcast-2)
- AI Evals Email Course, [https://ai.hamel.dev/eval-course](https://ai.hamel.dev/eval-course)
- Evals for AI Engineers [Book] - O'Reilly, [https://www.oreilly.com/library/view/evals-for-ai/9798341660717/](https://www.oreilly.com/library/view/evals-for-ai/9798341660717/)
- AI Engineering [Book] - O'Reilly, [https://www.oreilly.com/library/view/ai-engineering/9781098166298/](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)
- Evals for AI Engineers | Shreya Shankar & Hamel Husain, [https://ai-evals.com/](https://ai-evals.com/)
- Books - Chip Huyen, [https://huyenchip.com/books/](https://huyenchip.com/books/)
- GitHub - chiphuyen/aie-book: [WIP] Resources for AI engineers. Also, [https://github.com/chiphuyen/aie-book](https://github.com/chiphuyen/aie-book)
- AI Engineering: Building Applications with Foundation Models, [https://dantes.io/resource/ai-engineering-building-applications-with-foundation-models-6ac24e572eab27c6b746893e](https://dantes.io/resource/ai-engineering-building-applications-with-foundation-models-6ac24e572eab27c6b746893e)
- LIVE: Ambient Agents and the New Agent Inbox ft. Harrison Chase, [https://sequoiacap.com/podcast/training-data-harrison-chase-2](https://sequoiacap.com/podcast/training-data-harrison-chase-2)
- Deep Agents vs LangChain vs LangGraph, [https://www.langchain.com/blog/deep-agents-vs-langchain-vs-langgraph](https://www.langchain.com/blog/deep-agents-vs-langchain-vs-langgraph)
- Introducing ambient agents - LangChain, [https://www.langchain.com/blog/introducing-ambient-agents](https://www.langchain.com/blog/introducing-ambient-agents)
- Ambient Agents and the New Agent Inbox ft. Harrison Chase, [https://www.youtube.com/watch?v=egSh4TxS5go](https://www.youtube.com/watch?v=egSh4TxS5go)
- LangChain Blog, [https://www.langchain.com/blog](https://www.langchain.com/blog)
- A Predictable & Robust GenAI Framework - Pydantic AI v1, [https://pydantic.dev/articles/pydantic-ai-v1](https://pydantic.dev/articles/pydantic-ai-v1)
- PydanticAI - Learn AI, [https://ai.miraheze.org/wiki/PydanticAI](https://ai.miraheze.org/wiki/PydanticAI)
- Samuel Colvin — Founder & CEO at Pydantic, [https://pydantic.dev/authors/samuel-colvin](https://pydantic.dev/authors/samuel-colvin)
- Samuel Colvin - Pydantic Monty & Logfire | Pydata London 26, [https://www.youtube.com/watch?v=41NimccrfP8](https://www.youtube.com/watch?v=41NimccrfP8)
- Pydantic: AI Development, Validation and Observability - AI Engineer, [https://ai.engineer/orgs/pydantic](https://ai.engineer/orgs/pydantic)
- Jason Liu: Introductions, [https://jxnl.co/](https://jxnl.co/)
- Jason Liu - Latent Space, [https://latent.space/wiki/jason-liu-ce1540df/](https://latent.space/wiki/jason-liu-ce1540df/)
- Jason Liu: Bio, Work & Ideas - AI Engineer, [https://ai.engineer/speakers/jason-liu](https://ai.engineer/speakers/jason-liu)
- Context Engineering Series for Agentic RAG Systems? - Jason Liu, [https://jxnl.co/writing/2025/08/28/context-engineering-index/](https://jxnl.co/writing/2025/08/28/context-engineering-index/)
- RAG - Jason Liu, [https://jxnl.co/writing/category/rag/page/3/](https://jxnl.co/writing/category/rag/page/3/)
- RAG for Coding Agents Lightning Series - Jason Liu, [https://jxnl.co/writing/2025/06/19/rag-for-coding-agents-lightning-series/](https://jxnl.co/writing/2025/06/19/rag-for-coding-agents-lightning-series/)
- Philschmid | Philschmid, [https://www.philschmid.de/](https://www.philschmid.de/)
- Why I'm Bullish on MCP for 2027 - Philschmid, [https://www.philschmid.de/mcp-2027](https://www.philschmid.de/mcp-2027)
- Philipp Schmid: Bio, Work & Ideas - AI Engineer, [https://ai.engineer/speakers/philipp-schmid](https://ai.engineer/speakers/philipp-schmid)
- 8 Predictions for 2026. What comes next in AI? - Philschmid, [https://www.philschmid.de/2026-predictions](https://www.philschmid.de/2026-predictions)
- Can We Close the Loop in 2026? - Philschmid, [https://www.philschmid.de/closing-the-loop](https://www.philschmid.de/closing-the-loop)
- Agentic Document Workflows: Enterprise Adoption Guide - LlamaIndex, [https://www.llamaindex.ai/blog/beyond-chatbots-adopting-agentic-document-workflows-for-enterprises](https://www.llamaindex.ai/blog/beyond-chatbots-adopting-agentic-document-workflows-for-enterprises)
- LlamaIndex Guide (2026): RAG, Agents & Agentic Workflows - Pynions, [https://pynions.com/llamaindex](https://pynions.com/llamaindex)
- LlamaParse Document Automation: One-Year Update - LlamaIndex, [https://www.llamaindex.ai/blog/llamacloud-one-year-later-the-complete-document-automation-platform](https://www.llamaindex.ai/blog/llamacloud-one-year-later-the-complete-document-automation-platform)
- LlamaIndex - Wikipedia, [https://en.wikipedia.org/wiki/LlamaIndex](https://en.wikipedia.org/wiki/LlamaIndex)
- Building the Document Context Layer for AI Agents — Jerry Liu, [https://ai.engineer/talks/RQi7x-navxU-building-document-context-layer-ai-agents](https://ai.engineer/talks/RQi7x-navxU-building-document-context-layer-ai-agents)
- Jerry Liu: Bio, Work & Ideas | AI Engineer, [https://ai.engineer/speakers/jerry-liu](https://ai.engineer/speakers/jerry-liu)
- advanced-context-engineering-for-coding-agents/ace-fca.md at main, [https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- 12-factor Agents - Patterns of reliable LLM applications // Dexter, [https://home.mlops.community/public/videos/12-factor-agents-patterns-of-reliable-llm-applications-dexter-horthy-agents-in-production-2025-2025-08-06](https://home.mlops.community/public/videos/12-factor-agents-patterns-of-reliable-llm-applications-dexter-horthy-agents-in-production-2025-2025-08-06)
- ai-agent-guidebook/guides/mcp-servers/guide.md at main - GitHub, [https://github.com/ai-curriculum-project/ai-agent-guidebook/blob/main/guides/mcp-servers/guide.md](https://github.com/ai-curriculum-project/ai-agent-guidebook/blob/main/guides/mcp-servers/guide.md)
- The last six months in LLMs in five minutes - Simon Willison's Weblog, [https://simonwillison.net/2026/may/19/5-minute-llms/](https://simonwillison.net/2026/may/19/5-minute-llms/)
- Hugging Face Agents Course, [https://huggingface.co/agents-course](https://huggingface.co/agents-course)
- GitHub - microsoft/ai-agents-for-beginners: 18 Lessons to Get, [https://github.com/microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)
- Andrew Ng's Agentic AI Course Review (DeepLearning.AI), [https://bestaicertifications.com/reviews/deeplearning-ai-agentic-ai/](https://bestaicertifications.com/reviews/deeplearning-ai-agentic-ai/)
- DeepLearning.AI: Start or Advance Your Career in AI, [https://www.deeplearning.ai/](https://www.deeplearning.ai/)
- Agentic AI | Coursera, [https://www.coursera.org/learn/dlai-agentic-ai](https://www.coursera.org/learn/dlai-agentic-ai)
- 20+ Anthropic Academy Courses [2026] | Learn Online for Free, [https://www.classcentral.com/provider/anthropic-academy](https://www.classcentral.com/provider/anthropic-academy)
- Claude & Anthropic Certifications in 2026: The Complete Free Guide, [https://medium.com/@learningswapnil247/claude-anthropic-certifications-in-2026-the-complete-free-guide-to-every-course-the-claude-a9afc008d055](https://medium.com/@learningswapnil247/claude-anthropic-certifications-in-2026-the-complete-free-guide-to-every-course-the-claude-a9afc008d055)
- AI Courses - DeepLearning.AI, [https://www.deeplearning.ai/courses](https://www.deeplearning.ai/courses)
- AI Courses - DeepLearning.AI, [https://www.deeplearning.ai/courses?types=course](https://www.deeplearning.ai/courses?types=course)
- DeepLearning.AI Courses - YouTube, [https://www.youtube.com/playlist?list=PLkDaE6sCZn6Fowk0hfL5O5uZWWQegaQz5](https://www.youtube.com/playlist?list=PLkDaE6sCZn6Fowk0hfL5O5uZWWQegaQz5)
- Welcome to the AI Agents Course - Hugging Face, [https://huggingface.co/learn/agents-course/en/unit0/introduction](https://huggingface.co/learn/agents-course/en/unit0/introduction)
- Hugging Face AI Agents Course: Free Learning, [https://www.yellowcourse.com/courses/hugging-face-ai-agents-course](https://www.yellowcourse.com/courses/hugging-face-ai-agents-course)
- AI Agents Course | FreeDevCourses, [https://www.freedevcourses.com/course/hugging-face-ai-agents-course](https://www.freedevcourses.com/course/hugging-face-ai-agents-course)
- Best AI Agents Courses (2026): 7 Free & Paid Compared, [https://aiseason.tech/best-ai-agents-courses](https://aiseason.tech/best-ai-agents-courses)
- Introduction to Agents - Hugging Face, [https://huggingface.co/learn/agents-course/en/unit1/introduction](https://huggingface.co/learn/agents-course/en/unit1/introduction)
- 5 Free Microsoft GitHub Courses to Learn Data Science and Artificial, [https://www.kdnuggets.com/5-free-microsoft-github-courses-to-learn-data-science-and-artificial-intelligence](https://www.kdnuggets.com/5-free-microsoft-github-courses-to-learn-data-science-and-artificial-intelligence)
- PR #506 · microsoft/ai-agents-for-beginners@b598a88 · GitHub, [https://github.com/microsoft/ai-agents-for-beginners/actions/runs/24055205520](https://github.com/microsoft/ai-agents-for-beginners/actions/runs/24055205520)
- microsoft/ai-agents-for-beginners — GitHub trending stats & insights, [https://trendshift.io/repositories/13227](https://trendshift.io/repositories/13227)
- AI Agents in Production: Observability & Evaluation, [https://microsoft.github.io/ai-agents-for-beginners/10-ai-agents-production/](https://microsoft.github.io/ai-agents-for-beginners/10-ai-agents-production/)
- Project: Ambient Agents with LangGraph - LangChain Academy, [https://academy.langchain.com/courses/ambient-agents](https://academy.langchain.com/courses/ambient-agents)
- All Courses - All Products - LangChain Academy, [https://academy.langchain.com/collections/build?page=2](https://academy.langchain.com/collections/build?page=2)
- LangChain Academy - GitHub, [https://github.com/langchain-ai/langchain-academy](https://github.com/langchain-ai/langchain-academy)
- AI testing resources that actually helped me get started with evals, [https://www.reddit.com/r/LangChain/comments/1qb1vuh/ai_testing_resources_that_actually_helped_me_get/](https://www.reddit.com/r/LangChain/comments/1qb1vuh/ai_testing_resources_that_actually_helped_me_get/)
- How to Build AI Evals in 2026 (Step-by-Step, No Hype) - YouTube, [https://www.youtube.com/watch?v=J7N9FMouSKg](https://www.youtube.com/watch?v=J7N9FMouSKg)
- Sol Rashidi | Chief AI Officer, Keynote Speaker & Author, [https://www.solrashidi.com/](https://www.solrashidi.com/)
- Book Sol Rashidi, Artificial Intelligence (AI) Speaker - Talent Bureau, [https://talentbureau.com/speaker/sol-rashidi/](https://talentbureau.com/speaker/sol-rashidi/)
- Sol Rashidi AI Speaker Fees & Booking, [https://aurumbureau.com/speaker/sol-rashidi/](https://aurumbureau.com/speaker/sol-rashidi/)
- Sol Rashidi Keynotes on AI and Staying Relevant, [https://www.solrashidi.com/keynotes/](https://www.solrashidi.com/keynotes/)
- Conor Grennan Speaking Engagements, Schedule, & Fee | WSB, [https://www.wsb.com/speakers/conor-grennan/](https://www.wsb.com/speakers/conor-grennan/)
- Top Keynote Speakers for Business AI Adoption in 2026, [https://joshlinkner.com/top-business-ai-adoption-keynote-speakers/](https://joshlinkner.com/top-business-ai-adoption-keynote-speakers/)
- Conor Grennan Keynote Speaker - Harry Walker Agency, [https://www.harrywalker.com/speakers/conor-grennan](https://www.harrywalker.com/speakers/conor-grennan)
- About Conor Grennan's AI Mindset, [https://www.ai-mindset.com/about](https://www.ai-mindset.com/about)
- Conor Grennan - Leading Authorities speakers bureau, [https://www.leadingauthorities.com/speakers/conor-grennan](https://www.leadingauthorities.com/speakers/conor-grennan)
- Conor Grennan, Keynote Speaker and Trainer on AI - YouTube, [https://www.youtube.com/watch?v=BGi6Jbc9wdU](https://www.youtube.com/watch?v=BGi6Jbc9wdU)
- Podcasts — Latent Space, [https://latent.space/podcasts/](https://latent.space/podcasts/)
- Latent Space, [https://latent.space/wiki/latent-space-2052526c/](https://latent.space/wiki/latent-space-2052526c/)
- Latent.Space — Technical Media and Community | AI Engineer, [https://ai.engineer/orgs/latent-space](https://ai.engineer/orgs/latent-space)
- Latent Space — The AI Engineer publication, [https://latent.space/](https://latent.space/)
- Latent Space: The AI Engineer Podcast - Pastime, [https://www.pastimeapp.com/pod/Latent-Space-The-AI-Engineer-Podcast](https://www.pastimeapp.com/pod/Latent-Space-The-AI-Engineer-Podcast)
- 5 Trends That Defined AI Engineering at World's Fair 2026, [https://latent.space/p/aiewf26trends/](https://latent.space/p/aiewf26trends/)
- How I AI Podcast with Claire Vo - ChatPRD, [https://www.chatprd.ai/how-i-ai](https://www.chatprd.ai/how-i-ai)
- How I AI - YouTube, [https://www.youtube.com/@howiaipodcast/videos](https://www.youtube.com/@howiaipodcast/videos)
- How I AI - Apple Podcasts, [https://podcasts.apple.com/us/podcast/how-i-ai/id1809663079](https://podcasts.apple.com/us/podcast/how-i-ai/id1809663079)
- From Idea to Product in 30 Min Using AI Agents (Full Tutorial), [https://www.youtube.com/watch?v=ikyxK6i0AL0](https://www.youtube.com/watch?v=ikyxK6i0AL0)
- How Claire Vo Runs an AI-Native Company on Her Own Terms, [https://music.youtube.com/podcast/_Wg2oTfwb4g](https://music.youtube.com/podcast/_Wg2oTfwb4g)
- AI Engineer World's Fair 2026: Paper Club IRL with Authors - YouTube, [https://www.youtube.com/watch?v=-ovBCxO4FOc](https://www.youtube.com/watch?v=-ovBCxO4FOc)
- AI Engineer World's Fair 2026: June 29 - July 2, San Francisco, [https://ai.engineer/worldsfair/2026](https://ai.engineer/worldsfair/2026)
- AIE World's Fair 2026 Complete Playlist - YouTube, [https://www.youtube.com/playlist?list=PLDyBmFH9HlVc](https://www.youtube.com/playlist?list=PLDyBmFH9HlVc)
- What to Watch from AI Engineer World's Fair 2026 - Lawrence Wu, [https://lawrencewu.net/posts/2026-07-09-aie-2026-youtube-popularity/](https://lawrencewu.net/posts/2026-07-09-aie-2026-youtube-popularity/)
- WF2026: Software Factories & Keynotes ft. Microsoft, OpenAI, [https://www.youtube.com/watch?v=htM02KMNZnk](https://www.youtube.com/watch?v=htM02KMNZnk)
- AI Engineer World's Fair, [https://ai.engineer/](https://ai.engineer/)
- Swyx - Latent Space, [https://latent.space/wiki/swyx-bc069fd7/](https://latent.space/wiki/swyx-bc069fd7/)
