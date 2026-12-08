# Site Specification: Getting Started with AI at Work (Portal V2)

## 1. Site Positioning & Architecture Highlights
**"Getting Started with AI at Work"** is a zero-login, anywhere-access (office or home) AI learning and enablement portal helping everyday staff, hands-on builders, team leads, and public-sector or IT sponsors move safely from basic chat prompting to verified deliverables, multi-step workflows, starter apps, and governed team adoption.

### Platform-Wide Capabilities
- **Dual Static Hosting (Vercel + GitHub Pages):** Builds for Vercel (`npm run build`) and full static export for GitHub Pages or internal intranets (`npm run build:pages`, wired to `.github/workflows/deploy-pages.yml`).
- **Self-Hosted Typography:** No external Google Fonts requests; uses `@fontsource-variable/fraunces`, `@fontsource-variable/plus-jakarta-sans`, and `@fontsource/jetbrains-mono` for privacy and offline/air-gapped reliability.
- **Agency & Organization Fork Profile (`ORG_PROFILE`):** Configuration-driven customization via `NEXT_PUBLIC_ORG_*` environment variables or `data/org-profile.local.json` (modeled on `data/org-profile.example.json` and documented in `docs/AGENCY_FORK_GUIDE.md`).
- **Accessible Visual System:** **49** crisp (`<= 28 words`), 1-click browser-translatable semantic HTML/SVG lesson diagrams in `src/components/EditorialDiagrams.tsx` and `src/components/diagrams/` (covering 100% of all 48 instructional lesson visuals plus Lead & Govern Module 4's dedicated Sign-Off Tiers diagram), paired with 5 warm-editorial section hero WebP illustrations (`53` total WebP assets under `public/images/`).
- **1-Page Self-Attested AI Readiness & Impact Brief:** Accessible globally via **Progress** (`src/components/ProgressModal.tsx` + `src/components/SiteFrame.tsx`), supporting printable/PDF export, Copy Summary, `.txt` download, and `.json` backup, restore, and reset alongside **Buzzwords** (`src/components/BuzzwordDrawer.tsx`).

---

## 2. Unified Information Architecture

### Top Navigation (5 Crisp Hierarchical Pillars with Dropdowns: `src/components/HeaderNav.tsx`)
Clicking the top-left brand title returns to Home (`/`). Desktop navigation groups the portal into 5 top-level pillars (plus a 6-pill mobile bar with 1-tap `Videos`):
1. **Learn** (`/learn`: Core Course, 3 Parts, 18 screens)
2. **Toolkit ▾** (`/projects` Work Recipes and `/skills` Reusable Checklists, also paired via a 2-pill sub-bar)
3. **Build ▾** (`/put-ai-to-work` Advanced Workflows, `/build-an-app` Build a Starter App, and `/build-bigger-projects` Folder-Based AI Tools, also paired via a 3-pill sub-bar)
4. **Lead & Govern ▾** (`/field-guide` Leadership Playbook, `/field-guide?view=cohort` Cohort Kit & Templates, and `/field-guide?view=concepts` AI Concepts Field Guide)
5. **Library ▾** (`/resources` Courses & Career Plans, `/videos` Video Directory, and `/resources?tab=playbooks` Playbooks & Voices, paired via a 2-pill Library sub-bar between `/resources` and `/videos`)

### Front Page (`/`)
- Focused hero featuring a smart-resume primary action, the **"Have 15 to 20 minutes? Try a Starter Task"** quick-win CTA, an optional **`ORG_PROFILE` organization banner** when configured, **4 decluttered Intent Doors** (*Learn AI Basics Safely*, *Practical AI Applications*, *Build Workflows & Projects*, *Lead & Govern AI*), a secondary **Learning Hub** role-path strip, and the **6-Step Conversational Rhythm** overview.

---

## 3. Route Specifications

### Core Course (`/learn?part=<1-3>&screen=<id>`)
- Defined in `data/course-outline.ts` (`COURSE_PARTS`, **18 screens** across 3 parts; every screen counts uniformly toward `COURSE_SCREEN_TOTAL`):
  - **Part 1: Start Safely & Everyday Foundations** (7 screens: setup and safety, chat vs. agent, 6-Stage Playbook, Project Folder, grounded policies, editable pages, verify and restart).
  - **Part 2: Everyday Office Work** (5 screens: policy job aid, scenario quiz, KPI dashboard, monthly checks, 5-second flyer).
  - **Part 3: Building Blocks, Reusable Checklists & Polishing** (6 screens: building blocks and Trust Ladder, source audit, plan-before-build, package a Reusable Checklist, 4-Role AI Council, right-size setup, closing with the `four-stage-journey.webp` **"What's Next" roadmap bridge**).
- Legacy `/learn?part=4...` and Starter App screen URLs redirect to `/build-an-app?screen=<id>`.
- Navigation uses `pushState` + `popstate`, and *"Next"* never marks completion automatically. Worked examples inside `OpenLessonView` start collapsed (`defaultOpenExample={false}`) for scannable progressive disclosure.

### Toolkit (`/projects` & `/skills`)
- **Work Recipes (`/projects`, `data/recipes.json`):** **19** four-step office workshops across 6 categories and 3 recipe depths (*Basic*, *Method*, *System*). Defaults to **6 Recommended Starter Favorites** with a 1-click *"Browse all 19 workshops"* toggle. Includes **Green/Yellow data-habit badges**, a **5-option "Adapt Prompt to My Sector" switcher** (letting learners tailor prompts to their sector context on the fly), safe Cedar Hollow practice files (`data/practice-files.json`), troubleshooting notes, a paired checklist, and a `relatedCoursePart` bridge. Clicking *"Next"* advances without auto-checking steps.
- **Reusable Checklists (`/skills`, `public/skills/<slug>/SKILL.md`):** **52** `agentskills.io`-compliant checklists across **4 categories** (`deliverable`: 26, `process`: 17, `governance`: 7, `app-dev`: 2), each supporting 1-click **Copy as Prompt** (its closing footer is picked by the explicit `metadata.opening: interview|paste` frontmatter key, read in `src/lib/skills.ts`), **`<slug>-SKILL.md`** download, and byte-matched **`<slug>.zip`** bundles (`public/skills/<slug>/<slug>.zip`) for 1-click Claude / Cowork uploads. Syncs tool installation instructions with `state.platform` (`data/platform-map.json`).

### Build (`/put-ai-to-work`, `/build-an-app`, `/build-bigger-projects`)
- **Advanced Workflows (`/put-ai-to-work`, `data/put-ai-to-work.json`):** **21 screens** organized 1-to-1 across the five levels of AI delegation (*1. 1-to-1 Chat*, *2. Multi-Step Workflows*, *3. Single Agent*, *4. Orchestrator & Sub-Agents*, *5. Fleets*) plus *Your 5-Level Operating Plan*. Self-contained Socratic Coach prompts and by-hand fallbacks on every screen.
- **Build a Starter App (`/build-an-app`, `APP_BUILDER_PART` in `data/course-outline.ts`):** **14 screens** moving from Artifact vs. App, workplace IT guardrails, Starter App Preview, and Git/Azure DevOps save gear to prototyping in Gemini, Claude, or ChatGPT, optional Replit or Lovable hosting, row-level security safety, debugging, and knowing when simple automation wins.
- **Folder-Based AI Tools (`/build-bigger-projects`, `data/build-bigger-projects.json`):** **14 screens** bridging workflow habits into local folder tools (*Claude Code*, *Codex*, *Antigravity*) on a personal computer using safe sample data (`data/agent-tool-map.json`), including **Unit 3: Run It Like a Product (Solo Agile Loops)** covering spec-first product thinking, rapid 1-slice sprints, empirical data-driven next rounds, and solo owner maintenance graduating into Lead & Govern Module 10.

### Lead & Govern (`/field-guide`, `data/lead-and-govern.json` & `data/field-guide.json`)
- **Two-Tab Workspace with Strict Boundaries** (`LeadGovernPlaybook.tsx` + `FieldGuideClient.tsx`):
  - **Tab 1: Lead & Govern Playbook (Default):** **10 self-contained leadership and governance modules** across 3 pillars (*1. People, Culture & Safe Wins*, *2. Accountability, Costs & Procurement*, *3. Governance, IT Partnerships & Scaling Safely*, including Module 10 on *Ongoing Maintenance & Shared Governance (Preventing AI Sprawl)*), paired 1:1 with **10 downloadable Markdown templates** (`public/templates/<slug>.md`) and **10 interactive `SKILL.md` + `.zip` drafting checklists**, 60 web-verified external citations (6 per module), workplace scenarios, executive/HR/staff Q&As, and self-contained leadership coach prompts. Prev/Next navigation stays strictly inside Modules 1 to 10 and ends on the Leader Templates & Rollout shelf:
    - **30-Day Team Cohort Launch Kit:** `cohort-in-a-box-30-day.md`, `manager-4-week-micro-habits.md`, `team-confidence-pulse.md`, and `pilot-value-tracker.csv`.
    - **Offline & Rich-Text Sharing:** Deterministic **`leader-templates-bundle.zip`** (built by `scripts/build-template-bundles.mjs`), 1-click **Copy for Word / Google Docs** (`text/html` rich clipboard copy), and **Print / Save PDF** support.
    - **SCORM 1.2 LMS Launch Kit:** Ready-to-upload LMS wrapper (`public/templates/scorm-launch-kit/scorm-launch-wrapper.zip`, `imsmanifest.xml`, `index.html`, and `README.md`).
    - **Cross-Sector & International Compliance Crosswalk:** Collapsible mapping across NIST AI RMF, ISO/IEC 42001, EU AI Act, OMB/public-sector rules, healthcare, education, and corporate governance.
    - **3 Standalone Spanish Handouts (`public/templates/es/`):** Printable HTML and Markdown editions (`guia-equipo-ia-y-datos`, `matriz-riesgo-y-valor`, and `preguntas-riesgo-liderazgo-y-personal`).
  - **Tab 2: AI Concepts Field Guide (`?view=concepts`):** **16 plain-language concept briefings** across 4 chapters (*Practical Judgment & Quality* including *Product Thinking & Rapid Agile Loops with AI*, *Learning & Staying Grounded*, *Core AI & Agent Concepts*, and collapsed *Optional: Developer & Multi-Agent Tools*), each ending with a self-contained **Teach-Me prompt**.
  - Legacy `?topic=leading-and-governing-ai`, `?topic=leading-an-ai-ready-team`, and `?topic=before-real-work` URLs map directly into their corresponding Lead & Govern Playbook modules.
- Repeatable multi-agent content production pipeline documented in `docs/CONTENT_PIPELINE.md`.

### Library: Learning Hub (`/resources`) & Video Directory (`/videos`)
- Paired via a 2-pill Library sub-bar (**`Courses & Career Plans`** `/resources` | **`Video Directory`** `/videos`).
- **Learning Hub (`/resources`, `data/learning-hub.json` & `data/resources.json`):** Persistent **4-Persona Role Switcher** (`Everyday Staff`, `Team Leads & Managers`, `Directors & Public Sector`, `IT & Technical Builders`) + **Free / Zero-Budget Only** toggle across Tabs 1 & 2, plus an expandable **Course Vetting Guide** (direct university and first-party lab vetting rule excluding white-labeled OPM bootcamps, plus transparent Coursera Module-1 Preview paywall warnings across Coursera-hosted programs):
  - **Tab 1 (`Role Playlists & Certifications`):** Unified **Guided Role Path Finder** with a 2-mode toggle (**`Quick Start (6 Steps)`** | **`Full 4-Stage Career Plan`** across 4 role playlists and 6 chained 4-stage AI career plans in `LearningPlansSection.tsx`), **49 vetted programs across 5 tracks** (*AI & GenAI Foundations*, *Workflows, Teams & Agent Builders*, *Strategy, Leadership & Governance*, *Process Improvement, Business Analysis & Data Foundations*, and *IT Delivery, Cloud & Advanced AI Engineering*) with `deliveryBadge` tags (`Direct University`, `First-Party Lab`, `Open Ecosystem`, `Standards Body`, `This Portal`), Dual-CTA links (`Start Here` + `Explore Hub`), a self-contained 90-day Study Advisor prompt, and rollout lessons.
  - **Tab 2 (`Playbooks, Public Sector & Voices`):** *Municipal & Public-Sector Enablement*, *Governance, Risk & Agentic Security*, *Leading AI-Centered Teams*, *Practical Books & Shows*, plus a collapsible *IT Architects & Developers (Code-Level)* drawer featuring Hugging Face MCP/LLM, Anthropic MCP & Claude Code, OpenAI Cookbook & Agents Guide, Google Cloud ADK, and Stanford CS229/CS224N open courseware.
  - **Tab 3 (`Course Videos & Walkthroughs`):** Searchable 64-resource directory (`<= 3` featured videos per track) with a top banner linking to `/videos`.
- **Video Directory (`/videos`, `data/video-library.json` + `data/resources.json`):** Dedicated searchable, self-paced YouTube learning library opening to **All Tiers** by default with **3 optional 30-Day Starter Watch Packs** (*Everyday AI for Staff and Leaders*, *AI for Data Analysts*, *Build AI Agents and Workflows You Can Trust*), where each week lists its videos in watch order (3 to 5 YouTube videos plus up to 2 course steps, with creator, running time, and a one-line reason) and offers a 1-click **Play this week on YouTube** link that queues the videos in order with no sign-in, **7 subject-matter hubs** (*Office & Productivity*, *Data & Analytics*, *App Building & Coding*, *Agentic Automation*, *Strategy & Leadership*, *Official Vendor Academies*, *Open University Courses*) covering **69 vetted channels, academies, and open courses** (`48` creator channels + `9` official academies + `12` open university courses) and **102 standout videos**, plus a **Course Walkthroughs** tab surfacing direct YouTube walkthroughs from `data/resources.json`. Supports instant search, Skill Tier (`1` to `4`) filters, **`100% Free Only`** toggle, sort controls, transparent paywall notices for optional paid communities/platforms, and direct outbound YouTube links opening in a new tab.

---

## 4. Verification & Link Integrity
- `npm run validate` (`scripts/validate-content.mjs`) validates all 52 `SKILL.md` + `.zip` bundles, 64 walkthrough resources, 19 recipes, 26 guided lessons, 21 Advanced Workflows screens, 14 Folder Tools screens, 10 Lead & Govern modules + Markdown templates + 60 citations, 16 AI Concepts briefings, 49 Learning Hub programs + 6 chained career learning plans + 36 playbooks/books/voices/code-level resources, **69 Video Directory channels + 102 standout videos + 3 watch packs with 49 watch-list videos**, and all **53** `1376x768` WebP editorial visuals.
- `node scripts/build-template-bundles.mjs` builds deterministic `public/templates/leader-templates-bundle.zip` and `public/templates/scorm-launch-kit/scorm-launch-wrapper.zip` archives.
- `npm run check-links` (`scripts/check-links.mjs` + weekly scheduled `.github/workflows/check-links.yml`) verifies all unique external `https://` URLs across `data/*.json`.
- Always run `npm run validate`, `npx tsc --noEmit`, `npm run build`, and `npm run build:pages` before shipping.
