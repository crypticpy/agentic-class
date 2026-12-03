# Repeatable Multi-Agent Content Production Pipeline

This document defines the repeatable 5-stage workflow used to research, author, illustrate, verify, and ship new curriculum pillars across **Getting Started with AI at Work**.

## Pipeline Overview

1. **Stage 1 · Pillar Research Agent (Source Verification First)**
   - **Goal:** Ground every framework, matrix, cost heuristic, and governance rule in real, verifiable external sources (government playbooks, standards bodies, consulting/academic research, vendor enablement docs, and talks/videos). Never invent statistics, pricing, or statutory claims.
   - **Output:** `docs/research/<section>-pillar-<n>.md` containing:
     - Verified claims paired with exact live URLs and `checkedOn` dates
     - Concrete workplace failure modes and leadership Q&A objections/answers
     - Template field outlines and realistic numerical heuristics
     - Explicit *"Confirm with Legal / IT"* guardrails for jurisdiction-specific rules

2. **Stage 2 · Curriculum Writer & Template Agent (Plain-Language Authoring)**
   - **Goal:** Consume ONLY the Stage 1 Research Brief + `AGENTS.md` and `.agents/rules/portal-ux-rules.md` to write scannable, warm, plain-language modules and ready-to-use assets.
   - **Outputs:**
     - Structured JSON module entries (explanation, 4 structured pillars/quadrants, realistic workplace scenario, *"When to reach for this / Red flags"*, *"Questions leadership will ask + plain answers"*, verified `"Evidence & Citations"` links, self-contained Coach/Teach-Me prompt, reflection questions)
     - Copyable/downloadable Markdown templates under `public/templates/<slug>.md`
     - Matching `agentskills.io` interactive drafting checklists under `public/skills/<slug>/SKILL.md` + deterministic `<slug>.zip` bundles

3. **Stage 3 · Visual Infographics Agent (House Style WebP)**
   - **Goal:** Generate `1376 x 768` (16:9) flat warm-editorial infographics matching `docs/IMAGE_PROMPTS.md` House Style (cream `#F5F0E4`, deep teal `#2F6466`, terracotta `#B5502F`, ochre `#C99A3B`, sage `#4A9087`, charcoal `#262626`).
   - **Check:** Visually verify 100% exact American English spelling before converting to WebP under `public/images/` and registering in `scripts/validate-content.mjs`.

4. **Stage 4 · Independent Skeptic & Technical QA Gate**
   - **Voice & Audience Audit:** Verify zero em dashes (`—`), zero AI-slop words, zero British spellings, warm human-enablement framing (never headcount replacement or quiet workload speedup), and verify every Coach/Checklist prompt works standalone in a fresh AI chat.
   - **Technical Gate:** Run `npm run validate`, `npx tsc --noEmit`, and `npm run build` with zero errors.

5. **Stage 5 · Ship & Live Verification**
   - Update `docs/SITE_SPEC.md` and `docs/IMAGE_PROMPTS.md`, commit, push to `origin/main`, and verify live `HTTP 200` rendering on Vercel.
