# Build Bigger Projects (the Bridge)

Status: first version built on 2026-11-30, 10 screens. Internal working name: the Bridge.

## 1. What it is

The third of four stages:

1. **The Course.** Step-by-step, in a chat tool, on a work laptop.
2. **Put AI to Work.** Research, chains, teams and scheduled work, mostly in the same chat tool.
3. **Build Bigger Projects.** AI works directly in a folder of files, using Claude Code, Codex or Antigravity, on the learner's own computer.
4. **The Field Guide (started; see `docs/FIELD_GUIDE_OUTLINE.md`).** Theory first: fleets, orchestration and third-party tools, taught with diagrams, videos and "teach me" prompts.

The Bridge is the last stage that tells the learner what to do. It teaches one small project, done properly, and then lets go.

## 2. Who it is for, and the guard rails

Office and city staff who finished Put AI to Work and are curious. Not developers.

- **Own computer, practice folder, made-up or public data.** Stated on the first screen and in the coach prompt.
- **Not on a work computer without a yes from IT.** Installing software and pointing AI at work files are IT decisions.
- **Desktop apps only.** No screen asks for a terminal.
- **Most cautious permission setting first.** The settings that remove every limit are named so they can be avoided.
- **You check behaviour, not code.** Every check is something a non-programmer can do by opening the result.

## 3. Screens

| Screen | Title | Carries over from | Leaves with |
| --- | --- | --- | --- |
| 0.1 | What Changes When AI Works in Your Files | Chat vs. agent | The "same idea, new name" table |
| 0.2 | Pick One Tool and Set It Up Safely | Tool setup and data safety | One tool on a practice folder, most cautious setting |
| 1.1 | Write the Project's House Rules | Standing instructions | AGENTS.md or CLAUDE.md, under 300 words |
| 1.2 | Plan Before It Builds | Plan-Before-Build | An approved, marked-up plan |
| 1.3 | Build in Small Pieces | The Trust Ladder, gates | A first working version |
| 1.4 | Undo and Save Points | Save Points | Two ways back |
| 2.1 | Bring Your Saved Checklists | SKILL.md | One starter skill working in the project |
| 2.2 | Helpers and Side-by-Side Work | Teams and fleets | One job handed to a subagent |
| 2.3 | Check It Like a Manager | The ten-minute review | Three tests, run by the learner |
| Finish | Finish One Project and Hand It Over | The operating plan | A finished folder and a hand-over note |

## 4. What was built

- **Shared player.** Put AI to Work's page became `GuidedSectionPlayer`, driven by `createSection` in `src/lib/guidedSection.ts`. Both sections use it.
- **Tool map.** `data/agent-tool-map.json`: nine topics by three tools, each with an official link.
- **Starter skills (2 new):** `project-instructions-writer`, `agent-build-reviewer`. Screen 1.2 reuses `plan-before-build`.
- **Worked examples (3 new):** the house rules file, a plan marked up before building, and a build review that finds two wrong category counts behind a correct total.
- **No new practice files.** The project uses the complaint log and its answer key.

## 5. Tool facts, checked 2026-11-30

Read from official pages by three research passes. Full detail is in `data/agent-tool-map.json`.

| Topic | Claude Code | Codex | Antigravity |
| --- | --- | --- | --- |
| Gentlest way in | Code tab in the Claude desktop app | Codex in the ChatGPT desktop app | Antigravity App, Knowledge Work layout |
| Cost | Paid plan (Pro and above) | Every ChatGPT plan, including Free | Free with a personal Google account |
| House rules file | CLAUDE.md (reads AGENTS.md if no CLAUDE.md) | AGENTS.md | AGENTS.md or GEMINI.md |
| Most cautious setting | Manual | Ask for approval | Request Review |
| Setting to avoid | Bypass permissions | Full access | Turbo |
| Planning | Plan mode | /plan | /plan, Implementation Plan |
| Undo | Checkpoints, /rewind | Revert in the review pane (needs Git) | Undo on an earlier turn |
| Skills folder | `.claude/skills/` | `.agents/skills/` | `.agents/skills/` |

### Not confirmed

These are marked `verified: false` and show a "Not confirmed" tag on the page:

- **Codex, opening a folder:** the official pages do not give exact button names.
- **Codex, plan mode:** what it blocks is not documented, so the prompt also says "do not change any files yet".
- **Antigravity, undo in the App:** seen in a search summary and a passing mention, not on an App help page.

Also not confirmed, and so left off the site: which permission mode each app starts in by default; Google AI Pro and Ultra prices; ChatGPT Free usage limits for Codex.

The Codex documentation now redirects from developers.openai.com to learn.chatgpt.com. The site links to the developers.openai.com address.

## 6. Not yet done

- Nobody has run the ten screens in any of the three tools. The prompts are written from the documentation, not from a recorded session.
- The worked examples are illustrations, labelled as such.
- No images or videos. Prompts are in `docs/IMAGE_PROMPTS.md`.
- The Field Guide has been started. The last screen links to it.
