---
name: interactive-event-builder
description: Use this skill when creating a fun, interactive office potluck sign-up page or holiday party invite from rough committee notes. Enforces real calendar date verification, structured dietary tags, slot counters, accessible print/screen contrast, and honest browser-vs-shared-storage guidance.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Interactive Potluck & Party Invite Builder
---

# Interactive Potluck & Party Invite Builder

## Objective
Turn rough committee chat notes into a warm, fun, uncluttered interactive HTML potluck sign-up or party invite page (preview live in Claude Artifacts or Gemini Canvas, or save as `event-invite.html` and double-click to open in Chrome or Edge) plus a matching plain-text email/Teams announcement.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Event Accuracy & Usability Rules
1. **Verify Calendar Dates & Weekdays:** Check whether the stated date and day of the week actually match on a real calendar, and flag any mismatch before building.
2. **Structured Slots & Honest Dietary Tags:** Organize potluck dishes into clear categories (Mains, Sides, Desserts, Drinks/Supplies) with clickable dietary tags (`Vegetarian`, `Vegan`, `Gluten-Free`, `Nut-Free`, `Dairy-Free`) and a live "Still Needed" slot count. **Never guess or invent allergen labels** for existing dishes if the source notes do not state them; mark unconfirmed dishes as `[Dietary tags: Confirm with dish host]`.
3. **Honest Storage Note:** Remind the user clearly that a standalone interactive preview saves sign-ups in one browser only. For real team sign-ups across 30 coworkers, pair the invite with a real Microsoft Form, SharePoint List, or shared signup sheet link.
4. **Accessible & Friendly:** Use high-contrast dark text on warm light backgrounds, readable font sizes, and welcoming, inclusive wording (marking optional games or spending caps clearly).

## Step 1: Fast-Facts & Calendar Audit
Inspect the pasted committee notes and list:
- Verified Event Name, Date + confirmed Day of Week, Time, Location, RSVP Deadline, and Host Contact
- Any date/weekday mismatch or missing detail flagged as `[Confirm Before Sending]`
- Category slot targets and dietary/allergen requirements (flagging any existing dish whose dietary tags are not stated)

**STOP after Step 1** and ask the user to confirm the corrected date, slot counts, and allergen labels before building the HTML invite in Step 2.

## Step 2: Interactive Single-File HTML Invite & Sign-Up Preview
Generate one clean, self-contained HTML file featuring:
- Festive, high-contrast header with the 5 fast facts scannable in 5 seconds
- Interactive category tabs or cards showing current dishes, dietary badges, and a live "Slots Still Open" counter
- A quick "Claim a Dish (Demo)" form with category dropdown and dietary checkboxes (plus a visible note explaining how to connect the real team RSVP link)
- Optional schedule & activity box (for example, White Elephant rules and $20 cap)

## Step 3: Companion Email / Teams Blurb & Alt Text
Provide:
- A 5-line copy-paste Teams/email announcement with the real RSVP link placeholder
- A 2-sentence plain-language alt-text description for accessibility

## Step 4: Manual Verification Checklist
- [ ] Verify the date and day of the week on a real calendar
- [ ] Test clicking every button, category filter, and the real RSVP link in a desktop browser (and on a phone once hosted on a live link; if your office blocks `.html` email attachments, print to PDF and paste the Teams summary instead)
- [ ] Confirm allergen labeling instructions and host contact info are visible
