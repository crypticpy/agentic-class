# Curriculum Audit & Polish Log (2026-12-02)

This log documents the instructional-design holes, prompt context gaps, and alignment fixes identified and resolved across all 7 destinations of **Getting Started with AI at Work** ahead of live staff testing.

---

## 1. Fresh-Chat Prompt Self-Containment (173 Copyable Prompts Audited)

- **Systemic bug fixed (`Put AI to Work` 24 screens + `Build Bigger Projects` 10 screens):**
  - Previously, `buildCoachPrompt` in `src/lib/guidedSection.ts` only inserted `{goal}`, `{done}`, and `{focus}`, leaving a fresh AI chat with zero knowledge of the course frameworks (Five Levels, `"Who Decides?"` test + 4 Workload Audit buckets, 6 Research Brief parts, 5 Consulting Phases, 10-Minute Review Routine, Two-Bucket Morning Desk, Three Tests, House Rules anatomy).
  - **Fix:** Added a required `coachContext` field to all 34 screens, upgraded `coachPreamble` and `buildCoachPrompt` to inject `{context}` + `{checkpoints}` (and auto-inject live `shifts`, `phases`, and `translations` tables so they never drift), enriched all 16 Field Guide **Teach-Me** prompts with `{context}` (`plain` + `oneLine`), clarified 5 Worked/Course prompts, and added a permanent check to `scripts/validate-content.mjs`.

---

## 2. Put AI to Work, Build Bigger Projects & Field Guide Holes Fixed

1. **Contradictory / Mismatched Linked Skills (`skillSlug`):**
   - Put AI to Work Screen `2.1 (task-to-chain)`: switched from `process-mapper` (cycle-time analyzer) to `workflow-chainer` (matches Screen 2.1's chain map and silent-failure checks).
   - Put AI to Work Screen `3.4 (red-team)`: created dedicated plain-English `public/skills/red-team-critic/SKILL.md` (no opening praise, recommendation-only isolation, 6 targeted objections, fake cash-vs-staff-time check, second-model option) replacing `strategy-critic` (which opened with praise).
   - Upgraded `consulting-engagement-lead/SKILL.md` (cash-vs-staff-time rule in Phase 3, isolated fresh-chat/sub-agent Critic in Phase 5, Lead Orchestrator `"account of work"` mode), `plan-before-build/SKILL.md` (removed stale Stage 4/5 numbering, added `AGENTS.md`/`CLAUDE.md` check + 3 contractor-quote questions), `workload-auditor/SKILL.md` (completed Fleet Review mode + bounded-fleet vs. swarm check), and `peer-city-benchmarker/SKILL.md` (broadened from municipal-only `"city"` to `"peer organizations"`).
2. **Missing Practice Artifact, File Names & Answer-Key Warnings:**
   - Added `public/practice/booking-two-week-update-draft.txt` (with the 4 planted flaws matching `agent-review-example.md`) and wired it + `booking-complaint-log` into Screen `4.3 (review-not-do)`.
   - Added missing file names into Worked prompts on `1.1`, `1.2`, `3.3`, and added `booking-vendor-one-pagers` to `3.4`.
   - Added explicit `"keep the answer key outside your chat / practice folder"` warnings across all 9 screens that include `booking-complaint-log-answer-key`.
3. **Multi-Screen Transitions, Fresh-Chat Rules & Agent Recovery Guardrails:**
   - Fixed `2.3` prompt referencing `"Screen 2.1"` -> `"Screen 2.2"` for the chain card.
   - Added explicit fresh-chat rules on `2.2` (Run 2 repeatability), `3.5` (Lead Agent run + free-tier paste fallback), and `4.3` (independent reviewer), plus Scope/Diagnosis handoff notes on `3.2` and `3.4`.
   - Added recovery tips when an AI blows past a `STOP` gate (`2.2`, `2.3`, `3.2`, `3.5`), the **2-try stop rule** for runaway agent fix loops (`Build Bigger Projects 1.3 & 1.4`, `Field Guide: what-makes-an-agent`), and a manual URL check before scheduling (`5.1`).
4. **Hands-On Multi-Model Practice & Bounded-Fleet Check:**
   - Extended multi-model / second-model practice from prose into actual prompts, hints, and worked examples (`3.4`, `4.1`, `5.2`, `Plan`, `Build Bigger Projects 2.2`, `agent-team-example.md`, `fleet-desk-example.md`, `operating-plan-example.md`, and `Field Guide: fleets, simple-wins, agent-workbenches, project-ideas`).
   - Added a 4th audit check in Screen `5.4 (right-size-fleet)` to catch unguarded agent-to-agent handoffs (keeping a bounded fleet rather than an autonomous swarm).
   - Added two new Build Bigger Projects worked examples: `public/examples/helper-report-example.md` (`2.2`) and `public/examples/handoff-readme-example.md` (`Finish`), and fixed `agent-team-example.md` to standardize on sampling **3** facts at random.
5. **Field Guide Security, Privacy & Cross-Link Additions:**
   - Named **Prompt Injection** in plain English in `connectors` and `before-real-work`, plus a read-before-installing third-party `SKILL.md` guardrail in `agent-workbenches` and `run-your-own`.
   - Added **Personal Account Data Retention & Why Training Opt-Out != Work Approval** guidance in `before-real-work` and `Build Bigger Projects 0.2`.
   - Added the 4-case **When to Start a Fresh Chat** rule in `context` and 7 missing internal `related` cross-links across `orchestration`, `fleets`, `run-your-own`, `before-real-work`, and `keeping-up`.

---

## 3. Core Course (Parts 1–4) & Work Recipes Holes Fixed

1. **Synced `STOP after Step 1` Checkpoints:** Updated Course Screens `2.1`, `2.3`, `2.5`, and `4.5` plus all 4 Wave 0 Work Recipes (`mini-app`, `dashboard`, `training`, `event-flyer`) so their instructions and `"You should see"` text match the two-turn Step 1 approval gates inside their paired `SKILL.md` files.
2. **Removed Live Friction Traps in Part 4:**
   - Replaced the last 2 retired `"use Canvas"` ChatGPT instructions on Screen `4.6 (d-2-primary-tool-build)` with downloadable HTML / writing-block guidance.
   - Pre-filled the 7 project filenames directly into Screen `4.4`'s prompt so learners don't bounce back and forth to Screen `4.3`.
   - Fixed Screen `4.5` Step 4's stale `"policy you don't have"` line and added a compact **Screen 4.5 fallback prompt** in `stuck` on Screens `4.6` and `4.7`.
   - Added a 1-click **"Draft My 5-Line IT Handoff Note"** copyable prompt to Screen `4.12 (d-8-deploy-vercel)`.
   - Softened `ai-council-validator/SKILL.md`'s closing line so Screen `4.10` no longer needs an awkward `"ignore Stage 5"` note, and added `(personal practice only)` to Microsoft Designer in `event-flyer-brief/SKILL.md`.
3. **Part 1 & Part 2 Learning Flow Polish:**
   - Screen `1.1` (`AccessSelfCheck.tsx`): hid the duplicate Screen 1.2 Jeff Su video when embedded in the course and added an interactive **2-question Green/Yellow/Red Data Triage Quick Check**.
   - Screen `1.2` (`a-1-agents-explained`): removed premature `project-scaffolder` skill link (belongs on Screen `1.3`).
   - Screen `1.3` (`PlaybookSection.tsx`): added a 1-line `"Stage 0 only today"` orientation banner when embedded in the course.
   - Screens `1.5` & `3.6` (`OpenLessonView.tsx`): updated reading-first lessons so the bottom guide card reads **"Required Short Reading (Used in Step 1)"** instead of *"Want to dig deeper? Now that you've walked through the steps above"*.
   - Screen `2.3` (`b-3-excel-dashboard`): wired `"show": "example"` on Step 4 so the `kpi-spec` worked example renders inline; added explicit `[Paste your 6-line outline]` reminder on Screen `3.5`.
4. **Wave 0 Recipe Parity, Tier Disambiguation & Post-Course Bridges:**
   - Brought the 4 flagship Wave 0 recipes (`mini-app`, `dashboard`, `training`, `event-flyer`) up to Wave 2 parity with `selfCheck` questions, `showPlatformHelp`, Step 1 STOP-gate notes, and copyable verification prompts.
   - Renamed Work Recipes' difficulty pills to **`Starter · Core Habits`**, **`Builder · Methods & Tools`**, and **`System · Multi-Step & Skills`** so `"Levels 1–5"` belongs exclusively to the **Client -> Director** growth ladder in *Put AI to Work*.
   - Added light-touch bridges into **Put AI to Work** and **Build Bigger Projects** on Course Screens `3.5`, `3.6`, `4.2`, and `4.13` plus 5 matching Work Recipes (`vendor-quote-comparison`, `process-improvement`, `executive-business-case`, `project-charter-raci`, `lightweight-pmo`).
