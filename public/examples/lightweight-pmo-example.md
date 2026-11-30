---
title: Worked Example: Lightweight PMO Tracker & Weekly Rollup
intro: Built by running pmo-tracker-builder on team-projects-log.csv (Reference Date: Friday, 2026-12-04), standardizing 4 messy status strings and 1 blank into 5 dropdowns and flagging stale updates and missing owners.
skill: pmo-tracker-builder
---

# Weekly Team Project Rollup (14 Active Initiatives | Reference Date: Friday, 2026-12-04)

## 1. Tracker Hygiene Audit (Caught Before Sending)
- **Inconsistent statuses standardized:** `4` messy strings (`on-track` on `PRJ-02`, `Green` on `PRJ-05`, `AT RISK` on `PRJ-08`, `kinda behind` on `PRJ-10`) mapped to the 5 controlled dropdowns (`Not Started`, `On Track`, `At Risk`, `Blocked`, `Complete`), plus `1` blank status (`PRJ-14`) flagged as **Needs Status Entry**.
- **Missing single owner (2 projects):** `PRJ-04` (Shared Drive Folder Cleanup) and `PRJ-12` (Legacy Archive Digitization) need an assigned owner.
- **Past-due contradiction (1 project):** `PRJ-06` (Vendor Invoice Template Redesign) had a milestone due `2026-11-20` (14 days past due as of `2026-12-04`) while still marked `On Track`. Flagged as **At Risk (Needs Owner Check)**.
- **Stale updates (> 14 days since `Last_Updated` as of `2026-12-04`, 4 projects):** `PRJ-04` (`Nov 9`, 25 days), `PRJ-06` (`Nov 6`, 28 days), `PRJ-10` (`Nov 13`, 21 days), and `PRJ-12` (`Nov 2`, 32 days).

## 2. Status Snapshot (Total = 14 Projects)
- **On Track:** `6` (`PRJ-01`, `PRJ-02`, `PRJ-05`, `PRJ-07`, `PRJ-09`, `PRJ-11`)
- **At Risk:** `4` (`PRJ-03`, `PRJ-06` flagged past-due check, `PRJ-08`, `PRJ-10` formerly "kinda behind")
- **Blocked:** `2` (`PRJ-04`, `PRJ-13`)
- **Not Started:** `1` (`PRJ-12`)
- **Needs Status Entry:** `1` (`PRJ-14`, blank status awaiting vendor quote)

## 3. Decisions & Unblocking Needed This Week
- **PRJ-13 (Customer Intake Form, Noah Alvarez - Blocked):** Escalate IT Ticket `#4812` so form fields can be approved by Dec 11.
- **PRJ-04 (Shared Drive Cleanup - Blocked / No Owner):** Assign a temporary owner after Chris's transfer, or formally pause until Q1.
- **PRJ-03 (Annual Safety Policy Update, Elena Ruiz - At Risk):** Identify a backup legal reviewer while primary reviewer is out sick so the Monday Dec 7 deadline holds.
- **PRJ-06 (Vendor Invoice Template, Marcus Bell - At Risk / Past Due):** Confirm a new target date for the Nov 20 PDF pilot milestone.

## 4. Recommended Excel / Microsoft Lists Setup
Lock the `Status` column with Excel **Data -> Data Validation -> List**: `Not Started, On Track, At Risk, Blocked, Complete`. Rename `Blocker_Or_Note` to `Blocker_or_Decision_Needed` so every note names a concrete unblock action. Add a helper column `Days_Since_Update` formatted as **Number** (not Date, so Excel does not show `1/15/1900`):
- **For this practice file (pinned to Friday Dec 4, 2026):** `=DATE(2026,12,4) - G2`
- **For your real live team sheet:** `=IF(OR(G2="", D2="Complete"), "", TODAY() - G2)`
Add Conditional Formatting to highlight any cell `> 14` in light yellow so stale rows stand out before Friday's rollup.
