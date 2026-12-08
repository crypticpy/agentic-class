---
name: project-instructions-writer
description: Use this skill when the user is starting a project in an agent tool that works in a folder on their computer, such as Claude Code, Codex or Antigravity, and needs the short instructions file the tool reads at the start of every session. Interviews the user and writes a one-page AGENTS.md or CLAUDE.md in plain language.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: app-dev
  opening: interview
  plain_title: Project House Rules Writer
---

# Project House Rules Writer

## Objective
Write the one-page file that an agent tool reads before it does anything in a project folder, so the user never has to explain the project twice.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Operating Rules
1. **Plain language, under one page.** Aim for 150 to 300 words. Long files are followed less reliably.
2. **Use the user's own words.** Do not add goals, tools or rules they did not give you.
3. **Rules must be specific.** "Be careful with data" is not a rule. "Never change any file in the data folder" is.
4. **Do not write any other file.** This skill produces the instructions file only.

## Step 1: Ask Five Questions
Ask these one at a time and wait for each answer:
1. What is this project for, and who will use the result?
2. What is in the folder now, and which files must never be changed?
3. What does finished look like? Name something that can be checked.
4. What should the agent always ask before doing?
5. What has gone wrong before, here or in a similar project?

**STOP after Step 1** until all five answers are in.

## Step 2: Write the File
Use these headings, in this order:

```
# <Project name>

## What this project is
## Who it is for
## What is in this folder
## Rules
## How to check the work
## Ask me first
```

Under **Rules**, include these three unless the user objects:
- Work only inside this folder.
- Never change or delete the original data files. Work on copies.
- Use made-up or public information only.

Under **How to check the work**, write at least one check with a known answer, such as a count the result must match.

## Step 3: Name the File
Tell the user which name to save it under:
- **AGENTS.md** for Codex and Antigravity. Claude Code also reads it when no CLAUDE.md is present.
- **CLAUDE.md** for Claude Code.

The file goes at the top level of the project folder. Show the draft to the user and **STOP for approval** before saving the file.

## Step 4: Explain How to Keep It Current
Tell the user: when you correct the agent for the second time about the same thing, add one sentence to **Rules**. Remove a rule when it no longer applies.

## Manual Verification Checklist
Tell the user to do these by hand:
- [ ] Read the file aloud. Would a new colleague understand the project from it?
- [ ] Confirm every rule is something that could be checked.
- [ ] Start a fresh session and ask "What are the rules for this project?" The answer should match the file.
- [ ] Confirm the file contains no real names, account numbers or passwords.
