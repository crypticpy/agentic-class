---
title: "Example: a finished Project Brief"
intro: "The project-scaffolder skill, run on Jordan's idea of turning the practice Facility Booking Policy (facility-booking-policy.pdf) into a quick-reference card and quiz."
skill: project-scaffolder
---

## Jordan's answers to the 5 intake questions

1. **Goal & audience:** New front-desk staff. They should be able to answer common booking questions correctly without hunting through the full policy.
2. **Format:** A one-page quick-reference card for the desk, plus a short quiz to check they've got it.
3. **Deadline & effort:** Before the spring booking rush, exact date not set yet. A few hours spread over two weeks.
4. **Sources:** The Facility Rental and Equipment Loan Policy (FR-01) PDF. Maybe the volunteer handbook excerpt. The booking system has real renter names and payment details, so I'd rather not touch it.
5. **Good looks like / out of scope:** Every fact matches the policy. New staff actually use it. Leave out training videos and anything about volunteers for now.

## 1. Recommended folder layout

- `00_Project_Brief.md` — this brief, plus decisions as we make them
- `01_Sources/` — a clean copy of the FR-01 policy PDF (current version only)
- `02_Research_and_Notes/` — facts pulled from the policy, each with its section number
- `03_Drafts_and_Critique/` — card and quiz drafts, plus AI Council feedback
- `04_Final_Deliverable/` — the approved card, the approved quiz, and a saved `SKILL.md`

## 2. Project_Brief.md

```
# Project Brief: Booking Policy Quick-Reference Card and Quiz

## Bottom Line Goal
Give new front-desk staff a one-page card and a short quiz on
Policy FR-01 so they answer booking questions correctly during
the spring booking rush.

## Target Audience & Tone
New front-desk staff at the Cedar Hollow Community Center.
Plain, calm, scannable. No policy jargon without a short explanation.

## Inputs & Data Safety Level
- Policy FR-01 (facility-booking-policy.pdf): Green, practice file.
- Volunteer handbook excerpt: Green, probably not needed. [TBD]
- Live booking system: Red (renter names, contact and payment
  details). Do not upload or connect.

## Success Criteria
- Every fee, deposit, and day count matches FR-01 and shows its
  section number.
- The card fits on one page.
- A new staff member can find any answer on the card in under a minute.
- The quiz covers each section on the card.
- The policy owner has checked the card before it is printed. [TBD]

## Out of Scope for This First Version
- Volunteer rules, training videos, and a printed handbook.
- Changing or interpreting the policy itself.

## Open Questions to Resolve
- Exact date of the spring booking rush. [TBD]
- Who signs off on accuracy (Facility Bookings Office?). [TBD]
- How many quiz questions, and paper or online? [TBD]
```

## 3. Milestone checklist

- [ ] Frame & compare 2–3 options (one card vs. card plus cheat-sheet vs. FAQ page)
- [ ] Audit sources (clean policy snapshot vs. live booking system)
- [ ] Gather cited facts from FR-01 in an AI notebook that only answers from the policy
- [ ] Test the card outline with the AI Council (four critics)
- [ ] Approve a numbered plan for the card before anything is built
- [ ] Build the card (then the quiz), verify every number against FR-01, and save the steps that worked as a Saved Checklist (Skill)

> Nothing is drafted yet. Once you're happy with this brief, save it as `00_Project_Brief.md` and we'll start on the source audit.
