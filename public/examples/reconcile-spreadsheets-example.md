---
title: Worked Example: Two-Sheet HR & Safety Training Reconciliation
intro: Built by running spreadsheet-reconciler on hr-roster-export.csv and safety-training-log.csv, cleaning EMP-4 and "emp-009 ", deduplicating EMP-011, and proving Rows In = Rows Matched + Exceptions.
skill: spreadsheet-reconciler
---

# HR Roster vs. Safety Training Reconciliation Report

## 1. Key & Duplicate Audit (Step 1)
- **Files audited:** `hr-roster-export.csv` (`18` active staff rows) vs. `safety-training-log.csv` (`17` raw rows).
- **Key mismatches fixed:** `EMP-4` (Marcus Bell) padded to `EMP-004` (leading zeros); `"emp-009 "` (Hannah Cho) cleaned to `EMP-009` (removed trailing space and matched uppercase). Before cleaning IDs, a first-try `=XLOOKUP()` only matched `13` of `18` (`72.2%`).
- **Duplicate completion caught:** `EMP-011` (Taylor Kim) appeared twice (row 11: `2026-10-20` score `84`; row 12: `2026-10-22` score `92`). Kept the latest/highest completion (`2026-10-22`, `92`) so Taylor is counted once.

## 2. Reconciliation Balance Box (Rows In = Rows Matched + Exceptions)
- **HR Active Roster (`18` rows in):** `15` Matched (`83.3%` completed) + `3` Missing Training = **`18` accounted for (0 dropped)**.
- **Safety Training Log (`17` rows in):** `15` Matched + `1` Duplicate row (`EMP-011`) + `1` Non-Roster Contractor (`CON-099`) = **`17` accounted for (0 dropped)**.

### Exception Table 1: Active Staff Missing Safety Training (Send Follow-Up)
| Employee_ID | Full_Name | Department | Action Needed |
| --- | --- | --- | --- |
| `EMP-006` | Jordan Lee | Operations | Send 1-week training reminder |
| `EMP-014` | Omar Hassan | Customer Support | Send 1-week training reminder |
| `EMP-017` | Nadia Flores | Finance | Send 1-week training reminder |

### Exception Table 2: In Training Log Only (Not on Active HR Roster)
| Staff_ID | Name_Entered | Completion_Date | Quiz_Score | Action Needed |
| --- | --- | --- | --- | --- |
| `CON-099` | Sam Rivera | `2026-11-09` | `88` | Confirm contractor tracking list (do not delete) |

## 3. Copy-Paste Excel Verification Formulas (Simple 2-Step Cleanup)
1. **Clean `Staff_ID` on the Training tab in two easy columns** (or use Excel Flash Fill with `Ctrl+E`):
   - Col E (strip extra spaces & uppercase): `=TRIM(UPPER(A2))`
   - Col F (pad `EMP-` IDs to 3 digits): `=IF(LEFT(E2,4)="EMP-", "EMP-" & TEXT(VALUE(MID(E2,5,10)), "000"), E2)`
2. **Pull Taylor Kim's LATEST completion date (`2026-10-22`) into the HR tab (Col E):**
   - Last-to-first `XLOOKUP` (`search_mode = -1`, since rows are sorted oldest-to-newest):
     `=XLOOKUP(A2, Training!$F$2:$F$18, Training!$C$2:$C$18, "Missing", 0, -1)`
   - Or order-independent latest date (format cell as Date):
     `=IF(COUNTIF(Training!$F$2:$F$18, A2)=0, "Missing", MAXIFS(Training!$C$2:$C$18, Training!$F$2:$F$18, A2))`
   *(If you deleted duplicate row 11 first, adjust the range to `$F$2:$F$17` and `$C$2:$C$17`.)*
3. **Count completed active staff:**
   `=COUNTIF(E2:E19, "<>Missing")` -> returns `15` (`15 / 18 = 83.3%`).
