# Site Specification — Getting Started with AI at Work (Portal V2)

## 1. Site Positioning
**"Getting Started with AI at Work"** is a zero-login, anywhere-access (office or home) AI learning and enablement portal helping everyday staff, hands-on builders, team leads, and public-sector/IT sponsors move safely from basic chat prompting to verified deliverables, multi-step workflows, starter apps, and governed team adoption.

## 2. Unified Information Architecture

### Top Navigation (6 Coherent Pillars — `src/components/HeaderNav.tsx`)
1. **Home** (`/`)
2. **Core Course** (`/learn` — 3 Parts, 18 screens)
3. **Practical Toolkit** (`/projects` Work Recipes, `/skills` Reusable Checklists — paired via a 2-pill sub-bar)
4. **Build & Automate** (`/put-ai-to-work` Advanced Workflows, `/build-an-app` Build a Starter App, `/build-bigger-projects` Folder-Based AI Tools — paired via a 3-pill sub-bar)
5. **Lead & Govern** (`/field-guide` — 18 plain-English briefings led by Chapter 1: *Leadership, Governance & Judgment*)
6. **Learning Hub** (`/resources` — Role-based 6-step playlists, verified certifications, municipal & team playbooks, books, voices, and the 64-resource walkthrough directory)

Global header actions: **Progress** (`src/components/ProgressModal.tsx`, accessible from every page for Copy / `.txt` Download / `.json` Backup / Restore / Reset) and **Buzzwords** (`src/components/BuzzwordDrawer.tsx`).

### Front Page (`/`)
- Calm hero with unified smart-resume CTA + **4 Intent Doors** (*Learn AI Basics Safely*, *Practical AI Applications*, *Build Workflows & Projects*, *Lead & Govern AI*), a supporting **Learning Hub** role-playlist banner, and the **6-Step Conversational Rhythm** strip.

---

## 3. Route Specifications

### Core Course (`/learn?part=<1-3>&screen=<id>`)
- Defined in `data/course-outline.ts` (`COURSE_PARTS`, **18 screens** across 3 parts; every screen counts uniformly toward `COURSE_SCREEN_TOTAL`):
  - **Part 1: Start Safely & Everyday Foundations** (7 screens: setup & safety, chat vs. agent, 6-Stage Playbook, Project Folder, grounded policies, editable pages, verify & restart).
  - **Part 2: Everyday Office Work** (5 screens: policy job aid, scenario quiz, KPI dashboard, monthly checks, 5-second flyer).
  - **Part 3: Building Blocks, Reusable Checklists & Polishing** (6 screens: building blocks & Trust Ladder, source audit, plan-before-build, package a Reusable Checklist, 4-Role AI Council, right-size setup).
- Legacy `/learn?part=4...` and Starter App screen URLs redirect cleanly to `/build-an-app?screen=<id>`.
- Navigation uses `pushState` + `popstate`, and *"Next"* never marks completion automatically. Worked examples inside `OpenLessonView` start collapsed (`defaultOpenExample={false}`) for scannable progressive disclosure.

### Practical Toolkit (`/projects` & `/skills`)
- **Work Recipes (`/projects`, `data/recipes.json`):** **19** four-step office workshops across 6 categories and 3 skill levels. Defaults to **6 Recommended Starter Favorites** with a 1-click *"Browse all 19 workshops"* toggle. Every recipe includes safe Cedar Hollow practice files, troubleshooting notes, a paired checklist, and a `relatedCoursePart` bridge. Clicking *"Next"* advances without auto-checking steps.
- **Reusable Checklists (`/skills`, `public/skills/<slug>/SKILL.md`):** **41** `agentskills.io`-compliant checklists with 1-click **Copy as Prompt**, **`<slug>-SKILL.md`** download, and pre-built **`<slug>.zip`** bundles (`public/skills/<slug>/<slug>.zip`) for 1-click Claude / Cowork uploads. Syncs tool installation instructions with `state.platform`.

### Build & Automate (`/put-ai-to-work`, `/build-an-app`, `/build-bigger-projects`)
- **Advanced Workflows (`/put-ai-to-work`, `data/put-ai-to-work.json`):** **24 screens** organized across five outcome-based levels (*1. Scoped Research*, *2. Chained Workflows*, *3. Project Orchestration*, *4. Standing Routines*, *5. Multi-Model Portfolios*) plus *Your Operating Plan*. Self-contained Socratic Coach prompts and by-hand fallbacks on every screen.
- **Build a Starter App (`/build-an-app`, `APP_BUILDER_PART` in `data/course-outline.ts`):** **14 screens** moving from Artifact vs. App, workplace IT guardrails, Starter App Preview, and Git/Azure DevOps save gear to prototyping in Gemini/Claude/ChatGPT, optional Replit/Lovable hosting, RLS safety, debugging, and knowing when simple automation wins.
- **Folder-Based AI Tools (`/build-bigger-projects`, `data/build-bigger-projects.json`):** **10 screens** bridging workflow habits into local folder tools (*Claude Code*, *Codex*, *Antigravity*) on a personal computer using safe sample data (`data/agent-tool-map.json`).

### Lead & Govern (`/field-guide`, `data/field-guide.json`)
- **18 plain-English briefings** across 4 reordered chapters:
  1. **Leadership, Governance & Judgment** (`leading-and-governing-ai`, `leading-an-ai-ready-team`, `before-real-work`, `good-enough`, `simple-wins`)
  2. **Learning & Staying Grounded** (`ai-as-teacher`, `project-ideas`, `keeping-up`)
  3. **Core AI & Agent Concepts** (`what-makes-an-agent`, `context`, `connectors`, `sub-agents`, `orchestration`, `fleets`, `agents-in-team-chat`)
  4. **Optional: Developer & Multi-Agent Tools** (collapsed by default on the index: `agent-workbenches`, `control-rooms`, `run-your-own`)
- Every briefing ends with a self-contained **Teach-Me prompt**.

### Learning Hub (`/resources`, `data/learning-hub.json` & `data/resources.json`)
- Persistent **4-Persona Role Switcher** (`Everyday Staff`, `Team Leads & Managers`, `Directors & Public Sector`, `IT & Technical Builders`) + **Free / Zero-Budget Only** toggle across Tabs 1 & 2:
  - **Tab 1 (`Role Playlists & Certifications`):** 4 hybrid 6-step role playlists, 23 structured certifications/courses across 4 tracks with Dual-CTA links (`Start Here` + `Explore Hub`), a self-contained 90-day Study Advisor prompt, and rollout lessons.
  - **Tab 2 (`Playbooks, Public Sector & Voices`):** *Municipal & Public-Sector Enablement*, *Governance, Risk & Agentic Security*, *Leading AI-Centered Teams*, *Practical Books & Shows*, plus a collapsible *IT Architects & Developers (Code-Level)* drawer.
  - **Tab 3 (`Course Videos & Walkthroughs`):** Searchable 64-resource directory (`<= 3` featured videos per track).

## 4. Verification
- `npm run validate` validates all 41 `SKILL.md` + `.zip` bundles, 64 walkthrough resources, 19 recipes, 26 guided lessons, 24 Advanced Workflows screens, 10 Folder Tools screens, 18 Lead & Govern briefings, Learning Hub playlists/tracks/playbooks, and all 45 `1376x768` WebP editorial visuals.
- Always run `npm run validate`, `npx tsc --noEmit`, and `npm run build` before shipping.
