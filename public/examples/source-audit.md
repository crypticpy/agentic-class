---
title: "Example: a source audit (snapshot or live?)"
intro: "The source-connector-auditor skill, run on the sources for Jordan's booking-card project: the practice policy PDF, the volunteer handbook excerpt, and the live booking system."
skill: source-connector-auditor
---

## Jordan's source list (pasted from Project_Brief.md)

- Policy FR-01, the Facility Rental and Equipment Loan Policy (PDF)
- The volunteer handbook excerpt (PDF), in case it has anything useful
- The live booking system. "It would be handy if the AI could just look things up in there."

## What I found for each source

- **Policy FR-01:** owned by the Facility Bookings Office. Effective January 1, 2027, next review December 2027, so it rarely changes. It holds rules and fees only, no personal details.
- **Volunteer handbook excerpt:** owned by Volunteer Services. 2027 edition. It covers volunteer sign-up, age rules and shift check-in, not room bookings, so it doesn't answer any question the card needs to answer.
- **Live booking system:** owner not confirmed `[TBD]`. It changes every day and holds real renters' names, contact details and payments. The card describes the *rules*, which live in the policy, not in individual bookings.

## 1. Source inventory

| Source | Safety Tier | Recommended Method | Prep Step |
|---|---|---|---|
| Policy FR-01 (PDF) | Green (practice file) | Clean snapshot | Check it's the version effective January 1, 2027; save one copy to `01_Sources/` |
| Volunteer handbook excerpt (PDF) | Green (practice file) | Leave out for now | None. Keep it out of the workspace so it can't mix volunteer rules into booking answers |
| Live booking system | Red (personal and payment details) | No Connector (App Keycard) | Don't connect it or download anything from it. Write made-up practice scenarios for the quiz instead |

**Recommendation: use a clean snapshot of the policy PDF.** This is a one-off project built from a document that rarely changes, and every fact needs to be checked against a section number. A live Connector (App Keycard) only earns its place when data changes often and a live link saves you repeating the same work every week. Neither is true here, and the booking system would bring Red data into the project for no benefit.

## 2. Scrubbing checklist

- [ ] Policy FR-01: nothing to remove. It has no personal details, and the only names and numbers are the office contact in Section 11.1.
- [ ] Confirm there's no older or draft copy of the policy in the folder, so the AI can't quote out-of-date fees.
- [ ] Booking system: nothing goes in. No renter names, phone numbers, emails, addresses, booking IDs or payment details.
- [ ] Quiz scenarios: use invented renters ("a resident booking the Maple Room"), never real bookings.

## 3. Recommended workspace setup

**A Grounded Notebook** (an AI notebook that only answers from the files you give it), with Policy FR-01 as the only file. Answers then point back to the exact section, which is what makes the card easy to verify. An ordinary AI chat would work for the wording, but it can't show where each fact came from. You don't need an AI assistant that takes actions for you: nothing gets sent, booked or changed.

If the team ever wants a live link to the booking system for a different project, start it view-only, in Manual/Checkpoint mode (the AI shows you every change before making it), and pointed at one list. Never the whole system.

## 4. Two questions to confirm before we start gathering facts

1. Is FR-01 (effective January 1, 2027) the version front-desk staff will be working from during the spring rush, or is an update expected first?
2. Are you happy to leave the volunteer handbook out entirely for this first version? Default: yes, and revisit if new staff also handle volunteer check-in.
