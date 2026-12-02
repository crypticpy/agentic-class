# Editorial Copy Audit — Part 1: Front Page, Core Course, Learning Hub & Practical Toolkit

**Auditor:** Editorial Copywriter Agent 1 (De-Slopify Pass)  
**Scope:** `HomeHub.tsx`, `HeaderNav.tsx`, `LearningHubClient.tsx`, `LearningPlansSection.tsx`, `data/learning-hub.json`, `data/course-outline.ts`, `data/portal-content.ts`, and `data/recipes.json` (categories + first 6 recipes)  
**Overall Voice Score:** **7.2 / 10**

---

## Editorial Verdict

First, the good news: this site already avoids the loudest LinkedIn AI clichés (*game-changer*, *delve*, *unlock*, *harness*, *seamless*, *transform your workflow*). The Cedar Hollow Parks & Recreation scenarios, the Green/Yellow/Red data rules, and the plain-English Buzzword Translator entries (*Context Window = Desk Space*, *Permission Mode = Approval Level*) read like a thoughtful human teacher wrote them.

What pulls the score down to **7.2 / 10** isn't hype—it's **structural LLM cadence**. When you read several screens in a row, the prose starts to feel generated from a template: cards open with the same rhetorical question, hero paragraphs recite the UI menus underneath them, and a small set of pet words (*calm*, *durable*, *cleanly*, *zero*, *enablement*, *empirical*) resurface over and over until they lose meaning.

### Top 3 Recurring AI-Slop Habits Spotted

1. **The "Rhetorical Question + Stuffed Comma-List" Card Template**  
   All four front-door cards in `HomeHub.tsx` open with the exact same rhythm (*"New to AI...?"*, *"Have a concrete job...?"*, *"Ready to move beyond...?"*, *"Managing a team...?"*), followed by a 4-to-7-item noun dump. The same question opener repeats on the Learning Hub strip (`HomeHub.tsx`), the Chained Plans intro (`LearningPlansSection.tsx`), and the Directory banner (`LearningHubClient.tsx`). Stacked together, it reads like a landing page filled in by a prompt.
2. **Pet-Word Repetition & L&D / Consulting Padding**  
   A handful of "safe" editorial words have quietly become AI tics across this half of the site:
   - **`calm`** (*"Six calm, zero-code steps"*, *"calm verification mindset"*, *"Calm, vendor-neutral"*, *"Calm, jargon-free"*, *"calm week-by-week schedule"*, *"keeps things calm and fast"*, *"calm, concrete answers"*)
   - **`durable`** (*"durable, tool-neutral"*, *"Cement Durable Patterns"*, *"durable judgment"*, *"Durable Reading"*, *"durable department operating routines"*)
   - **`cleanly`** (*"connects cleanly"*, *"spreads across departments cleanly"*, *"guide pilots cleanly"*, *"prints cleanly"*)
   - **`zero [noun]`** as an emphatic substitute for *no* (*"zero setup friction"*, *"zero guesswork"*, *"zero confusion"*, *"zero invented steps"*, *"zero-budget"*, *"zero-code"*)
   - Corporate/tech-Twitter drift in otherwise plain-English pages: *"outcome-based workflow levels"*, *"High-Signal Media"*, *"Enablement pillar"*, *"Scale Safe Adoption"*, *"workplace ecosystem"*, *"long-horizon assignments"*, *"justifiable AI business cases"*.
3. **Recycled Negative Parallelism ("Not X, Y") & Copy-Pasted Scaffolding**  
   The copy leans on punchy-sounding contrast pairs (*"not flashy moonshots. They are..."*, *"not a shortcut past the foundations"*, *"modeling partner, not your calculator"* used twice in one recipe) and repeats identical talking points verbatim on the same page:
   - *"Automating a messy/broken process only produces errors/mess faster"* appears twice in `data/learning-hub.json` (L398 and L1600).
   - *"Hours saved rather than prompt counts"* / *"vanity prompt quotas"* appears **six times** on Tab 1 of the Learning Hub.
   - Five of the first six recipes in `data/recipes.json` use *"Spend two minutes..."* in `whatThisMeans`, and all six `annotatedPrompt.intro` blurbs open with the exact same shouting sentence (*"Click any highlighted phrase or numbered dot below to see WHY it is written that way..."*).

---

## Prioritized Fix List (22 Concrete Rewrites — High Impact First)

### Tier 1: High Impact (Front Page & First Impressions)

#### 1. `src/components/HomeHub.tsx` — Lines 157–162 (Hero Lead Paragraph)
- **Current phrasing:**  
  > `"Pick the path that matches what you need today: learn safe everyday basics, run a guided workshop on a real office task, build repeatable workflows and prototypes, or lead and govern AI across your team."`
- **Why it reads like AI copy:**  
  A 36-word colon-and-four-clause inventory that mechanically recites the four cards sitting directly below it. It burns the most valuable sentence on the site explaining the navigation instead of speaking to the reader.
- **Copywriter Rewrite:**  
  > `"Practical guides for using AI on real office work, without coding or jargon. Start with the basics or jump straight to a task on your desk."`

#### 2. `src/components/HomeHub.tsx` — Lines 253–258, 322–327, 381–386, 453–458 (All Four Front-Door Cards)
- **Current phrasing:**  
  - Door 1 (L253–258): `"New to AI at work or building a solid foundation? Walk step by step through Green/Yellow/Red data safety, everyday documents, KPI dashboards, flyers, and reusable checklists."`  
  - Door 2 (L322–327): `"Have a concrete job on your desk today? Follow a 4-step Work Recipe (meeting logs, budgets, dashboards, surveys, vendor quotes, training guides, or flyers) or copy a ready-to-use Reusable Checklist."`  
  - Door 3 (L381–386): `"Ready to move beyond single prompts? Grow across five outcome-based workflow levels, prototype a browser starter app, or build multi-file projects with folder-based AI tools."`  
  - Door 4 (L453–458): `"Managing a team, sponsoring pilots, or working with IT? Build a human-first learning culture, prioritize low-risk high-value wins, forecast license and token costs, and download approval-ready governance templates."`
- **Why it reads like AI copy:**  
  Four identical rhetorical-question openers in a 2×2 grid scream template copy. Worse: Door 2's 7-item parenthetical list duplicates the six pill tags printed right underneath it; Door 3's *"Grow across five outcome-based workflow levels"* is stiff L&D jargon; Door 4 stacks four consultancy clichés (*human-first learning culture*, *low-risk high-value wins*, *approval-ready governance templates*).
- **Copywriter Rewrite:**  
  - Door 1: `"Start here if AI at work still feels new. You'll practice Green/Yellow/Red data safety and build everyday docs, dashboards, flyers, and checklists step by step."`  
  - Door 2: `"Need to finish a real task today? Follow a 4-step Work Recipe with sample files, or grab a Reusable Checklist you can paste straight into chat."`  
  - Door 3: `"Move past one-off chat prompts. Build repeatable team workflows, try prototyping a small browser app, or work across whole folders of files."`  
  - Door 4: `"For managers, sponsors, and IT leads. Help your team adopt AI without fear, pick safe early pilots, estimate license costs, and download governance templates."`

#### 3. `src/components/HomeHub.tsx` — Lines 507–510 (Learning Hub Strip Heading)
- **Current phrasing:**  
  > `"Looking for role-based playlists, certifications, books, or external courses?"`
- **Why it reads like AI copy:**  
  Fifth rhetorical question on the same page, plus internal UX terminology (*"role-based playlists"*).
- **Copywriter Rewrite:**  
  > `"Vetted courses, certifications, books, and reading lists by role"`

#### 4. `src/components/HomeHub.tsx` — Lines 546–552 (Core Habit Strip Intro)
- **Current phrasing:**  
  > `"Across every lesson and workshop, you walk AI through the same everyday rhythm you use with a colleague. Practice files follow one fictional department (Cedar Hollow Parks & Recreation) so everything connects cleanly with safe, made-up (Green) data."`
- **Why it reads like AI copy:**  
  *"walk AI through the same everyday rhythm"* is soft and abstract, and *"connects cleanly with safe, made-up (Green) data"* pairs the overused adverb *"cleanly"* with an awkward inline parenthetical `(Green)`.
- **Copywriter Rewrite:**  
  > `"Treat AI like a new teammate: share context, talk through options, agree on a plan, then review the draft. Every practice file comes from one fictional department (Cedar Hollow Parks & Recreation), so you can try everything safely with made-up data."`

#### 5. `src/components/HeaderNav.tsx` — Line 95 & `src/components/HomeHub.tsx` — Line 150 (Brand Tagline & Hero Pill)
- **Current phrasing:**  
  - `HeaderNav.tsx` L95: `"Practical AI Portal · Zero Login"`  
  - `HomeHub.tsx` L150: `"At Work or Home · Zero-Login Practical AI Portal"`
- **Why it reads like AI copy:**  
  *"Practical AI Portal"* sounds like an IT intranet menu, and the exact same phrase repeats verbatim in the header and immediately below it in the hero eyebrow.
- **Copywriter Rewrite:**  
  - `HeaderNav.tsx` L95: `"Plain-English Playbook · No Login"`  
  - `HomeHub.tsx` L150: `"Free Playbook · Work or Home · No Account Needed"`

#### 6. `src/components/LearningHubClient.tsx` — Lines 319–325 (Learning Hub Hero Lead)
- **Current phrasing:**  
  > `"Filter by your workplace role to open a 6-step starter playlist, compare current AI certifications, explore municipal and team-leadership playbooks, or search all {data.resources.length} verified walkthrough videos and guides."`
- **Why it reads like AI copy:**  
  Pure UI narration—it reads the tabs out loud in one breathless 33-word sentence instead of telling the reader why this collection is different from a random Google search.
- **Copywriter Rewrite:**  
  > `"Vetted courses, certifications, books, and public-sector playbooks, with no sponsored bootcamps. Pick your role below for a 6-step starting list, or search all {data.resources.length} walkthroughs."`

#### 7. `src/components/LearningPlansSection.tsx` — Lines 107–117 (Chained Learning Plans Header & Intro)
- **Current phrasing:**  
  > Kicker: `"Chained Career & Role Learning Plans"`  
  > Heading: `"How to string courses together for {plans.length} emerging AI roles"`  
  > Intro: `"Not sure what order to take courses in? Pick an emerging workplace role below to see a 4-stage progression from fundamentals to real-world portfolio proof, with both a zero-budget path and an employer-funded upgrade."`
- **Why it reads like AI copy:**  
  *"Chained Career & Role Learning Plans"* sounds like a technical spec; *"string courses together"* is clunky; *"Not sure what order..."* repeats the rhetorical-question opener; *"4-stage progression from fundamentals to real-world portfolio proof"* is corporate HR phrasing.
- **Copywriter Rewrite:**  
  > Kicker: `"Step-by-Step Study Paths"`  
  > Heading: `"4-stage learning plans for {plans.length} workplace roles"`  
  > Intro: `"Pick the role closest to your job to see which courses to take first, what sample work to build along the way, and how to do it free or with training budget."`

---

### Tier 2: Medium Impact (Learning Hub Copy, Core Course & Playbook Stages)

#### 8. `src/components/LearningHubClient.tsx` — Lines 1029–1033 & 1171–1177 (Tab 2 & Tab 3 Section Copy)
- **Current phrasing:**  
  - L1029 / L1032: `"High-Signal Media"` / `"Practitioner shows & engineering notes"`  
  - L1171–1177: `"Looking for municipal policies, procurement templates, or CIO benchmarks? Explore our dedicated Municipal & Public-Sector Enablement pillar."`
- **Why it reads like AI copy:**  
  *"High-Signal Media"* is tech-Twitter jargon that clashes with the plain-English voice. *"dedicated Municipal & Public-Sector Enablement pillar"* reads like a consulting slide deck.
- **Copywriter Rewrite:**  
  - L1029 / L1032: `"Worth Following"` / `"Shows, blogs, and deep dives"`  
  - L1171–1177: `"Need city or county AI policies, procurement templates, or CIO benchmarks? Jump to our Public-Sector Playbooks."`

#### 9. `data/learning-hub.json` — Lines 37, 98, 159, 220 (`rolePlaylists` Subtitles)
- **Current phrasing:**  
  - L37: `"Six calm, zero-code steps moving from safe prompting to reusable checklists."`  
  - L98: `"Six practical steps to model AI openly, scope real problems, and redesign team bottlenecks."`  
  - L159: `"Six governance and strategy steps to sponsor real value while preventing Shadow AI."`  
  - L220: `"Six structured steps covering Python foundations, open-source agents, MCP, security, and evals."`
- **Why it reads like AI copy:**  
  All four start with `"Six [filler adjective] steps..."` (the UI already says *6-Step Sequenced Onboarding* right above it!). L37 hits the pet word *"calm"*, and L159's *"sponsor real value"* is empty corporate phrasing.
- **Copywriter Rewrite:**  
  - L37: `"Start with safe daily habits and finish with reusable checklists. No coding."`  
  - L98: `"Model AI openly, fix real team bottlenecks, and skip vanity usage quotas."`  
  - L159: `"Set clear usage lanes, vet vendor tools, and stop Shadow AI before it spreads."`  
  - L220: `"Go from Python basics to open-source agents, MCP connectors, security checks, and evals."`

#### 10. `data/learning-hub.json` — Lines 294 & 369 (`everyday-practitioner` Stage Goals)
- **Current phrasing:**  
  - L294: `"Lock down data safety rules and a calm verification mindset first so every later workflow stays accurate and policy-compliant."`  
  - L369: `"Build tool-neutral prompting skills that hold up even as individual workplace AI products evolve."`
- **Why it reads like AI copy:**  
  *"calm verification mindset"* is classic padded phrasing; *"as individual workplace AI products evolve"* is a lightly disguised *"ever-evolving AI landscape"* cliché.
- **Copywriter Rewrite:**  
  - L294: `"Get data safety and fact-checking habits down first so every workflow you build later is safe to share."`  
  - L369: `"Learn prompting habits that work across any AI tool, even when menus and features change."`

#### 11. `data/learning-hub.json` — Lines 398 & 1600 (Recycled Aphorism + Over-Formal Business-Case Copy)
- **Current phrasing:**  
  - L398: `"Spot broken handoffs and waiting time first, because automating a messy workflow only produces errors faster."`  
  - L1600: `"Automating a broken process only creates mess faster. Build foundational skills in Lean process mapping, product requirements, empirical statistics, and practical Python so you can design justifiable AI business cases and prove results scientifically."`
- **Why it reads like AI copy:**  
  The exact same canned aphorism (*automating a broken/messy process only makes mess/errors faster*) appears twice on Tab 1. On L1600, *"empirical statistics"*, *"justifiable AI business cases"*, and *"prove results scientifically"* sound overly academic for everyday analysts.
- **Copywriter Rewrite:**  
  - L398: `"Fix slow handoffs and wait times before adding AI to them."`  
  - L1600: `"Before adding AI to a workflow, make sure the workflow actually works. These courses cover Lean process mapping, writing clear requirements, basic statistics, and practical Python so you can measure real time and cost savings."`

#### 12. `data/learning-hub.json` — Lines 655–656 & 663 (`team-ai-lead` Stage 3)
- **Current phrasing:**  
  - L655–656: `"Stage 3: Scale Safe Adoption"` / `"Connect local team wins to an organized rollout plan so enablement spreads across departments cleanly."`  
  - L663: `"Delivers concise, zero-cost change-management guidance for turning early pilot wins into durable department operating routines."`
- **Why it reads like AI copy:**  
  Peak corporate-change-management bingo in two lines: *Scale Safe Adoption*, *enablement spreads... cleanly*, *concise, zero-cost change-management guidance*, *durable department operating routines*.
- **Copywriter Rewrite:**  
  - L655–656: `"Stage 3: Roll Out Beyond One Team"` / `"Turn one team's early win into a rollout plan other departments can copy."`  
  - L663: `"Short, free guide on turning a small pilot into everyday team habits."`

#### 13. `data/learning-hub.json` — Lines 1312 & 1484 (`strategy-governance` Track Summary & InnovateUS Card)
- **Current phrasing:**  
  - L1312: `"Direct university executive courses, authoritative governance frameworks, public-sector training, security references, and credentials for managing AI risk, procurement, and responsible adoption."`  
  - L1484: `"City, county, and state staff and leaders navigating procurement, public trust, and practical public-service AI adoption."`
- **Why it reads like AI copy:**  
  L1312 is a 24-word verbless stack of eight abstract nouns. L1484 uses the textbook AI verb **"navigating"** paired with a padded triplet.
- **Copywriter Rewrite:**  
  - L1312: `"University programs, public standards, and security guides for setting AI rules, vetting vendors, and managing risk."`  
  - L1484: `"City, county, and state teams writing AI procurement rules and building public-service pilots people can trust."`

#### 14. `data/learning-hub.json` — Lines 2535 & 2539 (`fieldNotes` Cards)
- **Current phrasing:**  
  - L2535: `"The highest-value AI wins in most organizations are not flashy moonshots. They are recurring weekly packets, policy lookups, data cleanups, and status rollups where you already know what good looks like."`  
  - L2539: `"Teams move fastest when supervisors openly share real time-savers and real AI mistakes, set plain-English Green/Yellow/Red rules, and measure hours saved rather than prompt counts."`
- **Why it reads like AI copy:**  
  L2535 is textbook LLM negative-parallelism (*"are not flashy moonshots. They are..."*). L2539 repeats the exact *"hours saved rather than prompt counts"* and *"openly share real time-savers and real AI mistakes"* phrasing already used five times higher up on Tab 1 (L105, L150, L597, L601, L613).
- **Copywriter Rewrite:**  
  - L2535: `"Skip moonshots. The biggest payoffs come from weekly packets, policy lookups, spreadsheet cleanups, and status updates where you already know what good work looks like."`  
  - L2539: `"When managers show how they actually use AI—including where it gets things wrong—adoption climbs faster than any top-down mandate."`

#### 15. `data/learning-hub.json` — Line 2546 (`studyPlanCoachPrompt`)
- **Current phrasing:**  
  - `"...and ground business cases in process baselines and empirical data."`  
  - `"4. Which workplace ecosystem does my organization use (Microsoft 365/GCC, Google Workspace, AWS, Claude/OpenAI, or mixed)?"`  
  - `"- A calm week-by-week 90-day schedule"`
- **Why it reads like AI copy:**  
  Three classic AI giveaways inside one prompt: **"workplace ecosystem"** (everyday staff say *tools* or *software*), **"empirical data"** (say *real before-and-after numbers*), and **"calm"** yet again.
- **Copywriter Rewrite:**  
  - `"...and back up business cases with real before-and-after numbers."`  
  - `"4. What tools does my workplace already use (Microsoft 365/GCC, Google Workspace, AWS, Claude/ChatGPT, or a mix)?"`  
  - `"- A realistic week-by-week 90-day schedule"`

#### 16. `data/course-outline.ts` — Lines 54–55, 172–173, 237–238 (Course Part Summaries)
- **Current phrasing:**  
  - L54–55: `"Check your setup and data safety, learn Chat vs. Workflow vs. Agent, walk through the 6-Stage Playbook, organize a Project Folder, and ground AI in official policies."`  
  - L172–173: `"Learn Reusable Checklists, Connectors, and the Trust Ladder first. Then steer a multi-step workflow, save a portable checklist, and polish with the 4-Role AI Council."`  
  - L237–238: `"Prototype interactive tools inside Gemini, Claude, or ChatGPT, learn version control and workplace IT guardrails, test optional hosted builders, and know when simple automation wins."`
- **Why it reads like AI copy:**  
  Each summary is a breathless 4-to-5-clause recap of every screen inside the part, using stiff internal phrases (*"portable checklist"*, *"workplace IT guardrails"*).
- **Copywriter Rewrite:**  
  - L54–55: `"Set up your tools safely, organize your first Project Folder, and keep AI locked to official documents instead of guessing."`  
  - L172–173: `"Turn one-off prompts into repeatable checklists, decide when live app access is worth the risk, and pressure-test drafts with a 4-role review panel."`  
  - L237–238: `"Turn a spreadsheet or form into a clickable browser prototype, learn how Git save points and IT rules work, and spot when a simple automation beats a custom app."`

#### 17. `data/course-outline.ts` — Lines 195, 284, 341 (Screen Titles)
- **Current phrasing:**  
  - L195: `"Set the Scene, Brainstorm & Plan-Before-Build"`  
  - L284: `"Have the Scoping Conversation (1-Page App Plan)"`  
  - L341: `"Publish a Personal Practice Link & Workplace IT Hosting"`
- **Why it reads like AI copy:**  
  L195 mashes three steps plus a hyphenated slogan into one title. L284's *"Have the Scoping Conversation"* sounds like a consultancy workshop. L341 collides two unrelated noun phrases with an ampersand.
- **Copywriter Rewrite:**  
  - L195: `"Plan a Multi-Step Project Before Building"`  
  - L284: `"Scope Your App on One Page"`  
  - L341: `"Publish a Practice Link (and Know What IT Needs)"`

---

### Tier 3: Cadence, Tone & Microcopy Polish (Portal Content & Recipes)

#### 18. `data/portal-content.ts` — Lines 153 & 171 (`ACCESS_TIERS.recommendedStart`)
- **Current phrasing:**  
  - L153: `"Having a paid plan gives you nicer workspaces, not a shortcut past the foundations. Review Data Safety below, then click Next."`  
  - L171: `"Start at Part 1 just like everyone else so your Project Folder, grounding, and review habits are solid before delegating multi-step work."`
- **Why it reads like AI copy:**  
  L153 uses a lecturing *"not a shortcut"* negative parallelism. L171's *"just like everyone else"* sounds slightly scolding—like telling a paid user not to cut in line.
- **Copywriter Rewrite:**  
  - L153: `"A paid plan gives you handy workspaces, and it works best on top of the Part 1 habits. Check Data Safety below, then click Next."`  
  - L171: `"Start with Part 1 so your Project Folder, source-grounding, and review habits are in place before you hand AI multi-step work."`

#### 19. `data/portal-content.ts` — Lines 261 & 314 (`PLAYBOOK_STAGES` Summaries)
- **Current phrasing:**  
  - L261: `"List the exact files and numbers you need, then choose whether to export a clean snapshot into your folder or turn on a live Connector (App Keycard: a live link into another app, covered in Part 3)."`  
  - L314: `"Generate the deliverable (in Chat, or in Cowork or an Agent, which Part 3 covers), run one final critique and fact-check pass, and package repeatable steps into a reusable SKILL.md checklist (Screen 3.4 shows how)."`
- **Why it reads like AI copy:**  
  Nested cross-reference parentheticals choke the sentence flow, and *"Generate the deliverable"* is stiff office-robot phrasing.
- **Copywriter Rewrite:**  
  - L261: `"List the files and numbers you need. For most projects, export a clean copy into your folder instead of turning on a live App Keycard (Connector)."`  
  - L314: `"Create your draft, run a final fact-check and critique pass, and save repeatable steps as a SKILL.md checklist for next time."`

#### 20. `data/portal-content.ts` — Line 446 (`BUZZWORDS` — Agent Fleet)
- **Current phrasing:**  
  > `"Directing multiple orchestrators or agent teams running side by side on separate long-horizon assignments, with finished work landing in one place for your review."`
- **Why it reads like AI copy:**  
  *"long-horizon assignments"* is AI-lab research terminology leaking into the plain-English glossary.
- **Copywriter Rewrite:**  
  > `"Running several agent teams at once on separate multi-step projects, with finished drafts landing in one inbox for your review."`

#### 21. `data/recipes.json` — Lines 226, 485, 743, 994, 1262, 1758 (`annotatedPrompt.intro` Across All 6 Sampled Recipes)
- **Current phrasing:**  
  - L226: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how Level 3 teaches you to scope, spec, prototype, and safety-check a small internal app like a pro."`  
  - L485: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how Level 2 adds data methodology and live Excel tool rules on top of Level 1 habits."`  
  - L743: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how Level 2 locks AI strictly to your official policy so zero invented steps sneak into staff training."`  
  - L994: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how to reuse the exact same technique before opening Canva, Microsoft Designer, or PowerPoint."`  
  - L1262: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how Level 3 turns raw survey data into both an executive deck outline and a privacy-safe interactive webpage."`  
  - L1758: `"Click any highlighted phrase or numbered dot below to see WHY it is written that way and how Level 2 structures an honest, finance-ready business case that survives tough leadership questions."`
- **Why it reads like AI copy:**  
  Identical copy-pasted opener across all six recipes, shouting `WHY` in all-caps, unnecessary curriculum meta-talk (*"how Level 2 adds data methodology..."*), and *"like a pro"* on L226.
- **Copywriter Rewrite:**  
  Keep one short UI helper line in the component (*"Click any highlight to see why it works"*) and tighten each `intro` to a single specific payoff:
  - L226: `"See how five short rules turn a vague 'build me an app' request into a safe 3-screen prototype."`  
  - L485: `"See how this prompt catches spreadsheet traps first and asks for Excel formulas you can check by hand."`  
  - L743: `"See how these instructions lock AI to your policy PDF so no invented steps reach new hires."`  
  - L994: `"See how settling the facts and headline in chat keeps your flyer clean before you open Canva or Designer."`  
  - L1262: `"See how one prompt audits survey privacy rules first, then builds both a 5-slide outline and a clickable webpage."`  
  - L1758: `"See how this prompt separates hard invoices from rough estimates so your pitch holds up in Finance review."`

#### 22. `data/recipes.json` — Lines 339, 858, 1110, 1616, 1681 & 1410/1556 & 141/873/944 (Recipe Cadence Tics)
- **Current phrasing:**  
  - Repeated `"Spend two minutes..."` in 5 of 6 recipes (L339, L858, L1110, L1616, L1681).  
  - Duplicate negative parallelism inside one recipe: L1410 `"Treat AI as your modeling partner, not your calculator."` and L1556 `"Chat AI is a modeling partner, not a calculator."`  
  - Emphatic `"zero"` tic: L141 `"with zero setup friction"`, L873 `"with zero guesswork"`, L944 `"leaves zero confusion"`.
- **Why it reads like AI copy:**  
  Repeating *"Spend two minutes..."* on almost every recipe's Step 1 reveals the generation template; repeating the exact *"modeling partner, not a calculator"* quip twice on the same screen feels stitched together; *"zero setup friction"* is classic startup/LLM copy.
- **Copywriter Rewrite:**  
  - Vary the Step 1 pacing cues: e.g., L339 `"Check your export first"`, L858 `"Jot down five quick facts first"`, L1110 `"Inspect the raw file before opening AI"`, L1616 `"Sort verified invoices from rough estimates before prompting"`, L1681 `"Before walking into leadership review, let the AI Council..."`.  
  - Keep L1410 as-is and rewrite L1556: `"Let AI write the Excel formulas so your spreadsheet does the math, not the chat box."`  
  - Replace the `"zero"` padding: L141 `"without installing anything"`, L873 `"with no guesswork"`, L944 `"so everyone knows when and where to show up"`.

---

## File-by-File Editorial Scorecard & Keep-As-Is Notes

| File | Verdict | Fixes | What Already Works Well (Don't Break) |
| :--- | :--- | :--- | :--- |
| `src/components/HomeHub.tsx` | **Needs Pass** — 4 identical question-led cards + dense hero blurb | #1, #2, #3, #4, #5 | The 6-step bottom rhythm cards (`Set the scene` → `Repeat`) are crisp, short, and concrete. |
| `src/components/HeaderNav.tsx` | **Clean** — 1 minor tagline tweak | #5 | The 6 primary nav labels (`Core Course`, `Practical Toolkit`, `Build & Automate`, `Lead & Govern`, `Learning Hub`) are clear and scannable. |
| `src/components/LearningHubClient.tsx` | **Moderate Pass** — UI-menu hero + 2 jargon headers | #6, #8 | Cost badges, role filters, and search placeholder are clear and unpretentious. |
| `src/components/LearningPlansSection.tsx` | **Moderate Pass** — Clunky section header & intro | #7 | Card layout, stage numbering, and the `$0 / Zero-Budget` vs. `If Employer-Funded` vs. `Portfolio Proof` framing are genuinely useful. |
| `data/learning-hub.json` | **Needs Pass** — Heaviest concentration of pet words (*calm*, *durable*, *cleanly*, *ecosystem*) and repeated talking points | #9, #10, #11, #12, #13, #14, #15 | `portfolioVsCert` (L5) and `vettingNote` (L9) read like an honest, knowledgeable human advisor—keep them almost untouched. |
| `data/course-outline.ts` | **Light Pass** — Breathless part summaries & 3 clunky screen titles | #16, #17 | Short labels (`1.4 Project Folder`, `2.5 5-Second Flyer`, `10. Where Data Lives`) are punchy and plain English. |
| `data/portal-content.ts` | **Light Pass** — 2 mildly scolding tier notes + parenthetical clutter | #18, #19, #20 | `TOOL_RENAMES`, `SAFETY_ZONES`, `TRUST_LADDER`, and 95% of `BUZZWORDS` are exemplary plain-English technical writing. |
| `data/recipes.json` (categories + first 6) | **Moderate Pass** — Identical `annotatedPrompt.intro` boilerplate + `"Spend two minutes"` / `"zero"` tics | #21, #22 | Category summaries (L2–39) are crisp and well-balanced. The `troubleshooting` sections and concrete Cedar Hollow scenarios are genuinely practical and grounded. |
