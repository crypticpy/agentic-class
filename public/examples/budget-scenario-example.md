---
title: Worked Example: FY27 Department Budget Baseline & 3 Scenarios
intro: Built by running budget-scenario-planner on annual-operating-budget.csv after fixing "$4,200" text formatting, removing the $14,500 one-time furniture purchase, and flagging BUD-04 as TBD.
skill: budget-scenario-planner
---

# FY27 Operating Budget Plan & Trade-Off Scenarios

## 1. Baseline Audit (Verified Facts)
- **FY26 Total Actual Spend (all 16 lines):** `$117,000` (after converting `BUD-12` `"$4,200"` from text to a real number).
- **Less One-Time FY26 Expense:** `-$14,500` (`BUD-10` Breakroom Furniture Replacement, completed in FY26).
- **FY26 Recurring Baseline:** **`$102,500`**
- **Confirmed FY27 Net Changes:** **`+$2,560`** (`+$2,100` wages, `+$240` design tools, `+$260` office supplies, `+$360` open house, `-$400` digital mailers).
- **FY27 Confirmed Baseline (before open `TBD` quote):** **`$105,060`** (`+2.5%` vs. FY26 recurring).
- **Open Item Flagged:** `BUD-04` Core Scheduling Platform (`$12,600` in FY26) has `TBD` renewal pricing due next Friday. Modeled below as an explicit editable assumption, never `$0`.

## 2. Three Editable Scenarios (Facts Separated from Assumptions)

| Scenario | Scheduling Renewal Assumption (`BUD-04`) | Optional Adjustments | Projected FY27 Total | vs. FY26 Recurring (`$102,500`) |
| --- | --- | --- | --- | --- |
| **A. Lean** | `+5%` (`+$630`) | Defer 1 of 3 laptops (`-$1,600`), run 3 Lunch & Learns instead of 4 (`-$900`) | **`$103,190`** | `+$690` (`+0.7%`) |
| **B. Current Service (Recommended)** | `+8%` (`+$1,008`) | Keep all current programs and full 3-laptop refresh cycle | **`$106,068`** | `+$3,568` (`+3.5%`) |
| **C. Targeted Growth** | `+8%` (`+$1,008`) | Add `$3,000` staff AI training + `$2,500` quiet call-booth kit | **`$111,568`** | `+$9,068` (`+8.8%`) |

## 3. Inspectable Excel Formulas
- **FY26 Recurring Baseline:** `=SUMIFS(D2:D17, F2:F17, "Recurring")` -> returns `$102,500`
- **Known FY27 Delta (ignoring text `TBD`):** `=SUMIF(E2:E17, "<>TBD")` -> returns `$2,560`
- **Variance % vs. Recurring Baseline:** `=(ScenarioTotal - $102500) / $102500`

## 4. Short Leadership Budget Memo
We recommend **Option B: Current Service (`$106,068`)**, a `+$3,568` (`+3.5%`) increase over our `$102,500` FY26 recurring baseline (and `$10,932` below FY26's total spend once last year's one-time furniture purchase is removed). The main cost driver is the planned `5%` part-time wage adjustment (`+$2,100`). One vendor quote (`BUD-04` Scheduling Platform) is still open and modeled at an assumed `+8%` (`+$1,008`); we will update that single assumption cell when the quote arrives Friday.
