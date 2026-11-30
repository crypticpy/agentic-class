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
- Short callout explaining **November 2026 fair-use limits** on unlicensed Microsoft 365 Copilot Chat so staff don't mistake fair-use limits for outages.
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
- Filterable library of the 11 starter assets (7 process/critique skills + 4 deliverable skills) with 1-click **Copy as Prompt** and **Download `SKILL.md`** actions:
  1. `project-scaffolder`
  2. `source-connector-auditor`
  3. `strategy-critic`
  4. `design-story-critic`
  5. `ai-council-validator`
  6. `plan-before-build`
  7. `skill-packager`
  8. `mini-app-spec`
  9. `dashboard-kpi-builder`
  10. `training-sop-packager`
  11. `event-flyer-brief`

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

## Lesson & Recipe Learning Aids (v1.2)
- **Audience reminder:** learners are city and office staff, not developers. Lessons, quiz questions and examples describe projects and useful tools in plain words.
- **Practice pack:** fictional Cedar Hollow Parks & Recreation files in `public/practice/`, listed in `data/practice-files.json`. Sources and generators live in `scripts/practice-src/`.
- **Worked examples:** `public/examples/<id>.md` (frontmatter: `title`, `intro`, `skill`), loaded at build time and shown behind a "See an example" toggle.
- **Per lesson (in `data/learning-paths.json`):** `bridgingLine`, `watchFor`, `timestamps` (start the in-place player at that moment), `skipNote`, `safetyNote`, `practiceFileIds`, `exampleId`, and two `selfCheck` questions. The quick check is encouraged but never blocks Mark Complete.
- **Per path:** a `capstone` final project pointing at a Work Recipe.
- **Per recipe:** tick-off steps saved in the browser, `troubleshooting` ("When it goes wrong"), practice files and an example.
- **Renamed tools:** `TOOL_RENAMES` in `data/portal-content.ts` drives the "is now called" labels and the Renamed tools list in the Buzzword Translator.
- **Progress:** saved in the browser only; learners can copy or print a summary, save progress to a file and restore it. Links such as `#lesson-<id>` and `#path-<id>` open that lesson or path.
- **Upkeep:** `npm run validate` checks all of the above; `npm run check-links` tests every resource link (`-- --write` stamps `lastVerified`).

## Lesson guides and platform help (v2.3)

- **Every lesson has a `guide`** in `data/learning-paths.json`: a goal, what you need before starting, numbered steps (each with an optional copyable prompt and a "You should see" check), "What you just did, and why", and "If you get stuck" fixes. It renders inside the lesson card under "Show me how, step by step" (`src/components/library/LessonGuide.tsx`) and opens by default on the up-next lesson.
- **Free tools first.** Each exercise must be finishable on a free tier with the fictional Cedar Hollow practice files. Paid features are optional extras, named in the platform notes.
- **"Which AI tool are you using?"** (`src/components/PlatformHelp.tsx`) remembers the learner's choice (Copilot, ChatGPT, Claude or Gemini) and shows what each needed feature is called there, where to find it, whether it is free, and a link to official help. Facts live in `data/platform-map.json` with a `checkedOn` date; re-check them when vendors rename things.
- **Validation.** `npm run validate` fails if a lesson lacks a guide, a step points to a missing skill, practice file or example, or the platform map has an empty cell.
- **Audience guard.** Path D and Build an App teach making a small useful tool safely, not software development: no command line, plain words first, made-up data, and "ask IT" before anything real.

