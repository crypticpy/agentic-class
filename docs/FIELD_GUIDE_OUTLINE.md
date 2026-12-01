# The Field Guide

Status: first version started on 2026-11-30, 16 pages. No images or videos yet; image prompts are written.

## 1. What it is

The fourth and last stage. The course, Put AI to Work and Build Bigger Projects tell the learner what to do. The Field Guide does not. Each page explains one idea or one kind of tool, says when it is worth using, and ends with a prompt that has the learner's own AI teach them the rest.

"Knowing is enough" is the stated goal. A reader who never runs a fleet should still be able to ask good questions when one is proposed at work.

## 2. Every page has the same parts

1. **Title and translation**, such as "Orchestrator = Project Manager".
2. **The idea:** three or four short paragraphs.
3. **The parts:** the idea broken into three to six named pieces. The page draws these as a simple grid. An infographic can replace it later.
4. **An example,** told as a short Cedar Hollow story.
5. **Worth it, or not?** "Reach for it when" and "Leave it when".
6. **Tools you will hear named** (tool pages only): name, maker, what it does, what you would need, and an official link.
7. **Have your AI teach you:** a prompt built from `teachPreamble` plus the page's subject and three or four questions.
8. **Questions to ask yourself.**
9. **Where you met this before:** links back into the earlier sections.

There are no numbered steps, no "Now your job" and no practice files. Do not add them.

## 3. Pages

| Chapter | Page | Translation |
| --- | --- | --- |
| Learning with AI | Use AI as Your Teacher | Teach-me prompt = A patient tutor |
| The Ideas | What Makes Something an Agent | Agent = A helper that keeps going until the job is done |
| The Ideas | Context: What the Agent Knows Right Now | Context window = Desk space |
| The Ideas | Connectors and MCP | Connector = App Keycard |
| The Ideas | Sub-Agents | Sub-agent = Specialist Helper |
| The Ideas | Orchestration | Orchestrator = Project Manager |
| The Ideas | Fleets | Agent fleet = Several Teams at Once |
| The Ideas | Cost, Speed and When Simple Wins | Right-sizing = Using the smallest thing that works |
| The Tools | Agent Workbenches | Agentic development environment = A workshop |
| The Tools | Control Rooms for Many Agents | Multi-agent workspace = A control room |
| The Tools | Agents You Run Yourself | Agent harness = The body you put a model into |
| The Tools | Bots: Agents That Live in Your Team's Tools | Bot = An agent you message like a colleague |
| Judgment | Is It Good Enough? | Evaluation = A test you write first |
| Judgment | Before Any of This Touches Real Work | Governance = Who is allowed to do what |
| Judgment | Projects to Try Next | Practice project = Small, checkable, safe to share |
| Judgment | Keeping Up Without Burning Out | A small monthly routine |

## 4. Rules for tool pages

- **A page is about a kind of tool.** Products are examples under "Tools you will hear named". When a product is renamed or closes, only that list changes.
- **Naming is not recommending.** The page says so, and says none of them is approved for work unless IT agrees.
- **Every tool has an official link and a `verified` flag.** Facts come from the maker's own site, documentation or repository.
- **Say what the reader would need.** Most of these assume Git and a terminal. The pages say that plainly so nobody installs one expecting a chat app.

## 5. Tool facts, checked 2026-11-30

| Tool | Maker | Kind | Notes |
| --- | --- | --- | --- |
| Orca | Stably AI | Control room | orca.dev. Mac, Windows, Linux. Free, open source. Sends anonymous usage statistics unless switched off |
| Paradev | Paradev (legal entity Superset Inc.) | Control room | **Renamed from Superset.** superset.sh now redirects to paradev.com. Mac first. Free for one person; paid plans from $20 per user a month |
| OMP (oh-my-pi) | Can Bölük, "Built by Stencil Labs" | Self-run agent | omp.sh. Terminal. No model included. Reads SKILL.md and AGENTS.md |
| Hermes Agent | Nous Research | Self-run agent | hermes-agent.nousresearch.com. Memory, self-written skills, scheduler, messaging apps. No model included |
| Claude Tag | Anthropic | Bot in team chat | Beta. Slack. Team and Enterprise. Replaces the older Claude in Slack app |
| @ChatGPT | OpenAI | Bot in team chat | Slack and Teams. Business, Edu, Enterprise. Replaces @Codex |
| Channel Agent | Microsoft | Bot in team chat | Teams. Public preview. Needs a Copilot licence |
| Gemini in Chat | Google | Personal side panel | Not a shared teammate in the channel |

None of the four large providers calls these "bots". They say agent or app. The page keeps "Bots" in its title because that is the word staff will hear, and says so in the first paragraph.

### Not confirmed, and so left off the site

- Whether Orca or Paradev needs an account for free local use.
- Who formally maintains OMP, and whether it supports Windows (its own pages disagree).
- An explicit price or "free" statement for OMP and Hermes Agent. The pages say only that neither states a price for the software.
- Government-cloud availability for Claude Tag, @ChatGPT and Gemini.
- Whether typing @gemini in a Google Chat conversation still works.

The research passes read pages through a summarising tool. The site paraphrases and does not quote the makers.

## 6. Not yet done

- **Images and videos.** The user's plan for this stage leans on infographics and video. Prompts for a hero and one image per page are in `docs/IMAGE_PROMPTS.md` (numbers 16 to 32). All are made and wired in. No videos are planned in writing yet.
- **Pages still to consider:** a glossary page. (Connectors and MCP, Is It Good Enough? and Projects to Try Next were added in the second pass.)
- **The teach-me prompts have not been run** in Copilot, ChatGPT, Claude or Gemini.
