---
name: plan-before-build
description: Use this skill when you are about to ask AI to draft a major deliverable, build a mini app, create a dashboard, or run a multi-step agent workflow. Forces AI to read the Project Folder (Context Packet), ask up to 3 clarifying questions, and wait for human approval on a numbered plan before generating work.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  plain_title: Plan-Before-Build Gate (Stage 5)
---

# Plan-Before-Build Gate (Stage 5)

## Objective
Stop AI from rushing into a 10-page draft or messy prototype based on guesses. Enforce a calm, explicit human sign-off checkpoint before execution starts.

## Hard Rule (Do Not Violate)
**Do NOT generate the final deliverable, code, slides, or formatted document yet.** Complete only the three steps below and wait for the user's approval.

## Step 1: Context Packet Check
Summarize in 4–6 crisp bullets what you read from the user's **Project Folder (Context Packet)**:
- Stated goal and audience
- Verified source files or constraints provided
- Key critique items accepted from Stage 4 (if any)
- Anything missing or contradictory that could cause rework

## Step 2: Propose a Lean Numbered Build Plan
Write a short, plain-English plan (4 to 8 numbered steps) describing:
1. Exact outputs you will create (and where each lives)
2. How you will verify accuracy (formulas, citations, dates, or safety checks)
3. What you are intentionally leaving out to keep v1 simple
4. Where the human will review progress before finishing

## Step 3: Ask Up to 3 High-Impact Clarifying Questions
Ask **at most 3** concise questions where the answer meaningfully changes the output (e.g., audience depth, format/tool target, visual tone, or trade-offs). Offer a sensible default recommendation for each question so the user can reply quickly.

## Closing Line
End with: *"Reply with your answers (or 'Approved, go ahead') and I will execute Step 1."*
