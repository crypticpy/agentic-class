# Learning Hub Research Brief: First-Party AI Labs & Open Ecosystems

**Prepared by:** Research Agent B (First-Party AI Labs & Open Ecosystems)
**Verified on:** 2026-12-02
**Target file:** `data/learning-hub.json` (Learning Hub `/resources` upgrade)
**Scope:** Verified official courses, learning paths, and open-source curricula across Hugging Face, Anthropic (Claude Academy), OpenAI, Google, AWS, DeepLearning.AI, and a right-sized Microsoft set so no single vendor dominates the Learning Hub.

---

## Executive Summary & Ecosystem Balance Plan

In the current `data/learning-hub.json`, Microsoft accounts for **7 of the 23 track items** (roughly 30% of the entire course catalog), including two overlapping foundational certifications in `foundations` (AB-730 and AI-901) and two agent entries in `personal-agents` (Copilot Studio and AI Agents for Beginners). Meanwhile, Hugging Face is tucked into a single combined entry at the bottom of `codeLevelResources`, Google only appears via one paid Coursera item (`Google AI Essentials`), and AWS appears only as one exam (`AIF-C01`).

By trimming Microsoft from **7 items down to 4** (one high-signal item per track) and adding verified, mostly free offerings from Hugging Face, Claude Academy, OpenAI, Google, AWS Skill Builder, and DeepLearning.AI, the Learning Hub becomes genuinely multi-ecosystem while staying calm, scannable, and biased toward free hands-on learning.

### Proposed Ecosystem Balance Across Tracks

| Ecosystem / Provider | Current Count (Tracks) | Recommended Count (Tracks + Code-Level) | Signature Role Coverage |
| --- | --- | --- | --- |
| **Microsoft** | 7 | **4** (1 per track) | `staff`, `manager`, `executive`, `builder` |
| **Anthropic / Claude Academy** | 2 (+1 code-level) | **4 to 5** | `staff`, `manager`, `builder` |
| **Google (Grow, Skills, Kaggle)** | 1 | **3 to 4** | `staff`, `manager`, `builder` |
| **OpenAI (Academy & Cookbook)** | 1 | **3 to 4** | `staff`, `manager`, `executive`, `builder` |
| **Hugging Face Learn** | 0 (+1 code-level) | **3** (plus Smol optional) | `builder` |
| **AWS (Skill Builder & Certs)** | 1 | **2 to 3** | `executive`, `manager`, `builder` |
| **DeepLearning.AI** | 2 | **2** | `staff`, `manager`, `executive`, `builder` |

---

## 1. Hugging Face (Free Open-Source Courses on `huggingface.co/learn`)

All Hugging Face Learn courses are 100% free, open-source, and require only a free Hugging Face account. Note that in the current `data/learning-hub.json`, the Hugging Face link points to `https://huggingface.co/agents-course` (the org hub) instead of the primary course URL `https://huggingface.co/learn/agents-course`.

### 1.1 Hugging Face AI Agents Course
- **Exact Title:** Hugging Face AI Agents Course
- **Provider:** Hugging Face (`huggingface.co/learn`)
- **Verified `url`:** `https://huggingface.co/learn/agents-course`
- **Verified `startUrl`:** `https://huggingface.co/learn/agents-course`
- **Cost Tier:** `free` (100% free; includes free milestone and completion certificates upon passing quizzes and final assignment)
- **Effort:** ~12 to 20 hrs self-paced (3 to 4 hrs/week over 4 to 5 weeks across Units 0 to 4 plus bonus units)
- **Roles:** `builder`
- **Suggested Track:** `personal-agents` (elevate out of the collapsed `codeLevelResources` drawer so builders see an open-weights alternative alongside Microsoft and OpenAI)
- **Why the Community Rates It Well:** Widely praised as the best free, hands-on, vendor-neutral agent engineering course on the web. Instead of locking learners into one proprietary SDK, it walks through the Thought-Action-Observation loop, tool calling, and three major frameworks (`smolagents`, `LangGraph`, and `LlamaIndex`), finishing with a real benchmark assignment on Hugging Face Spaces and bonus units on observability and evaluation.

### 1.2 Hugging Face Model Context Protocol (MCP) Course (Verified Live)
- **Exact Title:** Hugging Face MCP Course (Model Context Protocol)
- **Provider:** Hugging Face (built in partnership with Anthropic)
- **Verified `url`:** `https://huggingface.co/learn/mcp-course`
- **Verified `startUrl`:** `https://huggingface.co/learn/mcp-course`
- **Cost Tier:** `free` (100% free; includes free fundamentals and completion certificates)
- **Effort:** ~9 to 12 hrs self-paced (3 to 4 hrs/week across Units 0 to 3)
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources` (or `personal-agents` if expanding builder options)
- **Why the Community Rates It Well:** Confirmed live on `huggingface.co/learn/mcp-course` and co-developed with Anthropic. Developers love it because it goes beyond high-level theory to show how to connect real MCP clients (Claude Desktop, VS Code, Cursor) to custom MCP servers and Gradio apps, ending with an end-to-end automated workflow server.

### 1.3 Hugging Face LLM Course
- **Exact Title:** Hugging Face LLM Course
- **Provider:** Hugging Face (`huggingface.co/learn`)
- **Verified `url`:** `https://huggingface.co/learn/llm-course`
- **Verified `startUrl`:** `https://huggingface.co/learn/llm-course`
- **Cost Tier:** `free` (100% free; no formal certificate program, all chapters, notebooks, and quizzes are open)
- **Effort:** ~25 to 40 hrs self-paced (6 to 8 hrs/week across chapters, easy to cherry-pick)
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources`
- **Why the Community Rates It Well:** The long-running gold standard for understanding how open-weight language models actually work under the hood (`Transformers`, `Datasets`, `Tokenizers`, `Accelerate`), now updated with modern modules on fine-tuning and building reasoning models.

### 1.4 A Smol Course (Notable Extra HF Learn Course)
- **Exact Title:** A Smol Course (Aligning Small Language Models)
- **Provider:** Hugging Face
- **Verified `url`:** `https://github.com/huggingface/smol-course`
- **Verified `startUrl`:** `https://huggingface.co/smol-course`
- **Cost Tier:** `free` (100% free open-source repo and hub)
- **Effort:** ~6 to 12 hrs self-paced
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources` (optional specialist pick)
- **Why the Community Rates It Well:** Loved by practical developers and small IT teams because every exercise runs on modest consumer hardware without expensive cloud GPU clusters. Teaches practical post-training (SFT, preference alignment/DPO, vision-language adaptation) for small models like SmolLM.
- **Other current Hugging Face Learn tracks noted (out of scope for workplace portal):** *LeRobot Robotics Course* (physical robotics) and *Context Course* (context engineering for code agents, worth watching as it matures).

---

## 2. Anthropic / Claude Academy (`academy.claude.com`)

Anthropic consolidated its former Skilljar catalog (`anthropic.skilljar.com`) into **`https://academy.claude.com`**. Courses are free to take, sign-in with a standard Claude account tracks progress and awards completion badges, and only hands-on developer exercises (Claude Code or API calls) require a paid Claude plan or API key.

### 2.1 AI Fluency: Framework and Foundations (Currently in Hub: Keep)
- **Exact Title:** AI Fluency: Framework and Foundations
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/collections/ai-fluency`
- **Verified `startUrl`:** `https://academy.claude.com/courses/ai-fluency-framework-foundations`
- **Cost Tier:** `free` (free with completion badge; 14 lessons + 1 quiz)
- **Effort:** ~4 hrs
- **Roles:** `staff`, `manager`, `executive`
- **Suggested Track:** `foundations`
- **Why the Community Rates It Well:** Teaches the vendor-neutral 4D Framework (Delegation, Description, Discernment, Diligence), including knowing when *not* to use AI. Calm, non-technical, and directly aligns with this portal's verification-first habits. Also offers free audience editions for educators, students, nonprofits, and small businesses.

### 2.2 Claude 101 (New Addition for Everyday Staff)
- **Exact Title:** Claude 101
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/courses/claude-101`
- **Verified `startUrl`:** `https://academy.claude.com/courses/claude-101`
- **Cost Tier:** `free` (free with completion badge; 13 lessons + 1 quiz)
- **Effort:** ~2.5 hrs
- **Roles:** `staff`, `manager`
- **Suggested Track:** `foundations` (or `personal-agents` as a workplace tool primer)
- **Why the Community Rates It Well:** Clear, zero-code walkthrough of everyday workplace features that map directly to this portal's concepts: Projects (Project Folders), Artifacts, Skills (Saved Checklists), Connectors (App Keycards), Research Mode, and task handoffs. A natural counterpart to Microsoft AB-730 and OpenAI's AI Foundations.

### 2.3 Building Effective Human-Agent Teams (Currently in Hub: Keep)
- **Exact Title:** Building Effective Human-Agent Teams
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/`
- **Verified `startUrl`:** `https://academy.claude.com/courses/building-effective-human-agent-teams`
- **Cost Tier:** `free` (free with completion badge)
- **Effort:** ~45 min
- **Roles:** `manager`, `staff`
- **Suggested Track:** `personal-agents`
- **Why the Community Rates It Well:** Short, focused module for supervisors and team leads covering delegation boundaries, human-in-the-loop review gates, and practical team workflow handoffs.

### 2.4 Introduction to Model Context Protocol (Currently in Code-Level: Keep)
- **Exact Title:** Introduction to Model Context Protocol
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/courses/introduction-to-model-context-protocol`
- **Verified `startUrl`:** `https://academy.claude.com/courses/introduction-to-model-context-protocol`
- **Cost Tier:** `free` (free with completion badge; 10 lessons + 1 quiz)
- **Effort:** ~1 hr
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources`
- **Why the Community Rates It Well:** Concise 1-hour technical primer directly from the creators of MCP covering client-server architecture, defining tools, resources, and prompts cleanly before moving into larger builds.

### 2.5 Claude Code in Action (New Addition for Builders)
- **Exact Title:** Claude Code in Action
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/courses/claude-code-in-action`
- **Verified `startUrl`:** `https://academy.claude.com/courses/claude-code-in-action`
- **Cost Tier:** `freemium` (course is 100% free with badge, 9 lessons + 1 quiz; running Claude Code locally requires a paid Claude plan or API key)
- **Effort:** ~1 hr
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources` (or `personal-agents` for folder-based tool users)
- **Why the Community Rates It Well:** Teaches practical terminal and IDE agent workflows (Explore, Plan, Code, Commit), persistent instructions via `CLAUDE.md`, context management (`/compact`, `/clear`), hooks, and subagents in just one focused hour.

### 2.6 Building with the Claude API (Optional Deep Builder Pick)
- **Exact Title:** Building with the Claude API
- **Provider:** Anthropic / Claude Academy
- **Verified `url`:** `https://academy.claude.com/courses/building-with-the-claude-api`
- **Verified `startUrl`:** `https://academy.claude.com/courses/building-with-the-claude-api`
- **Cost Tier:** `freemium` (course is free with badge, 67 lessons + 8 quizzes; live API labs require an API key)
- **Effort:** ~9 hrs
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources`
- **Why the Community Rates It Well:** Comprehensive developer curriculum covering prompt evaluation, tool use, retrieval, manual agent loops, and model selection (Haiku, Sonnet, Opus) for production apps.

---

## 3. OpenAI (`academy.openai.com` & `cookbook.openai.com`)

OpenAI Academy is free globally with any standard ChatGPT account (no paid Enterprise plan required). Learners who score 80%+ on course assessments earn digital badges and certificates. Note that individual OpenAI Academy course slugs include random IDs (such as `-juzjs`, `-bieml`, `-fcwe8`), so linking `url` to `https://academy.openai.com/home/courses` keeps links durable even if OpenAI refreshes course slugs.

### 3.1 OpenAI Academy: AI Foundations & Applied AI Foundations
- **Exact Title:** OpenAI Academy: AI Foundations & Applied AI Foundations
- **Provider:** OpenAI
- **Verified `url`:** `https://academy.openai.com/home/courses`
- **Verified `startUrl`:** `https://academy.openai.com/home/courses/ai-foundations-juzjs`
- **Cost Tier:** `free` (free with standard ChatGPT account; badges for 80%+ quiz score)
- **Effort:** ~2.5 to 3 hrs combined (AI Foundations: 60 to 75 min; Applied AI Foundations: 75 to 90 min)
- **Roles:** `staff`, `manager`
- **Suggested Track:** `foundations`
- **Why the Community Rates It Well:** Clean, bite-sized alternative for organizations running ChatGPT. Moves smoothly from basic prompting and context hygiene into breaking real workplace chores into repeatable multi-step workflows.

### 3.2 OpenAI Academy: Agents and Workflows
- **Exact Title:** OpenAI Academy: Agents and Workflows
- **Provider:** OpenAI
- **Verified `url`:** `https://academy.openai.com/home/courses`
- **Verified `startUrl`:** `https://academy.openai.com/home/courses/agents-and-workflows-bieml`
- **Cost Tier:** `free` (free with standard ChatGPT account; badge available)
- **Effort:** ~75 to 90 min
- **Roles:** `staff`, `manager`, `builder`
- **Suggested Track:** `personal-agents`
- **Why the Community Rates It Well:** Specifically teaches non-engineers and hybrid builders how to delegate multi-step tasks to agents, set clear context boundaries, insert review checkpoints, and maintain human oversight.

### 3.3 OpenAI Academy: Lead AI Adoption (AI Leadership)
- **Exact Title:** OpenAI Academy: Lead AI Adoption
- **Provider:** OpenAI
- **Verified `url`:** `https://academy.openai.com/home/courses`
- **Verified `startUrl`:** `https://academy.openai.com/home/courses/ai-leadership-fcwe8`
- **Cost Tier:** `free` (free with standard ChatGPT account)
- **Effort:** ~1 to 2 hrs
- **Roles:** `manager`, `executive`
- **Suggested Track:** `strategy-governance` (or paired with OpenAI Academy hub)
- **Why the Community Rates It Well:** Concise, zero-cost leadership track focused on translating pilots into real operating roadmaps and organization-wide adoption without vendor bloat.

### 3.4 A Practical Guide to Building Agents (Official Manual)
- **Exact Title:** A Practical Guide to Building Agents
- **Provider:** OpenAI
- **Verified `url`:** `https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/`
- **Verified `startUrl`:** `https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf`
- **Cost Tier:** `free` (free PDF and web guide, no login required)
- **Effort:** ~45 to 60 min read
- **Roles:** `builder`, `manager`, `executive`
- **Suggested Track:** `personal-agents` or `codeLevelResources`
- **Why the Community Rates It Well:** Frequently cited alongside Anthropic's *Building Effective Agents* as one of the clearest plain-English manuals on when *not* to build an agent, how to design single-agent vs. manager-worker orchestration, and how to layer practical guardrails before going live.

### 3.5 OpenAI Cookbook
- **Exact Title:** OpenAI Cookbook
- **Provider:** OpenAI
- **Verified `url`:** `https://cookbook.openai.com/`
- **Verified `startUrl`:** `https://github.com/openai/openai-cookbook`
- **Cost Tier:** `free` (100% open-source examples and notebooks; running code requires API credits)
- **Effort:** Reference library (~15 to 60 min per recipe)
- **Roles:** `builder`
- **Suggested Track:** `codeLevelResources`
- **Why the Community Rates It Well:** Practical, code-first reference library maintained by OpenAI engineers covering structured outputs, evals, agent handoffs, research agents, and Responses API / Agents SDK patterns.

---

## 4. Google (`grow.google`, `skills.google`, and Kaggle)

Important 2026 platform note: Google Cloud Skills Boost (`cloudskillsboost.google`) has consolidated under **Google Skills** (`https://www.skills.google/`), though legacy `cloudskillsboost.google/paths/118` URLs still redirect/resolve to the same path.

### 4.1 Google Skills: Introduction to Generative AI Learning Path (High-Priority Free Addition)
- **Exact Title:** Beginner: Introduction to Generative AI Learning Path
- **Provider:** Google Cloud / Google Skills
- **Verified `url`:** `https://www.skills.google/paths/118` (legacy mirror: `https://www.cloudskillsboost.google/paths/118`)
- **Verified `startUrl`:** `https://www.skills.google/paths/118`
- **Cost Tier:** `free` (100% free with any Google account; includes free Google Cloud Skill Badges)
- **Effort:** ~1 to 2 hrs total (short 5 to 45 min micro-courses covering GenAI, LLMs, Prompting, and Responsible AI)
- **Roles:** `staff`, `manager`, `executive`
- **Suggested Track:** `foundations`
- **Why the Community Rates It Well:** One of the fastest, cleanest, 100% free plain-English primers available from a major cloud lab. Replacing or pairing the paid Coursera *Google AI Essentials* card with this free official Google Skills path gives staff a zero-budget Google starting point with an official badge.

### 4.2 Google AI Essentials (Currently in Hub: Update URL & Cost Note)
- **Exact Title:** Google AI Essentials
- **Provider:** Grow with Google (hosted on Coursera)
- **Verified `url`:** `https://grow.google/ai-essentials/`
- **Verified `startUrl`:** `https://www.coursera.org/specializations/ai-essentials-google`
- **Cost Tier:** `paid` (~$49/mo Coursera subscription after 7-day free trial; financial aid available; included in Coursera Plus; most learners finish within 1 month or trial window)
- **Effort:** ~4 to 10 hrs self-paced
- **Roles:** `staff`
- **Suggested Track:** `foundations`
- **Why the Community Rates It Well:** Friendly, structured zero-code workplace overview taught by Google staff covering daily productivity, brainstorming, data tasks, and responsible use. Updating `url` from generic `grow.google/ai/` to `grow.google/ai-essentials/` and `startUrl` to the direct Coursera specialization makes onboarding cleaner.

### 4.3 Google Prompting Essentials (Companion or Optional Mention)
- **Exact Title:** Google Prompting Essentials
- **Provider:** Grow with Google (hosted on Coursera)
- **Verified `url`:** `https://grow.google/prompting-essentials/`
- **Verified `startUrl`:** `https://www.coursera.org/specializations/prompting-essentials-google`
- **Cost Tier:** `paid` (~$49/mo Coursera subscription after 7-day free trial; financial aid available)
- **Effort:** ~6 hrs self-paced
- **Roles:** `staff`, `manager`
- **Suggested Track:** `foundations` (recommend keeping *either* `Google AI Essentials` or combining mention inside one Grow with Google card so paid Coursera courses do not crowd out free resources)
- **Why the Community Rates It Well:** Teaches a memorable 5-step prompting framework (Task, Context, References, Evaluate, Iterate) that works across any AI tool, not just Gemini.

### 4.4 5-Day AI Agents Intensive Course with Google (Free Builder Intensive on Kaggle)
- **Exact Title:** 5-Day AI Agents Intensive Course with Google
- **Provider:** Google & Kaggle
- **Verified `url`:** `https://www.kaggle.com/learn-guide/5-day-agents`
- **Verified `startUrl`:** `https://www.kaggle.com/learn-guide/5-day-agents`
- **Cost Tier:** `free` (100% free self-paced Kaggle Learn guide, whitepapers, and codelabs)
- **Effort:** ~5 to 10 hrs (1 to 2 hrs per day across 5 modules)
- **Roles:** `builder`
- **Suggested Track:** `personal-agents`
- **Why the Community Rates It Well:** Built directly by Google ML researchers and engineers. Pairs concise daily whitepapers with runnable notebooks covering agent architecture, tools, memory, MCP, evaluation, and deployment using Gemini and Google's open-source Agent Development Kit (ADK).

### 4.5 Google Skills: Agentic AI & Agent Development Kit (ADK) / GEAR Program
- **Exact Title:** Develop Agents with Agent Development Kit (ADK) & GEAR Learning Paths
- **Provider:** Google Cloud / Google Skills
- **Verified `url`:** `https://www.skills.google/catalog?keywords=GEAR`
- **Verified `startUrl`:** `https://google.github.io/adk-docs/`
- **Cost Tier:** `freemium` (free digital courses, GEAR developer credits, and open-source ADK docs; some cloud sandbox labs require Google Skills credits)
- **Effort:** ~6 to 15 hrs self-paced
- **Roles:** `builder`
- **Suggested Track:** `it-leadership` or `codeLevelResources`
- **Why the Community Rates It Well:** Gives Google Cloud and Vertex AI teams a direct official path for production multi-agent architecture, MCP integration, and enterprise security using Google's open-source ADK.

---

## 5. Amazon Web Services (AWS)

AWS Skill Builder (`https://skillbuilder.aws`) requires only a free digital account (no credit card) for its self-paced Generative AI and Agentic AI learning plans.

### 5.1 AWS Skill Builder: Generative AI Learning Plan for Decision Makers (New Free Leadership Addition)
- **Exact Title:** Generative AI Learning Plan for Decision Makers
- **Provider:** Amazon Web Services (AWS Skill Builder)
- **Verified `url`:** `https://aws.amazon.com/training/learn-about/generative-ai/`
- **Verified `startUrl`:** `https://explore.skillbuilder.aws/learn/public/learning_plan/view/1909/generative-ai-learning-plan-for-decision-makers`
- **Cost Tier:** `free` (100% free with a free AWS Skill Builder account)
- **Effort:** ~3 to 4 hrs self-paced
- **Roles:** `executive`, `manager`
- **Suggested Track:** `strategy-governance`
- **Why the Community Rates It Well:** Non-technical, vendor-practical planning guide for directors and managers covering how to pick high-value use cases, estimate readiness, plan realistic timelines, and build an AI-ready organization without writing code. Balances Microsoft AB-731 in the governance/strategy track.

### 5.2 AWS Skill Builder: Free Generative AI & Agentic AI Learning Plans
- **Exact Title:** AWS Skill Builder: Generative AI & Agentic AI Learning Plans
- **Provider:** Amazon Web Services (AWS Skill Builder)
- **Verified `url`:** `https://aws.amazon.com/training/learn-about/generative-ai/`
- **Verified `startUrl`:** `https://skillbuilder.aws/`
- **Cost Tier:** `freemium` (core self-paced digital courses, Agentic AI Foundations, and selected micro-labs are free; interactive Cloud Quest / extended sandbox subscriptions are paid)
- **Effort:** ~4 to 12 hrs depending on track (Fundamentals of Generative AI, Agentic AI Foundations, or Developer Learning Plan)
- **Roles:** `builder`, `manager`
- **Suggested Track:** `personal-agents` or `it-leadership`
- **Why the Community Rates It Well:** Strong free cloud-builder option covering Amazon Bedrock, RAG, guardrails, multi-agent orchestration (including LangGraph, CrewAI, and Strands), MCP, and agent identity security.

### 5.3 AWS Certified AI Practitioner (AIF-C01) (Currently in Hub: Keep)
- **Exact Title:** AWS Certified AI Practitioner (AIF-C01)
- **Provider:** Amazon Web Services (AWS)
- **Verified `url`:** `https://aws.amazon.com/certification/certified-ai-practitioner/`
- **Verified `startUrl`:** `https://aws.amazon.com/certification/certified-ai-practitioner/`
- **Cost Tier:** `freemium` (free official prep plan on AWS Skill Builder; ~$100 proctored exam)
- **Effort:** ~15 to 25 hrs
- **Roles:** `builder`, `executive`, `manager`
- **Suggested Track:** `it-leadership`
- **Why the Community Rates It Well:** Respected, affordable cloud baseline credential where nearly a third of the exam focuses on Responsible AI, governance, privacy, and guardrails rather than just AWS product trivia.

---

## 6. DeepLearning.AI

DeepLearning.AI remains one of the most trusted independent educators in AI because its courses are concise, hype-free, and frequently co-taught with engineers from Anthropic, OpenAI, Google, and open-source maintainers.

### 6.1 AI for Everyone (Currently in Hub: Keep & Clean Up)
- **Exact Title:** AI for Everyone
- **Provider:** Andrew Ng / DeepLearning.AI
- **Verified `url`:** `https://www.deeplearning.ai/courses/ai-for-everyone/`
- **Verified `startUrl`:** `https://www.deeplearning.ai/courses/ai-for-everyone/`
- **Cost Tier:** `freemium` (free to audit core videos on Coursera; ~$49/mo subscription for graded quizzes and certificate)
- **Effort:** ~6 hrs self-paced
- **Roles:** `staff`, `manager`, `executive`
- **Suggested Track:** `foundations`
- **Why the Community Rates It Well:** Remains the single most recommended non-technical primer for executives, managers, and staff who want durable judgment on what AI can and cannot do, how to evaluate projects, and how to separate real workflow value from vendor hype. Note: recommend setting `costTier` to `freemium` (or keeping `free` with clear "Free to audit; optional paid cert" label) and using the canonical DeepLearning.AI course page for both `url` and `startUrl` rather than mixing in an unrelated YouTube playlist link.

### 6.2 Agentic AI & DeepLearning.AI Short Courses (Currently in Hub: Keep & Sharpen)
- **Exact Title:** Agentic AI (Andrew Ng) & DeepLearning.AI Short Courses
- **Provider:** DeepLearning.AI
- **Verified `url`:** `https://www.deeplearning.ai/short-courses/`
- **Verified `startUrl`:** `https://www.deeplearning.ai/courses/agentic-ai/`
- **Cost Tier:** `freemium` (many 1 to 2 hr short courses are free on `deeplearning.ai/short-courses/`; full *Agentic AI* course offers free preview/audit with DeepLearning.AI Pro ~$25/mo annual or Coursera subscription for certificates)
- **Effort:** ~10 hrs for *Agentic AI* (~1 to 2 hrs per standalone short course)
- **Roles:** `builder`, `manager`
- **Suggested Track:** `personal-agents`
- **Why the Community Rates It Well:** Andrew Ng's *Agentic AI* course distills the four core agentic design patterns (Reflection, Tool Use, Planning, Multi-Agent Collaboration) into clear, practical lessons with an emphasis on disciplined error analysis and evals. The companion short-course library lets builders test MCP, Agentic RAG, and eval tooling right in the browser.

---

## 7. Microsoft: Right-Sized Set (Trim 7 Down to 4)

Currently, `data/learning-hub.json` contains **7 Microsoft training/certification items across its 4 tracks**, making the portal read like a Microsoft catalog. Below is the exact audit of all 7 items with clear **KEEP (4 items, 1 per track)** and **TRIM / CONSOLIDATE (3 items)** recommendations.

### Audit of All 7 Current Microsoft Track Items

| # | Current Item in `data/learning-hub.json` | Current Track | Decision | Rationale |
| --- | --- | --- | --- | --- |
| 1 | **Microsoft Certified: AI Business Professional (AB-730)** | `foundations` | **KEEP** | Highest-relevance item for everyday office and public-sector staff in Microsoft 365 environments. Free study path, optional ~$99 exam, zero coding. |
| 2 | **Microsoft Certified: Azure AI Fundamentals (AI-901)** | `foundations` | **TRIM** | Overlaps heavily with AB-730 (foundations), AI-103 (Azure technical), Google Intro to GenAI (`skills.google/paths/118`), and AWS AIF-C01. Removing it immediately cures the Microsoft-heavy look at the top of the page. |
| 3 | **Microsoft Learn: Build AI Agents with Copilot Studio** | `personal-agents` | **TRIM / CONSOLIDATE** | Vendor-locked to Copilot Studio. Mention Copilot Studio briefly inside AB-730 or Applied Skills rather than giving it its own card alongside Microsoft's stronger open-source curriculum. |
| 4 | **AI Agents for Beginners (18-Lesson Curriculum)** | `personal-agents` | **KEEP** | Genuinely respected open-source GitHub course (`microsoft/ai-agents-for-beginners`), 100% free, runnable Python examples, strong Lesson 10 on production evals and observability. |
| 5 | **Microsoft Certified: AI Transformation Leader (AB-731)** | `strategy-governance` | **KEEP** | Distinct non-coding leadership path covering AI sponsorship and Microsoft Purview governance (free path, optional ~$99 exam). Sits in clean balance beside AWS Decision Makers and OpenAI Lead AI Adoption. |
| 6 | **Microsoft Applied Skills: Free Hands-On Lab Credentials** | `it-leadership` | **CONSOLIDATE (or Swap for #7)** | Great free hands-on labs, but having both Applied Skills and AI-103 puts two Microsoft items in `it-leadership`. See trade-off note below. |
| 7 | **Microsoft Certified: Azure AI Apps & Agents Developer Associate (AI-103)** | `it-leadership` | **KEEP (or Swap with #6)** | Replaces retired AI-102 as Microsoft's flagship cloud AI developer cert (free learning path, ~$165 exam). Pairs cleanly 1-to-1 with AWS AIF-C01 and Google ADK/Skills in `it-leadership`. |

### Recommended Final 4 Microsoft Items (Exactly 1 Per Track)

1. **`foundations` -> Microsoft Certified: AI Business Professional (AB-730)**
   - **Provider:** Microsoft Learn
   - **URL / `startUrl`:** `https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional`
   - **Cost Tier:** `freemium` (free study path; ~$99 optional exam)
   - **Effort:** ~15 to 20 hrs
   - **Roles:** `staff`, `manager`
   - **Why Keep:** Direct, practical workplace path for Microsoft 365 staff without any coding prerequisite.

2. **`personal-agents` -> AI Agents for Beginners (18-Lesson Curriculum)**
   - **Provider:** Microsoft GitHub
   - **URL:** `https://github.com/microsoft/ai-agents-for-beginners`
   - **Verified `startUrl`:** `https://microsoft.github.io/ai-agents-for-beginners/` (or keep Lesson 10 link `https://microsoft.github.io/ai-agents-for-beginners/10-ai-agents-production/` in playlists)
   - **Cost Tier:** `free`
   - **Effort:** ~8 to 15 hrs
   - **Roles:** `builder`
   - **Why Keep:** Broadly admired across the developer community as an open-source, runnable curriculum that covers planning, tool use, multi-agent patterns, and production observability.

3. **`strategy-governance` -> Microsoft Certified: AI Transformation Leader (AB-731)**
   - **Provider:** Microsoft Learn
   - **URL / `startUrl`:** `https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader`
   - **Cost Tier:** `freemium` (free study path; ~$99 optional exam)
   - **Effort:** ~15 to 25 hrs
   - **Roles:** `executive`, `manager`
   - **Why Keep:** Non-coding leadership sponsorship path that pairs cleanly with NIST AI RMF, AWS Decision Makers, and public-sector playbooks.

4. **`it-leadership` -> Microsoft Certified: Azure AI Apps & Agents Developer Associate (AI-103)** *(Swap option: Microsoft Applied Skills)*
   - **Provider:** Microsoft Learn
   - **URL / `startUrl`:** `https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/`
   - **Cost Tier:** `freemium` (free learning path; ~$165 optional exam)
   - **Effort:** ~40 to 60 hrs
   - **Roles:** `builder`
   - **Why Keep (and Swap Note):** Gives cloud architects one authoritative Azure engineering credential next to AWS AIF-C01 and PMI-CPMAI. **Alternative:** If the Learning Hub wants to lean even harder into free, hands-on credentials (echoing the `portfolioVsCert` note at the top of `/resources`), keep **Microsoft Applied Skills** (`https://learn.microsoft.com/en-us/credentials/browse/?credential_types=applied%20skills`, `free`, ~2 to 4 hrs per lab, covers Copilot Studio and Azure AI) as slot #4 instead of AI-103. Either choice trims Microsoft from 7 to 4.

*(Note: Keep **Microsoft WorkLab: 2026 Work Trend Index** in `playbookPillars` -> `team-leadership` as a research report, since it is benchmark workplace research rather than a Microsoft product course.)*

---

## Quick Verification Checklist of All Recommended URLs

| Provider | Resource | Primary `url` | Direct `startUrl` | Cost Tier |
| --- | --- | --- | --- | --- |
| Hugging Face | AI Agents Course | `https://huggingface.co/learn/agents-course` | `https://huggingface.co/learn/agents-course` | `free` |
| Hugging Face | MCP Course | `https://huggingface.co/learn/mcp-course` | `https://huggingface.co/learn/mcp-course` | `free` |
| Hugging Face | LLM Course | `https://huggingface.co/learn/llm-course` | `https://huggingface.co/learn/llm-course` | `free` |
| Hugging Face | A Smol Course | `https://github.com/huggingface/smol-course` | `https://huggingface.co/smol-course` | `free` |
| Anthropic | AI Fluency: Framework and Foundations | `https://academy.claude.com/collections/ai-fluency` | `https://academy.claude.com/courses/ai-fluency-framework-foundations` | `free` |
| Anthropic | Claude 101 | `https://academy.claude.com/courses/claude-101` | `https://academy.claude.com/courses/claude-101` | `free` |
| Anthropic | Building Effective Human-Agent Teams | `https://academy.claude.com/` | `https://academy.claude.com/courses/building-effective-human-agent-teams` | `free` |
| Anthropic | Intro to Model Context Protocol | `https://academy.claude.com/courses/introduction-to-model-context-protocol` | `https://academy.claude.com/courses/introduction-to-model-context-protocol` | `free` |
| Anthropic | Claude Code in Action | `https://academy.claude.com/courses/claude-code-in-action` | `https://academy.claude.com/courses/claude-code-in-action` | `freemium` |
| Anthropic | Building with the Claude API | `https://academy.claude.com/courses/building-with-the-claude-api` | `https://academy.claude.com/courses/building-with-the-claude-api` | `freemium` |
| OpenAI | Academy: AI Foundations & Applied AI | `https://academy.openai.com/home/courses` | `https://academy.openai.com/home/courses/ai-foundations-juzjs` | `free` |
| OpenAI | Academy: Agents and Workflows | `https://academy.openai.com/home/courses` | `https://academy.openai.com/home/courses/agents-and-workflows-bieml` | `free` |
| OpenAI | Academy: Lead AI Adoption | `https://academy.openai.com/home/courses` | `https://academy.openai.com/home/courses/ai-leadership-fcwe8` | `free` |
| OpenAI | A Practical Guide to Building Agents | `https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/` | `https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf` | `free` |
| OpenAI | OpenAI Cookbook | `https://cookbook.openai.com/` | `https://github.com/openai/openai-cookbook` | `free` |
| Google | Intro to Generative AI Learning Path | `https://www.skills.google/paths/118` | `https://www.skills.google/paths/118` | `free` |
| Google | Google AI Essentials | `https://grow.google/ai-essentials/` | `https://www.coursera.org/specializations/ai-essentials-google` | `paid` |
| Google | Google Prompting Essentials | `https://grow.google/prompting-essentials/` | `https://www.coursera.org/specializations/prompting-essentials-google` | `paid` |
| Google / Kaggle | 5-Day AI Agents Intensive Course | `https://www.kaggle.com/learn-guide/5-day-agents` | `https://www.kaggle.com/learn-guide/5-day-agents` | `free` |
| Google Cloud | ADK & GEAR Agentic AI Paths | `https://www.skills.google/catalog?keywords=GEAR` | `https://google.github.io/adk-docs/` | `freemium` |
| AWS | GenAI Learning Plan for Decision Makers | `https://aws.amazon.com/training/learn-about/generative-ai/` | `https://explore.skillbuilder.aws/learn/public/learning_plan/view/1909/generative-ai-learning-plan-for-decision-makers` | `free` |
| AWS | Skill Builder GenAI & Agentic AI Plans | `https://aws.amazon.com/training/learn-about/generative-ai/` | `https://skillbuilder.aws/` | `freemium` |
| AWS | AWS Certified AI Practitioner (AIF-C01) | `https://aws.amazon.com/certification/certified-ai-practitioner/` | `https://aws.amazon.com/certification/certified-ai-practitioner/` | `freemium` |
| DeepLearning.AI | AI for Everyone | `https://www.deeplearning.ai/courses/ai-for-everyone/` | `https://www.deeplearning.ai/courses/ai-for-everyone/` | `freemium` |
| DeepLearning.AI | Agentic AI & Short Courses | `https://www.deeplearning.ai/short-courses/` | `https://www.deeplearning.ai/courses/agentic-ai/` | `freemium` |
| Microsoft | AI Business Professional (AB-730) | `https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional` | `https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional` | `freemium` |
| Microsoft | AI Agents for Beginners (18 Lessons) | `https://github.com/microsoft/ai-agents-for-beginners` | `https://microsoft.github.io/ai-agents-for-beginners/` | `free` |
| Microsoft | AI Transformation Leader (AB-731) | `https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader` | `https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader` | `freemium` |
| Microsoft | Azure AI Apps & Agents Dev (AI-103) | `https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/` | `https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/` | `freemium` |
