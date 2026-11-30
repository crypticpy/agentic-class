---
title: Worked Example: FY27 Department Budget Baseline & 3 Scenarios
intro: Built by running budget-scenario-planner on annual-operating-budget.csv after fixing the "4,200 USD" text cell, removing the $14,500 one-time furniture purchase, and flagging BUD-04 as TBD.
skill: budget-scenario-planner
---

# FY27 Operating Budget Plan & Trade-Off Scenarios

## 1. Baseline Audit (Verified Facts)
- **FY26 Total Actual Spend (all 16 lines):** `$117,000` (after converting `BUD-12` `"4,200 USD"` from text to plain `4200`; before fixing it, `=SUM(D2:D17)` skips `BUD-12` and returns `$112,800`).
- **Less One-Time FY26 Expense:** `-$14,500` (`BUD-10` Breakroom Furniture Replacement, completed in FY26).
- **FY26 Recurring Baseline:** **`$102,500`**
- **Confirmed FY27 Net Changes (Recurring lines, excluding `TBD`):** **`+$2,560`** (`+$2,100` wages, `+$240` design tools, `+$260` office supplies, `+$360` open house, `-$400` digital mailers).
- **FY27 Adjusted Baseline (FY26 recurring + confirmed vendor changes, before `BUD-04` quote):** **`$105,060`** (`+2.5%` vs. FY26 recurring).
- **Open Item Flagged:** `BUD-04` Core Scheduling Platform (`$12,600` in FY26) has `TBD` renewal pricing due next Friday. Modeled below as an explicit editable assumption, never `$0`.

## 2. Three Editable Scenarios (Facts Separated from Assumptions)

| Scenario | Scheduling Renewal Assumption (`BUD-04`) | Optional Adjustments | Projected FY27 Total | vs. FY26 Recurring (`$102,500`) |
| --- | --- | --- | --- | --- |
| **A. Lean** | `+5%` (`+$630`) | Defer 1 of 3 laptops (`-$1,600`), run 3 Lunch & Learns instead of 4 (`-$900`) | **`$103,190`** | `+$690` (`+0.7%`) |
| **B. Current Service (Recommended)** | `+8%` (`+$1,008`) | Keep all current programs and full 3-laptop refresh cycle | **`$106,068`** | `+$3,568` (`+3.5%`) |
| **C. Targeted Growth** | `+8%` (`+$1,008`) | Add `$3,000` staff AI training + `$2,500` quiet call-booth kit | **`$111,568`** | `+$9,068` (`+8.8%`) |

## 3. Inspectable Excel Formulas
- **FY26 Recurring Baseline (put in cell `B19`):** `=SUMIFS(D2:D17, F2:F17, "Recurring")` -> returns `$102,500` (after cleaning `D13` from `"4,200 USD"` to `4200`; otherwise it returns `$98,300`!)
- **Confirmed FY27 Recurring Changes:** `=SUMIFS(E2:E17, F2:F17, "Recurring")` -> returns `$2,560` (Excel's `SUMIFS` safely ignores text `"TBD"` and skips `One-Time` rows)
- **Open-Quote Count Check:** `=COUNTIF(E2:E17, "TBD")` -> returns `1` so open quotes never disappear
- **Variance % vs. FY26 Recurring Baseline (where `B20` is a Scenario Total and `B19` is `$102,500`):** `=(B20 - $B$19) / $B$19` (format cell as Percentage)

## 4. Short Leadership Budget Memo
We recommend **Option B: Current Service (`$106,068`)**, a `+$3,568` (`+3.5%`) increase over our `$102,500` FY26 recurring baseline (and `$10,932` below FY26's `$117,000` total spend once last year's `$14,500` one-time furniture purchase is removed). Our **top 3 cost drivers** for FY27 are: (1) the planned `5%` part-time wage adjustment (`+$2,100`), (2) the open `BUD-04` scheduling platform renewal modeled at an assumed `+8%` (`+$1,008`), and (3) modest vendor price increases across catering (`+$360`), office supplies (`+$260`), and design tools (`+$240`), partially offset by shifting mailers to digital (`-$400`). We will update the single `BUD-04` assumption cell as soon as the final vendor quote arrives Friday.
