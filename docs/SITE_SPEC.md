# Site Specification — Getting Started with AI at Work

## 1. Site Positioning
**"Getting Started with AI at Work"** is an anywhere-access (home or office) practical playbook helping everyday, non-technical knowledge workers move from basic chat prompting to structured, agentic project execution—building small internal apps, working dashboards, training materials, and event flyers.

## 2. Core UX & Simplicity Rules
- **One course, in order.** The home page offers **"Start the Course (Part 1)"** and **"I need a quick Work Recipe"**. Learners move through the course one screen at a time.
- **Progressive Disclosure:** Default view shows plain-English summaries and **at most 3 featured videos per track**; deep dives (MCP internals, multi-agent fleets, public-sector specifics, full `SKILL.md` anatomy) sit inside collapsible panels.
- **Plain-English First:** Translate buzzwords inline (*Context Packet = Project Folder*, *Skill = Saved Checklist*, *Connector = App Keycard*, *MCP = Universal Plug*, *Orchestrator = Project Manager*) with an expandable **Buzzword Translator** drawer.
- **Laptop-first, zero-auth:** Fast static Next.js site on Vercel; progress is saved in the browser only. Every starter skill supports **Copy as Prompt** and **Download `SKILL.md`**.

## 3. Site Structure (v4)

Four destinations: **Home** (`/`), **The Course** (`/learn`), **Work Recipes** (`/projects`), **Starter Skills** (`/skills`). `/build-an-app` and old `?step=`, `?path=` and `#lesson-<id>` links redirect into the course.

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

