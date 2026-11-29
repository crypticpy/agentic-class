# Site Specification — Getting Started with AI at Work

## 1. Site Positioning
**"Getting Started with AI at Work"** is an anywhere-access (home or office) practical playbook helping everyday, non-technical knowledge workers move from basic chat prompting to structured, agentic project execution—building small internal apps, working dashboards, training materials, and event flyers.

## 2. Core UX & Simplicity Rules
- **Dual-Intent Hero:** Open with two primary action buttons:
  - **"I want to build something today"** → jumps to the 4 Work Recipes + Copy-Paste Skills.
  - **"Teach me the process first"** → walks through Orientation → 6-Stage Playbook → Building Blocks.
- **Progressive Disclosure:** Default view shows plain-English summaries and **at most 3 featured videos per track**; hide deep dives (MCP internals, multi-agent fleets, public-sector/GCC specifics, full `SKILL.md` anatomy) inside clean collapsible accordions.
- **Plain-English First:** Translate buzzwords inline (*Context Packet = Project Folder*, *Skill = Saved Checklist*, *Connector = App Keycard*, *Orchestrator = Project Manager*) with an expandable **Buzzword Translator** drawer.
- **Mobile-Friendly & Zero-Auth:** Fast static/Next.js site on Vercel; every starter skill supports **1-click Copy as Prompt** (for base chat users) and **1-click Download `SKILL.md`** (for Claude, Copilot, Codex, and Antigravity users).

## 3. Six Core Sections

### Section 1: Start Here & Access Self-Check
- Interactive 4-option check (*Base Copilot/ChatGPT* → *Grounded Notebooks* → *Paid Suite/Skills* → *Cowork/Agents*) showing how the playbook works at every tier.
- Short callout explaining **November 2026 daily fair-use limits** on unlicensed Microsoft 365 Copilot Chat so staff don't mistake fair-use limits for outages.
- Compact **Green / Yellow / Red** work-vs.-home data safety card.

### Section 2: The 6-Stage AI Project Playbook (with Embedded Feedback Loops)
- **Stage 0 (Meta-Setup):** Ask AI to scaffold your folder structure, `Project_Brief.md`, and milestone checklist first.
- **Stage 1 (Frame & Brainstorm):** Define audience, outcome, and constraints using contrasting expert perspectives.
- **Stage 2 (Sources & Connector Audit):** List required data/docs and decide whether to enable a live Connector or download a clean snapshot into a dedicated folder/Notebook; start in **Manual / Checkpoint** permission mode.
- **Stage 3 (Grounded Research):** Gather facts and benchmarks with mandatory citations inside a grounded workspace.
- **Stage 4 (Validate & Stress-Test — The AI Council):** Highlight the Wharton Generative AI Labs finding that expert personas sharpen framing and critique rather than factual accuracy on their own, so pair personas (e.g., McKinsey/Gartner strategy lens, Collins/Duarte design lens) with explicit evaluation criteria and require an **AI Council** (Strategy Lead, Design Critic, Skeptic/Evidence Checker, End-User Advocate) to raise concrete objections before proceeding.
- **Stage 5 (Plan-Before-Build Gate):** Require AI to review the compiled Context Packet, ask clarifying questions, and get human sign-off on a step-by-step plan before generating deliverables.
- **Stage 6 (Execute, Critique & Capture):** Run execution (Chat, Cowork, or Orchestrator), run a final critique pass, verify numbers against sources, and save repeatable steps as a `SKILL.md`.

### Section 3: Beginner's Guide to Modern Building Blocks
- Scannable comparison matrix for **Prompt vs. Skill (`SKILL.md`) vs. Connector vs. MCP vs. Plugin vs. Agent/Orchestrator**.
- 1-line flow: `Goal → Agent plans → Skill defines quality → Connector/MCP supplies access → Agent executes → Human reviews`.
- Mini **Trust Ladder** explaining why plain-text Skills are safer to inspect than live Connectors or Plugins.

### Section 4: Starter Prompt & `SKILL.md` Inventory
- Filterable library of the 10 starter assets (6 process/critique skills + 4 deliverable skills) with 1-click **Copy as Prompt** and **Download `SKILL.md`** actions:
  1. `project-scaffolder`
  2. `source-connector-auditor`
  3. `strategy-critic`
  4. `design-story-critic`
  5. `ai-council-validator`
  6. `plan-before-build`
  7. `mini-app-spec`
  8. `dashboard-kpi-builder`
  9. `training-sop-packager`
  10. `event-flyer-brief`

### Section 5: Four Everyday Work Recipes
Interactive cards for **Small Internal App**, **Working Dashboard**, **Training Material**, and **Event Flyer**—each showing:
- *Start in Base Chat*
- *Upgrade to Cowork/Agent*
- *1–2 Featured Videos*
- *Matching Skill*
- *Safety/Quality Check*

### Section 6: Curated Learning Library & Optional Public-Sector Corner
- Tabbed resource directory by Track (enforcing ≤ 3 featured videos visible per track by default, with expandable full list).
- Collapsible **"Working in Government or Regulated Orgs?"** panel linking to InnovateUS, Microsoft Copilot for US Gov, AI in City Work, and TX DIR Training.
- Lightweight feedback box for topic requests supporting both pre-filled `mailto:` email and pre-filled GitHub Issue creation.
