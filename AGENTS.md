# AGENTS.md — Getting Started with AI at Work (`agent-shift`)

## Purpose
This repository powers **"Getting Started with AI at Work"**, an anywhere-access (home or office) practical playbook helping everyday, non-technical knowledge workers move from basic chat prompting to structured, agentic project execution (small apps, dashboards, training materials, and event flyers).

## Stack & Deployment
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 with CSS custom property tokens in `src/app/globals.css`
- **Data:** Structured JSON/TS under `data/` (`data/resources.json`, `data/recipes.json`, `data/portal-content.ts`, `data/put-ai-to-work.json`, `data/build-bigger-projects.json`, `data/agent-tool-map.json`, `data/field-guide.json`)
- **Downloadable Skills:** Open-standard `agentskills.io` `SKILL.md` files under `public/skills/<slug>/SKILL.md`
- **Hosting:** Zero-auth static-friendly deployment on Vercel

## Persistent Build & Voice Rules
1. **Plain English first.** Write for busy non-technical staff. Translate technical jargon inline (e.g., *Context Packet = Project Folder*, *Skill = Saved Checklist*, *Connector = App Keycard*, *Orchestrator = Project Manager*) and keep definitions in the Buzzword Translator drawer.
2. **Warm, calm, educational voice.** Avoid hype, marketing fluff, or intimidating engineering jargon.
3. **Progressive disclosure by default.** Keep the main view scannable. Never show more than **3 featured videos per track** in the default view; tuck overflow resources, MCP/multi-agent internals, `SKILL.md` anatomy, and public-sector compliance guidance behind collapsible toggles.
4. **Single source of truth for skills.** Every starter skill lives in `public/skills/<slug>/SKILL.md` following the `agentskills.io` specification (`name` matching folder, lowercase hyphenated, ≤ 64 chars; imperative `description` 1–1,024 chars; Markdown body < 500 lines). The UI reads these files at build time for 1-click **Copy as Prompt** and links directly to `/skills/<slug>/SKILL.md` for 1-click **Download**.
5. **Verify before shipping.** Always validate `SKILL.md` frontmatter rules, resource manifest integrity, and run `npm run build` before finishing changes.

## Workspace Conventions
- Rules live in `.agents/rules/portal-ux-rules.md`
- Functional and content specification lives in `docs/SITE_SPEC.md`
- The plan for the post-course section, **Put AI to Work**, lives in `docs/ACTIVATION_OUTLINE.md`
- The plan for the stage after it, **Build Bigger Projects**, lives in `docs/BRIDGE_OUTLINE.md`; image prompts for all three post-course sections live in `docs/IMAGE_PROMPTS.md`
- The plan for the last stage, **The Field Guide**, lives in `docs/FIELD_GUIDE_OUTLINE.md`
- Custom visual assets (warm editorial infographics) live in `public/images/`
