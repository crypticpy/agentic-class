---
title: Worked Example: Lightweight PMO Tracker & Weekly Rollup
intro: Built by running pmo-tracker-builder on team-projects-log.csv, standardizing 7 messy status strings into 5 dropdowns and flagging stale updates and missing owners.
skill: pmo-tracker-builder
---

# Weekly Team Project Rollup (14 Active Initiatives)

## 1. Tracker Hygiene Audit (Caught Before Sending)
- **Inconsistent statuses standardized:** `on-track` (`PRJ-02`), `Green` (`PRJ-05`), `AT RISK` (`PRJ-08`), `kinda behind` (`PRJ-10`), and blank (`PRJ-14`) mapped to the 5 controlled dropdowns (`Not Started`, `On Track`, `At Risk`, `Blocked`, `Complete`).
- **Missing single owner (2 projects):** `PRJ-04` (Shared Drive Cleanup) and `PRJ-12` (Legacy Archive Digitization) need an assigned owner.
- **Past-due contradiction (1 project):** `PRJ-06` (Vendor Invoice Template Redesign) had a milestone due `2026-11-18` (12 days past due) while still marked `On Track`. Reclassified as **Needs Owner Check**.
- **Stale updates (> 14 days since `Last_Updated`, 4 projects):** `PRJ-04` (`Nov 4`), `PRJ-06` (`Nov 2`), `PRJ-10` (`Nov 10`), and `PRJ-12` (`Oct 28`).

## 2. Status Snapshot (Total = 14 Projects)
- **On Track:** `6` (`PRJ-01`, `PRJ-02`, `PRJ-05`, `PRJ-07`, `PRJ-09`, `PRJ-11`)
- **At Risk:** `4` (`PRJ-03`, `PRJ-06` past-due check, `PRJ-08`, `PRJ-10` formerly "kinda behind")
- **Blocked:** `2` (`PRJ-04`, `PRJ-13`)
- **Not Started:** `1` (`PRJ-12`)
- **Needs Status Entry:** `1` (`PRJ-14` awaiting vendor quote)

## 3. Decisions & Unblocking Needed This Week
- **PRJ-13 (Customer Intake Form, Noah Alvarez - Blocked):** Escalate IT Ticket `#4812` so form fields can be approved by Dec 11.
- **PRJ-04 (Shared Drive Cleanup - Blocked / No Owner):** Assign a temporary owner after Chris's transfer, or formally pause until Q1.
- **PRJ-03 (Annual Safety Policy Update, Elena Ruiz - At Risk):** Identify a backup legal reviewer while primary reviewer is out sick so Dec 5 deadline holds.
- **PRJ-06 (Vendor Invoice Template, Marcus Bell - Past Due):** Confirm new target date for the Nov 18 PDF pilot milestone.

## 4. Recommended Excel / Microsoft Lists Setup
Lock the `Status` column with Excel **Data -> Data Validation -> List**: `Not Started, On Track, At Risk, Blocked, Complete`. Add a helper column `Days_Since_Update` (`=TODAY() - G2`) with conditional formatting to highlight any row `> 14` days in light yellow.
