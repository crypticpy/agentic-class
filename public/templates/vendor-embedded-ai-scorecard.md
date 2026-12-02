# Vendor & Embedded-AI Procurement Review Scorecard

> **Purpose:** Use this 1-page due-diligence scorecard to vet both **new AI software** and **embedded AI features** added to your existing ERP, CRM, HR, GIS, ticketing, or maintenance suites.
>
> **Legal & Procurement Notice:** This scorecard helps business owners, IT, and procurement teams ask the right operational questions before signing or toggling on AI. It is not formal legal advice. Always confirm local procurement thresholds, statutory disclosure mandates, public-records (FOIA / Sunshine) retention rules, and security certifications with your Legal, Privacy, IT Security, and Procurement teams.

---

## 1. Request Intake Header

| Field | Details |
| :--- | :--- |
| **Vendor & Product / Module Name** | `[Vendor Name: Product / AI Add-On Name]` |
| **Review Type** | `[ ] New AI Tool` / `[ ] Embedded AI in Existing SaaS, ERP, CRM, or HR Suite` |
| **Business Owner (Named Sponsor)** | `[Name, Division, Email]` |
| **IT & Security Reviewer** | `[Name, Title]` |
| **Highest Data Tier Touched** | `[ ] Green (Public / Sample)` / `[ ] Yellow (Internal Non-Private)` / `[ ] Red (PII, HR, Financial, Health, Regulated)` |
| **Target User Group & Headcount** | `[e.g., 15 Permitting Staff (Pilot Only)]` |
| **Estimated Annual Cost (Verified Quote)** | `$[___]` *(Check per-seat vs. credit/token overage terms)* |

---

## 2. 30-Day Embedded-AI Admin Toggle Sweep (Existing SaaS / ERP / CRM / HR Vendors)

*Complete this sweep across your top 10 existing software platforms before approving new AI spend. An existing SaaS contract signed years ago rarely covers sending internal data to external AI model sub-processors (behind-the-scenes subcontractors).*

| Existing Platform | New AI Feature Present? | Currently Default-ON? | Global Admin Off-Switch Confirmed? | "Auto-Enable Preview Features" Turned OFF? | Folder / Record Permissions Audited? | Status (`Off / Reviewing / Approved`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `[e.g., Microsoft 365 / SharePoint]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[___]` |
| `[e.g., ERP / Finance Suite]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[___]` |
| `[e.g., HRIS / Recruiting]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[___]` |
| `[e.g., CRM / Citizen Ticketing]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[___]` |
| `[e.g., GIS / Maintenance / Permitting]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[Yes/No]` | `[___]` |

**Permission Audit Rule:** Embedded AI assistants inherit every file a user can technically open. Audit and lock down stale `"All Staff"` folders containing HR records, draft bids, or resident data **before** enabling workspace AI search.

---

## 3. The 5-Point Vendor Smell Test (15-Minute Screening Scorecard)

*Score every vendor before a product demo turns into a contract. Any **Disqualify** stops deployment (or keeps the admin toggle OFF) until resolved in writing.*

| # | Screening Question | Pass Criteria (Written Proof Required) | Result (`Pass / Needs Mitigation / Disqualify`) | Evidence / Contract Section |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **No-Training Proof in Writing** | Explicit *contractual* clause (not a marketing FAQ or blog post) banning model training on your prompts, uploads, and outputs. | `[___]` | `[Sec. ___]` |
| **2** | **Sub-Processor Transparency** | Vendor names exact underlying AI model providers (e.g., Azure OpenAI, Anthropic, AWS Bedrock) and commits to 30 to 60 days advance written notice before changing models or sub-processors. | `[___]` | `[Sec. ___]` |
| **3** | **Admin Off-Switch & Pilot Scoping** | IT can toggle the AI feature completely OFF globally or restrict access to a named pilot group without breaking core software features. | `[___]` | `[Admin Guide / Sec. ___]` |
| **4** | **Compliance Boundary Match** | The *AI module itself* runs inside the same required boundary (e.g., M365 GCC, FedRAMP, GovRAMP, state RAMP, U.S. data residency) as the core platform, with no silent routing to commercial APIs. | `[___]` | `[Marketplace Link / Sec. ___]` |
| **5** | **Audit Logs, Public Records & Clean Exit** | Exportable logs of inputs, outputs, and overrides for audits, legal discovery, or FOIA requests, plus written confirmation of clean data and index deletion upon contract exit. | `[___]` | `[Sec. ___]` |

---

## 4. Cloud & Compliance Boundary Quick Check

*Do NOT equate a SOC 2 badge or "hosted on GovCloud" with full government AI compliance.*

- [ ] **SOC 2 Type II checked in context:** Confirms baseline operational security controls over time, but **does NOT guarantee** no-training terms, U.S. data residency, or government authorization.
- [ ] **FedRAMP verified directly (if required):** Checked official listing at `fedramp.gov/marketplace` (Low / Moderate / High). Rejected vague claims like *"FedRAMP-ready"* or *"hosted on AWS/Azure GovCloud."*
- [ ] **GovRAMP (formerly StateRAMP) / State RAMP verified (if required):** Checked `govramp.org` or state registry (such as Texas TX-RAMP via DIR) and confirmed the **specific AI module** is inside the authorized scope, not only the legacy core app.
- [ ] **Microsoft 365 GCC / Tenant Boundary verified (if applicable):** Confirmed whether third-party plugins, connectors, or web-grounding switches route prompts outside the GCC boundary.

---

## 5. Accessibility & Human-Oversight Check

- [ ] **WCAG 2.1 Level AA support:** If the tool generates resident-facing web widgets, chat responses, PDFs, or emails, vendor provides current accessibility documentation (a Voluntary Product Accessibility Template / Accessibility Conformance Report, often called a VPAT or ACR) and outputs support keyboard navigation, contrast, and screen readers.
- [ ] **Human Sign-Off & Disclosure Hooks:** High-impact workflows support mandatory human review/override checkpoints and clear AI-use disclosures to end users where required by policy or law.

---

## 6. Five-Clause AI Contract Addendum Checklist (Hand to Legal & Procurement)

*Adapted from the Hoover Institution Government AI Playbook, GovAI Coalition Vendor AI FactSheet, and OMB Memorandum M-25-22. Attach to both new AI agreements and existing SaaS renewals.*

| # | Plain-Language Clause Requirement | Status (`Included / Redline Requested / Missing`) | Contract Reference / Notes |
| :--- | :--- | :--- | :--- |
| **1** | **Contractual No-Training & Data Ownership Warranty:** Customer retains 100% ownership of all prompts, files, context, and outputs; vendor never trains or improves foundation or third-party models on customer data without explicit written opt-in. | `[___]` | `[___]` |
| **2** | **Sub-Processor Disclosure & 30 to 60 Days Advance Notice:** Vendor lists all underlying AI model providers, hosting regions, and retention windows, and gives 30 to 60 days advance written notice before enabling new AI features, swapping models, or changing data terms. | `[___]` | `[___]` |
| **3** | **Exportable Audit Logs & Public-Records / Discovery Support:** Platform preserves timestamped, exportable logs of AI prompts, outputs, model versions, and human overrides in open standard formats for audits, legal discovery, and FOIA / Sunshine requests. | `[___]` | `[___]` |
| **4** | **Admin Kill-Switch, Human Override & Disclosure Hooks:** Customer keeps an admin kill-switch to disable AI modules without losing core app features, plus human review checkpoints and end-user AI disclosure controls for public or high-stakes workflows. | `[___]` | `[___]` |
| **5** | **Data Portability, Anti-Lock-In & Certified Data Purge on Exit:** Upon exit or non-renewal, vendor exports all customer data, prompts, knowledge bases, and configurations in standard open formats and certifies permanent deletion from all caches, vector stores, and sub-processors within `[30]` days. | `[___]` | `[___]` |

---

## 7. Final Governance Decision & Review Cadence

- `[ ]` **Approve for 90-Day Pilot** *(Limited to named pilot group; hard budget cap and Tier 2/3 sign-off active)*
- `[ ]` **Approve with Conditions** *(List conditions below before turning toggle ON)*
- `[ ]` **Hold: Keep Admin Toggle OFF** *(Missing written no-training, boundary proof, or contract addendum)*
- `[ ]` **Reject / Do Not Procure**

**Conditions / Follow-Up Items:** `[Enter exact written vendor confirmations required before go-live]`

| Role | Name | Decision / Signature | Date |
| :--- | :--- | :--- | :--- |
| **Business Owner** | `[___]` | `[___]` | `[YYYY-MM-DD]` |
| **IT Security / Admin** | `[___]` | `[___]` | `[YYYY-MM-DD]` |
| **Legal / Procurement** | `[___]` | `[___]` | `[YYYY-MM-DD]` |
| **Annual Renewal & Toggle Re-Check Date** | `[Owner]` | Scheduled for `[YYYY-MM-DD]` | |
