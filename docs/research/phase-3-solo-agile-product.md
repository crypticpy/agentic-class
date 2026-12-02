# Phase 3 Research Brief: Product Thinking, Requirements & Solo/Small-Team Agentic Agile Loops

- **Pipeline Stage:** Phase 3 Research Brief (Source-Verified)
- **Target Sections:**
  - `Build Bigger Projects` Unit 3 (4 new screens: `3.1 product-thinking-specs`, `3.2 solo-agile-sprint-loop`, `3.3 empirical-feedback-loops`, `3.4 solo-owner-maintenance`)
  - `AI Concepts Field Guide` (1 new plain-English briefing: `solo-agile-product-loops`)
  - Starter Skill Library (`public/skills/solo-agile-product-loop/SKILL.md`)
- **Verified Date (`checkedOn`):** `2026-12-02`
- **Primary Audience:** Non-technical staff, solo builders, department analysts, and 1-person team tool owners who already completed `Build Bigger Projects` Units 0 to 2 and now want to grow and maintain a small AI-built tool over multiple rounds without feature creep, silent breakage, or burnout.
- **Voice & Editorial Rules:** Plain English first, warm and calm educational tone, American English, zero em dashes, zero en dashes, inline translations for all technical terms, and progressive disclosure by default.

---

## 1. Executive Summary & Core Thesis

### When Building Gets Fast, Deciding Becomes the Hard Part
For decades, building even a small internal tracker, calculator, or interactive report required weeks of developer time. Writing code was the slow part, so teams spent most of their energy waiting in line for engineering help.

Folder-based AI agents (such as Claude Code, Codex, and Antigravity) flip that bottleneck overnight. An agent can draft a working page, wire up a filter, or reshape a data table in minutes. Because building is now fast and cheap, the new bottleneck is **product thinking**: deciding what is worth building, writing clear requirements before the agent touches a file, verifying whether a small change actually solved the real problem, and keeping the tool healthy after launch.

### Core Thesis
**When AI agents write the draft in hours instead of weeks, a solo builder or 1-person team app owner stops acting like a lone typist and starts acting as a calm, four-hat product lead.** Even without a formal software team, one person directing AI agents now wears four everyday hats in sequence:

1. **Product Owner (Decider):** Picks the single most useful next improvement, says what stays out of scope, and protects users from clutter.
2. **Business Analyst (Spec Writer):** Turns a fuzzy wish into a short, plain-English **Specification (`SPEC.md`, or Plain-English Blueprint)** with concrete **Acceptance Criteria (Pass/Fail Check Sheets)**.
3. **Scrum Master (Rhythm Keeper):** Breaks work into tiny, testable slices and runs a short, repeatable **Empirical Loop (Measure-Then-Adjust Cycle)** instead of chaotic marathon prompting.
4. **QA Lead & Caretaker (Tester & Steward):** Runs quick **Known-Answer Smoke Tests (Quick Re-Checks)**, records every release in a plain **Changelog (`CHANGELOG.md`, or What Changed Log)**, keeps a vacation-ready `README.md`, and knows when a growing team tool must graduate into the organization's **Two-Level AI Maintenance Registry** (Lead & Govern Module 10).

Without these four habits, fast AI building creates **"AI slop"** (bloated, half-working features nobody asked for) and fragile tools that quietly break the next time a model updates or a colleague tries to open the folder. With these four habits, one non-technical staff member can run a steady, trustworthy product loop in a few focused hours per week.

---

## 2. Key Verified Findings Across the 4 Research Areas

### Area 1: Spec-First / Requirements-First Product Thinking with AI Agents

Across software engineering research and AI lab guidance from 2025 and 2026, one lesson repeats clearly: **ad-hoc chat prompting ("vibe coding") breaks down fast once a project moves past its first draft.** Clear written specifications beat open-ended chatting for three evidence-backed reasons:

- **Shared Source of Truth Prevents Agent Drift (Birgitta Böckeler, MartinFowler.com / Thoughtworks, October 2025):** In *Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl*, Thoughtworks documents how teams move away from scattered chat transcripts toward **Spec-Driven Development (SDD)**, where a structured written specification acts as the primary source of truth before an agent edits files. The analysis defines three practical levels of commitment:
  1. **Spec-first:** Write a clear spec before building a feature so the agent stays aligned during that task.
  2. **Spec-anchored:** Keep the spec file updated after the build so future edits stay consistent with what the tool actually does.
  3. **Spec-as-source:** Treat the spec as the master file that regenerates the implementation.
  For non-technical solo builders, **Spec-first moving into Spec-anchored** is the sweet spot: light enough to finish in 15 minutes, solid enough to stop the agent from inventing unwanted screens or forgetting past rules.
- **Beware the "Curse of Instructions" and Write Modular, Bounded Specs (Addy Osmani, January 2026):** In *How to write a good spec for AI agents*, Osmani warns that dumping a 20-page essay into one prompt degrades accuracy because the model's attention budget gets overloaded. Adherence to each individual rule drops as the instruction pile grows. Instead, Osmani recommends:
  1. Start with a short human-written goal statement and let the AI draft a structured `SPEC.md` for you to review and trim.
  2. Plan first in read-only mode before letting the agent edit any files.
  3. Include a **Three-Tier Boundary System** in plain language: **Always do** (mandatory habits like running a check before finishing), **Ask first** (changes that need human approval, like altering data columns or adding new pages), and **Never do** (hard stops, like deleting saved test data or adding fake numbers).
- **Externalized Folder Files Solve the "Shift-Work" Memory Problem (Anthropic Engineering, November 2025):** In *Effective harnesses for long-running agents*, Anthropic highlights why long-running agent projects stall across separate sessions: every new session begins like a shift worker with blank memory. Agents perform reliably when the project folder holds simple, durable text artifacts, specifically a structured feature list with clear pass/fail status, a short progress log, and an explicit check the agent can run after each incremental step.

**Plain-English Translation for Solo Builders:**
Keep three short plain-text files in the project folder so the agent never has to guess from old chat history:
- `SPEC.md` (**Plain-English Blueprint**): Who uses this tool, the exact problem it solves, what is **In Scope** now, what is explicitly **Out of Scope**, and the Three-Tier Boundaries (*Always / Ask First / Never*).
- `BACKLOG.md` (**Ranked Wish List**): One short list of future ideas, ordered by value, with only **one item active at a time**.
- `ACCEPTANCE.md` or a check block inside `SPEC.md` (**Pass/Fail Check Sheet**): 3 to 5 plain-English statements you can verify by clicking through the result yourself (for example: *"When I upload the 47-row sample log with 1 duplicate row, the dashboard shows 47 unique complaints and notes 1 duplicate removed"*).

---

### Area 2: Rapid Agile Loops Compressed for Solo / Small-Team Owners

Traditional software teams run two-week sprints because coordinating developers, testers, and release schedules takes days of handoffs. When one person directs AI agents inside a local folder, **the execution phase compresses from two weeks to a few hours**, while the underlying discipline of Agile becomes more important, not less.

- **Empirical Process Control Still Governs Complex Work (The 2020 Scrum Guide, Schwaber & Sutherland):** Scrum rests on **empiricism** (making decisions from what you actually observe, not from guesses or wishes), supported by three pillars:
  1. **Transparency:** The current state of the tool, the active goal, and what counts as "done" are written down clearly so there is no guesswork. (*Inspection without transparency is misleading and wasteful.*)
  2. **Inspection:** You check the working output frequently against your agreed Pass/Fail Check Sheet before moving on.
  3. **Adaptation:** Whenever reality drifts from the goal, you adjust the spec, instructions, or next slice right away rather than piling more features on top of a shaky foundation.
- **Small Batches Turn AI Speed into Reliability (Google DORA, 2025 State of AI-assisted Software Development & DORA AI Capabilities Model):** DORA's 2025 research surveyed thousands of practitioners and found near-universal AI adoption (roughly **90%**) alongside a persistent trust gap (about **30%** report little or no trust in AI-generated output). DORA's central finding is that **AI acts as an amplifier**: it magnifies strong engineering and product habits, or it magnifies chaos and rework. In the companion **DORA AI Capabilities Model**, **Working in Small Batches**, **User-Centric Focus**, and **Strong Version Control Practices** stand out as core drivers that turn raw AI speed into stable, useful products. Asking an agent to build five features at once creates tangled errors that take longer to untangle than building five small slices one by one.

**The Compressed 6-Step Solo Agentic Loop (1 to 3 Hours per Slice):**

| Step | Hat You Wear | Plain-English Action | Time Box |
|---|---|---|---|
| **1. Pick 1 Small Slice** | Product Owner | Choose the single highest-value item from `BACKLOG.md`. Leave every other idea parked. | 10 min |
| **2. Write Pass/Fail Checks** | Business Analyst | Add 3 to 5 observable **Acceptance Criteria** and an explicit **Out of Scope** line to `SPEC.md`. | 15 min |
| **3. Build in Plan-Then-Edit Mode** | Scrum Master | Ask the agent to propose a plan first, approve it, save a backup copy, and build only that 1 slice. | 20 to 45 min |
| **4. Test Behavior Yourself** | QA Lead | Open the result and run every Pass/Fail check plus one awkward input (blank field, zero matches, duplicate row). | 15 min |
| **5. Release & Log the Change** | Caretaker | Save a versioned copy and add 3 plain-English bullets to `CHANGELOG.md` (*Added, Changed, Fixed*). | 10 min |
| **6. Measure Real Use** | Product Owner | Show 2 to 3 real users, observe where they hesitate, and record evidence before picking the next slice. | 15 to 30 min |

---

### Area 3: Empirical, Data-Driven Next Rounds (Stakeholder Feedback + Real Metrics)

The biggest trap for solo AI builders is the **"feature factory"**: because adding a new button, chart, or filter takes five minutes with an agent, it is tempting to keep adding extras every evening. DORA's 2025 report warns that accelerating output without a user-centric feedback loop simply produces unwanted complexity faster. Two established product frameworks keep Round 2 and Round 3 grounded in evidence:

- **Continuous Discovery & Opportunity Solution Trees (Teresa Torres, Product Talk):** Continuous discovery means keeping brief, regular touchpoints with real users (even 15 minutes a week with two coworkers who use your tracker) instead of guessing in isolation. Torres's **Opportunity Solution Tree** links every build decision through four simple layers:
  1. **Desired Outcome:** One clear, measurable improvement you care about (for example, *cut monthly complaint sorting time from 45 minutes to 15 minutes*).
  2. **User Opportunities:** Real pain points or snags observed when people actually use the tool (*staff keep typing date ranges in the wrong format*).
  3. **Candidate Solutions:** Two or three small ways to fix that snag before picking the simplest one.
  4. **Assumption Tests:** A quick, low-risk test to prove the fix works before building bigger layers on top.
- **Hypothesis-Driven Development (Alex Cowan, University of Virginia Darden School of Business):** Rather than treating backlog items as guaranteed wins, frame every new slice as a testable hypothesis in plain English:
  > *"We believe adding [specific small change] for [specific user group] will result in [observable outcome]. We will know we succeeded when [simple metric or feedback check] shows [target result]."*

**Four Lightweight Metrics a Solo Non-Technical Owner Can Actually Track (No Complex Analytics Needed):**
1. **Task Completion & Time Saved:** Ask two colleagues to finish one routine task with the tool while you watch silently. Did they finish without asking you for help, and how many minutes did it take?
2. **Error & Confusion Count:** Keep a tiny 5-row "Snag Log" (a section in `BACKLOG.md`) noting every wrong total, broken filter, or moment a user paused and asked "What does this button mean?"
3. **Repeat Usage (Are People Actually Coming Back?):** After two weeks, did teammates actually use Version 1 on real work (or practice drills), or did they quietly go back to the old spreadsheet?
4. **Slice Cycle Time & Rework:** How long did your last slice take from writing the check sheet to passing all tests, and did the agent break an older feature while adding the new one?

**Anti-Slop Rule of Thumb:** Never start Round 2 until at least one piece of real evidence (a recorded snag, a user observation, or a measured metric gap) justifies the change. Ideas without evidence go into a "Parking Lot" at the bottom of `BACKLOG.md`.

---

### Area 4: Sustainable One-Person Maintenance & Handoff Hygiene

Building Version 1 on a Saturday afternoon is exciting. Keeping Version 1.4 healthy six months later while doing a full-time day job is where solo tools usually fail. Sustainable one-person ownership relies on four tiny files and one clear graduation boundary:

- **Human-Readable Changelogs (`CHANGELOG.md` via Keep a Changelog v1.1.0, Olivier Lacan):** Raw version-control logs or chat histories are unreadable six months later. *Keep a Changelog* establishes a simple, durable standard written for humans: newest version at the top, ISO date (`YYYY-MM-DD`), and clear plain-English headings (**Added**, **Changed**, **Fixed**, **Removed**). Keeping an `[Unreleased]` section at the top lets a solo builder jot down changes during a sprint and stamp a version number (`v1.2 - 2026-12-02`) as soon as tests pass.
- **Lightweight `BACKLOG.md` with a Cap:** Keep a short ranked list split into three buckets: **Now (1 active slice)**, **Next (up to 3 evidence-backed items)**, and **Parking Lot (unverified ideas)**. Limiting "Now" to one item stops scope creep cold.
- **Regression Smoke Tests (Quick Re-Checks After Updates):** Building on the Three Tests from `Build Bigger Projects` Screen 2.3 and the Known-Answer Smoke Test from Lead & Govern Module 10, keep a permanent `test-set/` folder holding 3 to 5 sample inputs and an answer key. Re-run that 10-minute smoke test before every release AND whenever the underlying AI tool, model, or browser platform updates.
- **Vacation-Ready ("Bus-Factor") `README.md`:** A solo tool should never depend on secrets stored only in its creator's head. Keep a 1-page `README.md` that states: what the tool does, how to open it, which files hold the rules (`AGENTS.md`, `SPEC.md`, `CHANGELOG.md`), how to run the smoke test, who the named **Backup Owner** is, and its explicit data limits.
- **The Graduation Trigger into the Organization's Two-Level AI Maintenance Registry (Cross-Reference: Lead & Govern Module 10):** A solo practice tool stays lightweight while it runs on your own computer with made-up or public (Green) data. The moment **any one of these three triggers** happens, stop treating it as a solo side project and register it with IT under the organization's **Two-Level Federated AI Governance** model (Lead & Govern Module 10, `docs/research/lead-govern-module-10.md`):
  1. **Shared Use:** Two or more coworkers rely on it for recurring work.
  2. **Real Workplace Data:** It touches Yellow-tier internal documents, shared folders, or resident/customer workflows (never Red-tier restricted data without formal IT Security clearance).
  3. **Dependency Risk:** If you went on a two-week vacation or changed jobs, another team member would be stuck without it.

  At graduation, you bring your clean folder (`SPEC.md`, `CHANGELOG.md`, `README.md`, and `test-set/` smoke test) to IT, fill out the lightweight **9-Field AI Tool Registry** record, name a **Backup Owner**, budget 1 to 2 protected hours per month for Level 1 quarterly smoke tests, and let Level 2 Central IT handle security guardrails, vendor model-retirement alerts, and the **30-Day Orphaned Tool Rule**.

---

## 3. Blueprint for 4 Screens in `Build Bigger Projects` Unit 3

### Placement & Curriculum Fit
In `data/build-bigger-projects.json`, existing units are:
- Unit 0: Start Here (`0.1`, `0.2`)
- Unit 1: Build Safely (`1.1`, `1.2`, `1.3`, `1.4`)
- Unit 2: Work Better with Agents (`2.1`, `2.2`, `2.3`)
- **New Unit 3:** **Run It Like a Product (`3.1`, `3.2`, `3.3`, `3.4`)** (`id: "unit-3"`, `number: 3`, `shortLabel: "Run It Like a Product"`, `title: "Think Like a Product Owner & Iterate Safely"`, `summary: "Turn a one-off build into a steady, evidence-based product loop with clear specs, small slices, real feedback, and calm maintenance."`)
- Capstone (shifted to `number: 4`): Finish and Hand Over (`finish-hand-over`)

All four screens preserve `Build Bigger Projects` guardrails: personal computer or IT-approved setup, practice folder, made-up or public (Green) data only, desktop apps only (no terminal required), and checking behavior rather than code.

---

### Screen 3.1: `product-thinking-specs`

- **Label / Short Label:** `3.1` / `3.1 Write the Spec First`
- **Title:** `Think Like a Product Owner: Write the Spec First`
- **Kind:** `pattern` | **Minutes:** `20`
- **Leave With:** A one-page `SPEC.md` (Plain-English Blueprint) with clear user goals, 3 to 5 Pass/Fail checks, an explicit Out of Scope list, and Always/Ask First/Never boundaries.
- **Idea (Plain-English Summary Points):**
  1. When an agent can build a new screen in five minutes, the hardest job shifts from building to deciding. Without a written blueprint, fast prompting turns a clean practice tool into cluttered "AI slop."
  2. A **Specification (`SPEC.md`, or Plain-English Blueprint)** is a short one-page contract stored inside your project folder. It tells the agent who the tool serves, what problem this version solves, and what stays **Out of Scope** so it stops inventing extras you did not ask for.
  3. Keep it brief and modular. Piling dozens of loose rules into one giant prompt overwhelms the AI's attention ("the curse of instructions"). Instead, write a short goal paragraph, ask the agent to draft `SPEC.md` in Plan Mode, and trim it down to one clean page.
  4. Close every spec with two concrete anchors: a **Pass/Fail Check Sheet** (Acceptance Criteria you can verify by clicking through the app) and **Three-Tier Boundaries** (*Always do*, *Ask first*, *Never do*).
- **Worked Example (Riley / Cedar Hollow Practice Folder):**
  - *Intro:* Before expanding the Cedar Hollow complaint report with a second view, Riley writes a one-page `SPEC.md` so the agent stays focused on one clear job instead of redesigning the whole page.
  - *Prompt:* Ask the agent (in Plan Mode / do not edit code yet) to read the current practice folder and draft a 1-page `SPEC.md` under 350 words with six headings: (1) Who uses this and why, (2) In Scope for this version (max 3 behaviors), (3) Out of Scope for now, (4) Pass/Fail Acceptance Criteria (4 observable checks), (5) Three-Tier Boundaries (*Always*, *Ask first*, *Never*), and (6) Open questions to ask me before saving.
- **Brief:**
  - *Goal:* Turn a fuzzy feature idea into a tight, one-page `SPEC.md` before the agent edits a single file.
  - *Done:* A saved `SPEC.md` under 350 words; at least 3 explicit Out of Scope lines; 3 to 5 observable Pass/Fail checks written before building.
  - *Checkpoints:* Could a coworker read `SPEC.md` in two minutes and know what the tool will and will not do? Is every Pass/Fail check something you can test by hand without reading code? Did you include at least one *Ask first* and one *Never* boundary?
  - *Hints:* Let the agent draft the structure from your 4-sentence goal, then cut anything you do not need this week; if a requirement takes more than two sentences to explain, split it into two smaller slices.
- **Coach Fields:**
  - *coachGoal:* `write a clear one-page SPEC.md with Pass/Fail checks and Out of Scope limits before asking an agent to build`
  - *coachFocus:* `Help me cut vague wishes into 3 concrete In Scope behaviors, explicit Out of Scope limits, and observable Pass/Fail checks.`
  - *coachContext:* Explains Spec-Driven Development (spec-first / spec-anchored), the "curse of instructions" (keeping specs concise), Pass/Fail Acceptance Criteria, and Three-Tier Boundaries (*Always / Ask first / Never*).
- **Self-Check (`check`):** "Would this stop the agent from guessing?" (1) Check that Out of Scope names at least two tempting extras to skip; (2) Check that every Acceptance Criterion describes what you will see on screen; (3) Confirm no real work data is referenced.
- **Department Examples:**
  - `public-works`: Spec for adding a "Status Filter" to the made-up service request report, with email alerts explicitly marked Out of Scope.
  - `finance`: Spec for adding a "Variance Over 10%" flag to the sample budget comparison, with multi-year forecasting marked Out of Scope.
  - `hr`: Spec for adding a "First-Week Checklist Progress Bar" to the sample onboarding pages, with employee login accounts marked Out of Scope.
- **Builds On:** `1.1 Write the Project's House Rules`, `1.2 Plan Before It Builds`, `Course: Small Internal App Spec`.

---

### Screen 3.2: `solo-agile-sprint-loop`

- **Label / Short Label:** `3.2` / `3.2 Run a 1-Slice Loop`
- **Title:** `Run a Compressed Solo Agile Loop (1 Small Slice at a Time)`
- **Kind:** `pattern` | **Minutes:** `25`
- **Leave With:** A lightweight `BACKLOG.md` (Ranked Wish List) and one completed, verified feature slice shipped through the 6-step solo loop without breaking earlier work.
- **Idea (Plain-English Summary Points):**
  1. Software teams invented two-week Agile sprints to coordinate many people. When you direct an AI agent solo, building one change can take 30 minutes instead of two weeks, so your loop shrinks to **hours**, not two-week cycles.
  2. Research from Google DORA shows that AI acts as an amplifier: working in **small batches** turns AI speed into steady progress, while bundling five big changes into one prompt multiplies hidden bugs and rework.
  3. You wear four hats in order during every short cycle: **Product Owner** (pick 1 slice from `BACKLOG.md`), **Business Analyst** (confirm Pass/Fail checks in `SPEC.md`), **Scrum Master** (save a copy, approve the plan, keep the agent on that 1 slice), and **QA Lead** (test the new slice AND re-check one old feature).
  4. Keep a tiny `BACKLOG.md` file in your folder with three sections: **Now (1 item max)**, **Next (up to 3 items)**, and **Parking Lot (ideas for later)**. Leaving "Now" capped at one item is the simplest guardrail in software product work.
- **Worked Example (Riley / Cedar Hollow Practice Folder):**
  - *Intro:* Riley has four ideas for the complaint report. Instead of asking the agent to build all four at once, Riley creates `BACKLOG.md`, picks just Slice #1 (filter by category without losing the total count), runs the 6-step loop, and checks both the new filter and the original totals.
  - *Prompt:* Ask the agent to create `BACKLOG.md` with Riley's 4 ideas sorted into Now (1 item), Next (2 items), and Parking Lot (1 item), then propose a tiny plan for ONLY the "Now" item, listing which files will change and which Pass/Fail checks prove it works. Stop and wait before editing.
- **Brief:**
  - *Goal:* Create `BACKLOG.md` and take **exactly one small slice** from idea to verified save point.
  - *Done:* A `BACKLOG.md` file with only 1 item in "Now"; a saved backup copy taken before the edit; the 1 slice built and verified against its Pass/Fail checks plus 1 existing feature re-checked.
  - *Checkpoints:* Did the agent change ONLY what belonged to the 1 active slice? Did you test an awkward input (blank value or zero matches) after the build? Did you re-check that an older feature still matches your known answer?
  - *Hints:* If a slice touches more than 2 or 3 files or takes more than 45 minutes of back-and-forth, stop, undo to your Save Point, and cut the slice in half.
- **Coach Fields:**
  - *coachGoal:* `run one disciplined small-batch solo Agile loop using BACKLOG.md and a 1-slice limit`
  - *coachFocus:* `Keep me strictly to 1 small slice at a time, enforce a Save Point before edits, and walk me through testing both the new slice and one older behavior.`
  - *coachContext:* Explains compressed solo Scrum empiricism (Transparency, Inspection, Adaptation), DORA's small-batch finding (AI as an amplifier), the four solo hats, and the 6-step loop with a hard 1-item "Now" cap in `BACKLOG.md`.
- **Self-Check (`check`):** "Did the small batch hold?" (1) Verify `BACKLOG.md` has at most 1 active item; (2) Confirm the agent's file-change list matches the approved plan; (3) Confirm both the new slice and 1 prior known answer pass.
- **Department Examples:**
  - `public-works`: Ship 1 slice adding a "Priority Only" toggle to the sample request tracker while verifying total row counts stay exact.
  - `finance`: Ship 1 slice adding a "Sort by Largest Gap" button to the sample budget table while verifying the grand total stays unchanged.
  - `hr`: Ship 1 slice adding a "Print Clean View" button to the sample onboarding checklist while verifying all Day-1 links still open.
- **Builds On:** `1.3 Build in Small Pieces`, `1.4 Undo and Save Points`, `3.1 Write the Spec First`.

---

### Screen 3.3: `empirical-feedback-loops`

- **Label / Short Label:** `3.3` / `3.3 Measure Before Round 2`
- **Title:** `Use Real Feedback & Simple Metrics to Pick Your Next Sprint`
- **Kind:** `pattern` | **Minutes:** `20`
- **Leave With:** A one-page **Evidence & Next-Round Decision Note** (written as a testable hypothesis plus 2 observed user snags) that decides Round 2 from facts instead of guesses.
- **Idea (Plain-English Summary Points):**
  1. The Scrum Guide calls Agile an **empirical process**: you make the next decision from what you actually observed, not from what sounded clever yesterday.
  2. When AI makes adding features effortless, solo builders easily slip into a "feature factory" trap, stacking buttons and charts nobody asked for. Good product discovery flips the order: **observe real people first, pick one real snag, then test the smallest fix.**
  3. You do not need fancy tracking software. Four simple signals tell you almost everything: watch two colleagues try one real task silently, count every moment they pause or hit an error (your **Snag Log**), note how many minutes the task took, and check whether they actually come back to use it next week.
  4. Turn your top observed snag into a one-sentence **Hypothesis**: *"We believe [small fix] for [user] will produce [observable result], which we will verify by [simple check]."* Only items backed by real feedback or a measured snag move from the Parking Lot into "Next."
- **Worked Example (Riley / Cedar Hollow Practice Folder):**
  - *Intro:* Riley asks two colleagues to open the practice complaint dashboard and find the busiest category in March without hints. Both click the wrong header first, and one misses the "Reset Filter" button. Riley logs those two snags and turns the top snag into a testable hypothesis for Slice #2 instead of building a flashy dark-mode toggle.
  - *Prompt:* Give the agent my raw 5-bullet observation notes from watching two test users (no real names), and ask it to (1) sort findings into Bugs, Confusing Labels, and Unverified Wishes, (2) draft 1 testable Hypothesis for the single highest-impact next slice, and (3) update `BACKLOG.md` so evidence-backed snags sit above personal wish-list ideas. Show me the draft and wait.
- **Brief:**
  - *Goal:* Run a 10-minute silent observation test with 1 or 2 people (or on a second device with fresh eyes) and use that evidence to reprioritize `BACKLOG.md`.
  - *Done:* A short Snag Log with at least 2 real observations; 1 one-sentence Hypothesis for the next slice; an updated `BACKLOG.md` moving unverified extras to the Parking Lot.
  - *Checkpoints:* Did you watch a user try a task WITHOUT jumping in to explain where to click? Does your top "Next" item point to a specific observed snag or metric gap? Did you resist adding an unrequested feature?
  - *Hints:* If a tester hesitates for more than five seconds, that is a design snag, not user error; write down the exact words they expected to see on the button.
- **Coach Fields:**
  - *coachGoal:* `collect real user feedback and simple metrics to pick my next AI build slice based on evidence`
  - *coachFocus:* `Help me design a 10-minute silent user test, turn observations into a Snag Log, and write a testable one-sentence hypothesis before I touch the tool again.`
  - *coachContext:* Explains Scrum empiricism (Inspection -> Adaptation), Teresa Torres's Continuous Discovery / Opportunity Solution Tree (Outcome -> User Opportunity -> Small Solution -> Test), UVA Darden Hypothesis-Driven Development, and 4 lightweight solo metrics (task completion/time, snag count, repeat usage, slice rework).
- **Self-Check (`check`):** "Is Round 2 backed by evidence?" (1) Every item in "Next" cites an observed snag or measured time/error gap; (2) Your hypothesis states how you will know the fix worked; (3) Any pure "nice to have" idea is parked cleanly at the bottom.
- **Department Examples:**
  - `public-works`: Observation shows reviewers miss duplicate entries; Hypothesis tests adding a visible "1 Duplicate Removed" banner above the summary table.
  - `finance`: Observation shows managers struggle to read negative vs. positive variances; Hypothesis tests plain labels ("Over Budget" / "Under Budget") instead of minus signs.
  - `hr`: Observation shows new hires skip Section 3 on mobile phones; Hypothesis tests breaking Section 3 into a collapsible 3-item card.
- **Builds On:** `2.3 Check It Like a Manager`, `3.2 Run a 1-Slice Loop`, `Field Guide: Is It Good Enough?`.

---

### Screen 3.4: `solo-owner-maintenance`

- **Label / Short Label:** `3.4` / `3.4 Maintain & Graduate`
- **Title:** `Keep a One-Person Tool Healthy (and Know When to Register It)`
- **Kind:** `pattern` | **Minutes:** `20`
- **Leave With:** A clean `CHANGELOG.md` (What Changed Log), a reusable `test-set/` smoke test folder, a vacation-ready `README.md`, and a clear trigger check for registering shared tools with IT.
- **Idea (Plain-English Summary Points):**
  1. Launch day is the easy part. Six months later, AI models update, source files change, and you forget why you added a rule in March. Calm one-person maintenance takes four lightweight habits instead of heroic weekend rescues.
  2. Keep a human-readable **`CHANGELOG.md` (What Changed Log)** using the *Keep a Changelog* format: newest version at the top, date, and simple bullets under **Added**, **Changed**, **Fixed**, and **Removed**. Never rely on digging through old chat logs to remember what changed.
  3. Protect your tool against silent breakage with a permanent **`test-set/` folder** holding 3 to 5 sample files and a known answer key. Re-run this 10-minute **Regression Smoke Test (Quick Re-Check)** before every release and whenever your AI tool or platform updates.
  4. Write a vacation-ready **`README.md`** so a colleague (or future you) can open, test, and pause the tool in five minutes. Most importantly, watch for the **Three Graduation Triggers**: (a) 2 or more coworkers rely on it, (b) it touches real internal work data, or (c) the team would be stuck if you took a two-week vacation. The moment any trigger fires, stop running it as a solo side project and graduate it into your organization's **Two-Level AI Maintenance Registry** (Lead & Govern Module 10) with IT, a named Backup Owner, and budgeted care time.
- **Worked Example (Riley / Cedar Hollow Practice Folder):**
  - *Intro:* After shipping three small slices on the practice complaint dashboard, Riley sets up `CHANGELOG.md`, saves the 5-file `test-set/` answer key, checks the `README.md` for bus-factor gaps, and runs the 3-question Graduation Check before pitching a real departmental version to IT.
  - *Prompt:* Ask the agent to draft a plain-English `CHANGELOG.md` (following Keep a Changelog headings: Added, Changed, Fixed, Removed) covering our saved versions, plus a 5-check `SMOKE_TEST.md` inside `test-set/` using only the checks I actually ran (ask me for any missing check results instead of guessing). Then list the 3 Graduation Triggers at the bottom of `README.md`. Show me the drafts and wait.
- **Brief:**
  - *Goal:* Put sustainable Day-2 maintenance hygiene in place so your folder stays understandable, testable, and ready for IT review if it ever grows into a team tool.
  - *Done:* A `CHANGELOG.md` with dated entries; a `test-set/` folder with at least 3 known-answer checks; an updated `README.md` naming what is tested and what the graduation triggers are.
  - *Checkpoints:* Could a coworker tell what changed between `v1.0` and `v1.1` in 30 seconds? Does `test-set/` include at least 1 awkward case (duplicate, blank, or boundary input)? Have you checked all 3 Graduation Triggers honestly?
  - *Hints:* Schedule one 15-minute calendar reminder per quarter to re-run `test-set/`; if nobody used a tool in 90 days, archive it cleanly instead of letting clutter pile up.
- **Coach Fields:**
  - *coachGoal:* `set up lightweight one-person maintenance hygiene (CHANGELOG.md, smoke test folder, README handoff, and IT graduation check)`
  - *coachFocus:* `Walk me through writing a human-readable CHANGELOG.md, saving a reusable smoke test set, and checking whether my tool should stay solo or graduate to our organization's Two-Level AI Maintenance Registry.`
  - *coachContext:* Explains Keep a Changelog (`Added`, `Changed`, `Fixed`, `Removed`), Regression Smoke Tests (`test-set/` re-run after edits or vendor model updates), bus-factor `README.md` hygiene, and the exact graduation bridge into Lead & Govern Module 10's Two-Level AI Maintenance Registry (9-field registry, Primary + Backup Owner, 1 to 2 budgeted hours/month, 30-Day Orphaned Tool Rule, and Annual Spring Cleaning).
- **Self-Check (`check`):** "Is this folder vacation-ready?" (1) `CHANGELOG.md` has plain-English bullets with dates; (2) `test-set/` can be re-run in under 15 minutes; (3) You know whether this stays a personal practice folder or needs a Module 10 IT registry card.
- **Department Examples:**
  - `public-works`: Maintains `CHANGELOG.md` and a 5-month sample log `test-set/` so quarterly fee or category updates can be checked in 10 minutes before proposing a shared team tool.
  - `finance`: Keeps a dated `CHANGELOG.md` and a sample variance answer key so any model update is verified against known penny-exact totals before sharing with budget analysts.
  - `hr`: Documents annual policy refresh dates in `README.md` and flags the graduation trigger as soon as two HR coordinators want to use the onboarding hub for real new hires.
- **Builds On:** `2.3 Check It Like a Manager`, `3.3 Measure Before Round 2`, `Lead & Govern Module 10: Ongoing AI Maintenance`.

---

## 4. Blueprint for 1 Plain-English Briefing in `AI Concepts Field Guide` (`solo-agile-product-loops`)

Aligned strictly with `docs/FIELD_GUIDE_OUTLINE.md` and `data/field-guide.json`: no numbered tutorial steps, no "Now your job" section, and no practice files.

- **Chapter:** `judgment` (*Practical Judgment & Quality*)
- **ID:** `solo-agile-product-loops`
- **Title:** `Solo Product Loops: Spec First, Build Small, Measure Real Use`
- **Plain Translation (`plain`):** `Agentic Agile Loop = Plan one small slice, check it on real people, adjust`
- **Minutes:** `6`
- **One-Line Summary (`oneLine`):** `When AI agents make building fast, the real skill shifts from typing code to choosing one small slice, writing clear pass/fail checks first, and letting real user evidence decide what comes next.`
- **The Idea (`explain`, 4 short paragraphs):**
  1. When people hear "Agile" or "Scrum," they often picture big software teams standing around sticky-note boards for two-week sprints. Those rituals were built to keep ten specialists moving in the same direction when writing code took weeks. With folder-based AI agents, one non-technical staff member can draft a working tracker or interactive report in an afternoon. That speed changes where projects succeed or fail: building is fast, so **deciding clearly** becomes the bottleneck.
  2. Without a simple product loop, fast AI building leads to "feature creep" and "AI slop." Because asking the agent for one more chart or button takes two minutes, solo builders pile on extras until the tool grows confusing and older parts quietly break. Industry research from Google's DORA team shows that AI works like an amplifier: paired with small batches and clear user focus, it produces steady gains; paired with messy, oversized requests, it multiplies rework.
  3. A **Solo Product Loop** brings the core engine of Agile (observe reality, inspect the result, adapt quickly) down to a single person directing AI helpers. You cycle through four plain hats: write a one-page blueprint (`SPEC.md`) with clear Out of Scope limits, pick just **one small slice** from a short ranked list (`BACKLOG.md`), test the result yourself against written pass/fail checks, and watch real colleagues try it before picking Round 2.
  4. Keeping the loop healthy over months takes three tiny habits rather than heavy paperwork: a dated `CHANGELOG.md` noting what changed in plain English, a small `test-set/` folder of known answers to re-check after updates, and knowing when a solo helper has grown important enough to register in your organization's shared AI Maintenance Registry with IT and a named Backup Owner.
- **The Parts (`partsTitle`: `The four hats of a solo product loop`):**
  1. `Spec Writer (SPEC.md)`: Writes a one-page plain-English blueprint with In Scope goals, Out of Scope limits, and pass/fail checks before the agent edits anything.
  2. `Small-Slice Keeper (BACKLOG.md)`: Caps active work at one small, testable slice at a time so errors stay tiny and easy to undo.
  3. `Evidence Checker (Snag Log)`: Watches real users try the tool and writes a testable one-sentence hypothesis before picking the next slice.
  4. `Calm Caretaker (CHANGELOG.md + Smoke Test)`: Logs every release in plain English, re-runs known answers after updates, and registers shared tools with IT when a team depends on them.
- **Cedar Hollow Example (`example`):**
  - *Title:* `How Jordan stopped building features nobody clicked`
  - *Text (2 paragraphs):*
    - After building a practice equipment-checkout tracker for Cedar Hollow Facilities, Jordan felt excited by how fast the AI agent worked. Over two evenings, Jordan added color themes, three summary charts, and an export wizard. When two coordinators tried the tracker on Monday, neither could figure out how to mark a ladder returned, and one of the new charts had quietly broken the overdue count.
    - Jordan rolled back to a clean Save Point and switched to a solo product loop. Jordan wrote a 250-word `SPEC.md` listing only three core actions, parked the extra charts in `BACKLOG.md`, and ran one small slice at a time. Watching the same two coordinators silently revealed that a single larger "Mark Returned" button solved their real bottleneck. Jordan logged `v1.1` in `CHANGELOG.md`, saved five sample rows in `test-set/`, and waited until the team actually used the tracker for three weeks before proposing it to IT as a registered shared tool.
- **Worth It, or Not? (`reachFor` / `leaveIt`):**
  - *Reach for it when:*
    - You plan to improve a small AI-built tool across more than one round instead of using it once and throwing it away.
    - Coworkers or stakeholders will actually use the result and give feedback.
    - You notice your prompts getting longer while the agent starts breaking parts that used to work.
  - *Leave it when:*
    - You are building a quick one-time draft, calculation, or visual mock-up that will never be updated.
    - You are still exploring whether an idea is possible at all (a 15-minute throwaway prototype is fine as long as you discard it and write a spec before building the real version).
    - A simple shared spreadsheet or existing office tool already solves the problem cleanly.
- **Have Your AI Teach You (`teachTopic` & `teachQuestions`):**
  - *teachTopic:* `running a solo Agile product loop with AI agents: spec-first planning, small batches, empirical user feedback, and lightweight maintenance`
  - *teachQuestions:*
    - Why does writing a short one-page spec before prompting usually produce better results than refining in a long chat?
    - How do I shrink a big idea into one small slice I can build and test in under an hour?
    - What is the simplest way to gather honest feedback from two coworkers without running a formal survey?
    - How do I tell when a personal AI tool has grown enough to need a Backup Owner and IT registration?
- **Questions to Ask Yourself (`askYourself`):**
  - Looking at the last thing you asked AI to build, what one extra feature could you have cut to ship a cleaner first version?
  - If you took a two-week vacation tomorrow, could a colleague open your project folder, see what changed recently, and verify that it still gives right answers?
- **Where You Met This Before (`related`):**
  - `Build Bigger Projects 3.1: Think Like a Product Owner` (`/build-bigger-projects?screen=product-thinking-specs`)
  - `Build Bigger Projects 3.2: Run a Compressed Solo Agile Loop` (`/build-bigger-projects?screen=solo-agile-sprint-loop`)
  - `Field Guide: Is It Good Enough?` (`/field-guide?page=good-enough`)
  - `Lead & Govern Module 10: Ongoing AI Maintenance` (`/lead-govern`)
- **Visual / Infographic Concept (`image`):**
  - `src`: `/images/guide-solo-agile-product-loops.webp`
  - `alt`: `A warm editorial four-step product loop diagram: Write a 1-page Spec, Build 1 Small Slice, Watch Real Users & Measure, and Log Changes & Smoke Test, with an arrow showing when a shared tool graduates to the Two-Level AI Maintenance Registry.`

---

## 5. Blueprint for 1 Reusable Checklist (`public/skills/solo-agile-product-loop/SKILL.md`)

This blueprint obeys every `agentskills.io` rule in `AGENTS.md`: `name` matches folder (`solo-agile-product-loop`, lowercase hyphenated, 23 chars <= 64), imperative `description` (1 to 1,024 chars), clean metadata, and a concise Markdown body well under 500 lines.

```markdown
---
name: solo-agile-product-loop
description: Use this skill to run a disciplined, plain-English solo or small-team Agile product loop with AI agents. Guides you step by step to write a concise one-page SPEC.md with Pass/Fail checks and Out of Scope limits, manage a 1-active-slice BACKLOG.md, turn real user feedback into a testable next-round hypothesis, maintain a human-readable CHANGELOG.md and smoke test, and check when a growing tool must graduate into your organization's Two-Level AI Maintenance Registry.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: workflow
  plain_title: Solo Product Owner & Agentic Agile Loop Coach
---

# Solo Product Owner & Agentic Agile Loop Coach

## Objective
Help a solo builder or 1-person team app owner turn fast AI building into a calm, repeatable, evidence-based product loop (wearing the Product Owner, Business Analyst, Scrum Master, and QA Lead hats in sequence) without feature creep, silent breakage, or maintenance burnout.

## Safety & Honesty Rules
1. **No Confidential Inputs:** Remind the user once not to paste real personal details (PII), passwords, restricted internal records (Red data), or confidential HR/financial files. Use made-up or public (Green) examples in practice folders.
2. **Plan Before Editing:** Never jump straight into building multiple features at once. Enforce a one-page blueprint (`SPEC.md`) and a single active slice (`BACKLOG.md` capped at 1 item in "Now") before any build prompt.
3. **Evidence Over Guesses:** Push back gently if the user wants to add unrequested extras during Round 2+. Ask what user observation, snag, or metric gap justifies the next slice, and move unverified ideas to the Parking Lot.
4. **Honest Testing Only:** Never mark a Pass/Fail check or smoke test as passing unless the user confirms they actually ran it and observed the result.

## Step 1: Identify Where You Are in the Loop
Before drafting any files, remind the user once to share only safe, non-confidential details, then ask these 5 short questions:

1. **Current Stage:** Are you (a) scoping Version 1 from scratch, (b) picking the next small slice for an existing tool, (c) sorting real user feedback into Round 2, or (d) setting up Day-2 maintenance and checking if this tool should be registered with IT?
2. **Tool Purpose & Audience:** In two sentences, what does this tool do and who uses it?
3. **Current Pain Point or Idea:** What single problem or user snag do you want to address next?
4. **Data & Sharing Level:** Is this running only on your own computer with made-up/public data, or do 2+ coworkers or real internal work files depend on it?
5. **Agent Tool Used:** Which tool are you building in (Claude Code, Codex, Antigravity, Copilot Studio, or a browser builder)?

**STOP and wait for my reply** before producing the artifacts in Step 2.

## Step 2: Produce Your Lightweight Solo Product Kit
Based on the user's stage and answers, generate clean, ready-to-save Markdown artifacts tailored to their project (keeping each file concise so it never triggers the "curse of instructions"):

### 1. One-Page Blueprint (`SPEC.md`, under 350 words)
- **User & Outcome:** Who this serves and the measurable time, clarity, or error improvement you want.
- **In Scope (Max 3 Core Behaviors):** Only what belongs in the current slice or version.
- **Out of Scope (Explicit Exclusions):** At least 3 tempting extras intentionally skipped for now.
- **Pass/Fail Acceptance Criteria (3 to 5 Checks):** Observable on-screen behaviors a non-programmer can verify by hand, including at least 1 awkward input (blank field, duplicate row, or zero matches).
- **Three-Tier Boundaries:** Concrete rules under **Always do**, **Ask first**, and **Never do**.

### 2. Ranked Wish List (`BACKLOG.md`)
- **Now (1 Small Slice Max):** The single slice being built right now, sized to build and test in 1 to 3 hours.
- **Next (Up to 3 Evidence-Backed Items):** Each paired with the observed user snag or metric that earned its spot.
- **Parking Lot:** Unverified ideas safely saved so they do not clutter the current sprint.

### 3. Empirical Next-Round Card (Feedback & Hypothesis)
- **10-Minute Silent User Test Script:** One realistic task to hand 1 or 2 test users without giving hints.
- **Snag Log Table:** Columns for `Observation | Type (Bug / Confusing Label / Wish) | Frequency | Decision`.
- **One-Sentence Hypothesis:** *"We believe [small change] for [user] will result in [observable outcome], verified when [simple check] shows [target]."*

### 4. Day-2 Maintenance & Graduation Pack (`CHANGELOG.md` + `test-set/` + Graduation Check)
- **Human-Readable `CHANGELOG.md`:** Dated release template using *Keep a Changelog* headings (**Added**, **Changed**, **Fixed**, **Removed**).
- **10-Minute Regression Smoke Test (`test-set/SMOKE_TEST.md`):** 3 to 5 known-answer inputs to re-run before every release and within 5 business days of any AI model or platform update.
- **Vacation-Ready `README.md` Checklist:** Purpose, how to open, files in folder, what was actually tested, known limits, and named Backup Owner.
- **IT Registry Graduation Check (3 Triggers):** Explicitly flag whether any trigger applies: (1) 2+ coworkers rely on the tool, (2) it touches real internal work data, or (3) the team would be stuck during a two-week vacation. If YES to any trigger, direct the user to register the tool in their organization's **Two-Level AI Maintenance Registry** (Lead & Govern Module 10 / `ai-tool-maintenance-registry` skill) with IT Security, a Backup Owner, and 1 to 2 budgeted care hours per month.

## Step 3: Verification & Next-Slice Gate
Close by asking the user to review the Out of Scope lines and Pass/Fail checks first, take a dated Save Point copy of their folder before running the build prompt, and report back their real test results before moving any item from "Next" into "Now."
```

---

## 6. Verified Citations Table (8 Authoritative Sources)

All 8 citations below were verified via `search_web` on `2026-12-02` with live `https://` URLs.

| # | Title | Publisher | Year | Verified `https://` URL | Rationale |
|---|---|---|---|---|---|
| 1 | Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl | MartinFowler.com (Thoughtworks, by Birgitta Böckeler) | 2025 | `https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html` | Defines spec-first, spec-anchored, and spec-as-source workflows, showing why written specifications outperform ad-hoc chat prompting and prevent agent drift. |
| 2 | How to write a good spec for AI agents | Addy Osmani (`addyosmani.com`) | 2026 | `https://addyosmani.com/blog/ai-agent-specs/` | Explains the "curse of instructions," concise modular `SPEC.md` drafting, read-only planning before execution, and the Three-Tier Boundary System (*Always*, *Ask first*, *Never*). |
| 3 | Effective harnesses for long-running agents | Anthropic Engineering | 2025 | `https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents` | Demonstrates how durable folder artifacts (feature lists with pass/fail status, progress logs, and explicit verification checks) solve AI agents' blank-memory "shift-work" problem across sessions. |
| 4 | The 2020 Scrum Guide | Scrum Guides (Ken Schwaber & Jeff Sutherland) | 2020 | `https://scrumguides.org/scrum-guide.html` | Establishes empirical process control theory (**Transparency**, **Inspection**, **Adaptation**) and lightweight backlog/increment discipline that compresses cleanly to solo agentic loops. |
| 5 | 2025 State of AI-assisted Software Development (and DORA AI Capabilities Model) | Google DORA (DevOps Research and Assessment) | 2025 | `https://dora.dev/research/2025/` | Proves empirically that AI acts as an amplifier (magnifying either strong habits or rework) and identifies **Working in Small Batches**, **User-Centric Focus**, and **Strong Version Control** as key drivers of reliable AI outcomes. |
| 6 | Opportunity Solution Trees: Visualize Your Discovery to Stay Aligned and Drive Outcomes | Product Talk (Teresa Torres) | 2023 (active through 2026) | `https://www.producttalk.org/opportunity-solution-tree/` | Grounds continuous product discovery in regular user touchpoints, linking Desired Outcomes to observed User Opportunities, small Candidate Solutions, and Assumption Tests to prevent feature creep. |
| 7 | Hypothesis-Driven Development (Agile Development Specialization) | University of Virginia Darden School of Business (Alex Cowan, via Coursera) | 2024 | `https://www.coursera.org/learn/hypothesis-driven-development` | Provides the plain-English testable hypothesis pattern for turning backlog ideas into measurable experiments rather than unverified wish lists. |
| 8 | Keep a Changelog (v1.1.0) | Keep a Changelog (Olivier Lacan) | 2019 (active through 2026) | `https://keepachangelog.com/en/1.1.0/` | Supplies the widely adopted, human-readable `CHANGELOG.md` standard (*Added, Changed, Fixed, Removed*) that makes one-person tool maintenance, regression tracking, and handoffs calm and clear. |

*Additional verified supporting references consulted during research (available for optional deep-dive toggles):*
- Google DORA Capability Guide: Working in Small Batches (`https://dora.dev/capabilities/working-in-small-batches`) for concrete small-batch delivery practices.
- GitHub Blog: Spec-driven development with AI: Get started with a new open source toolkit (`https://github.blog/2025-09-02-spec-driven-development-with-ai/`, September 2, 2025) for open-source spec-first workflow patterns.
- Alex Cowan Practitioner's Guide to Hypothesis-Driven Development (`https://www.alexandercowan.com/hypothesis-driven-development/`) for compact team templates.
- Internal Curriculum Cross-Reference: `docs/research/lead-govern-module-10.md` for the Two-Level Federated AI Maintenance Registry, 9-field registry schema, 30-Day Orphaned Tool Rule, and 15-minute Quarterly Known-Answer Smoke Test.
