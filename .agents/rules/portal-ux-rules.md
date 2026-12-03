---
description: UX, simplicity, progressive disclosure, and plain-language guardrails for the Getting Started with AI at Work portal.
---

# Portal UX & Content Rules

1. **Plain language first**
   - Assume the reader is a capable, busy non-technical knowledge worker, manager, or public-sector sponsor, not a software engineer.
   - Whenever an industry term appears for the first time in a section, translate it inline in plain language:
     - *Context Packet* -> Project Folder
     - *Skill (`SKILL.md`)* -> Reusable Checklist
     - *Connector* -> App Keycard
     - *MCP* -> Universal Plug
     - *Orchestrator* -> Project Manager
   - Keep the **Buzzword Translator** modal and **My Saved Progress** modal (including the **1-Page Self-Attested AI Readiness & Impact Brief**) accessible from the top navigation bar across every route.

2. **Four Clear Intent-Based Front Doors**
   - Keep `/` focused around one unified mental model: a fast-start `"Have 15 to 20 minutes? Try a Starter Task"` CTA, optional `ORG_PROFILE` agency banner, four plain-language Intent Doors, and a secondary strip to the **Learning Hub**:
     1. **Learn AI Basics Safely** -> 3-Part Core Course (`/learn`)
     2. **Practical AI Applications** -> Practical Toolkit (`/projects` Work Recipes & `/skills` Reusable Checklists)
     3. **Build Workflows & Projects** -> Build & Automate (`/put-ai-to-work` Advanced Workflows, `/build-an-app` Build a Starter App, `/build-bigger-projects` Folder-Based AI Tools)
     4. **Lead & Govern AI** -> Lead & Govern (`/field-guide`, with Leadership, Governance, Templates & Cohort Launch Kit first)

3. **Strict Progressive Disclosure**
   - Display **at most 3 featured videos visible per track** by default in the Course Video & Walkthrough Directory. Place additional items behind explicit expand toggles.
   - Surface the **6 Recommended Starter Workshops** first on `/projects` with a 1-click *"Browse all 19 workshops"* toggle, Green/Yellow data-habit badges, and the 5-option **Adapt Prompt to My Sector** switcher.
   - Keep `/resources` focused around the unified **Guided Role Path Finder** (`Quick Start (6 Steps)` | `Full 4-Stage Career Plan` toggle) and keep code-level developer references (MCP internals, agent harnesses, developer control rooms, raw `SKILL.md` YAML) behind collapsible panels or the `IT & Technical Builders` filter.

4. **Mobile-First, Offline-Ready & Zero-Auth**
   - Every table, comparison matrix, and stepper must collapse gracefully on small screens (`375px+`) without horizontal clipping, and the 6-pillar desktop header must fit without wrapping at `1024px+`.
   - No login walls, no backend database dependencies, self-hosted `@fontsource` fonts, and fast static rendering on both Vercel (`npm run build`) and GitHub Pages (`npm run build:pages`).
   - Data manifests live in `data/` (`course-outline.ts`, `learning-paths.json`, `recipes.json`, `resources.json`, `portal-content.ts`, `put-ai-to-work.json`, `build-bigger-projects.json`, `agent-tool-map.json`, `field-guide.json`, `lead-and-govern.json`, `learning-hub.json`, `platform-map.json`, `practice-files.json`, `org-profile.example.json`, plus companion `.ts` loaders).
   - Every reusable checklist across all 4 categories (`deliverable`, `process`, `governance`, `app-dev`) supports **1-click Copy as Prompt**, **`<slug>-SKILL.md` download**, and byte-matched **`<slug>.zip` download** (`public/skills/<slug>/<slug>.zip`).
   - Leader and cohort rollout assets live in `public/templates/` (including `es/` Spanish handouts, `scorm-launch-kit/`, `pilot-value-tracker.csv`, and `leader-templates-bundle.zip` built via `scripts/build-template-bundles.mjs`), documented alongside `docs/AGENCY_FORK_GUIDE.md`, `docs/CONTENT_PIPELINE.md`, and `scripts/check-links.mjs`.

5. **Grounded Editorial Visual Discipline**
   - Use warm-paper surfaces, generous spacing, high contrast (`>= 4.5:1`), 53 `1376x768` WebP illustrations paired with `<EditorialFigure />` plain-language summaries, and 5 translatable HTML/SVG diagrams (`src/components/EditorialDiagrams.tsx`). Avoid loud SaaS neon gradients, em dashes, British spellings, or AI hype words.
