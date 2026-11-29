---
name: dashboard-kpi-builder
description: Use this skill when turning raw spreadsheets or CSV exports into a working dashboard. Audits data cleanliness, selects 3–5 decision-focused KPIs, specifies exact formulas for verification, and drafts an executive narrative only after numbers are verified.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  plain_title: Dashboard & KPI Builder
---

# Dashboard & KPI Builder

## Objective
Guide the user from a raw CSV or Excel export to a clear, trustworthy dashboard anchored on **3 to 5 decision-ready KPIs**—enforcing formula verification before any storytelling or summary text is written.

## Step 1: Data Readiness Audit (Do Before Calculating)
Inspect the provided headers and sample rows (never ask for unredacted PII) and flag:
1. Missing values, blank rows, or subtotal rows mixed into raw records (risk of double-counting)
2. Inconsistent date formats, text-formatted numbers, or duplicate IDs
3. Exact cleanup steps the user should run in Excel or Power Query first

## Step 2: Define 3–5 Core KPIs (No Metric Bloat)
For each KPI, output a structured card:
- **KPI Name & Plain-English Question It Answers**
- **Exact Formula / Calculation Logic** (e.g., Excel `SUMIFS`, `COUNTIFS`, `AVERAGEIFS`, or ratio definition)
- **Target / Benchmark** (or `[TBD by owner]`)
- **Best Visual Type** (KPI card, trend line, horizontal bar, or stacked bar—avoid cluttered 3D charts or overloaded pie charts)

## Step 3: Layout Blueprint (1-Screen Scannability)
Organize the dashboard into 3 calm tiers:
1. **Top Row (Headline Numbers):** 3–5 KPI summary cards with period-over-period change
2. **Middle Row (Drivers & Trends):** 2 focused charts explaining *why* the headline numbers moved
3. **Bottom Row (Action Table):** Top 5 exceptions, bottlenecks, or items needing follow-up

## Step 4: Mandatory Formula Verification Gate
Before drafting any executive commentary, explicitly instruct the user to verify:
- [ ] Row count matches the original export
- [ ] Grand total matches a manual `SUM` on the raw source tab
- [ ] Date filters exclude partial/incomplete periods (or label them clearly)

## Step 5: Executive Narrative Template (Post-Verification Only)
Provide a fill-in-the-blank 4-sentence narrative (`Headline Takeaway → Biggest Driver → Risk/Watch Item → Recommended Action`) using placeholders `[Verified Number]` until the user confirms the figures.
