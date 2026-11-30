---
title: Worked Example: "Which Form?" Truth Table & Interactive 3-Question Router
intro: Built by running decision-router-builder on office-request-routing-rules.txt, auditing boundary numbers ($500, $1,000, $300), timelines, and stacked/after-hours rules in a Truth Table before generating the HTML router.
skill: decision-router-builder
---

# "Which Form Do I Use?" Interactive Office Request Router (Policy #OPS-12)

## 1. Complete Truth Table & Edge-Case Audit (Step 1)

| Category | Condition / Dollar Tier | Special Trigger | Exact Form(s) & Attachments | Required Approvers | Turnaround / Timeline | Policy Ref |
| --- | --- | --- | --- | --- | --- | --- |
| **Equipment / Supplies** | Under `$500` (`$0.01 - $499.99`, standard office supplies) | Existing vendor | **Form P-1** (Fast-Track; 0 quotes) | Manager only | `[Not Stated]` | `Sec 1` |
| **Equipment / Supplies** | `$500.00 - $1,000.00` | Existing vendor | **Form P-2** + `1` written quote | Manager + Finance | `[Not Stated]` | `Sec 1` |
| **Equipment / Supplies** | Over `$1,000` (`$1,000.01+`) | Existing vendor | **Form P-2** + `2` competing quotes | Manager + Finance + Director | `[Not Stated]` | `Sec 1` |
| **Equipment / Supplies** | **Any dollar amount** | **New vendor** | Add **Form F-9 (Signed Tax Form W-9)** to P-1 or P-2 | Same as tier above | `[Not Stated]` | `Sec 1` |
| **IT Access / Software** | Password reset or existing bug | Standard hours (8 AM - 5 PM) | **Form IT-1** | IT Helpdesk | `4-hr` target response | `Sec 2` |
| **IT Access / Software** | Non-urgent password reset or bug | After 5 PM or weekends | **Form IT-1** (handled next business day) | IT Helpdesk | Next business day `[Confirm with IT]` | `Sec 2` |
| **IT Access / Software** | New paid license or admin access | Any time (non-urgent) | **Form IT-2** | Manager + IT Security | `[Not Stated]` (before purchase) | `Sec 2` |
| **IT Access / Software** | Urgent outage | After 5 PM or weekends | **Call Hotline ext. 4199** (do not wait on IT-1) | On-Call IT | Immediate hotline | `Sec 2` |
| **Travel / Training** | Local 1-day, under `$300`, no hotel/flight | Standard | Manager email + **Expense Form E-1** | Manager | Submit receipt after event | `Sec 3` |
| **Travel / Training** | `$300+` OR any hotel/flight | `14+` days before departure | **Travel Form T-1** (BEFORE booking!) | Manager + Director | Submit `14+` days ahead | `Sec 3` |
| **Facilities Repair** | Routine repair | Standard | **Form FAC-1** | Facilities | `2-business-day` turnaround | `Sec 4` |
| **Facilities Repair** | Active safety hazard (leak, lock, power) | Immediate | **Call Security ext. 4000**, then **Form FAC-1** | Building Security + Facilities | Immediate hotline | `Sec 4` |

### Edge Cases Flagged for Policy Owner Before Coding
1. **Exact boundary amounts (`$500.00`, `$1,000.00`, `$300.00`) & non-standard equipment `< $500`:** Confirm inclusive cutoffs (`$500.00` -> `P-2` + 1 quote; `$1,000.00` -> 1 quote; `$1,000.01` -> 2 quotes; `$300.00` -> `T-1`) and whether non-standard equipment under `$500` uses `P-1` or `P-2`.
2. **Stacked New Vendor rule:** Any purchase from a new vendor adds **Form F-9 (W-9)** across ALL dollar tiers.
3. **IT timing gaps (`[Confirm with IT]`):** Route non-urgent after-hours password/bug tickets to `Form IT-1` (next business day) and non-urgent software licenses to `Form IT-2`, NEVER the `ext. 4199` emergency hotline. Also confirm how to handle an **urgent outage during 8 AM - 5 PM** or **before 8:00 AM** on weekdays.
4. **Travel gaps (`[Confirm with Operations]`):** Policy #OPS-12 does not state the escalation path for urgent overnight/`$300+` travel with `< 14 days` notice, or a local multi-day workshop under `$300` without hotel/flight.

## 2. Single-File HTML Interactive Router Layout
- **Max 3 clicks to answer:** Q1 (`What do you need?`: Purchase / IT / Travel / Facilities) -> Q2 (`Dollar tier or type?`) -> Q3 (`Special check?`: New vendor? / Urgent safety or outage? / Hotel or flight?).
- **Result Card:** Bold Form badge, required attachments checklist, approver chain, turnaround timeline, `"Start Over"` button (clears all earlier checkbox choices), collapsible `"View Full Policy #OPS-12 Rules"` table, and mandatory footer: **`"Policy #OPS-12 | Owner: Operations & Finance | Last Verified: Jan 2027"`**.

## 3. 5-Scenario Manual Test Script
1. **`$450` supply order from a brand-new vendor:** Must show **Form P-1 + Form F-9 (W-9)**, Manager approval.
2. **Exact `$1,000.00` equipment order from an existing vendor:** Must show **Form P-2 + 1 quote**, Manager + Finance (and `$1,050` must show **2 quotes + Director**).
3. **New software license request submitted Saturday afternoon:** Must show **Form IT-2** (Manager + IT Security), NOT the `ext. 4199` emergency hotline.
4. **`$250` local workshop that requires a 1-night hotel stay:** Must show **Travel Form T-1** (14 days ahead, Manager + Director) because of the hotel trigger!
5. **Broken exterior door lock at 2:00 PM:** Must show **Call Building Security ext. 4000 immediately, then submit Form FAC-1**.
