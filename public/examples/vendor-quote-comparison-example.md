---
title: Worked Example: Side-by-Side Vendor Quote Comparison & Weighted Matrix
intro: Built by running vendor-quote-evaluator on vendor-quotes-packet.txt, normalizing all 3 quotes to 3-year costs for 40 users with section citations and flagging all 5 [Not Stated: Ask Vendor] gaps.
skill: vendor-quote-evaluator
---

# Vendor Evaluation: Office Training & Scheduling Platform (40 Users, 3-Year Horizon)

## 1. Cost Normalization & Gap Audit (Step 1)
- **Normalized 3-Year Totals (40 users):**
  - **ClearPath:** `$4,800/yr x 3 + $2,400` mandatory Year-1 onboarding (`Sec 1.2-1.3`) = **`$16,800` base tier + `[Pro reminders add-on Not Stated]`**.
  - **BrightDesk:** `$14/user/mo x 40 users x 12 months = $6,720/yr x 3` (`Sec 2.2-2.3`) = **`$20,160`** (at Yr 1-2 rate; Yr 3 cap `[Not Stated]`).
  - **HarborSuite:** 3-year committed bundle billed annually at `$6,300/yr` (`Sec 3.2-3.3`) = **`$18,900`**.
- **5 Missing Terms Flagged (`[Not Stated: Ask Vendor]`):** ClearPath Pro reminders price (`Sec 1.4`), ClearPath mobile-friendly calendar availability (`Sec 1.4`), ClearPath support response SLA (`Sec 1.4`), BrightDesk Year 3 renewal increase cap (`Sec 2.5`), and HarborSuite end-of-contract data-export fee (`Sec 3.5`).
- **Confirmed Evaluation Weights (100%):** 3-Year Cost (`35%`), Required Features (`30%`), Onboarding & Support SLA (`20%`), Contract Flexibility & Exit Clarity (`15%`).

## 2. Apples-to-Apples Side-by-Side Comparison (Cited)

| Criterion | Vendor A: ClearPath | Vendor B: BrightDesk | Vendor C: HarborSuite |
| --- | --- | --- | --- |
| **Base License Math** | `$4,800/yr x 3 = $14,400` (`Sec 1.2`) | `$14 x 40 x 12 = $6,720/yr x 3 = $20,160` (`Sec 2.2`) | `3-yr committed bundle ($6,300/yr) = $18,900` (`Sec 3.2`) |
| **Mandatory Onboarding** | `+$2,400` Year-1 setup (`Sec 1.3`) | `$0` included (`Sec 2.3`) | `$0` included + 2 live trainings (`Sec 3.3`) |
| **3-Year Total** | **`$16,800` base + `[Pro add-on Not Stated]`** (`$7,200` Yr 1) | **`$20,160`** (at Yr 1-2 rate) | **`$18,900`** |
| **Required Features (4)** | M365 SSO (Single Sign-On) + CSV; **auto reminders Pro add-on `[Not Stated]`**; **mobile calendar `[Not Stated]`** (`Sec 1.4`) | All 4 required features included (`Sec 2.4`) | All 4 required features + Teams reminders (`Sec 3.4`) |
| **Support SLA (Response Promise)** | **`[Not Stated: Ask Vendor]`** (`Sec 1.4` mentions email only) | `24-hr` business-day SLA (`Sec 2.4`) | `4-hr` business-day phone & ticket SLA (`Sec 3.4`) |
| **Contract & Exit Terms** | 1-yr term, free CSV export (`Sec 1.5`) | 2-yr rate lock; **Yr 3 increase cap `[Not Stated]`** (`Sec 2.5`) | 3-yr lock; **full-database export fee `[Not Stated]`** (`Sec 3.5`) |

## 3. Transparent Weighted Scoring Matrix (1 to 5 Scale)

| Vendor | Cost (`35%`) | Features (`30%`) | Onboarding & SLA (`20%`) | Flex & Exit (`15%`) | Weighted Total |
| --- | --- | --- | --- | --- | --- |
| **ClearPath** | `5` (`1.75`) | `3` (`0.90`) | `2` (`0.40`) | `4` (`0.60`) | **`3.65 / 5.00`** |
| **BrightDesk** | `3` (`1.05`) | `4` (`1.20`) | `4` (`0.80`) | `3` (`0.45`) | **`3.50 / 5.00`** |
| **HarborSuite** | `4` (`1.40`) | `5` (`1.50`) | `5` (`1.00`) | `2` (`0.30`) | **`4.20 / 5.00`** |

## 4. Vendor Follow-Up Email Draft & Conditional Recommendation
> **Subject:** Follow-Up Clarifications on Quote #[Quote Number] (40-User Platform Evaluation)
> Hi [Vendor Rep], thank you for your proposal. Before our team completes final scoring, please confirm the following item(s) in writing by Friday at 3:00 PM:
> - **HarborSuite (`Sec 3.5`):** Exact fee (or `$0` written guarantee) for `"standard full-database export assistance"` if we choose not to renew after Year 3.
> - **ClearPath (`Sec 1.4`):** (1) Exact annual price for the Pro automated email reminders add-on for 40 users, (2) whether a mobile-friendly calendar is included, and (3) your written support response-time SLA.
> - **BrightDesk (`Sec 2.5`):** Maximum Year 3 annual renewal percentage cap in writing.

**Conditional Recommendation:** **HarborSuite (`4.20 / 5.00`, `$18,900` over 3 years)** leads today because it covers every required feature, includes 2 live trainings, and guarantees a 4-hour SLA. Final approval should be contingent on receiving written confirmation of `$0` (or capped) end-of-contract data-export fees.
