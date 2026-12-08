---
title: "Example: a plain-language spec for an equipment sign-out tracker"
intro: "The mini-app-spec skill, run on the practice spreadsheet equipment-checkout-log.csv (40 equipment loans from September and October 2026)."
skill: mini-app-spec
---

## What I learned from your log
Your sheet has 10 columns and 40 loans (CO-001 to CO-040). Three things it can't tell me, so please confirm:
- **Who fills it in, and who reviews it?** I've assumed the front desk records loans and returns, since Policy FR-01 section 9.3 says items are picked up and returned there. `[Confirm]`
- **Who signs off on damage?** Nobody is named in the log. `[Confirm]`
- **Where will the tracker live?** Inside your Microsoft 365 (for example Microsoft Lists) or a separate practice tool? `[Confirm]`

## 1. Purpose and version 1 boundary
**One-sentence purpose:** replace the shared checkout spreadsheet with a simple sign-out tracker, so the front desk can see at a glance what is out, who has it, and what is overdue.

**In version 1:**
- Sign items out
- Record a return and the condition
- See everything that is still out, with overdue items flagged
- Search past loans by item or borrower

**Not in version 1 (later, maybe):** email reminders, automatic late-fee bills, connecting to the room booking system, and different permission levels for different staff.

## 2. The information each loan needs

| Field | Type | Required? | Example | What the tracker checks |
|---|---|---|---|---|
| Checkout ID | Automatic | Yes | CO-041 | Filled in by the tracker, never typed |
| Date out | Date | Yes | 2026-10-29 | Defaults to today |
| Item | Choice | Yes | Folding chairs | Pick from a fixed list (see below) |
| Quantity | Number | Yes | 35 | Whole number, 1 or more |
| Borrowed by | Person | Yes | Lionel Brandt | Pick from a staff or group list |
| For (program or event) | Choice | Yes | Youth Soccer | Pick from a list; add new events as needed |
| Due back | Date | Yes | 2026-10-31 | No earlier than Date out; no more than 7 days later (FR-01 9.3) |
| Date returned | Date | At return | 2026-10-31 | Blank while the item is out |
| Condition on return | Choice | At return | Good | Good, Needs cleaning, or Damaged |
| Notes | Text | If damaged | Torn carry bag | Required when Condition is Damaged |

**Why "Item" must be a pick-list:** your log spells the same things different ways: "Chairs (folding)" and "Folding chairs", "Canopy Tent" and "Canopy tent", "PA System" and "PA system". A fixed list stops that: Folding tables, Folding chairs, Canopy tent, PA system, Projector, Soccer goal set, Cone set, Cooler (the same 8 items as FR-01 section 9.1).

## 3. Simple rules
- **Overdue:** anything with no return date after its Due back date shows a red "Overdue" label. Right now that would be CO-037, CO-038, CO-039 and CO-040, all due between October 28 and 31, 2026.
- **Returned late** is worked out from the dates, not typed in Notes. Your log marks 6 loans "Returned late", but CO-006 (due September 17, returned September 20) was also late and isn't marked.
- **Condition is required** before a return can be saved.

## 4. The 3 screens
1. **Equipment List (home screen, showing what's out):** a list of open loans showing item, quantity, borrower, due date and an Overdue label. Search box plus filters for item and "overdue only".
2. **Sign-Out Form:** one short form. Sign-out fields first; return fields (date returned, condition, notes) appear when you mark it returned. Helper text under Due back: "7 days at most."
3. **Mark Returned:** the full loan record, a "Mark returned" button, and the date and person for each change.

## 5. Starter prompt to paste into your builder
```
Build a simple equipment sign-out tracker for a parks department front desk.
Use only the fields, pick-lists and rules below. Three screens: an Equipment
List (what's out) with an Overdue label and filters, a Sign-Out Form, and a
Mark Returned screen with a "Mark returned" button. Item must be a pick-list of:
Folding tables, Folding chairs, Canopy tent, PA system, Projector, Soccer goal
set, Cone set, Cooler. Due back cannot be more than 7 days after Date out.
Load 10 rows of made-up sample data. Don't add email, fees or extra features.
```

## Before you invite anyone
- [ ] **Dummy data only while testing.** Use made-up names until it's approved. Real borrower names stay in your work systems, not a practice tool.
- [ ] **Who can do what:** decide who can view, add, edit or delete loans.
- [ ] **Test with 5 to 10 fake loans** first, including one overdue and one damaged.
- [ ] **Export works:** check you can download all loans to Excel.
- [ ] **One owner named** to look after the tracker and retire it if it's no longer needed.
