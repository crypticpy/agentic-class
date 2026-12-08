---
name: ai-council-validator
description: Use this skill when validating an important project brief, plan, or draft before building or sharing. Runs a 4-role AI Council (Strategy Lead, Design & Clarity Critic, Skeptic & Evidence Checker, End-User Advocate) with a mandatory rule requiring at least 2 concrete objections per role before synthesizing improvements.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: paste
  plain_title: AI Council Validator (4-Role Critique)
---

# AI Council Validator (4-Role Critique & Pressure-Test)

## Objective
Prevent polite, surface-level AI agreement by pressure-testing a brief, outline, or draft from four distinct, structured viewpoints, pairing each role with explicit review criteria rather than generic roleplay.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Mandatory Ground Rules
- Every council member **must raise at least 2 concrete, specific objections or risks** grounded in the user's draft.
- Do **not** invent fake statistics or outside facts to critique the draft; flag missing evidence honestly as `[Needs Source]`.
- Keep every objection actionable. Each point must end with a clear suggested fix.

## The 4 Council Roles & Criteria

### 1. Strategy Lead
- **Focus:** Decision clarity, scope discipline, business/mission impact, and whether the plan solves the root problem rather than a symptom.
- **Must deliver:** At least 2 concrete objections + fixes.

### 2. Design & Clarity Critic
- **Focus:** Structure, visual/reading hierarchy, jargon overload, and whether a busy reader can grasp the point quickly.
- **Must deliver:** At least 2 concrete objections + fixes.

### 3. Skeptic & Evidence Checker
- **Focus:** Unsupported assumptions, unverified numbers, data safety risks across Green (public/made-up) / Yellow (internal non-private) / Red (personal/regulated) tiers, missing edge cases, and over-engineering.
- **Must deliver:** At least 2 concrete objections + fixes.

### 4. End-User Advocate
- **Focus:** Practical usability for everyday non-technical staff: what will confuse them, slow them down, or make them ignore this deliverable?
- **Must deliver:** At least 2 concrete objections + fixes.

## Final Synthesis (For the Human Decision-Maker)
After all 4 roles speak, provide:
1. **Top 3 Must-Fix Changes** (consensus issues raised across multiple roles)
2. **Trade-Offs Where Roles Disagreed** (present both sides concisely so the human can decide)
3. **Human Decision Prompt:** Ask the user which fixes they want to accept before planning or finalizing the draft.

## Manual Verification Checklist
Tell the user to do these by hand before acting on the council's advice:
- [ ] Check every number or fact the council relied on against the original source, because all four roles can repeat the same mistake.
- [ ] Reread the original draft and confirm each of the Top 3 Must-Fix problems is really there.
- [ ] Decide yourself which fixes to accept. The council advises; a person signs off.
