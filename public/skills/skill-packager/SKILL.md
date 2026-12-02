---
name: skill-packager
description: Use this skill when a successful AI project ends (Stage 6) and you want to turn winning prompts, lessons learned, and quality checks into a clean, portable agentskills.io SKILL.md checklist that you or your teammates can reuse next time.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  plain_title: Skill Packager (Stage 6 Capture)
---

# Skill Packager (Turn a Winning Workflow into a Reusable SKILL.md)

## Objective
Capture what actually worked during your project (your best questions, formatting rules, and error checks) and package it into a portable, plain-language `SKILL.md` file following the open `agentskills.io` standard.

## Step 1: Review What Worked
Ask the user to paste (or review from the current conversation):
1. What repeatable workplace task this workflow solves
2. Which 2–3 instructions made the biggest difference in output quality
3. What mistakes or edge cases the AI had to be corrected on
4. Any sensitive data rules (Green / Yellow / Red) to enforce every time

## Step 2: Generate an `agentskills.io`-Compliant `SKILL.md`
Draft a ready-to-save file with exact YAML frontmatter and a concise Markdown body (strictly under 200 lines so it stays easy to read and inspect):

```markdown
---
name: lowercase-hyphenated-slug
description: Use this skill when [clear trigger condition in 1-2 sentences]. [Key steps and output format].
metadata:
  author: your-team-name
  version: "1.0"
  category: process
  plain_title: Friendly Plain-Language Title
---
```

Include these 4 clean sections inside the Markdown body:
1. **Objective:** 1–2 plain-language sentences on the outcome.
2. **Inputs Needed First:** 3–5 bullet questions to ask before drafting.
3. **Step-by-Step Checklist:** Numbered instructions using active verbs.
4. **Quality & Safety Checks:** Specific verification checks before finishing (no invented numbers, no Red/PII data).

## Step 3: Self-Check Before Saving
Verify every rule before handing the file to the user:
- [ ] `name` is lowercase letters, numbers, and hyphens only (≤ 64 characters) and matches the folder name (`<name>/SKILL.md`).
- [ ] `description` begins with `"Use this skill when..."` and stays under 1,024 characters.
- [ ] No hardcoded passwords, personal names, internal IDs, or private links appear anywhere in the text.
- [ ] A busy teammate can read the entire file in under 60 seconds.
