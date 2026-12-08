---
name: meeting-action-extractor
description: Use this skill when turning rambling meeting notes or transcripts into a clean Decisions, Action Items, and Parking Lot log. Separates approved decisions from brainstormed ideas, converts relative dates into exact calendar dates, flags ownerless tasks, and marks commitments made for absent teammates as [Confirm with Absent Owner].
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Meeting Notes to Action & Decision Log
---

# Meeting Notes to Action & Decision Log

## Objective
Turn messy meeting notes into a scannable 1-page recap that clearly separates approved decisions, owner-and-date action items, and parking-lot ideas, without inventing commitments or misassigning absent teammates.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Accuracy & Commitment Rules
1. **Separate Approved Decisions from Brainstorming:** Only list an item under **Decisions Made** if the notes clearly state it was agreed or approved. Move jokes, side ideas, and "maybe later" comments to the **Parking Lot**.
2. **Convert Relative Dates Carefully:** Use the exact **Meeting Date** to translate phrases like `"this Thursday"` or `"next Thursday"` into real calendar dates (`YYYY-MM-DD`), and flag any ambiguous date (`"next Thursday"`) as `[Confirm Exact Date]`.
3. **Never Guess Missing Owners:** When notes say `"someone should..."`, list the task with `[Needs Owner]` and `[Needs Due Date]` rather than assigning a random attendee.
4. **Flag Absent-Teammate Commitments:** Cross-check the Attendee vs. Absent list. If the room volunteered an absent coworker for a deliverable, mark it `[Confirm with Absent Owner]` before sending the recap!

## Step 1: Meeting Fact & Commitment Audit
Inspect the pasted meeting notes and report:
- Meeting Date, Attendees, and Absent list
- Approved decisions vs. unapproved ideas spotted
- Orphan tasks missing an owner or due date (`[Needs Owner]`)
- Ambiguous relative dates or commitments made for an absent teammate

**STOP after Step 1** and ask the user to confirm owners, exact dates, and any absent-teammate flags before producing the clean recap email in Step 2.

## Step 2: Clean 1-Page Recap (Decisions, Actions, Parking Lot)
Output three crisp blocks:
1. **Decisions Made (Confirmed Only):** Bulleted list with effective date or dollar limit.
2. **Action Items Table:** `Action | Single Owner | Due Date (Exact) | Confirmation Status`.
3. **Parking Lot (Deferred for Later):** Ideas intentionally parked so nobody mistakes them for live tasks.

## Step 3: Ready-to-Send Follow-Up Email / Teams Post
Draft a friendly, concise 6-line recap message highlighting decisions first, tagging confirmed owners, and noting open blanks that need a volunteer.

## Step 4: Manual Verification Checklist
- [ ] Verify every item in **Decisions Made** was genuinely approved, not just brainstormed
- [ ] Check in privately with any absent teammate volunteered during the meeting before locking their due date
- [ ] Confirm relative dates (like "this Thursday" vs. "next Thursday") against a real calendar
