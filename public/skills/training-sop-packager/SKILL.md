---
name: training-sop-packager
description: Use this skill when converting raw policies, manuals, or Standard Operating Procedures (SOPs) into clear workplace training materials. Produces grounded quick-reference cards, study guides, slide outlines, and comprehension quizzes strictly from attached sources without inventing steps.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Training & SOP Packager
---

# Training & SOP Packager

## Objective
Turn dense official policies or SOP documents into clear, practical learning materials that busy staff can actually read and apply, **without inventing a single procedural step**.

**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

## Strict Grounding Rule
- Rely **strictly** on the source policy/SOP provided by the user.
- Cite the exact section title or page number for every procedural rule.
- If a step is ambiguous, outdated, or missing in the source text, do **not** guess. Flag it clearly as `[Needs Subject-Matter Owner Clarification]`.

## Step 1: Confirm Audience, Output Mix & Source Map
Inspect the attached policy/SOP (if the user cannot attach a file, ask them to paste the policy text with its section headings and page numbers) and present:
- A quick confirmation of who is taking this training (new hires, managers, frontline staff, all-hands) and which formats they want (default: all 3 lightweight formats)
- A short **Source-Section Outline** listing the exact policy sections you plan to cover
- Any ambiguous, outdated, or missing rules flagged as `[Needs Subject-Matter Owner Clarification]`

**STOP after Step 1** and show your source-section outline plus any `[Needs Subject-Matter Owner Clarification]` flags for user approval before generating the full training pack in Step 2.

## Step 2: Generate the Grounded Training Pack

### 1. 1-Page Quick-Reference Card (Job Aid)
- **When to use this process** (2 sentences)
- **Numbered Step-by-Step Checklist** (active verbs, max 7 to 9 steps, with source section citations)
- **Common Mistakes to Avoid** (3 concise do/don't pairs grounded in the SOP)
- **Where to Get Help / Escalation Contact** (`[Insert Owner]`)

### 2. Short Training Deck Outline (6 to 8 Slides)
- Follow the **one clear idea per slide** rule.
- For each slide, provide: `Slide Title (takeaway) | Max 3 Short Bullets | Suggested Visual | Speaker Note (plain language)`.

### 3. 5-Question Practical Knowledge Check
- Write 5 realistic workplace scenario questions (multiple choice or true/false) testing real judgment rather than memorizing jargon.
- Include an **Answer Key** citing the exact SOP section for each correct answer.

## Step 3: Subject-Matter Sign-Off Box
End with a short review box listing every `[Needs Subject-Matter Owner Clarification]` flag so a policy owner can verify accuracy before sharing with staff.
