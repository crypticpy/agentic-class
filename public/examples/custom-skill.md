---
title: "Example: a weekly prompt turned into a Saved Checklist"
intro: "The skill-packager skill, run on the practice file prompt-that-worked.txt to package a reusable friday-program-update skill."
skill: skill-packager
---

## What I changed from your raw prompt

Your rules are all here, sorted into the four standard sections. I replaced the director's name with "the director" (no personal names in a shared file), and turned your "things I've learned" notes into inputs to ask for and checks to run every time.

Save it as `friday-program-update/SKILL.md`. The folder name must match the `name` line.

```
---
name: friday-program-update
description: Use this skill when turning a week's messy program notes and sign-in counts into a short Friday update for the director. Produces a subject line, headline attendance, one line per program, a needs-attention list, one good-news item, and flags any numbers that need checking, all in under 200 words.
metadata:
  author: programs-team
  version: "1.0"
  category: communication
  plain_title: Friday Program Update
---

# Friday Program Update

## Objective
Turn this week's program notes into a phone-friendly update the
director can read in under a minute, without inventing anything.

## Inputs Needed First
- What is the week-of date for the subject line?
- What was this week's total attendance, and last week's total?
- Which programs have notes this week?
- Anything broken, missing, double-booked, short-staffed, or complained about?
- Any good news worth sharing?

## Step-by-Step Checklist
1. Write the subject line: "Programs update - week of [date]".
2. Open with the headline numbers: this week's total attendance,
   compared with last week only if both totals were given.
3. Write one line per program, in this order: Youth Soccer, Senior
   Fitness, Swim Lessons, Summer Day Camp, Community Garden, Adult
   Pickleball. Skip any program with no notes.
4. Add a "Needs attention" section for equipment problems, room
   double-bookings, staffing gaps and complaints. If there are none,
   write "Nothing urgent this week."
5. End with one good-news item, if there is one.
6. Under the update, add a "Please check" list of any number that
   looks wrong or doesn't add up.

## Quality & Safety Checks
- Keep it under 200 words, with short lines and no long paragraphs.
- Friendly but professional tone; no exclamation marks.
- Never use participant or children's names. Write "a participant"
  or "a family" instead.
- Never invent a program line or a number. Only give a percentage
  when both numbers were provided.
- Flag suspicious numbers in "Please check"; never silently fix them.
- Remind the sender to compare every number with the sign-in sheets
  before sending.
```
