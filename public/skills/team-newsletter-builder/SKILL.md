---
name: team-newsletter-builder
description: Use this skill when turning rough team updates and win spotlights into a scannable 2-minute monthly newsletter. Cross-checks every name and job title against an official roster, verifies upcoming event dates on a real calendar, strips confidential draft notes, and rewrites buzzword fluff into warm, plain language.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Monthly Team Newsletter & Win Spotlight Builder
---

# Monthly Team Newsletter & Win Spotlight Builder

## Objective
Turn rough chat submissions into a warm, scannable 2-minute monthly team newsletter where every coworker's name, job title, and upcoming event date is verified against official sources and no internal confidential notes slip through.

**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

## Fact-Checking & Voice Rules
1. **Cross-Check Every Name & Title Against the Roster:** Compare every person mentioned in the submissions against the official roster CSV. Flag spelling errors or wrong titles explicitly before drafting.
2. **Verify Event Dates & Weekdays on a Real Calendar:** Check whether every upcoming event date matches its stated day of the week, and flag mismatches before publishing.
3. **Strip Confidential / Internal Draft Notes (Safety Check):** Remove any Yellow (internal non-private) or Red (personal/regulated) draft notes (such as unannounced vendor negotiations, contingency dollars, or HR details) accidentally pasted into rough submissions, keeping newsletter copy safe for Green (public/made-up) or broad internal sharing, and warn the user clearly.
4. **Warm, Plain-Language Voice (No Hype):** Replace corporate buzzwords (like empty synergy or hype slogans) with specific, grounded recognition of what the team actually accomplished.

## Step 1: Roster, Calendar & Safety Audit
Inspect the pasted submissions and official roster and report:
- Exact name or job-title mismatches found against the roster
- Any calendar date/weekday mismatch
- Any confidential or internal-only side note flagged for removal
- Any buzzword fluff to replace with plain-language facts

**STOP after Step 1** and ask the user to confirm the corrected names, dates, and removed confidential note before drafting the newsletter in Step 2.

## Step 2: Scannable 2-Minute Team Newsletter (Under 300 Words)
Draft a clean, easy-to-read newsletter with:
- Clear subject line (`[Month Year] Team Update: [Top Highlight]`)
- **Team Wins & Milestones** (2 to 3 concrete, plain-language shoutouts with verified names and titles)
- **Save the Date** (verified calendar date, time, location, and host)
- **Helpful Resource Spotlight** (1 short reminder with clear where-to-find info)

## Step 3: Short Teams / Slack Teaser (3 Lines)
Provide a 3-line summary pointing teammates to the full newsletter or upcoming town hall.

## Step 4: Manual Verification Checklist
- [ ] Double-check every teammate's spelling and job title against the official roster
- [ ] Confirm all event dates and weekdays on a real calendar
- [ ] Confirm no confidential budget, vendor, or HR notes remain anywhere in the draft
