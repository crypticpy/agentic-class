# Risk x Value Opportunity Matrix Worksheet & 30-Day Pilot Card

> **How to Use This Starter Worksheet:** Run this 45-minute exercise with your team to narrow a brainstorm list down to **2 or 3 safe, Low-Risk, High-Value starter pilots**.
>
> **Rule #1 (Risk Is a Hard Gate, Not a Trade-Off):** Never let a high Value score pull a High-Risk use case into a department-led pilot. Any idea that fails even **one** check in Step 1 moves out of department DIY territory immediately.
>
> **Important Notice:** This worksheet is an operational planning aid, not legal or regulatory advice. Agency public-records/FOIA rules, collective bargaining agreements, HIPAA/FERPA/CJIS mandates, and local AI ordinances always govern; route Quadrant 3 proposals formally through IT, Legal, and Procurement.

---

## Candidate Intake Header

| Field | Details |
| --- | --- |
| **Department / Team** | `[Department Name]` |
| **Worksheet Facilitator & Date** | `[Manager Name, YYYY-MM-DD]` |
| **IT Partner (BRM / Security) Consulted** | `[IT Partner Name]` |
| **Candidate Use Case Name & Owner** | `[Short Task Name / Named Staff Owner]` |
| **Current Workflow Pain Point** | `[What is tedious, slow, or repetitive today?]` |
| **Frequency & Baseline Effort** | `[e.g., Weekly across 5 staff; currently takes ~3 hours per cycle]` |

---

## Step 1: The 5-Check Hard Risk Gate (Complete BEFORE Scoring Value)

Check every box honestly. **All 5 must be YES** to qualify as **LOW RISK**. If **any 1 is NO**, stop here and mark **HIGH RISK**.

- [ ] **1. Data Sensitivity Check:** Does this use **only Green (already-public or non-sensitive)** data, or explicitly IT-cleared Yellow data? *(Any PII, SSNs, health/HIPAA, student/FERPA, HR/disciplinary, financial/tax, legal privilege, or utility OT/SCADA data = automatic HIGH RISK.)*
- [ ] **2. Human Impact Check:** Does this stay strictly away from making or automating decisions that affect a person's **hiring, pay, discipline, eligibility, benefits, billing, fines, enforcement, or safety**? *(If it touches any of these = automatic HIGH RISK / Hard Stop.)*
- [ ] **3. Output Verifiability Check:** Can a knowledgeable staff member check accuracy against a trusted source in **5 to 10 minutes or less**? *(If errors are hard to spot = HIGH RISK.)*
- [ ] **4. Reversibility Check:** If a mistake slipped past review, could we fix it easily with minimal public, legal, or financial harm? *(If harm is hard to undo = HIGH RISK.)*
- [ ] **5. Approved Tool Check:** Can this run inside our **existing IT-approved enterprise AI tool** with no custom integrations, external plug-ins, or unapproved data exports? *(If new software or live system connections are needed = escalate to IT.)*

**Step 1 Risk Gate Result:**  
- [ ] **LOW RISK** *(All 5 boxes checked YES -> continue to Step 2)*  
- [ ] **HIGH RISK** *(1 or more boxes unchecked -> NEVER run as a DIY team pilot; place in Q3 Formal IT Governance or Q4 Hard Stop)*

---

## Step 2: Value & Feasibility Scorecard (1 to 5 Scale Each)

| Criterion | 1 (Low) | 3 (Moderate) | 5 (High) | Score (1-5) |
| --- | --- | --- | --- | --- |
| **Recurring Hours Reclaimed** | Rare one-off task | Monthly relief for 1-2 staff | Weekly relief across multiple staff | `[ ]` |
| **Service Quality / Backlog Relief** | Minor cosmetic polish | Noticeably clearer drafts | Clear public-service upgrade or real backlog relief | `[ ]` |
| **Team Readiness & Enthusiasm** | Nobody asked for this | Mild curiosity | Staff actively want help removing this busy work | `[ ]` |
| **TOTAL VALUE SCORE (Out of 15)** | | | | **`[ / 15 ]`** |

**Step 2 Value Rating:**  
- [ ] **HIGH VALUE** *(10 to 15 points)*  
- [ ] **LOW VALUE** *(3 to 9 points)*

---

## Step 3: 2x2 Quadrant Placement & Action Rule

| Quadrant | Coordinates | Action Rule | Typical Examples |
| --- | --- | --- | --- |
| **Q1: The Sweet Spot** | **Low Risk / High Value** | **START HERE** (Approve for 30-day department pilot in approved tool + human review) | Plain-Language rewrites of public notices; summarizing public meeting packets with citation checks; first-draft SOPs from non-sensitive manuals; internal FAQ over published handbooks. |
| **Q2: Sandbox Practice** | **Low Risk / Low Value** | **QUICK PRACTICE ONLY** (Good for 15-min workshop exercises; do not fund as a project) | Newsletter title ideas; one-off slide outline; practicing formulas on synthetic spreadsheets. |
| **Q3: Formal Governance Zone** | **High Risk / High Value** | **IT-LED ONLY** (Submit formal intake to IT BRM, Legal, Security & Procurement) | Permit/grant pre-screening with applicant records; public advice chatbots; restricted case-file search; utility predictive analytics (must stay isolated from live OT/SCADA). |
| **Q4: Hard Stop** | **High Risk / Low Value** *(or Unacceptable Impact)* | **DO NOT DO** (Document and park immediately) | Automated hiring/discipline scoring; automated benefit/utility cutoffs or fines; pasting PII into free consumer tools; connecting unvetted AI to live OT/SCADA or payments. |

**Selected Disposition for This Use Case:** `[ ] Q1 Pilot` | `[ ] Q2 Practice` | `[ ] Q3 Escalate to IT BRM` | `[ ] Q4 Hard Stop`

---

## Step 4: 30-Day Pilot Guardrail Card (Complete ONLY for Selected Q1 Winners)

| Guardrail Field | Team Commitment |
| --- | --- |
| **Approved Enterprise Tool & Data Tier** | `[Tool Name]` / `[Green Only or IT-Cleared Yellow]` |
| **Named Human Reviewer (Quality Owner)** | `[Single Named Person responsible for checking outputs]` |
| **Mandatory Verification Checklist** | 1. `[e.g., Check all dates, dollar figures, and policy citations against source doc]`<br>2. `[e.g., Confirm plain-language tone and zero invented details]`<br>3. `[e.g., Apply agency disclosure note if external-facing]` |
| **Baseline Metric (Before AI)** | `[e.g., Drafting & formatting notice took 4 business days / 3 hours staff time]` |
| **Healthy 30-Day Success Metric (No Prompt Quotas!)** | `[e.g., Cut turnaround to 1 day with <= 5% rework rate and zero data incidents]` |
| **Capacity vs. Cash Separation Note** | **Capacity Reclaimed:** `[How saved hours will be reinvested: verification, backlog relief, resident service]`<br>**Direct Cash Savings (Only if an actual invoice/overtime line drops):** `[None expected / or specific vendor/overtime line]` |
| **30-Day Review Date & Decision** | `[YYYY-MM-DD]` -> `[ ] Keep & Standardize` / `[ ] Adjust Checklist` / `[ ] Stop` |
