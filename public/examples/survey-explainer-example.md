---
title: Worked Example: Staff Commute & Schedule Survey Summary
intro: Built by running survey-story-builder on staff-commute-survey.csv, removing 1 duplicate, rolling Facilities (n = 3) into Operations & Facilities (n = 13) to prevent back-calculation, and reporting medians alongside means.
skill: survey-story-builder
---

# Staff Commute & Hybrid Schedule Survey (n = 33 Unique Responses)

## Data Hygiene & Privacy Audit (Completed First)
- **Duplicate removed:** `RESP-1014` was submitted twice identically (`34` raw rows -> `33` unique respondents).
- **Small group protected (`n < 5` + secondary suppression):** Facilities had only `3` responses. Because hiding Facilities alone while publishing the overall total and all 3 other departments would let readers subtract to recover Facilities' exact scores, Facilities is rolled into **Operations & Facilities (`n = 13`)** in all department breakouts and no individual Facilities comment is called out.
- **Outlier & remote note:** One respondent reported a `240`-minute one-way commute during bridge construction, pulling the mean up while the median stays steady. One Finance respondent (`RESP-1023`) is full remote (`0` min commute; `Work_Mode = Remote` has `n = 1` and would also be suppressed in any work-mode chart). Both mean and median are shown below.
- **Blanks noted:** `2` respondents skipped the satisfaction rating (`n = 31` valid ratings).

## 5-Slide Leadership Presentation Outline
1. **Slide 1: Overall satisfaction is solid (4.0 / 5), with three practical fixes requested most.** (`n = 33` unique responses; `n = 31` rated satisfaction; median = `4.0 / 5`).
2. **Slide 2: Typical commute is 24 minutes (median), not 30.** Mean across all 33 responses is `29.8` min due to one `240`-min construction outlier. Excluding that outlier (`n = 32`), mean is `23.3` min and median is `23.5` min (for the `31` active commuters excluding the 1 remote `0`-min entry, both mean and median are `24.0` min).
3. **Slide 3: Satisfaction is steady across all privacy-safe department groups (`n >= 5`).**
   - Finance (`n = 10`, sat `n = 9`): `4.2 / 5` satisfaction | `23.0` min median commute (`21.9` min mean; `24.3` min for 9 commuters)
   - Operations & Facilities combined (`n = 13`, sat `n = 12`): `3.9 / 5` satisfaction | `24.0` min median commute (`40.3` min mean w/ outlier; `23.7` min excl. outlier)
   - Customer Support (`n = 10`, sat `n = 10`): `3.9 / 5` satisfaction | `24.0` min median commute (`24.2` min mean)
   - *Privacy note: Facilities (`n = 3`) is combined with Operations so no small group can be identified or back-calculated from the overall total.*
4. **Slide 4: What staff asked for in open comments (spot-checked across 33 comments).**
   - **Flexible start windows (7:30-9:00 AM):** 7 mentions (*"Flexible start times between 7:30 and 9:00 would cut my traffic time in half."*)
   - **More quiet rooms / phone booths for calls:** 7 mentions (*"Quiet rooms get booked back to back on Wednesdays."*)
   - **Parking (6 total mentions: 4 Tue/Wed congestion, 1 overflow signage, 1 afternoon shift spaces):** (*"Parking fills up by 8:45 AM on Tuesdays."*)
   - **Keep predictable Tue/Wed core days & core hours:** 6 positive mentions
   - **Transit pass / stipend reminders:** 2 direct mentions
5. **Slide 5: 3 low-cost actions to pilot next quarter.**
   - Pilot a 7:30-9:00 AM flexible arrival window for eligible teams.
   - Repurpose 2 small storage alcoves or bookable pods as quiet call rooms on Tuesdays/Wednesdays.
   - Post overflow parking signs and send a transit-stipend reminder before open enrollment.

## Interactive HTML Results Webpage Blueprint
- **Header cards:** `33 Unique Respondents`, `4.0 / 5 Satisfaction (n = 31)`, `24 min Median Commute`.
- **Filter buttons:** `All Staff (n=33)`, `Operations & Facilities (n=13)`, `Customer Support (n=10)`, `Finance (n=10)` (preventing both small-group exposure and subtraction attacks).
- **Clickable theme tabs:** `Flexible Start Times`, `Quiet Rooms`, `Parking & Transit`, `Core Days`.
- **Footer:** Plain-language privacy note explaining why groups under 5 are rolled up rather than shown separately, and how the 240-min commute outlier and 1 remote entry are handled.
