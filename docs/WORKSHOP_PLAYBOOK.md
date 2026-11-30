# Use Case Catalog & Workshop Authoring Playbook

This document defines the standard format, data-handling rules, authoring process, copy-paste templates, and full backlog for expanding **Work Recipes** (`/projects`) into a filterable **Use Case Catalog** for everyday office use.

Our goal is simple: every workshop drops into the exact same templated data structure, renders cleanly in the catalog with zero custom page code, teaches one concrete data-handling or verification habit, and passes automated checks before shipping.

---

## 1. Extensible Catalog Categories (Data-Driven)

Categories live in data (not hardcoded in React components or fixed TypeScript unions), so we can add new categories anytime as the catalog grows across Wave 1, Wave 2, and beyond without rewriting UI code.

### Active Categories (Wave 0 + Wave 1 + Wave 2)
| Category ID | Display Label | What Lives Here |
| --- | --- | --- |
| `data-budgets` | Budgets & Spreadsheets | Scorecards, dashboards, budget planning, sheet reconciliation, anomaly checks |
| `surveys-pitches` | Surveys & Executive Pitches | Survey analysis, interactive result webpages, open-ended feedback, business cases, vendor comparisons |
| `projects-ops` | Projects & Operations | Lightweight PMO trackers, process mapping, charters & RACI, internal mini-apps |
| `training-hubs` | Training & Mini-Sites | SOP job aids, quizzes, new-hire onboarding hubs, "which form?" decision helpers |
| `meetings-comms` | Meetings & Team Updates | Action and decision logs, monthly team newsletters, and verified office spotlights |
| `office-events` | Office & Events | Event flyers, potluck sign-up pages, interactive holiday invites, team socials |

### Future Categories We Can Add Easily Later
When a cluster of 2 to 3 workshops forms around a new theme, add one entry to the categories list in data and it automatically appears in the filter bar and validator:
- `writing-comms` (**Writing & Executive Comms**): Policy summaries, difficult emails, board memos, talking points
- `vendors-procurement` (**Vendors & Procurement**): RFP scoring matrices, quote comparisons, contract checklists
- `people-hiring` (**HR & Team Onboarding**): Interview rubrics, role descriptions, 30-60-90 day plans
- `service-intake` (**Customer & Front-Desk Service**): FAQ helpers, intake triage, response templates

### Catalog Scaling Rules
- **Show only populated categories:** The filter bar on `/projects` automatically renders `All` plus any category that has at least 1 published workshop.
- **Add instant search at 10+ workshops:** Once Wave 1 brings the catalog to 10 workshops, include a clean search box alongside the category pills (filtering by title, tagline, deliverables, and data habit) so learners can find anything fast even when the catalog reaches 25 to 40+ scenarios.

---

## 2. The 6 Data-Handling & Verification Rules

People should never dump a raw spreadsheet or survey straight into AI and trust whatever chart comes back. Every data-heavy workshop explicitly teaches and tests one or more of these six habits:

1. **Keep raw data untouched.** Save exports in a read-only `Raw` tab (or `01_Sources/`) and work on a clean copy.
2. **Scrub names, emails, and IDs first.** Replace real people and internal IDs with made-up placeholders before using any personal or external tool.
3. **Protect small groups in surveys (`n < 5`) and prevent back-calculation.** Never break out survey scores or quotes for any subgroup with fewer than 5 responses, always report sample size and response rate (for example, `n = 33 unique`), and if only one subgroup has `n < 5`, combine it with a related larger group so readers cannot subtract the other groups from the overall total to recover its score.
4. **Check counts and traps before charting.** Audit row counts, duplicate rows, blank cells, mixed date formats, and numbers stored as text before asking AI for totals or trends.
5. **Verify calculations by hand.** Use inspectable Excel formulas (`SUMIFS`, `COUNTIFS`, `MEDIAN`, `AVERAGE`) and verify at least one grand total or spot-check 10 coded survey comments against the raw file.
6. **Separate facts from assumptions.** Put fixed actuals (prior spend, signed quotes) in one block and editable assumptions (growth %, headcount, time saved) in another so leadership can see what is real vs. estimated.

---

## 3. Standard Workshop Format (How Every Scenario Displays)

Every workshop follows the exact same two-level UI pattern already proven on `/projects`:

### Level A: Catalog Card (Scannable Browse View)
- **Category badge** (one of the 6 active categories above)
- **Safety badge** (`Green: Safe Anywhere` or `Yellow: Approved Work Tool`)
- **Action-oriented title** phrased around what the user wants to make (for example, *"Turn Survey Data Into a Deck + Interactive Webpage"*)
- **1-line tagline** describing the concrete outcome
- **Deliverables strip** (1 to 3 short pills, such as `Slide Deck`, `Interactive HTML Page`, `Excel Table`)
- **Data Habit pill** (1 short phrase naming the best practice taught, such as `Small-group privacy check (n < 5)`)
- **Time estimate** (for example, `30–45 min`)
- **Primary CTA:** `Start 4-step workshop` (opens the focused page-by-page walkthrough) plus compact secondary links to **Copy Prompt** and **Download SKILL.md** (keep the 3-step summary, practice files, examples, troubleshooting, and optional videos inside the 4-step walkthrough so catalog cards stay fast to scan).

### Level B: Focused 4-Step Page-by-Page Walkthrough
Every workshop uses the exact same 4-step rhythm (matching our course habit: *Set the scene, Brainstorm, Plan, Build, Polish, Repeat*):

1. **Step 1: Prep & Data Check**
   - What to gather, scrub, or inspect before opening AI.
   - Includes the downloadable made-up practice file (with intentional realistic snags planted, plus an answer key when math or theme counts are involved).
2. **Step 2: Scope & Plan**
   - One-click **Copy Prompt** for the paired `SKILL.md` checklist.
   - Tells AI who the audience is, what decisions the output supports, and what to leave out of version 1.
3. **Step 3: Build & Verify**
   - Shows the **Worked Example** (`public/examples/<id>.md`) and **Platform Help** (Copilot, ChatGPT, Claude, Gemini).
   - Includes a concrete manual verification check (hand-checking a total, testing a reload, spot-checking citations or quotes).
4. **Step 4: Polish & Share Safely**
   - Runs a quick review pass (Strategy Critic, Design & Story Critic, or AI Council, with companion-skill buttons rendered right on Step 4) and checks data safety + where the real version should live (Excel, SharePoint/Microsoft Lists, PowerPoint, or approved hosting).
   - Displays **When it goes wrong** (3 to 4 realistic troubleshooting fixes), an optional 1–2 question data-habit self-check, and **Related tool tutorials (optional)** (0 to 2 genuinely matched direct videos at the bottom).

Every single micro-step inside Steps 1 to 4 MUST include both:
- `action`: the concrete step to take
- `why`: one plain-English sentence explaining why that step matters before the learner does it

---

## 4. Unified Data Schema (Templated Drop-In Contract)

To make new workshops load cleanly without editing React code, we will evolve `RecipeItem` (and move each workshop into a clean, self-contained file or unified manifest) with these exact fields:

```ts
export interface WorkshopCategory {
  id: string;                        // lowercase hyphenated slug, e.g. "data-budgets"
  label: string;                     // Display label on filter pills & cards
  summary: string;                   // 1-line description of what lives in this category
  order: number;                     // Display order in the filter bar
}

export interface WorkshopPackage {
  // 1. Catalog Card Metadata
  id: string;                        // lowercase hyphenated slug, e.g. "survey-explainer"
  wave: number;                      // 0 = starter 4, 1 = Wave 1, 2 = Wave 2, etc.
  level: 1 | 2 | 3;                  // Skill Ladder complexity level (1 = Core Habits, 2 = Methods & Tools, 3 = Systems & Skills)
  category: string;                  // Must match an id in data/workshop-categories (validated automatically)
  icon: string;                      // Lucide icon key mapped once in UI (with safe fallback)
  title: string;                     // Plain-English outcome title
  tagline: string;                   // 1-sentence value statement
  deliverables: string[];            // 1-3 short output badges
  dataHabitBadge: string;            // 1 short phrase, e.g. "Separate facts vs. assumptions"
  safetyLevel: "green" | "yellow";
  timeEstimate: string;              // e.g. "35–50 min"
  bestFor: string;                   // Concrete everyday triggers

  // 2. Story, Lego Blocks & Interactive Prompt X-Ray (all required)
  story: {
    scenario: string;                // Relatable office setup (Cedar Hollow or general office)
    whyThisBeatsPlainChat: string;   // Concrete failure mode of one-shot prompting
    whyPolishMatters: string;        // How a review pass strengthens the output
  };
  legoBlocks: LegoBlockMeta;         // Level label, buildsOn (with prior level tags), and newBlocks
  annotatedPrompt: AnnotatedPrompt;  // Step 2 Interactive Prompt X-Ray (4-5 verbatim non-overlapping techniques + whySkillGoesFurther)
  scaleUp: ScaleUpPath;              // Step 4 Level Up & Own It (adaptPromptSwaps, authorYourOwnSkill, connectToolsNext)

  // 3. Linked Assets (all checked by scripts/validate-content.mjs)
  matchingSkillSlug: string;         // public/skills/<slug>/SKILL.md
  companionSkillSlugs: string[];     // e.g. ["strategy-critic", "design-story-critic"]
  practiceFileIds: string[];         // Step 1 practice files (data/practice-files.json)
  answerKeyFileIds?: string[];       // Step 3 answer keys (data/practice-files.json)
  exampleId: string;                 // public/examples/<exampleId>.md
  featuredResourceIds: string[];     // 0-2 verified, genuinely matched direct videos/guides in data/resources.json
  capabilities: CapabilityId[];      // Drives "On your platform" help automatically (validated against platform-map.json)
  platformNotes?: Partial<Record<PlatformId, string>>; // Optional per-platform caveat notes
  relatedCoursePart?: { label: string; href: string }; // Optional Step 4 link to a deeper Course part
  selfCheck?: SelfCheckQuestion[];   // Optional 1-2 quick data-habit checks on Step 4

  // 4. Quick-Start Summaries + Full 4-Step Walkthrough
  startInBaseChat: string[];         // 3 quick bullets for free/basic chat
  upgradeToCowork: string[];         // 3 quick bullets for Cowork/agent tools
  walkthroughSteps: {
    stepNumber: 1 | 2 | 3 | 4;
    title: string;
    whatThisMeans: string;
    howToDoIt: { action: string; why: string }[];
    whatYouShouldSee: string;
    showPracticeFiles?: boolean;
    showSkillPrompt?: boolean;
    showWorkedExample?: boolean;
    showCompanionSkills?: boolean;
    showSafetyAndFixes?: boolean;
    quickTip?: string;
  }[];

  // 5. Safety & Troubleshooting
  safetyCheck: string;
  troubleshooting: {
    problem: string;
    likelyCause: string;
    fix: string;
  }[];
}
```

### Required 5-Asset Bundle per New Workshop
Every new workshop adds or links exactly five verifiable pieces:
1. **Workshop manifest entry** (conforming to `WorkshopPackage` above)
2. **Paired `SKILL.md` file** at `public/skills/<slug>/SKILL.md` (follows `agentskills.io` spec: lowercase hyphenated `name` matching folder, description starting with `"Use this skill..."`, body under 500 lines)
3. **Practice file(s)** under `public/practice/<file>` + registered in `data/practice-files.json` (100% fictional Green data, ideally with 2 to 4 realistic planted data snags + optional answer key)
4. **Worked example** at `public/examples/<exampleId>.md` (YAML frontmatter `title`, `intro`, `skill`, showing what a strong finished output actually looks like)
5. **0 to 2 verified supporting resources** in `data/resources.json` (optional; only attach direct videos or official guides that truly match the workshop steps, never pad with off-topic or paid-only clips)

---

## 5. Repeatable 6-Step Authoring Process

Follow these six steps for every workshop so quality stays consistent from Wave 1 through Wave 2:

1. **Define the Office Job & Data Trap First.** Write down the exact trigger ("When someone needs to..."), the tangible deliverable, and the 2 to 3 realistic mistakes people make when they paste raw files straight into AI.
2. **Build the Practice File Before Writing Steps.** Create a realistic, 100% fictional dataset or notes file (`CSV`, `TXT`, or `PDF`) with intentional data traps (such as a small subgroup `n = 3`, a missing cost row, a duplicate entry, or an ambiguous free-text field). Add an answer key if there are numbers to verify.
3. **Draft the `SKILL.md` Checklist.** Write the reusable prompt/checklist under `public/skills/<slug>/SKILL.md` so it enforces the exact data-handling rules, asks clarifying questions when needed, and formats the deliverable cleanly in any free chat tool.
4. **Run the Skill on the Practice File to Create the Worked Example.** Produce a clean, verified finished example at `public/examples/<id>.md` so learners can compare their output side by side.
5. **Fill In the 4-Step Workshop Template & Voice Check.** Complete all `WorkshopPackage` fields with `action` + `why` on every micro-step, 3 to 4 realistic troubleshooting items, and 1 to 2 verified supporting videos/guides. Run the Voice & Quality Checklist below.
6. **Validate & Test Before Shipping.** Run `npm run validate`, `npx tsc --noEmit`, and `npm run build`. Confirm the card filters cleanly on `/projects`, all downloads work, and Copy Prompt pastes cleanly.

### Voice & Quality Checklist (Run on Every Workshop)
- **Everyday office voice:** Written for general office staff, not developers and not exclusively municipal staff (Cedar Hollow Parks & Recreation stays a relatable fictional practice example).
- **No em dashes (`—`)** in user-facing prose; use periods, commas, colons, or parentheses.
- **No AI slop words** (*delve, unlock, supercharge, empower, seamless, robust, streamline, leverage, effortless, calmly, quietly, firmly, ground truth, polite flattery, crystal clear*).
- **Free-tier first:** Every step must work in a free chat account (Copilot Chat, ChatGPT, Claude, or Gemini) with paid features clearly marked optional.
- **Human verification built in:** At least one explicit manual check (formula, row count, citation, quote spot-check, calendar date, or link test).

---

## 6. Copy-Paste Starter Templates

### A. `public/skills/<slug>/SKILL.md` Skeleton
```markdown
---
name: your-skill-slug
description: Use this skill when [everyday office trigger]. [What it produces, which data-handling checks it enforces, and what guardrails it follows.]
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  plain_title: Plain-English Skill Name
---

# Plain-English Skill Name

## Objective
[1 to 2 direct sentences describing the deliverable and the accuracy/data-handling bar.]

## Data & Accuracy Rules
1. **[Rule 1]:** [For example, never invent numbers or fill missing cells with $0; mark gaps as [TBD].]
2. **[Rule 2]:** [For example, show formulas or source citations for every figure.]
3. **[Rule 3]:** [For example, flag small groups (n < 5) or data traps before summarizing.]

## Step 1: Audit the Input First
Before drafting the final output, inspect the pasted notes or sample rows and report:
- Missing fields, duplicates, or formatting traps found
- Up to 3 short clarifying questions if audience or goals are unclear

## Step 2: Produce the Deliverable
[Clear numbered structure of the exact sections, tables, or formulas to generate.]

## Step 3: Manual Verification Checklist
End with 3 quick checks the user should verify by hand before sharing.
```

### B. `public/examples/<exampleId>.md` Skeleton
```markdown
---
title: Worked Example: [Workshop Title]
intro: Built by running [skill-slug] on [practice file name] and verifying [specific check].
skill: your-skill-slug
---

# [Deliverable Title]

[Clean, realistic finished output that matches every rule in the paired SKILL.md, including sample formulas, citations, caveats, and verification checks.]
```

---

## 7. Recorded Use Case Catalog Backlog

### Already Built (Starter 4 / Wave 0)
| ID | Category | Workshop Title | Core Data / Verification Habit | Paired Skill |
| --- | --- | --- | --- | --- |
| `mini-app` | `projects-ops` | Small Internal App | Scrubbed 5–10 row sample + browser reload & privacy check | `mini-app-spec` |
| `dashboard` | `data-budgets` | Working Dashboard (Quarterly Scorecard) | Raw vs. Clean tab, 5 CSV traps, hand-verified `=SUM()` | `dashboard-kpi-builder` |
| `training` | `training-hubs` | Training Material (Job Aid & Quiz) | Source-locked PDF citations + `[Needs Clarification]` flags | `training-sop-packager` |
| `event-flyer` | `office-events` | Event Flyer & Promo Kit | Real calendar date check, phone QR scan, contrast & alt text | `event-flyer-brief` |

---

### Wave 1 (Built & Adversarially Reviewed)
Built first and audited by our 3-panel adversarial review (E-Learning Coach, Data Science & Fact-Check Skeptic, Everyday Office UX & Voice Critic) before Wave 2:

| # | ID | Category | Workshop Title | Deliverable(s) | Core Data-Handling Habit | Practice File | Paired Skill |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `survey-explainer` | `surveys-pitches` | **Turn Survey Data Into a Presentation + Interactive Webpage** | Leadership slide outline + clickable single-file HTML results explainer | Small-group privacy (`n < 5`) + secondary-suppression roll-up, median vs. mean check, 10-row spot-check of open-ended themes | `staff-commute-survey.csv` (34 rows: 1 duplicate -> 33 unique, Facilities `n=3`, 240-min outlier, 2 blanks) + answer key | `survey-story-builder` |
| 2 | `budget-planner` | `data-budgets` | **Department Budget & Trade-Off Scenarios** | Baseline vs. 3 scenarios (Lean / Current / Growth) Excel model + 1-page budget memo | Strict split between **Fixed Actuals** and **Editable Assumptions** + inspectable `SUMIFS` / `COUNTIF` variance formulas | `annual-operating-budget.csv` (16 line items across 4 categories with a one-time FY26 expense, `TBD` renewal, and `"4,200 USD"` text trap) + answer key | `budget-scenario-planner` |
| 3 | `executive-business-case` | `surveys-pitches` | **Executive Business Case (Pitch an Investment)** | 2-page executive memo + 3-year/5-year cost table + 6-slide pitch outline | Showing denominators & timeframes, separating verified invoices from estimates, flagging missing quote fees as `[Not Stated]` | `equipment-replacement-notes.txt` (messy rough notes, 11 repair invoices, downtime estimates, and 2 incomplete quotes) | `business-case-builder` |
| 4 | `lightweight-pmo` | `projects-ops` | **Lightweight PMO & Project Status Tracker** | Structured 8-column tracker schema (Excel / Microsoft Lists) + weekly 5-minute rollup | Controlled dropdown values (`On Track`, `At Risk`, `Blocked`), single owner, pinned reference date, stale-row flags (`> 14` days) | `team-projects-log.csv` (14 weekday-dated projects with 4 messy status strings, 1 blank, 2 missing owners, 4 stale rows, and 1 past-due milestone) | `pmo-tracker-builder` |
| 5 | `process-improvement` | `projects-ops` | **Map & Improve a Clunky Operations Process** | Current vs. future workflow diagram, bottleneck audit, 5-item intake checklist, and 2-week pilot | Using observed calendar-day timestamps from 15 weekday requests instead of guesses, separating approval wait from rework | `purchase-request-timestamps.csv` (15 weekday October requests showing approval wait, 40% rework, and real delay reasons) | `process-mapper` |
| 6 | `office-potluck-invite` | `office-events` | **Interactive Office Potluck & Holiday Party Invite** | Playful interactive HTML sign-up / party invite (slots, dietary tags, "Still Needed" counter) + Teams blurb & alt text | Real calendar weekday check (`Dec 18, 2026 = Friday`), honest unconfirmed allergen tags, browser preview vs. shared Form link | `holiday-potluck-notes.txt` (committee chat notes with unspoiled Wednesday/Friday date trap, slots, and white-elephant rules) | `interactive-event-builder` |

---

### Wave 2 (Built, Adversarially Reviewed & Refined)
All 9 Wave 2 workshops built using the hardened Wave 1 template, Step 1 STOP gates, verified Python datasets, and extensible `meetings-comms` category, then audited by our 3-panel adversarial review and refined:

| # | ID | Category | Workshop Title | Deliverables | Core Data-Handling Habit | Paired Skill |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `reconcile-spreadsheets` | `data-budgets` | **Reconcile Two Messy Spreadsheets** | Clean merged summary + mismatch exception log + Excel `XLOOKUP` formulas | Key normalization, `rows in = rows matched + exceptions` audit | `spreadsheet-reconciler` |
| 2 | `service-ticket-trends` | `data-budgets` | **Spot Anomalies & Trends in Monthly Service Tickets** | Clean category trend table + anomaly investigation list + short brief | Separating seasonal spikes from sustained growth; missing-month & duplicate checks | `ticket-anomaly-analyzer` |
| 3 | `open-ended-feedback` | `surveys-pitches` | **Summarize Open-Ended Comments Fairly** | Theme count table + top wins/issues + 10-row audit sheet | Random 10-row coding audit + verbatim quote check + resisting loud outliers | `comment-theme-coder` |
| 4 | `vendor-quote-comparison` | `surveys-pitches` | **Compare Vendor Quotes & Proposals Side by Side** | Cited comparison table + weighted scoring matrix + vendor question email | Multi-year normalization, section citation per cell, `[Not Stated]` never `$0` | `vendor-quote-evaluator` |
| 5 | `project-charter-raci` | `projects-ops` | **Draft a Clear Project Charter & RACI Handoff** | 1-page charter + single-owner RACI table + 5-line kickoff email | Strictly one Accountable (`A`) owner per row + real-calendar & v1 scope lock | `charter-raci-builder` |
| 6 | `meeting-action-log` | `meetings-comms` | **Turn Messy Meeting Notes Into an Action & Decision Log** | Confirmed decisions list + owner/date action table + recap post | Separating decisions from brainstorms + flagging absent-teammate commitments | `meeting-action-extractor` |
| 7 | `team-newsletter` | `meetings-comms` | **Create a Monthly Team Newsletter or Win Spotlight** | Verified 2-minute newsletter + roster/date audit + 3-line Teams teaser | Cross-checking names/titles against official roster + stripping leaked notes | `team-newsletter-builder` |
| 8 | `new-hire-onboarding-hub` | `training-hubs` | **Build a Mini Team Training Website / New-Hire Hub** | 4-tab interactive HTML hub + SOP grounding audit + maintenance plan | Source-locked SOP facts + Owner & Last Verified freshness stamp | `onboarding-hub-builder` |
| 9 | `decision-helper-router` | `training-hubs` | **Create a "Which Form / Which Process?" Decision Helper** | Audited Truth Table + 3-click HTML router + 5-scenario test script | Complete Truth Table & boundary edge-case audit before generating code | `decision-router-builder` |

---

## 8. Architecture Prep Before Building Wave 1

Before authoring the first Wave 1 workshop, make three small, clean infrastructure upgrades so every workshop and category loads from data:

1. **Unify workshop & category data:** Store `categories` (`WorkshopCategory[]`) and `recipes` (`WorkshopPackage[]`) cleanly in data, merging `data/recipes.json` and `data/recipe-walkthroughs.ts` so adding a new category or workshop requires zero UI code edits. Keep all 4 Wave 0 recipes 100% intact.
2. **Upgrade `/projects` into a filterable, searchable catalog:** Automatically render category filter pills from the live `categories` list (showing any category with at least 1 workshop), add a lightweight keyword search box, display the **Data Habit** pill + **Deliverables** + **Safety** badge on each card, and include a compact **6 Data-Handling Rules** quick-reference panel at the top.
3. **Make `scripts/validate-content.mjs` dynamic:** Remove the hardcoded `recipes.length !== 4` check and hardcoded skill array; instead discover every `public/skills/*/SKILL.md` and validate that every `WorkshopPackage` references a real category in the live `categories` list, has 4 steps with `action` + `why`, practice file(s), worked example, paired skill, troubleshooting notes, and verified resources.

---

## 9. Wave 1 Lessons Learned (Locked In Before Wave 2)

Captured from our 3-panel adversarial review of Wave 1 (E-Learning Coach, Data Science & Fact-Check Skeptic, Everyday Office UX & Voice Critic):

- **What worked cleanly in the template:** Data-driven `categories` and `recipes` in `data/recipes.json` + auto-discovered `public/skills/*/SKILL.md` made adding 6 complete workshops require zero new page routes. The 4-step rhythm (`Prep & Audit -> Scope & Plan -> Build & Verify -> Polish & Share Safely`) paired cleanly with realistic fictional practice files and worked examples.
- **Test every CSV trap and Excel formula in real Excel:** RFC 4180 `"$4,200"` is auto-parsed as numeric `4200` by US Excel on open; use `"4,200 USD"` when teaching a genuine text-as-number trap. Never put `$` before a raw number literal in an Excel formula (`$102500` fails to parse), and always remind learners to format date-subtraction columns as **Number** (not Date).
- **Audit privacy exercises for complementary disclosure (differencing attacks):** Hiding one small subgroup (`n < 5`) while showing the overall total and every other subgroup still lets readers subtract to recover the hidden group's exact score. Combine single small groups into a larger related group (like `Operations & Facilities, n = 13`) and teach the secondary-suppression rule explicitly.
- **Never put meta-spoilers inside practice files (and never invent allergens or unstated facts):** Keep practice files realistic (no `"(December 18 is actually a Friday!)"` or `"Formatted as text"` hints in the source file), save explanations for Answer Keys, and verify worked examples never invent dietary tags or omit sections required by the paired `SKILL.md`.
- **Verify real calendar weekdays and pin a Reference Date:** Any `TODAY()` formula rots within weeks; pin `=DATE(Y,M,D)` for practice datasets, keep office timestamps on real weekdays (Mon-Fri), and provide a guarded `=IF(OR(...), "", TODAY() - G2)` formula for live team sheets.
- **Every `SKILL.md` needs a `"STOP after Step 1"` gate:** Without an explicit pause-and-confirm instruction, AI models skip straight through Steps 1–4 before the learner verifies the source audit.
- **Keep catalog cards compact and optional videos genuinely relevant:** Level A catalog cards should let someone pick a workshop in 3 seconds (no competing 3-step checkable widget on the card). Allow `0–2` optional videos in the validator instead of forcing off-topic or paid-only clips, and validate `capabilities`, retired tool names (`"ChatGPT Canvas"`), and Step 4 companion-skill placement automatically.
- **Run a quick Python fact-check script on every Wave 2 dataset before writing the example or Answer Key:** Independently verifying means, medians, counts, weekdays, Excel formulas, and source fidelity takes 30 seconds and catches subtle trust-breakers before they ship.

---

## 10. Orchestrator "Lego Blocks" & Interactive Prompt X-Ray Standard (Required on All Workshops)

Every workshop on `/projects` teaches transferable **orchestrator habits**, not copy-paste dependency. All 19 workshops (and any future Wave 3+ workshops) must include three required fields enforced by `scripts/validate-content.mjs`:

1. **`level` (`1 | 2 | 3`) + `legoBlocks` (`LegoBlockMeta`):**
   - **Level 1 (`Level 1 · Core Orchestrator Habits`):** Naming audience & role, asking AI to advise/interview on blind spots, locking v1 scope, and pausing at a Step 1 Audit Gate.
   - **Level 2 (`Level 2 · Methodologies & Tool Rules`):** Stacks onto Level 1 (`buildsOn`) and teaches domain methodologies (fixed actuals vs. assumptions, `Rows In = Matched + Exceptions`, codebooks, weighted scorecards, strict source citations) paired with explicit tool syntax (`SUMIFS`, `XLOOKUP`, `COUNTIF`).
   - **Level 3 (`Level 3 · Interwoven Systems & Skills`):** Stacks onto Levels 1 & 2 and teaches plain-English executable plans, multi-deliverable chaining, **Automated Self-Check Loops**, authoring custom `SKILL.md` bundles, and **App Keycard (Connector / MCP)** handoffs.
2. **`annotatedPrompt` (`AnnotatedPrompt`: Interactive Prompt X-Ray on Step 2):**
   - A natural 5-to-7 sentence `starterPrompt` with **4 to 5 verbatim, non-overlapping `highlights`** (`tone: "terracotta" | "teal" | "ochre"`).
   - Always refer to annotated items as **"techniques"** (never "moves") in both UI labels and copy.
   - Every highlight explains **Why this phrase is here**, **What happens if you skip it**, and **Reuse this technique anywhere**, strictly free of practice-file spoilers (never leak planted row IDs, exact counts, or hidden answers).
   - Includes `whySkillGoesFurther` explaining the concrete methodologies, tool instructions, or self-check loops that the paired `SKILL.md` packages beyond a one-off prompt.
3. **`scaleUp` (`ScaleUpPath`: Step 4 "Level Up & Own It" Card):**
   - `adaptPromptSwaps` (2–3 concrete swaps to prompt a different workplace job independently)
   - `authorYourOwnSkill` (when and how to package the team's format/rules into their own `SKILL.md`)
   - `connectToolsNext` (how approved App Keycards / Connectors automate inputs or review handoffs)
4. **UI & Skill Rules:**
   - **Zero side drawers:** Use contextual click-point popovers (`AnnotatedPromptXRay`) or centered modal dialogs (`BuzzwordDrawer`) so content stays directly in the reader's line of sight on ultrawide and mobile screens alike.
   - **Level 3 `SKILL.md` depth:** Every Level 3 skill includes a `**STOP after Step 1**` pause gate, an internal **Self-Check Loop** (3 concrete pass/fail checks before presenting), and an **Optional Tool & Connector Handoff (Agent / Cowork Mode)** note.
