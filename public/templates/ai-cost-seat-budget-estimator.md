# AI Seat Plan, Token Cost & Pilot Budget Estimator

> **Verify Live Vendor Pricing Notice:** AI seat prices, Copilot Credit multipliers, and per-million-token API rates change frequently (often quarterly). All dollar figures below are **ballpark ranges, checked November 2026; confirm current pricing** before you rely on them. Use them for planning only. Always confirm current contract, government, or enterprise pricing with Finance, Procurement, and your vendor rep before submitting a final budget.
>
> **Human-First Budget Principle:** Frame AI budgeting around eliminating software waste (unused "shelfware" seats and runaway automated loops) so funds support practical training, service quality, and backlog relief, never headcount reduction.

---

## 1. Budget & Pilot Header

| Field | Your Details |
| :--- | :--- |
| **Department / Organization** | `[Enter Department Name]` |
| **Budget / Pilot Window** | `[e.g., 90-Day Pilot + Year 1 Projection]` |
| **Total Staff Headcount** | `[Enter Total Staff]` |
| **Sponsor / Department Lead** | `[Name, Title]` |
| **Finance & IT Approvers** | `[Finance Lead Name]` / `[IT Lead Name]` |
| **Date Prepared** | `[YYYY-MM-DD]` |

---

## 2. Three-Plan Seat & Usage Sizing Table

*Match staff to the lowest plan that fits their weekly work. Avoid buying paid seats for 100% of staff on day one.*

| Plan & Billing Model | Plain-Language Translation | Ballpark, Checked Nov 2026 *(Confirm Current Pricing)* | Recommended Share of Staff | Your Headcount / Units | Est. Monthly Cost ($) | Est. 12-Month Cost ($) | Target Role Criteria |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Plan A: Included Work Chat** | Secure enterprise chat already bundled in your existing office plan (e.g., M365 Copilot Chat with Entra work login on eligible E3/E5/Business plans) | **$0 incremental** | **60% to 75%** | `[___]` | `$0` | `$0` | Occasional drafting, summarizing uploaded drafts, brainstorming, policy Q&A |
| **Plan B: Paid Workplace Seats (Standard)** | Fixed monthly license per person with deeper app integration and shared workspaces (e.g., ChatGPT Business / Claude Team ~$20 to $25/mo; M365 Copilot Business ~$21/mo; M365 Copilot Enterprise ~$30/mo annual) | **~$20 to $30 / user / mo** | **15% to 30%** | `[___]` | `$[___]` | `$[___]` | Daily writers, policy analysts, project managers, heavy Office/meeting roles |
| **Plan B Premium: Heavy-Usage Seats (Optional)** | High-limit paid seats (e.g., ChatGPT Business / Claude Team premium seats) | **~$100 to $125 / user / mo** | **0% to 5%** | `[___]` | `$[___]` | `$[___]` | Specialized technical builders, heavy data synthesis leads |
| **Plan C: Metered Credits / API Tokens** | Utility-style billing ("pay per word-piece or agent action"): Copilot Studio packs (~$200/mo per 25,000 credits) or API tokens (~$0.10 to $20 per million tokens on OpenAI / Anthropic / Azure OpenAI) | **Capped monthly pool** | **Shared team workflows** | `[___] workflows` | `$[___]` *(Hard Cap)* | `$[___]` | Shared intake triage, document pipelines, approved team agents |
| **TOTAL** | | | **100%** | `[___]` | **`$[___]`** | **`$[___]`** | |

---

## 3. Pilot-vs-Scale Budget Worksheet

*Compare a disciplined 90-day pilot against a full Year 1 rollout before committing annual funds.*

| Cost Category | 90-Day Pilot Plan (3 Months) | Year 1 Scale Plan (12 Months) | Notes & Assumptions |
| :--- | :--- | :--- | :--- |
| **Plan A Included Work Chat Rollout** | `$0` *(All `[___]` staff)* | `$0` *(All `[___]` staff)* | Confirm Entra/SSO work-account protection is active |
| **Plan B Paid Workplace Seats** | `[___]` seats x `$[___]` x 3 mos = `$[___]` | `[___]` seats x `$[___]` x 12 mos = `$[___]` | Apply 90-day reclamation before expanding seats |
| **Plan C Metered Agent / API Hard Cap** | `$[___]`/mo cap x 3 mos = `$[___]` | `$[___]`/mo cap x 12 mos = `$[___]` | Hard billing shutoff configured by IT before launch |
| **Enablement, Training & Checklist Setup** | `[___]` staff hours *(non-cash estimate)* / `$[___]` vendor training | `[___]` staff hours / `$[___]` | Keep staff hours separate from cash budget |
| **IT Security, Governance & Admin Setup** | `[___]` IT hours / `$[___]` | `[___]` IT hours / `$[___]` | Includes admin toggle audit and billing alerts |
| **Total Cash Budget Required** | **`$[___]`** | **`$[___]`** | Verify live vendor quotes and taxes |

---

## 4. Token & Credit Multiplier Guardrails (Required Before Plan C Launch)

Metered AI bills jump 5x to 15x faster than expected for four common reasons:
1. **Long conversations re-send full history:** On Turn 10, the model bills input tokens to re-read Turns 1 through 9 plus attached files. *Habit: start fresh threads for new tasks.*
2. **Output tokens cost 3x to 5x more than input tokens:** Long essays and extended reasoning steps burn budget fastest. *Habit: request concise structured outputs.*
3. **Autonomous loops and retries compound silently:** Uncapped coding or workflow agents retrying failures can spike spend 10x to 15x in weeks.
4. **Enterprise grounding multipliers add up:** For example, in Microsoft Copilot Studio, a classic answer uses **1 credit**, a generative answer uses **2 credits**, and a tenant-graph-grounded message uses **10 credits** (a 5x jump from toggling on SharePoint/Graph grounding).

**Mandatory IT Billing Controls Checklist (Check All 5 Before Go-Live):**
- [ ] **Hard monthly spending cap set** at the provider or cloud billing level (not just an email warning): `$[___] / month`.
- [ ] **Automated billing alerts configured** at **50%**, **80%**, and **100%** routed to `[IT Lead]` and `[Finance Lead]`.
- [ ] **Maximum step and retry cap enforced** on every automated workflow or agent (`[e.g., max 5 steps / 2 retries]`).
- [ ] **Smart model routing and prompt caching enabled:** Fast, low-cost models (such as Haiku or mini models) handle routing and classification; flagship models run only on complex synthesis; repeated instructions use prompt caching where available.
- [ ] **Overage behavior confirmed in writing:** Vendor confirmed what happens at 100% of a monthly credit pack. Circle one: Graceful pause / Auto-billed overage rate of `$[___]`.

---

## 5. Hidden Cost & Contract Lock-In Check

- [ ] **Training and workflow redesign budgeted:** McKinsey's 2026 State of AI report shows 80% of workers see individual gains, yet only 37% of organizations see enterprise financial impact without workflow redesign.
- [ ] **No multi-year token price lock-in:** Avoid rigid 3-to-5-year token or credit commitments while per-token inference prices keep dropping.
- [ ] **Commissioned ROI studies kept in context:** Treat vendor-sponsored studies (such as composite TEI projections) as modeled illustrations, never guaranteed cash budget reductions.
- [ ] **Annual vs. monthly flexibility checked:** Confirm whether pilot seats can start monthly or co-term with your existing enterprise agreement.

---

## 6. Simple Breakeven & Workflow Outcome Tracker

### A. Plain-Language Seat Breakeven Formula
- `Breakeven Minutes Saved per Month = (Monthly Seat Cost / Fully Loaded Hourly Staff Rate) x 60`
- **Worked Example:** At a `$50/hour` fully loaded staff cost, a `$30/month` paid seat breaks even at **36 minutes per month** (about 9 minutes per week) of genuine rework avoided.
- **Your Calculation:** `($[___] / $[___]) x 60 = [___] minutes saved per month`.
- **Accounting Rule:** Always report **staff time reclaimed** (capacity for backlog relief and service quality) separately from **hard cash budget savings**.

### B. Concrete Pilot Outcomes (Track 2 to 3 Real Bottlenecks, Not Just Login Counts)

| Target Workflow | Baseline Today | 90-Day Pilot Target | Actual at Day 90 | Quality / Accuracy Check |
| :--- | :--- | :--- | :--- | :--- |
| `[e.g., Monthly Board Packet Summary]` | `[e.g., 6 hrs/month]` | `[e.g., 3 hrs/month]` | `[___]` | `[Zero factual errors]` |
| `[e.g., Resident Inquiry Triage]` | `[e.g., 5-day backlog]` | `[e.g., 2-day backlog]` | `[___]` | `[100% WCAG + fact pass]` |
| `[e.g., Grant Compliance Checklist Prep]` | `[e.g., 4 hrs/grant]` | `[e.g., 2 hrs/grant]` | `[___]` | `[Peer verified]` |

---

## 7. 90-Day Seat-Reclamation & Review Gate

*Review paid seat telemetry and metered credit reports on Day 90 before approving any expansion.*

- **Reclamation Rule:** Any Plan B paid seat with fewer than **`[5]` active workdays per month** (or no documented weekly workflow use) is gently returned to Plan A Included Work Chat and reassigned to the next waitlisted colleague.
- **Waitlist & Reallocation Owner:** `[Name, Title]`

| Decision Option (Check One) | Criteria Met? | Action & Sign-Off |
| :--- | :--- | :--- |
| ☐ **Keep Current Plan Mix** | Active usage >= 80% of paid seats; caps held | Renew current allocation; next check in 90 days |
| ☐ **Reclaim & Reassign Dormant Seats** | `[___]` seats below 5 active days/month | Move dormant seats to waitlisted staff before buying new licenses |
| ☐ **Expand Targeted Paid Seats** | Waitlist > `[___]` verified daily workflows + proven outcomes | Submit Phase 2 budget for `[___]` additional seats |
| ☐ **Pause / Redesign Pilot** | Low adoption, high error rework, or overage pressure | Pause paid expansion; simplify workflow or return to Plan A |

**Finance Sign-Off:** `[Name / Date]` | **IT Sign-Off:** `[Name / Date]` | **Department Sponsor:** `[Name / Date]`
