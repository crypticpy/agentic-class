# Editorial Audit Part 2: De-Slopify Review
**Scope:** Lead & Govern Playbook (`data/lead-and-govern.json`, `src/components/LeadGovernPlaybook.tsx`), AI Concepts Field Guide (`src/components/FieldGuideClient.tsx`, `data/field-guide.json`), Build & Automate (`data/build-bigger-projects.json`, `data/put-ai-to-work.json`), and Manager Templates (`public/templates/*.md`).
**Audit Date:** 2026-12-02
**Role:** Senior Copyeditor Review (audit only — no source files edited)

---

## Executive Diagnosis

### Overall Voice Score: **6.2 / 10** *(Split personality: 8.5/10 in older core pages, 5.0/10 in newer additions)*

There is a striking two-author split across this half of the site:
- **What already sings (8.5/10):** The original Field Guide entries (`good-enough`, `simple-wins`, `ai-as-teacher`, `context`, `sub-agents`), `build-bigger-projects.json` Units 0–2 & Capstone, and `put-ai-to-work.json` Units 1–5 read like a calm, sharp human editor wrote them. Paragraphs average **39–52 words**, sentences land cleanly, and the examples feel lived-in.
- **Where AI slop crept in (4.5–5.5/10):** The newer material—especially `data/lead-and-govern.json` (all 10 modules), `LeadGovernPlaybook.tsx`, `build-bigger-projects.json` Unit 3 (`3.1`–`3.4`), `field-guide.json`'s `solo-agile-product-loops`, the newer "multi-model" patches in `put-ai-to-work.json`, and several template sign-offs—reads like an LLM synthesizing consulting whitepapers. Paragraphs bloat to **116–177 words**, legal boilerplate stamps itself verbatim four times per page, and manager Q&As sound like corporate press releases.

### Top 3 Recurring AI-Slop Habits Across This Half of the Site

1. **Citation-Stuffed "Whitepaper Walls" & Verbatim Boilerplate Stamping**
   - `data/lead-and-govern.json` averages **116.4 words per `explain` paragraph** (peaking at **177, 174, 173, and 145 words** in Module 10 alone)—more than **2.2× denser** than the Field Guide (**52.1 words**) and **3× denser** than `build-bigger-projects.json` Units 0–2 (**39.5 words**).
   - Modules dump full study titles, sample sizes, URLs, and 5-item acronym chains inline even though every module already has a dedicated *Evidence, benchmarks & further reading* block right below.
   - The exact 20-word disclaimer *"Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team."* is copy-pasted **verbatim** inside Modules 7, 8, 9, and 10 (four times inside Module 7 alone: L830, L848, L862, L881), on top of the global footer disclaimer in `LeadGovernPlaybook.tsx` L405–408.

2. **Formulaic "Not X; It Is Y" & "Instead of X" Storytelling Crutches**
   - Negative parallelism runs on autopilot across adjacent paragraphs: *"is not how to use AI; it is..."* (L434), *"is not banning AI; it is..."* (L435), *"Blameless does not mean low standards; it separates..."* (L437 & repeated verbatim at L484), *"IT rarely says no because it dislikes innovation; IT pauses..."* (L951), *"Federated governance does not mean loose security."* (L1274), *"building is no longer the slow part. Deciding is."* (`build-bigger-projects.json` L803).
   - Almost every new scenario uses the exact same pivot sentence—**"Instead of [bad manager move], [hero]..."**—in Module 1 (L69), Module 2 (L199), Module 7 (L854), Module 8 (L985), Module 10 (L1247), `field-guide.json` `solo-agile-product-loops` (L217), and `build-bigger-projects.json` 3.2 (L893).

3. **Press-Release Manager Q&As, Title-Case Framework Bloat & Multi-Model Cut-and-Paste**
   - `leadershipQAs` are framed as *"plain-English talking points in staff meetings,"* yet have managers reciting Gartner, Microsoft WorkLab, OWASP, MIT CISR, and NIST citations aloud mid-sentence. Real supervisors talk in plain, first-person sentences and keep footnotes in the reference card.
   - Ordinary office habits get inflated into proprietary Title-Case frameworks (*Team Reinvestment Rule*, *No Unreviewed AI Hand-Offs*, *5-check Hard Risk Gate*, *30-day Pilot Guardrail Card*, *Human-in-the-Loop Override Log*, *Embedded-AI Admin Toggle Sweep*, *Proven Wins Library*, *Three-Tier Boundaries*, *Three Graduation Triggers*).
   - The same boilerplate pitch—*"platforms such as Microsoft Copilot, Antigravity, Replit, and Lovable increasingly let you... play to each model's strengths"*—was pasted across 6 screens in 3 files, along with the awkward artificial date stamp *"As of late 2026 and early 2027"* (`put-ai-to-work.json` L114, L1760; `field-guide.json` L964).

---

## File-by-File Editorial Notes

### 1. `data/lead-and-govern.json` — **Voice Score: 5.0 / 10**
- **Strongest parts:** The substance is genuinely useful—the Newspaper & PII Test, the $0-chat-first license math, the "No Robot Shield" framing, and the Riverview City five-policy-bots story are concrete and memorable.
- **Main problems:**
  - **Density:** Nearly every `explain` array needs a 30–40% word trim and shorter sentences. Move secondary study names and URLs down into `citations` where they already live.
  - **Repetitive openers:** Throat-clearing openings (*"In most offices..."* L41, *"Most stalled AI initiatives fail for a predictable reason..."* L303, *"Most leaders picture AI procurement as..."* L696, *"Most organizations spend nearly all their governance energy..."* L1220).
  - **Stiff `leadershipQAs`:** Sound like policy briefs, not spoken English (especially Modules 1, 3, 4, 8, 9, 10).
  - **Jargon/cliché leaks:** *"AI Learning Ecosystem"* (L164), *"grow durable skills"* (L165), *"blunt hallucinations"* (L975), *"calm, plain-English organizational AI leadership coach"* (`coachPreamble` L3), plus repeated parentheticals (`Connectors (App Keycards)`, `DLP (Data Guardrail)`, `Reusable Checklist (SKILL.md)`) stamped multiple times inside a single module instead of once on first mention.
  - **Disclaimer spam:** Remove inline legal boilerplate from `explain`, `frameworkParts`, `doThis`, and `leadershipQAs` in Modules 7–10; keep one clear reminder in the page footer (`LeadGovernPlaybook.tsx` L405).

### 2. `src/components/LeadGovernPlaybook.tsx` — **Voice Score: 6.0 / 10**
- **Hero subtitle (L537–543):** 46-word run-on sentence ending with *"backed by live research"* (vague/inflated for a static guide).
- **Anchor strip (L586–598):** *"Every module stays inside leadership & governance / No coding steps and no drifting into unrelated technical tutorials."* Internal design-spec anxiety leaking onto the public page. Tell readers what they *get*, not what you refactored out.
- **Section titles & buttons:** Clean, scannable, well-paced.

### 3. `src/components/FieldGuideClient.tsx` — **Voice Score: 8.0 / 10**
- **Tab labels & index hero (L309–386):** Crisp, inviting, zero hype.
- **Small tweak (L404):** *"plain-English AI concepts and mental models"* — mildly redundant; *"mental models"* is an overused LLM favorite when *"how AI tools work"* is plainer.

### 4. `data/field-guide.json` — **Voice Score: 8.0 / 10** *(Original entries: 9/10; new `solo-agile-product-loops` & patched paragraphs: 6/10)*
- **Original entries (`good-enough`, `simple-wins`, `ai-as-teacher`, `context`, `sub-agents`, `orchestration`, `run-your-own`):** Benchmark voice for the entire site. Do not over-edit them.
- **New `solo-agile-product-loops` (L180–295):** Noticeably heavier and more jargon-laden than its neighbors (*"your real value shifts from typing to product thinking"*, *"stop acting like a lone typist and wear four everyday hats"*, *"empirical process control"*, *"shiny-feature bloat"*, *"Instead of asking the AI agent for a giant rewrite"*).
- **Patched sentences in older entries:** `fleets` L963–964 (*"play to different models' strengths"*, *"As of late 2026 and early 2027"*), `agent-workbenches` L1175 (*"the broader market is rapidly moving away from single-provider lock-in... play to each model's strengths"*), and `control-rooms` L1287 (*"playing to each one's strengths"*) stick out tonally from the spare prose around them.

### 5. `data/build-bigger-projects.json` — **Voice Score: 7.5 / 10** *(Units 0–2 & Capstone: 9/10; new Unit 3: 6/10)*
- **Units 0–2 & Capstone:** Terrific, dry, grounded voice (39.5 words/paragraph).
- **New Unit 3 (`3.1`–`3.4`, L781–1086):** Jumps to 64.9 words/paragraph and switches register into startup/agile-blog copy: *"building is no longer the slow part. Deciding is."* (L803), *"bloated AI slop"* (L803), *"curse of instructions"* (L805), *"feature factory trap"* (L957), *"Every pause longer than five seconds... is gold"* (L958), *"Shipping Version 1 on a quiet weekend is the easy part."* (L1027). Tightening Unit 3 to match Units 0–2 will make the whole track feel seamless.

### 6. `data/put-ai-to-work.json` — **Voice Score: 8.0 / 10**
- **Overall:** Very strong, plainspoken, and practical across Units 1–5.
- **Two clear patches to smooth out:**
  - Screen `0.1` (`five-shifts`, L112–115): *"Congratulations on getting this far... Now let us move into even more productive territory and put AI to work like a real teammate."* + *"As of late 2026 and early 2027..."* feels noticeably stiffer than the crisp screens that follow.
  - Screen `4.1` (`design-team`, L1230): *"one model that excels at plain-English writing... another that shines at structured analysis... brings a fresh perspective"* — pure AI brochure cadence (*excels at / shines at / fresh perspective*).

### 7. `public/templates/*.md` — **Voice Score: 6.8 / 10**
- **What works:** The tables, checkboxes, and concrete fill-in brackets (`[...]`) are genuinely useful for busy managers.
- **What reads like AI copy:**
  - `workshop-and-vendor-training-kit.md` L77: *"Thanks for helping us build safe momentum the right way."* (Unnatural AI email closer.)
  - `governance-lanes-and-shadow-ai-plan.md` L58 & L62: *"model supportive, non-punitive curiosity rather than fear"* and *"Send a calm, plain-English announcement"* (HR-brochure phrasing + banned cliché *"calm"*).
  - `leadership-risk-qa-kit.md` L72, L75, L78: Repeats the same stiff, citation-heavy Q&A answers from `lead-and-govern.json` Module 4; managers pasting these into a town-hall script will trip over *"Microsoft WorkLab's 2026 Work Trend Index found..."*
  - `team-ai-guidelines-sheet.md` L23 & L57: Clean overall, though L23 packs two stacked Rule-of-Three fill-in lists into one 67-word run-on sentence.
  - `ai-tool-maintenance-registry.md` L3 & L5 and `it-business-justification-request.md` L5: Heavy repeated legal disclaimers and parenthetical jargon stutters (`App Keycard connectors`, `DLP (Data Guardrail)`).

---

## Prioritized Fix List (22 Ready-to-Drop Copywriter Rewrites)

### Priority 0 — High-Impact Voice, Framing & Density Fixes

#### 1. `src/components/LeadGovernPlaybook.tsx` (Lines 586–598)
- **Current copy:**
  > `Every module stays inside leadership & governance`
  > `No coding steps and no drifting into unrelated technical tutorials. Every module includes a real workplace scenario, tough Q&As for executives, HR, and staff, a downloadable template paired with an AI drafting checklist, and 6 verified external citations.`
- **Why it reads like AI copy:** Defensive, internal-spec language (*"stays inside..."*, *"no drifting into unrelated technical tutorials"*) talking about site architecture instead of the reader's job.
- **Copywriter Rewrite:**
  > `Built for managers, directors, and IT partners`
  > `Every module skips technical setup and goes straight to decisions you actually own: a workplace scenario, straight answers to tough staff and budget questions, an editable template with a matching AI drafting prompt, and cited sources you can share with leadership.`

#### 2. `src/components/LeadGovernPlaybook.tsx` (Lines 537–543)
- **Current copy:**
  > `A self-contained leadership playbook for managers, directors, and IT partners. Build a human-first learning culture (freeing staff from tedious busy work, never replacing people), pick low-risk, high-value wins, forecast license and token costs, and write approval-ready IT and governance packets backed by live research.`
- **Why it reads like AI copy:** 46-word breath-stealing sentence with a mid-sentence parenthetical, *"self-contained"*, and vague *"backed by live research"*.
- **Copywriter Rewrite:**
  > `A practical playbook for managers, directors, and IT partners. Use it to build staff trust without hype, pick safe first projects, estimate seat and usage costs, and bring IT a request they can actually approve.`

#### 3. `data/lead-and-govern.json` — Module 1 `explain[0]` (Line 41)
- **Current copy:**
  > `"In most offices, silent worry is the starting point for AI adoption. Pew Research Center's 2025 survey of 5,273 U.S. workers found that 52% feel worried about future workplace AI use (compared with 36% who feel hopeful), 33% feel overwhelmed, and 63% do not use AI much or at all at work. Gallup's 2025 workplace tracking adds an important warning: employees who use AI daily or weekly actually report higher job-obsolescence fears than infrequent users. Handing out software licenses and hoping familiarity cures anxiety does not work."`
- **Why it reads like AI copy:** Throat-clearing opener (*"In most offices..."*) followed by a dense stat dump whose sources are already listed in the `citations` card.
- **Copywriter Rewrite:**
  > `"When a workplace rolls out AI, most staff start out uneasy, not excited. In Pew's 2025 worker survey, more than half of U.S. employees felt worried about AI at work, and nearly two-thirds barely used it. Gallup found something even more counterintuitive: frequent AI users often worry more about their jobs disappearing than people who rarely touch it. Handing out licenses and waiting for comfort to follow does not work."`

#### 4. `data/lead-and-govern.json` — Module 2 `plain` & `oneLine` (Lines 164–165)
- **Current copy:**
  > `"plain": "AI Learning Ecosystem = Live team practice, peer sharing, your IT account partner, and contract-included vendor workshops"`
  > `"oneLine": "Video libraries alone rarely build daily habits; teams grow durable skills by pairing live scenario workshops and peer show-and-tells with early IT Business Relationship Manager alignment and existing vendor training."`
- **Why it reads like AI copy:** Uses textbook AI/corporate buzzwords (*"Ecosystem"*, *"grow durable skills"*, *"alignment"*).
- **Copywriter Rewrite:**
  > `"plain": "Team AI Learning = Hands-on workshops, peer demos, early IT check-ins, and training you already paid for"`
  > `"oneLine": "Video playlists rarely change Monday-morning habits. Teams build real skill through live workshops on sanitized work, short peer demos, and training already included in your software contracts."`

#### 5. `data/lead-and-govern.json` — Module 2 `explain[3]` (Line 175)
- **Current copy:**
  > `"Before paying external consultants out of a tight training budget, check what enablement is already available through your current contracts and free public portals. Depending on your organization's licensing tier and enterprise agreement, existing contracts often include no-cost or credit-backed workshops tailored to sanitized team scenarios: Microsoft Enterprise Skills Initiative (ESI), FastTrack for Microsoft 365, and the Copilot Adoption Hub; AWS Solutions-Focused Immersion Days and Skill Builder; Google Workspace AI Adoption resources, Cloud Skills Boost, and Google Cloud Customer Engineer workshops; OpenAI Academy and ChatGPT Enterprise/Gov customer success; and Anthropic's free Claude Academy (including AI Fluency and Building Effective Human-Agent Teams) plus Claude for Enterprise workshops. Always route vendor requests through your IT BRM or Procurement office first to confirm entitlements and keep sessions inside approved data rules."`
- **Why it reads like AI copy:** 148-word catalog sentence stuffed with semicolons, corporate jargon (*"enablement"*, *"confirm entitlements"*), and 12 program names in one unreadable block.
- **Copywriter Rewrite:**
  > `"Before hiring outside trainers, check what your existing software contracts already include. Depending on your plan, Microsoft (ESI and FastTrack), AWS (Immersion Days), Google Cloud, OpenAI, and Anthropic often offer no-cost or credit-backed workshops tailored to sanitized team tasks. You can pair those with free public courses from InnovateUS and Claude Academy. Always ask your IT account partner and Procurement office first to confirm what your agreement covers and keep vendor sessions inside your data rules."`

#### 6. `data/lead-and-govern.json` — Module 4 `explain[0]` & `explain[1]` (Lines 434–435)
- **Current copy:**
  > `"The biggest hesitation among everyday staff and cautious managers is not how to use AI; it is what happens if AI invents a fact, leaks a private record, or sends wrong advice to a resident or customer. Courts and tribunals have already answered the legal question: there is no robot shield..."`
  > `"The operational answer is not banning AI; it is matching human review to the stakes of the work..."`
- **Why it reads like AI copy:** Back-to-back *"is not X; it is Y"* negative-parallelism openers in consecutive paragraphs, followed by a third one (*"Blameless does not mean low standards; it separates..."*) two paragraphs later.
- **Copywriter Rewrite:**
  > `"Ask cautious managers what holds them back from AI, and the answer is rarely how to write a prompt. They worry about what happens when AI invents a policy, leaks a record, or gives bad advice to a resident. Courts have settled the legal side: there is no robot shield. In Moffatt v. Air Canada (2024), a tribunal held the airline responsible for its chatbot's mistake, and in Mata v. Avianca (2023), a federal judge sanctioned lawyers for filing made-up ChatGPT citations. A 'beta' disclaimer will not save public trust either—New York City learned that when its MyCity chatbot gave small businesses unlawful housing and labor advice despite a pilot warning."`
  > `"Match human review to the stakes of the document. Internal working notes only need a quick accuracy and privacy skim by the author. Anything going out to the public—flyers, emails, web pages, PDFs—needs primary-source fact checking plus a second pair of eyes. High-stakes work like permits, benefits, HR reviews, or legal notices needs independent verification against official records, a named human decision-maker, and a short override log whenever staff overrule an AI suggestion."`

#### 7. `data/lead-and-govern.json` — Module 7 `explain[3]` + Disclaimer Repetition (Lines 830, 848, 862, 881)
- **Current copy:**
  > `"Public-sector and regulated teams also face real legal duties that make unmanaged personal accounts risky... Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team."` *(Exact final sentence repeats verbatim at L830, L848, L862, L881, L961, L1092, L1223.)*
- **Why it reads like AI copy:** Four identical 20-word legal disclaimers stamped inside one module reads like an automated compliance macro rather than human writing. And L830 packs 148 words of multi-state statute numbers into a single paragraph.
- **Copywriter Rewrite (L830, and remove the redundant verbatim repeats at L848, L862, L881, L961, L1092, L1223 since the page footer already covers it):**
  > `"Unmanaged personal accounts also create public-records headaches. In most U.S. states, AI prompts and outputs used for public business can be discoverable under open-records laws—even if an employee typed them on a personal phone. Resident disclosure laws are shifting fast too, from Texas's TRAIGA rules to updated state consumer frameworks and the EU AI Act. Keep public work inside logged agency accounts, and check local disclosure and retention rules with your legal counsel and records officer."`

#### 8. `data/lead-and-govern.json` — Module 8 `explain[1]` & `explain[2]` (Lines 959–960)
- **Current copy:**
  > `"Understanding IT's top four technical concerns in plain English makes collaboration far smoother. First is the oversharing amplifier: tools like Microsoft 365 Copilot inherit existing user permissions... Microsoft's oversharing blueprint addresses this by discovering exposure with Microsoft Purview DSPM for AI and SharePoint Data Access Governance (DAG) reports, containing sensitive sites with site-level Restricted Content Discovery (RCD, which replaces retired tenant-wide Restricted SharePoint Search blocked for new tenants starting July 31, 2026), and applying Purview sensitivity labels and Data Loss Prevention (DLP, or Data Guardrails)."`
  > `"Second is Excessive Agency (OWASP LLM06:2025) and Agentic Tool Misuse (OWASP Agentic Top 10 2026), paired with indirect prompt injection... Third, MCP servers (governed under the Linux Foundation's Agentic AI Foundation) are real software carrying live credentials, not harmless browser bookmarks. OWASP and official MCP security standards require sandboxed execution, per-user OAuth 2.1 audience-bound tokens (never raw token passthrough or shared admin keys), and protection against tool poisoning..."`
- **Why it reads like AI copy:** Claims to explain IT concerns *"in plain English"* and then unleashes 12 security acronyms (`DSPM`, `DAG`, `RCD`, `DLP`, `OWASP LLM06:2025`, `MCP`, `OAuth 2.1 audience-bound tokens`, `token passthrough`) in two 125-word walls. Non-technical managers will glaze over by sentence two.
- **Copywriter Rewrite:**
  > `"Knowing IT's four main worries makes these meetings much easier. First is accidental oversharing: AI tools inherit whatever folders a staff member can technically open, so an old SharePoint link left set to 'Everyone' becomes instantly searchable. Before connecting AI, IT checks for exposed folders, locks down sensitive sites, and applies data-loss guardrails."`
  > `"Second is giving an agent too much power. Hidden instructions inside an outside email or PDF (prompt injection) can trick an over-permissioned agent into sending messages or leaking files unless a human approves every action. Third, MCP servers are real software holding live logins, not harmless bookmarks—IT has to vet them and enforce individual user sign-in instead of shared admin keys. Fourth, connector rules keep internal business data from flowing out to unapproved external apps."`

#### 9. `data/lead-and-govern.json` — Module 10 `explain[0]` & `explain[1]` (Lines 1220–1221)
- **Current copy:**
  > `"Most organizations spend nearly all their governance energy on Day 1 (approving a pilot and celebrating launch) and leave Day 2 unplanned. Unlike traditional software that keeps producing the same result until someone edits its code, live AI assistants degrade silently over 6 to 12 months. Cloud vendors regularly update and retire older models (OpenAI's Deprecations lifecycle moves models through Active, Deprecated, and Shut Down states with 3 to 6 months of notice for generally available models and as little as 2 weeks for preview models, while Anthropic follows Active, Legacy, Deprecated, and Retired stages), causing answers to shift through Model Drift (silent accuracy slippage) or break outright..."` *(177 words!)*
- **Why it reads like AI copy:** Four consecutive 145–177 word walls of text packed with nested parentheticals, vendor lifecycle taxonomy dumps, and Title-Case jargon.
- **Copywriter Rewrite (`explain[0]` + `explain[1]` trimmed by ~45%):**
  > `"Most teams put all their energy into launch day and leave Day 2 unplanned. Unlike regular software, AI helpers drift quietly over 6 to 12 months. Vendors update or retire underlying models—sometimes with only a few months' notice—so answers shift without warning. Even more often, a helper starts giving wrong answers simply because last year's fee schedule or travel policy PDF is still sitting in its source folder."`
  > `"To keep tools accurate without turning IT into a bottleneck, split upkeep into two clear levels. Department owners handle everyday accuracy: keeping source policies current, naming a primary owner and a backup, and running a 15-minute quarterly smoke test of 5 to 10 real questions. Central IT runs the shared rails: a searchable tool catalog, security and sign-in guardrails, vendor model-retirement alerts, and emergency off-switches."`

---

### Priority 1 — Stiff Q&As, Formulaic Scenarios & Register Shifts

#### 10. `data/lead-and-govern.json` — Module 1 Q&A #3 & #4 (Lines 95, 99)
- **Current copy:**
  > L95: `"Requiring prompt counts almost always backfires. Survey findings from Microsoft WorkLab, Gallup, and Harvard Business Review indicate that low adoption is rarely laziness; it reflects uncertainty about safe rules, fear of making a mistake, and lack of live practice. Prompt quotas incentivize throwaway prompts and unedited workslop that wastes colleagues' time."`
  > L99: `"In Microsoft's 2026 workplace study, active manager modeling corresponded with noticeably higher team trust and critical thinking about AI outputs."`
- **Why it reads like AI copy:** Spoken talking points that read like a consulting literature review (*"Survey findings from X, Y, and Z indicate..."*, *"corresponded with noticeably higher..."*). No real director talks like this in an exec check-in.
- **Copywriter Rewrite:**
  > L95: `"Prompt quotas almost always backfire. People hold back because they aren't sure what's allowed, don't want to make a public mistake, and haven't practiced on real work—not because they're dragging their feet. If we measure prompt counts, we'll get throwaway prompts and sloppy drafts that teammates have to clean up. We'll get real adoption by having managers demo one workflow a week, running a live hands-on workshop, and posting a 1-page data sheet."`
  > L99: `"You don't need to be an expert—learning in front of your team actually builds more trust than looking polished. Spend three minutes showing one small task where AI helped and one mistake you had to catch. That models the exact habit we want: try it, then check it."`

#### 11. `data/lead-and-govern.json` — Module 3 Q&A #1 (Line 349)
- **Current copy:**
  > `"Because high value never cancels out high risk. Both NIST's AI Risk Management Framework and MIT's 2026 Decision Rights framework treat consequential human decisions (hiring, benefits eligibility, discipline, billing, enforcement) as formal governance territory, not DIY department pilots."`
- **Why it reads like AI copy:** Abstract framework-name-dropping (*"formal governance territory, not DIY department pilots"*) when a plain human explanation lands twice as hard.
- **Copywriter Rewrite:**
  > `"Because a mistake in hiring, benefits, or billing hurts real people and creates legal exposure—no time savings is worth that risk in a DIY team pilot. Those projects need IT, Legal, and Procurement involved from day one with formal contracts, testing, and human-override rules. Starting on public-data drafting and summaries gets us visible wins in 30 days while IT scopes the harder work properly."`

#### 12. `data/lead-and-govern.json` — Module 4 Q&A #2 (Line 484) & `public/templates/leadership-risk-qa-kit.md` (Line 75)
- **Current copy:**
  > `"No. Blameless reporting is not the same as zero standards; it separates honest early escalation from willful policy violations. When staff know they can flag a bad output or accidental paste right away without shame, IT and supervisors can fix it in minutes. Microsoft WorkLab's 2026 research shows that teams with psychological safety and manager modeling demonstrate 22 points higher critical thinking about AI outputs."`
- **Why it reads like AI copy:** Repeats `explain[3]` verbatim (*"is not the same as zero standards; it separates..."*) and closes with a clunky spoken statistic (*"demonstrate 22 points higher critical thinking"*).
- **Copywriter Rewrite:**
  > `"No—blameless reporting isn't a free pass for ignoring policy. It just means we don't punish someone for raising their hand fast when AI makes a weird mistake or they slip up on a paste. If people are scared to tell us, small mistakes sit quietly until a resident or auditor finds them. When staff feel safe speaking up, they catch errors earlier and check outputs more carefully."`

#### 13. `data/lead-and-govern.json` — Module 8 Q&A #3 (Line 1012)
- **Current copy:**
  > `"Not in Phase 1. Under OWASP's Excessive Agency and Agentic security guidance, write and send permissions multiply the blast radius of hallucinations and indirect prompt injection. Start read-only or draft-only, where the AI prepares a draft and a human clicks Save or Send."`
- **Why it reads like AI copy:** A department manager talking to leadership wouldn't open with *"Under OWASP's Excessive Agency and Agentic security guidance..."*
- **Copywriter Rewrite:**
  > `"Not in Phase 1. Once a bot can edit records or send emails on its own, a single made-up detail—or a tricky hidden instruction inside an incoming email—goes straight out the door. Start draft-only, where the AI prepares the reply and a person clicks Send. Once accuracy and logs look solid, IT can review narrow write permissions."`

#### 14. `data/lead-and-govern.json` — Repetitive `"Instead of..."` Scenario Pivots (Lines 69, 199, 854, 985, 1247)
- **Current copy (5 modules use the exact same sentence frame):**
  - L69: `"Instead of sending usage reminders, the manager opened..."`
  - L199: `"Instead of sending out an ignored video playlist or calling outside consultants directly, she sent..."`
  - L854: `"Instead of issuing a sudden network ban that would simply push staff onto personal phones, the director partnered..."`
  - L985: `"Instead of fighting the pause, the manager met with their IT BRM..."`
  - L1247: `"Instead of freezing all agent creation and driving staff back to personal phones, the IT Business Relationship Manager..."`
- **Why it reads like AI copy:** Reading more than two modules in a row makes the mechanical "Instead of [strawman], [wise leader]..." template immediately obvious.
- **Copywriter Rewrite (vary the openings across modules — 3 concrete replacements):**
  - **L199:** `"She skipped both the ignored video playlist and outside consultants. First, she emailed her IT Business Relationship Manager with three sanitized public-data tasks and two questions..."`
  - **L854:** `"A sudden network ban would only push that work onto personal phones. So the director sat down with IT Security and the Records Officer to publish a one-page 3-Lane and Data Tier guide..."`
  - **L985:** `"Rather than escalating the delay, the manager booked 20 minutes with their IT BRM and filled out a 1-Page Business Justification covering IT's eight security, data, and budget questions up front."`

#### 15. `data/build-bigger-projects.json` — Unit 3 Screen `3.1` `idea[0]` & `idea[2]` (Lines 803, 805)
- **Current copy:**
  > L803: `"When an agent tool can draft a new screen or filter in five minutes, building is no longer the slow part. Deciding is. As a solo builder directing an AI crew, you wear four everyday hats in sequence: Product Owner (choose what matters), Business Analyst (write clear requirements), Scrum Master (keep work in small slices), and QA Lead (check behavior before shipping). Without that discipline, fast prompting turns a handy practice tool into bloated AI slop."`
  > L805: `"Keep the blueprint brief and modular. Piling dozens of loose rules into one giant prompt triggers what engineers call the curse of instructions: the longer the wall of text, the more rules the model forgets."`
- **Why it reads like AI copy:** Suddenly shifts from Units 0–2's calm, understated voice into punchy LinkedIn/Substack cadence (*"building is no longer the slow part. Deciding is."*, *"bloated AI slop"*, *"curse of instructions"*).
- **Copywriter Rewrite:**
  > L803: `"When an agent can build a new screen or filter in five minutes, typing is no longer the bottleneck—deciding what to build is. Working alone with an AI tool means wearing four hats in order: decide what is worth adding, write down what it must do, keep each change small, and test it yourself before moving on. Without those habits, fast prompting quickly turns a useful tool into a cluttered mess."`
  > L805: `"Keep the blueprint short. The longer your list of rules gets, the more of them the model skips. Write four plain sentences of your own, let the agent organize them into a SPEC.md in Plan Mode without changing any files, and trim it to under 350 words."`

#### 16. `data/build-bigger-projects.json` — Unit 3 Screen `3.3` `idea[0]` & `idea[1]` (Lines 957–958)
- **Current copy:**
  > L957: `"Once Version 1 works, the biggest hazard for solo AI builders is the feature factory trap. Because asking an agent to add another chart, color theme, or export button takes minutes, it feels productive to keep piling on extras every evening. Yet Scrum rests on empiricism: you choose the next change from what you actually observe in real use, not from guesses."`
  > L958: `"Every pause longer than five seconds, every misclick, and every question like 'What does this button mean?' is gold: it shows a real user snag worth fixing."`
- **Why it reads like AI copy:** Product-blog clichés (*"feature factory trap"*, *"Scrum rests on empiricism"*, *"is gold"*).
- **Copywriter Rewrite:**
  > L957: `"Once Version 1 works, the temptation is to keep adding extras—a new chart, a color theme, another export button—because each one only takes five minutes to prompt. The better habit is to let real use pick Round 2, not your own wish list."`
  > L958 (closing sentence): `"Every five-second pause, wrong click, or 'What does this button do?' points straight to the next fix worth making."`

#### 17. `data/field-guide.json` — `solo-agile-product-loops` `explain[1]` & `explain[3]` (Lines 187, 189)
- **Current copy:**
  > L187: `"When one person directs an AI agent crew, you stop acting like a lone typist and wear four everyday hats in sequence. As Product Owner, you pick one useful improvement and say no to clutter. As Business Analyst, you write a short SPEC.md with pass/fail acceptance criteria and clear Always, Ask-First, and Never boundaries. As Scrum Master, you keep the work moving in tiny, timed slices. As QA Lead, you verify every slice against real examples before anyone relies on it."`
  > L189: `"Fast tools also tempt builders into shiny-feature bloat, adding charts and buttons nobody asked for. Watching two coworkers try a real task and logging where they hesitate keeps Round 2 anchored in evidence instead of guesses."`
- **Why it reads like AI copy:** Over-packaged parallel sentences (*"As X, you... As Y, you..."* × 4), *"lone typist"*, *"shiny-feature bloat"*, *"anchored in evidence instead of guesses"*. Contrasts sharply with the crisp Field Guide voice right next door in `simple-wins` and `good-enough`.
- **Copywriter Rewrite:**
  > L187: `"Directing an AI tool on your own means doing four small jobs in order: pick one useful improvement and say no to clutter (Product Owner), write a short SPEC.md with pass/fail checks and clear boundaries (Business Analyst), keep the work to one small slice at a time (Scrum Master), and test it against real examples before anyone relies on it (QA Lead)."`
  > L189: `"Fast tools make it easy to add charts and buttons nobody asked for. Watching two coworkers try one real task—and noting where they hesitate—tells you what Round 2 actually needs. Pair that with a dated CHANGELOG.md, a small folder of known-answer test files, and an honest check for when a growing tool belongs in IT's shared registry."`

---

### Priority 2 — Clichés, Cut-and-Paste Patches & Template Polish

#### 18. `data/put-ai-to-work.json` — Screen `0.1` `idea[0]` & `idea[2]` (Lines 112, 114)
- **Current copy:**
  > L112: `"Congratulations on getting this far. You can already turn files and rough notes into a clear job aid, a dashboard, or a small starter app, one task at a time. Now let us move into even more productive territory and put AI to work like a real teammate."`
  > L114: `"As of late 2026 and early 2027, everyday AI automation and task delegation grow across five practical levels. Think of it like stepping up as a conductor..."`
- **Why it reads like AI copy:** Textbook-y *"Now let us move into even more productive territory"* + artificial future-dated stamp *"As of late 2026 and early 2027"* (also at L1760 and `field-guide.json` L964; the page already displays a `checkedOn` review date).
- **Copywriter Rewrite:**
  > L112: `"If you finished the starter course, you can already turn messy notes into a job aid, a dashboard, or a small starter app, one task at a time. Next comes handing off bigger stretches of work while keeping your own judgment in charge."`
  > L114: `"Everyday AI delegation grows across five practical levels. You start as the Client handing off one full assignment, grow into the Designer who chains checklists, step into the Orchestrator coordinating specialist roles, become the Manager of a standing team, and finally act as the Director overseeing several workflows at once."`

#### 19. `data/put-ai-to-work.json` — Screen `4.1` `idea[2]` (Line 1230) *(plus matching multi-model blurbs in `field-guide.json` L1175 & `build-bigger-projects.json` L636)*
- **Current copy:**
  > `"As a Manager, you also do not have to force one AI model to do every job. Modern platforms such as Microsoft Copilot, Antigravity, Replit, and Lovable increasingly let you choose different models for different roles, or pair two tools side by side. You might use one model that excels at plain-English writing to draft a memo, another that shines at structured analysis or code to build a tracker, and a different model entirely as your Critic so it brings a fresh perspective."`
- **Why it reads like AI copy:** Stacked brochure verbs (*"excels at"*, *"shines at"*, *"brings a fresh perspective"*) and the exact same 4-tool list pasted verbatim across three data files.
- **Copywriter Rewrite:**
  > `"You also do not have to use the same AI model for every role. Tools like Microsoft Copilot, Antigravity, Replit, and Lovable let you pick different models for different jobs—or you can simply use two tools side by side. Draft a memo in the model whose writing you like best, build a tracker in one that handles tables well, and run your Critic check in a different model so it does not just agree with its own draft."`

#### 20. `public/templates/workshop-and-vendor-training-kit.md` — IT BRM Email Sign-Off (Lines 60, 77)
- **Current copy:**
  > L60: `"Our team ([Department Name], roughly [#] staff) wants to build safe, practical habits with our organization's approved AI tools, focused strictly on low-risk workflows using public or non-sensitive (Green) data. Before we schedule any team training or look at outside options, I want to align with you early so everything stays inside IT guardrails."`
  > L77: `"Thanks for helping us build safe momentum the right way."`
- **Why it reads like AI copy:** Corporate-AI email tone (*"align with you early"*, *"build safe momentum the right way"*). No manager actually types *"Thanks for helping us build safe momentum the right way"* to their IT account rep.
- **Copywriter Rewrite:**
  > L60: `"My team ([Department Name], about [#] people) wants to practice with our approved AI tools on low-risk, public-data tasks. Before we schedule a team workshop or ask about outside training, I want to check in with you so we stay inside IT's rules from the start."`
  > L77: `"Thanks for the help—looking forward to getting this started cleanly."`

#### 21. `public/templates/governance-lanes-and-shadow-ai-plan.md` — Rollout Checklist (Lines 58, 62)
- **Current copy:**
  > L58: `"- [ ] Brief division managers so they model supportive, non-punitive curiosity rather than fear."`
  > L62: `"- [ ] Send a calm, plain-English announcement from the Director and CIO explaining the 30-day migration window."`
- **Why it reads like AI copy:** *"model supportive, non-punitive curiosity rather than fear"* is abstract HR-consultant prose, and *"calm"* is an overused AI-voice tell.
- **Copywriter Rewrite:**
  > L58: `"- [ ] Brief division managers ahead of time so they welcome honest questions and do not scold staff who disclose tools during the window."`
  > L62: `"- [ ] Send a short, plain-English announcement from the Director and CIO explaining the 30-day window and where to sign into the approved workspace."`

#### 22. `public/templates/team-ai-guidelines-sheet.md` — Human-First Commitment Block (Line 23)
- **Current copy:**
  > `> In **[Team Name]**, we use approved AI tools to reduce repetitive busy work, such as **[Task 1: e.g., formatting meeting notes]**, **[Task 2: e.g., drafting routine public notice updates]**, and **[Task 3: e.g., organizing background reference summaries]**, so our staff have more time for high-judgment human work: **[Priority 1: e.g., resident/client problem solving]**, **[Priority 2: e.g., complex case review]**, and **[Priority 3: e.g., cross-team collaboration]**.`
- **Why it reads like AI copy:** Two stacked Rule-of-Three fill-in lists crammed into one 67-word sentence. Hard to read aloud in a staff meeting or skim on a 1-page printout.
- **Copywriter Rewrite:**
  > `> In **[Team Name]**, we use approved AI tools to take repetitive paperwork off our plates—like **[Task 1: e.g., formatting meeting notes]** and **[Task 2: e.g., drafting routine notice updates]**. That frees up time for work that needs human judgment: **[Priority 1: e.g., resident problem solving]** and **[Priority 2: e.g., complex case review]**.`

---

## Quick Global Cleanup Checklist for the Polish Pass

1. **Trim `data/lead-and-govern.json` `explain` paragraphs to 55–85 words max** (move secondary stats and vendor sub-program lists down into `citations` where they already belong).
2. **Delete the 7 verbatim repeats** of *"Always confirm jurisdiction-specific open-records, disclosure, and statutory obligations with your agency's legal counsel and IT security team"* in `data/lead-and-govern.json` (keep one crisp footer note in `LeadGovernPlaybook.tsx` L405).
3. **De-capitalize fake proprietary frameworks** across `lead-and-govern.json` and `build-bigger-projects.json` Unit 3 (only capitalize genuine named templates or proper nouns; lowercase everyday habits like *team reinvestment rule*, *hard risk gate*, *quarterly smoke test*, *three graduation triggers*).
4. **Introduce each jargon translation once per module/template** (`Connector (App Keycard)`, `DLP (Data Guardrail)`, `Reusable Checklist (SKILL.md)`) and then use the plain term cleanly without repeating the parenthetical three more times.
5. **Remove *"As of late 2026 and early 2027"*** from `put-ai-to-work.json` (L114, L1760) and `field-guide.json` (L964); rely on each page's `checkedOn` metadata instead.
6. **Audit every `leadershipQAs` answer aloud**: if a real supervisor would feel awkward saying it in a 10 a.m. staff meeting, cut the inline study citation and rewrite in direct spoken English.
