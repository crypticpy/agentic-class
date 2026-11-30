---
title: Worked Example: 2026 Monthly Service Ticket Trend & Anomaly Brief
intro: Built by running ticket-anomaly-analyzer on monthly-service-tickets.csv, removing the duplicate 2026-09 Software Access row, flagging missing July Facilities data, and separating August's seasonal peak from Password & Login's +117.6% climb.
skill: ticket-anomaly-analyzer
---

# 2026 Service Ticket Trend & Anomaly Review

## 1. Export Hygiene Audit (Caught Before Charting)
- **Raw vs. clean totals:** Raw export had `36` rows totaling `1,588` tickets. Removing `1` exact duplicate row (raw row 28: `2026-09`, `Software Access`, `31` tickets) leaves **`35` unique rows totaling `1,557` tickets**.
- **Missing month gap:** `Facilities & Badges` has only `11` rows (`2026-07` is missing). Flagged as **`[Missing Month: Confirm with Facilities]`** rather than treating July as `0`.

## 2. Clean Category Summary Table

| Category | Months Reported | Clean Total | Monthly Mean | Monthly Median | Min - Max | Trend Diagnosis |
| --- | --- | --- | --- | --- | --- | --- |
| **Password & Login** | `12` | `852` | `71.0` | `73.5` | `42 - 99` | **Sustained Growth** (Q1 avg `43.7` -> Q4 avg `95.0`, `+117.6%`; resolution climbed `4.0h-4.2h` -> `7.0h`) |
| **Software Access** | `12` (1 dupe removed) | `369` | `30.8` | `30.5` | `28 - 34` | **Steady Baseline** (resolution stable at `10.8h - 11.8h`) |
| **Facilities & Badges** | `11` (`Jul` missing) | `336` | `30.5` | `27.0` | `24 - 68` | **1-Month Seasonal Spike** (`68` in Aug; returns immediately to `31` in Sep) |

## 3. Root-Cause Investigation List (Questions to Ask Before Acting)
- **Password & Login (Structural climb starting sharply in April 2026, `45 -> 58 -> 99`):** Ask IT Helpdesk what login or MFA (multi-factor sign-in code) policy changed around April 2026, and whether a 1-page self-service password reset guide can deflect repeat tickets.
- **Facilities & Badges (1-month August spike to `68` + missing `2026-07` row):** Confirm with Facilities whether August reflects normal fall badge/room setup (expected seasonal peak) and retrieve the missing July (`2026-07`) count before locking annual totals.
- **Software Access (Duplicate `2026-09` batch export):** Confirm with the reporting owner why September exported twice so next year's export script does not double-count months.

## 4. Short Leadership Update (Under 200 Words)
Our 2026 helpdesk volume (`1,557` clean tickets across `35` unique monthly rows) shows one structural trend that needs action and one seasonal peak we should not overreact to. **Password & Login** tickets more than doubled from a Q1 average of `43.7/mo` to a Q4 average of `95.0/mo` (`+117.6%`), accelerating sharply in April (`58` tickets) while average resolution time stretched from `4.0h-4.2h` to `7.0` hours. We recommend reviewing the April login/MFA instructions and publishing a 1-page self-service reset guide. By contrast, **Facilities & Badges** stayed near its `27`-ticket median all year except for a predictable August seasonal peak (`68` tickets) that dropped back to `31` in September. Before finalizing annual totals, Facilities needs to provide missing July (`2026-07`) counts; we removed September's duplicate Software Access row (`31` tickets) from all totals above.

## 5. Copy-Paste Excel Verification Formulas (After Removing Duplicate Row 28)
- **Check month counts per category:** `=COUNTIF(B2:B36, "Facilities & Badges")` -> returns `11` (flags missing month!)
- **Category clean total:** `=SUMIF(B2:B36, "Password & Login", C2:C36)` -> returns `852`
- **Verify grand total:** `=SUM(C2:C36)` -> returns `1,557`
- **Verify Q1 vs. Q4 Password averages:** Q1 `=AVERAGE(C3,C6,C9)` -> `43.7`; Q4 `=AVERAGE(C29,C32,C35)` -> `95.0`
