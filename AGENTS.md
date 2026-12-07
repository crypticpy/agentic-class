# AGENTS.md: Getting Started with AI at Work (`agent-shift`)

## Purpose
This repository powers **"Getting Started with AI at Work"**, an anywhere-access (home or office) practical playbook helping everyday, non-technical knowledge workers, managers, and public-sector sponsors move from basic chat prompting to verified deliverables, multi-step workflows, starter apps, and governed team adoption.

## Stack & Deployment
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling & Fonts:** Tailwind CSS v4 with CSS custom property tokens in `src/app/globals.css` and self-hosted `@fontsource` typefaces (`@fontsource-variable/fraunces`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource/jetbrains-mono`)
- **Data Manifests (`data/`):** Structured JSON and TypeScript manifests including `data/course-outline.ts`, `data/learning-paths.json`, `data/recipes.json`, `data/resources.json`, `data/portal-content.ts`, `data/put-ai-to-work.json` (`put-ai-to-work.ts`), `data/build-bigger-projects.json` (`build-bigger-projects.ts`), `data/agent-tool-map.json`, `data/field-guide.json` (`field-guide.ts`), `data/lead-and-govern.json` (`lead-and-govern.ts`), `data/learning-hub.json` (`learning-hub.ts`), `data/video-library.json` (`video-library.ts`), `data/platform-map.json`, `data/practice-files.json`, `data/app-dev-guide.ts`, `data/connectors-and-ecosystems.ts`, `data/explainers.ts`, and `data/org-profile.example.json` (plus optional `data/org-profile.local.json` and `NEXT_PUBLIC_ORG_*` environment overrides)
- **Downloadable Skills:** 52 open-standard `agentskills.io` `SKILL.md` checklists and pre-built `<slug>.zip` archives under `public/skills/<slug>/` across 4 categories (`deliverable`, `process`, `governance`, `app-dev`)
- **Templates, Launch Kits & Multilingual Handouts:** `public/templates/` (10 Lead & Govern Markdown worksheets + 30-Day Team Cohort Launch Kit templates + `pilot-value-tracker.csv` + `leader-templates-bundle.zip`), `public/templates/es/` (3 standalone Spanish handouts), and `public/templates/scorm-launch-kit/` (SCORM 1.2 LMS wrapper)
- **Hosting:** Zero-auth static-friendly deployment on both Vercel (`npm run build`) and GitHub Pages static export (`npm run build:pages` via `.github/workflows/deploy-pages.yml`)

## Persistent Build & Voice Rules
1. **Plain language first.** Write for busy non-technical staff. Translate technical jargon inline (for example, *Context Packet = Project Folder*, *Skill = Reusable Checklist*, *Connector = App Keycard*, *MCP = Universal Plug*, *Orchestrator = Project Manager*) and keep definitions in the Buzzword Translator modal.
2. **Warm, grounded, educational voice.** Avoid hype, marketing fluff, em dashes, British spellings, or intimidating engineering jargon.
3. **Progressive disclosure by default.** Keep the main view scannable. Never show more than **3 featured videos per track** in the default view; tuck overflow resources, MCP/multi-agent internals, `SKILL.md` anatomy, and deep compliance crosswalks behind collapsible toggles.
4. **One authoritative file per skill.** Every reusable checklist lives in `public/skills/<slug>/SKILL.md` following the `agentskills.io` specification (`name` matching folder, lowercase hyphenated, <= 64 chars; imperative `description` starting with `"Use this skill"`, 1 to 1,024 chars; Markdown body < 500 lines), paired with a byte-matched `public/skills/<slug>/<slug>.zip` archive containing `<slug>/SKILL.md`. The UI reads `SKILL.md` at build time for 1-click **Copy as Prompt** and links directly to `/skills/<slug>/SKILL.md` and `/skills/<slug>/<slug>.zip` for 1-click download.
5. **Verify before shipping.** Validate `SKILL.md` frontmatter and `.zip` parity, data manifest integrity, template bundles (`node scripts/build-template-bundles.mjs`), external URLs (`npm run check-links`), and run `npm run validate`, `npx tsc --noEmit`, `npm run build`, and `npm run build:pages` before finishing changes.

## Workspace Conventions
- UX and copy rules live in `.agents/rules/portal-ux-rules.md`
- Functional and content specification lives in `docs/SITE_SPEC.md`
- Agency customization, `ORG_PROFILE`, SCORM, and GitHub Pages deployment guide lives in `docs/AGENCY_FORK_GUIDE.md`
- Repeatable multi-agent content production and QA workflow lives in `docs/CONTENT_PIPELINE.md`
- Section outlines live in `docs/ACTIVATION_OUTLINE.md` (**Put AI to Work**), `docs/BRIDGE_OUTLINE.md` (**Build Bigger Projects**), and `docs/FIELD_GUIDE_OUTLINE.md` (**The Field Guide**); visual prompts live in `docs/IMAGE_PROMPTS.md`
- Verification and packaging scripts live in `scripts/validate-content.mjs`, `scripts/build-template-bundles.mjs`, and `scripts/check-links.mjs`
- Custom visual assets (53 `1376x768` WebP illustrations) live in `public/images/`, with all 48 instructional lesson visuals (+ Module 4's dedicated Sign-Off Tiers diagram = **49 translatable HTML/SVG diagrams**) rendered via `src/components/EditorialDiagrams.tsx` and `src/components/diagrams/`
