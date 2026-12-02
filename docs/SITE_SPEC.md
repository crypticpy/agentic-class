# Site Specification — Getting Started with AI at Work

## 1. Site Positioning
**"Getting Started with AI at Work"** is an anywhere-access (home or office) practical playbook helping everyday, non-technical knowledge workers move from basic chat prompting to structured, agentic project execution—building small internal apps, working dashboards, training materials, and event flyers.

## 2. Core UX & Simplicity Rules
- **One course, in order.** The home page offers **"Start the Course (Part 1)"** and **"I need a quick Work Recipe"**. Learners move through the course one screen at a time.
- **Progressive Disclosure:** Default view shows plain-English summaries and **at most 3 featured videos per track**; deep dives (MCP internals, multi-agent fleets, public-sector specifics, full `SKILL.md` anatomy) sit inside collapsible panels.
- **Plain-English First:** Translate buzzwords inline (*Context Packet = Project Folder*, *Skill = Saved Checklist*, *Connector = App Keycard*, *MCP = Universal Plug*, *Orchestrator = Project Manager*) with an expandable **Buzzword Translator** modal.
- **Laptop-first, zero-auth:** Fast static Next.js site on Vercel; progress is saved in the browser only. Every starter skill supports **Copy as Prompt** and **Download `SKILL.md`**.

## 3. Site Structure (v5 Portal)

Eight routes organized under a **6-pillar Portal top navigation** (`Home`, `The Course`, `Put AI to Work`, `Work Recipes`, `Field Guide`, `Learning Hub`) with **4 Front Doors** on `/` (`Level Up Your AI Skills`, `Try a Real Work Project`, `Lead, Govern & Understand AI`, `External Learning Hub`). Standalone routes: **Home** (`/`), **The Course** (`/learn`), **Put AI to Work** (`/put-ai-to-work`), **Build Bigger Projects** (`/build-bigger-projects`), **The Field Guide** (`/field-guide`), **External Learning Hub** (`/resources`), **Work Recipes** (`/projects`), **Starter Skills** (`/skills`). `/build-an-app` and old `?step=`, `?path=` and `#lesson-<id>` links redirect into the course.

### The Course (`/learn?part=<1-4>&screen=<id>`)
- The screen order is defined once in `data/course-outline.ts` (`COURSE_PARTS`). Each screen is a lesson from `data/learning-paths.json`, a concept screen, or both.
  - **Part 1: Start Safely & Everyday Foundations** (setup and data safety, chat vs. agent, Project Folder and the 6-Stage Playbook, grounded policies, editable pages, verify and restart).
  - **Part 2: Everyday City Work** (job aid, scenario quiz, KPI dashboard, monthly checks, flyer).
  - **Part 3: Building Blocks, Workflows & Polishing** (building blocks and Trust Ladder, source audit, plan-before-build, package a Skill, AI Council, right-size your setup).
  - **Part 4: Build Your First Real App** (artifact vs. app, where you build, Starter App Lab, version control and folders, 1-page plan, first prototype in a chat tool, optional Replit or Lovable practice, save points, where data lives, safety check, fixing errors, practice hosting, automate instead).
- **Cross-references use screen numbers** ("Screen 1.3"), never "Lesson N" or "Path A-D". A lesson may only rely on things made on earlier screens.
- **Progress is explicit.** A screen counts as done only when the learner marks it; "Next" never marks anything. The optional Replit / Lovable screen counts once. Helpers: `isCourseScreenDone`, `countCourseLessonsDone`, `COURSE_LESSON_TOTAL`.
- **Chat tool first.** Every Part 4 exercise must be doable by someone who built only inside Gemini, Claude or ChatGPT on a locked-down work laptop; Replit, Lovable, GitHub and Vercel are optional personal practice with made-up data.

### Work Recipes
Four desk walkthroughs (**Small Internal App**, **Working Dashboard**, **Training Material**, **Event Flyer**) with tick-off steps, a matching skill, practice files, an example and a safety check.

### Starter Skills
The starter skills in `public/skills/<slug>/SKILL.md`, with Copy as Prompt and Download.

## Lesson & Recipe Learning Aids (v1.2)
- **Audience reminder:** learners are city and office staff, not developers. Lessons, quiz questions and examples describe projects and useful tools in plain words.
- **Practice pack:** fictional Cedar Hollow Parks & Recreation files in `public/practice/`, listed in `data/practice-files.json`. Sources and generators live in `scripts/practice-src/`.
- **Worked examples:** `public/examples/<id>.md` (frontmatter: `title`, `intro`, `skill`), loaded at build time and shown behind a "See an example" toggle.
- **Per lesson (in `data/learning-paths.json`):** `bridgingLine`, `watchFor`, `timestamps` (start the in-place player at that moment), `skipNote`, `safetyNote`, `practiceFileIds`, `exampleId`, and two `selfCheck` questions. The quick check is encouraged but never blocks Mark Complete.
- **Per path:** a `capstone` final project pointing at a Work Recipe.
- **Per recipe:** tick-off steps saved in the browser, `troubleshooting` ("When it goes wrong"), practice files and an example.
- **Renamed tools:** `TOOL_RENAMES` in `data/portal-content.ts` drives the "is now called" labels and the Renamed tools list in the Buzzword Translator.
- **Progress:** saved in the browser only; learners can copy or print a summary, save progress to a file and restore it. Old links such as `#lesson-<id>` and `?path=<id>` open the matching course screen.
- **Upkeep:** `npm run validate` checks all of the above; `npm run check-links` tests every resource link (`-- --write` stamps `lastVerified`).

## Lesson guides and platform help (v2.3)

- **Every lesson has a `guide`** in `data/learning-paths.json`: a goal, what you need before starting, numbered steps (each with an optional copyable prompt and a "You should see" check), "What you just did, and why", and "If you get stuck" fixes. It renders open on the lesson's course screen (`src/components/course/OpenLessonView.tsx`, `src/components/library/LessonGuide.tsx`).
- **Free tools first.** Each exercise must be finishable on a free tier with the fictional Cedar Hollow practice files. Paid features are optional extras, named in the platform notes.
- **"Which AI tool are you using?"** (`src/components/PlatformHelp.tsx`) remembers the learner's choice (Copilot, ChatGPT, Claude or Gemini) and shows what each needed feature is called there, where to find it, whether it is free, and a link to official help. Facts live in `data/platform-map.json` with a `checkedOn` date; re-check them when vendors rename things.
- **Validation.** `npm run validate` fails if a lesson lacks a guide, a step points to a missing skill, practice file or example, or the platform map has an empty cell.
- **Audience guard.** Part 4 teaches making a small useful tool safely, not software development: no command line, plain words first, made-up data, and "ask IT" before anything real.

## Put AI to Work (v5)

The section that follows the course. It moves a learner from single tasks to research assignments, consulting-style engagements and agent teams, mostly inside the AI tool they already use. The full plan, the platform findings and the decisions are in `docs/ACTIVATION_OUTLINE.md` ("Activation" is the internal working name).

- **Route and data.** `/put-ai-to-work?screen=<id>`. Content lives in `data/put-ai-to-work.json`; types and helpers are in `data/put-ai-to-work.ts`; the page is the shared `src/components/GuidedSectionPlayer.tsx`, set up for this section by `createSection` in `src/lib/guidedSection.ts`.
- **What is live.** 24 screens: Start Here (0.1, 0.2), Level 1: The Client (1.1 to 1.5), Level 2: The Designer (2.1 to 2.3), Level 3: The Orchestrator (3.1 to 3.5), Level 4: The Manager (4.1 to 4.4), Level 5: The Director (5.1 to 5.4) and Your Operating Plan. A unit with `status: "coming"` is listed in a "Coming next" panel instead of the unit tabs.
- **Every screen has the same parts:** the idea, one worked Cedar Hollow example with its prompt, a "Now your job" brief (goal, done looks like, checkpoints, hints behind a toggle), a coach prompt, a "Check the work" habit, platform help with a by-hand fallback, and department examples behind a toggle.
- **The scaffolding fades on purpose.** There are no numbered steps after the worked example. Do not add them.
- **Coach prompts are built, not written.** `buildCoachPrompt` fills `coachPreamble` with the screen's `coachGoal`, its "done" list and `coachFocus`.
- **Fallback is required.** Any screen that relies on research mode, agent mode, custom helpers, scheduling or parallel tasks must have a `fallback`, because many work accounts lack these.
- **One storyline.** Cedar Hollow is deciding whether to replace its 2012 booking system. The practice files are built by `scripts/practice-src/build-booking-system-pack.mjs`, which also writes the answer key. Numbers in the worked examples come from those files; re-check them if the files change.
- **Real cities appear in two places.** Screen 1.3's example is a dated snapshot of three real city web pages, and Screen 5.1's standing order watches the same three pages. Everything else is made up. Re-run the snapshot when the quotes go stale.
- **Scheduled work uses public sources only,** is framed as "ready when you arrive" (never as working outside paid hours), and sits behind an "ask IT first" note before any work system is connected.
- **Progress** is stored in `completedAppSteps` under `work:<screenId>`, so it is saved, exported and restored with the rest.
- **Validation.** `npm run validate` checks every screen for the parts above, and that skills, examples, practice files, platform capabilities and "builds on" links all exist.

## Build Bigger Projects (v6)

The bridge from chat tools to agent tools that work in a folder on the learner's own computer: Claude Code, Codex and Antigravity. The plan and the checked tool facts are in `docs/BRIDGE_OUTLINE.md`.

- **Route and data.** `/build-bigger-projects?screen=<id>`. Content lives in `data/build-bigger-projects.json`; section wording is in `data/build-bigger-projects.ts`. It uses the same player and the same screen parts as Put AI to Work.
- **What is live.** 10 screens: Start Here (0.1, 0.2), Your First Project (1.1 to 1.4), Bigger Work (2.1 to 2.3) and Finish and Hand Over.
- **Audience guard.** Personal computer, a new practice folder, made-up or public data. Every screen assumes the desktop app, never the terminal. Installing these tools on a work computer, or pointing them at work files, is an "ask IT first" decision and the section says so on its first screen.
- **Tool differences live in one file.** `data/agent-tool-map.json` holds, for each topic and each of the three tools, the feature's name, how to reach it, a caveat, an official link and a `verified` flag. Screens name topics in `toolTopics`; `AgentToolHelp` shows the learner's chosen tool. Screen text stays tool-neutral. Entries with `verified: false` show a "Not confirmed" tag.
- **These tools change every few weeks.** Recheck the map against the official pages before each release and update `checkedOn`.
- **One project throughout.** Riley Park builds a one-page complaint report from `booking-complaint-log.csv`. The answer key supplies the known answers (47 in total, 16 for availability, 9 for double booking).
- **Progress** is stored in `completedAppSteps` under `bridge:<screenId>`. The chosen tool is stored as `agentTool`.
- **Images.** All 32 post-course editorial infographics across the three post-course sections are documented in `docs/IMAGE_PROMPTS.md`, saved as `1376 x 768` WebP in `public/images/`, wired into the UI, and validated by `scripts/validate-content.mjs`.

## The Field Guide (v7, started)

The theory-first stage after Build Bigger Projects. The plan and the checked tool facts are in `docs/FIELD_GUIDE_OUTLINE.md`.

- **Route and data.** `/field-guide` is the index; `/field-guide?topic=<id>` opens a page. Content lives in `data/field-guide.json`; helpers are in `data/field-guide.ts`; the page is `src/components/FieldGuideClient.tsx`.
- **What is live.** 17 pages in four chapters: Learning with AI, The Ideas, The Tools and Judgment (including `leading-and-governing-ai` for managers and IT sponsors).
- **External Learning Hub (`/resources`).** Content lives in `data/learning-hub.json` and `data/learning-hub.ts`, rendered by `src/components/LearningHubClient.tsx`. Organizes external certifications and courses across 4 tracks (Foundations, Personal AI Agents, Strategy & Governance, IT Leadership), practical books, trusted voices and communities, lessons from practice, a self-contained 90-day study-plan Coach prompt, and the searchable 64-resource video/guide directory.
- **Header.** Option-B 6-pillar Portal header fits cleanly on standard desktop laptops from `1024 px` (`lg`) upward; narrower screens get the scrolling pill strip. `/build-bigger-projects` and `/skills` highlight their parent pillar and remain directly linked from Home doors, section CTAs, and the footer.

