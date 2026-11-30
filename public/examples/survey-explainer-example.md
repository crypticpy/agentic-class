---
title: Worked Example: Staff Commute & Schedule Survey Summary
intro: Built by running survey-story-builder on staff-commute-survey.csv, removing 1 duplicate, suppressing Facilities (n = 3), and reporting medians alongside means.
skill: survey-story-builder
---

# Staff Commute & Hybrid Schedule Survey (n = 33 Unique Responses)

## Data Hygiene & Privacy Audit (Completed First)
- **Duplicate removed:** `RESP-1014` was submitted twice identically (`34` raw rows -> `33` unique respondents).
- **Small group suppressed (`n < 5`):** Facilities had only `3` responses. Its scores are included in overall totals, and its individual averages and comments are omitted from department breakouts to protect respondent privacy.
- **Outlier flagged:** One respondent reported a `240`-minute one-way commute during bridge construction, pulling Operations' mean to `47.2` minutes even though its median is `27.0` minutes. Both mean and median are shown below.
- **Blanks noted:** `2` respondents skipped the satisfaction rating (`n = 31` valid ratings).

## 5-Slide Leadership Presentation Outline
1. **Slide 1: Overall satisfaction is solid (4.0 / 5), with three practical fixes requested most.** (`n = 33` unique responses; `n = 31` rated satisfaction; median = `4 / 5`).
2. **Slide 2: Typical commute is 24 minutes (median), not 30.** Mean across all 33 responses is `29.8` min due to one `240`-min construction outlier; excluding that outlier, mean is `23.3` min and median is `23.5` min.
3. **Slide 3: Satisfaction is steady across all reportable departments (`n >= 5`).**
   - Finance (`n = 10`, sat `n = 9`): `4.2 / 5` satisfaction | `23.0` min median commute
   - Operations (`n = 10`, sat `n = 9`): `3.9 / 5` satisfaction | `27.0` min median commute (`47.2` min mean w/ outlier)
   - Customer Support (`n = 10`): `3.9 / 5` satisfaction | `24.0` min median commute
   - *Facilities (`n = 3`) included in overall totals only (`n < 5` privacy rule).*
4. **Slide 4: What staff asked for in open comments (spot-checked across 33 comments).**
   - **Flexible start windows (7:30–9:00 AM):** ~7 mentions (*"Flexible start times would cut my traffic time in half."*)
   - **More quiet rooms / phone booths for calls:** ~7 mentions (*"Quiet rooms get booked back to back on Wednesdays."*)
   - **Tuesday/Wednesday parking congestion:** ~6 mentions (*"Parking fills up by 8:45 AM on Tuesdays."*)
   - **Keep predictable Tue/Wed core days:** ~6 positive mentions
5. **Slide 5: 3 low-cost actions to pilot next quarter.**
   - Pilot a 7:30–9:00 AM flexible arrival window for eligible teams.
   - Repurpose 2 small storage alcoves or bookable pods as quiet call rooms on Tuesdays/Wednesdays.
   - Post overflow parking signs and send a transit-stipend reminder before open enrollment.

## Interactive HTML Results Webpage Blueprint
- **Header cards:** `33 Unique Respondents`, `4.0 / 5 Satisfaction (n = 31)`, `24 min Median Commute`.
- **Filter buttons:** `All Staff`, `Operations (n=10)`, `Customer Support (n=10)`, `Finance (n=10)` (Facilities intentionally omitted from filter buttons).
- **Clickable theme tabs:** `Flexible Start Times`, `Quiet Rooms`, `Parking & Transit`, `Core Days`.
- **Footer:** Plain-English privacy note explaining small-group suppression (`n < 5`) and outlier handling.
