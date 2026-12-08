---
title: "Example: a KPI plan that checks the data first"
intro: "The dashboard-kpi-builder skill, run on the practice spreadsheet monthly-program-metrics.csv (six months of program attendance and revenue)."
skill: dashboard-kpi-builder
---

## Step 1: Before I calculate anything, 5 things in your sheet need a decision

I found 31 rows of data (spreadsheet rows 2 to 32), July to December 2026. I haven't changed anything yet. Here is what I spotted and what I need from you:

1. **Three different month styles.** July to August say `Jul 2026`, September to October say `2026-09`, November to December say `11/2026`. Excel will sort and group these wrongly. **Fix:** add a new Month column and type the first day of each month as a real date (for example 7/1/2026), formatted as "mmm yyyy". OK to go ahead?
2. **A repeated row.** Swim Lessons, September 2026 appears twice (rows 16 and 17), with identical numbers. Was there really one entry, or were there two separate groups? If it's a copy, delete row 17.
3. **A blank revenue cell.** Adult Pickleball, October 2026 (row 24) has no revenue. Every other Adult Pickleball month works out to exactly $25 per registration, so $1,725 (69 x $25) looks likely, but please confirm it from the receipts before typing it in. I won't treat it as zero.
4. **A number stored as text.** Summer Day Camp, August 2026 attendance (row 11) is typed as `"2,072"` with a comma, so a SUM may skip it. **Fix:** retype it as 2072, then check `=ISNUMBER(D11)` shows TRUE.
5. **A month that seems to be missing.** Senior Fitness has rows for every month except November 2026. Could you ask the program lead for those figures? I won't guess them. Two other gaps look seasonal rather than missing: Summer Day Camp only appears in July and August, and Community Garden has no December row. Can you confirm those are real?

## Step 2: Four core KPIs (once you've confirmed the fixes)

These formulas assume a tab called **Clean** with the cleaned data in rows 2 to 31: A = Month (real date), B = Program, C = Registrations, D = Attendance (visits), E = Sessions Held, F = Revenue, G = Satisfaction.

| KPI and the question it answers | Exact formula | Target | Best chart |
|---|---|---|---|
| **Total visits:** how many times did people come? | `=SUM(Clean!D2:D31)`; one month: `=SUMIFS(Clean!D2:D31,Clean!A2:A31,DATE(2026,7,1))` | `[TBD by owner]` | Trend line by month |
| **Total revenue:** how much did programs bring in? | `=SUM(Clean!F2:F31)`; one program: `=SUMIFS(Clean!F2:F31,Clean!B2:B31,"Swim Lessons")` | `[TBD by owner]` | Horizontal bar by program |
| **Total registrations:** how many sign-ups? | `=SUM(Clean!C2:C31)`; one program: `=SUMIFS(Clean!C2:C31,Clean!B2:B31,"Youth Soccer")` | `[TBD by owner]` | KPI card with month-over-month change |
| **Average satisfaction:** how happy are participants? | `=AVERAGE(Clean!G2:G31)`; one program: `=AVERAGEIFS(Clean!G2:G31,Clean!B2:B31,"Senior Fitness")` | `[TBD by owner]` | Horizontal bar by program |

**If you confirm fixes 1 to 4 and leave November's Senior Fitness row out for now, you should see:**

| Check | Expected result |
|---|---|
| Data rows | 30 |
| Total registrations | 2,045 |
| Total attendance (visits) | 10,946 |
| Total revenue | $121,605 |
| Average satisfaction (simple average of the 30 rows) | 4.31 |

If your totals come out as 2,115 registrations, 9,154 visits or $124,080, one of the fixes hasn't taken yet.

## Step 3: One-screen layout
1. **Top row:** the four KPI cards above, each with change from the previous month.
2. **Middle row:** visits by month (trend line) and revenue by program (horizontal bar). The big drop after August is mostly Summer Day Camp ending, so label it as seasonal.
3. **Bottom row, follow-up table:** the missing Senior Fitness November row, plus the 6 program-months that scored below 4.0 (`=COUNTIFS(Clean!G2:G31,"<4")` should return 6).

## Step 4: Check these by hand before anyone sees the dashboard
- [ ] Row count: `=COUNTA(Clean!B2:B31)` returns 30, and you can explain every row removed from the original 31
- [ ] Each grand total matches a plain `SUM` you type yourself on the original tab, after the same fixes
- [ ] One program checked on a calculator, for example Summer Day Camp: 291 registrations, 4,074 visits, $52,380
- [ ] November is labeled "incomplete: Senior Fitness missing" until the real figures arrive

## Step 5: Summary template (fill in only after the checks pass)
> Programs recorded `[Verified Number]` visits from July to December 2026. The biggest driver was `[Verified Program]`, which brought in `[Verified Number]`. Watch `[Watch Item]`. We recommend `[Recommended Action]`.
