# Leadership & Staff Risk Q&A Talking Points and Incident Card

> **Purpose:** Use this ready-to-edit briefing to answer staff, HR, and leadership questions about AI mistakes, accountability, accessibility, and data spills. Customize the bracketed fields in 10 minutes before a team meeting or pilot launch.
>
> **Governance Reminder:** This guide supports practical operational readiness and is not formal legal advice. Confirm jurisdiction-specific liability rules, public-records retention schedules, labor or union policies, and current ADA Title II compliance dates with your Legal, Privacy, HR, and ADA teams.

---

## 1. Department & Contact Header

| Field | Your Details |
| :--- | :--- |
| **Organization / Department** | `[Enter Organization or Division Name]` |
| **Policy & AI Pilot Owner** | `[Name, Title, Email]` |
| **IT / Privacy Incident Contact** | `[Name or Help Desk Ticket URL / Phone]` |
| **ADA / Accessibility Coordinator** | `[Name, Email]` |
| **Approved Work AI Tool(s)** | `[e.g., Microsoft 365 Copilot Chat with work login]` |
| **Effective Date / Next Review Date** | `[YYYY-MM-DD]` / `[YYYY-MM-DD (90 days)]` |

---

## 2. Our Three Plain-English Ground Rules

1. **A human owns every published word and decision ("No Robot Shield").** AI drafts and summarizes; a named staff member verifies facts, policy citations, and accessibility before anything leaves the building.
2. **Approved work tools only for non-public work.** Never paste resident, customer, HR, financial, health, or restricted operational records into personal or unapproved AI accounts.
3. **Speak up early without shame.** Reporting an honest AI mistake or accidental data paste in the first 15 minutes protects our community and lets IT fix the issue fast.

---

## 3. Human Sign-Off Matrix (Match Review Effort to Risk)

| Risk Tier | Everyday Examples | Required Human Checks | Named Sign-Off & Log |
| :--- | :--- | :--- | :--- |
| **Tier 1: Internal Working Drafts** | Meeting notes, brainstorms, rough outlines for internal use | Author skims for factual accuracy, missing context, and zero restricted data leakage | Author owns; no formal log required |
| **Tier 2: External Comms & Published Assets** | Event flyers, newsletters, web pages, resident FAQs, training slides, public PDFs | Verify every date, fee, link, and policy claim against primary sources + pass the **WCAG 2.1 AA Accessibility Check** below | Named peer or supervisor sign-off before publishing |
| **Tier 3: High-Impact Decisions & Regulated Advice** | Benefits eligibility, permitting or zoning guidance, HR evaluations, legal or compliance notices, financial calculations | Independent verification against official source records; AI used only to organize or draft, never as sole decision-maker | Named human decision-maker sign-off + log overrides in the **Human-in-the-Loop Override Log** |

---

## 4. ADA Title II & WCAG 2.1 Level AA Quick Check (60 Seconds Before Publishing)

Under the U.S. Department of Justice ADA Title II web accessibility rule, state and local government websites, mobile apps, and public digital documents (including flyers and PDFs) must meet **WCAG 2.1 Level AA**. Under DOJ's **April 20, 2026 Interim Final Rule (91 FR 20902)**, compliance dates were extended by one year to:
- **April 26, 2027:** Public entities serving populations of **50,000 or more** (and most public universities).
- **April 26, 2028:** Public entities serving populations of **under 50,000**, plus all **special district governments**.
*(Always confirm current deadlines and state or local accessibility rules with Legal and your ADA Coordinator.)*

**Run this 5-point check on every AI-assisted public flyer, slide deck, PDF, or web helper:**
- [ ] **Live, selectable text:** Do NOT publish a flat PNG or JPG poster where AI baked text into an image; provide real selectable text or an accessible HTML/tagged PDF version.
- [ ] **Alt text present:** Every informative image, chart, or icon has plain-English alternative text (decorative images marked decorative).
- [ ] **Color contrast passes:** Normal text meets at least **4.5:1** contrast (and large text meets **3:1**).
- [ ] **Real headings and reading order:** Word, Docs, or PDF exports use proper `H1`/`H2` heading styles, table headers, and logical screen-reader reading order.
- [ ] **Built-in Accessibility Checker run:** Zero unresolved errors in Microsoft Word, Adobe Acrobat, or your web CMS checker (see Section508.gov PDF guide for remediation steps).

---

## 5. Four-Step Blameless AI Mistake & Data Spill Response Card

*Post this card in your team channel or intranet. Aligned with NIST AI RMF (Manage and Govern) and GovAI Coalition Incident Response practices.*

| Step & Window | What To Do Immediately | Local Contact / Owner |
| :--- | :--- | :--- |
| **1. Contain (First 15 Minutes)** | Stop the error from spreading. Unpublish or recall the flawed flyer, email, or web page; pause the workflow or toggle off the helper; save a screenshot of the exact prompt and output. **If private data was pasted into an unapproved tool:** close the browser tab immediately and do **NOT** paste the same data into a second AI tool to troubleshoot. | `[Staff Member + Immediate Supervisor]` |
| **2. Report (Same Day, Blameless)** | Send a plain, fact-based note to your supervisor and IT/Privacy lead covering four facts: (1) which tool was used, (2) what data or output was involved, (3) who saw it, and (4) when it happened. Honest early reporting is protected; hiding a spill turns a 10-minute fix into a public incident. | `[IT / Privacy Contact & Ticket Link]` |
| **3. Fix & Verify (Before Republishing)** | Send a clear correction directly to anyone who received inaccurate guidance. Verify the replacement asset against official primary records and run the WCAG 2.1 AA check. For Tier 3 workflows, record any overturned AI suggestion in the Override Log. | `[Division Lead / Communications Owner]` |
| **4. Update Checklist (Within 1 Week)** | Hold a 15-minute blameless review focused on the **process**, not the person. Add one preventative guardrail to your team's Reusable Checklist (`SKILL.md`), FAQ, or tool permission boundary so nobody hits the same trap twice. | `[AI Pilot Owner / Team Lead]` |

---

## 6. Ten Tough Questions Directors, HR, and Staff Will Ask (Editable Talking Points)

### Q1. "If an employee uses AI to draft a notice and it contains an error, who is legally responsible: the AI vendor, the employee, or our organization?"
**Talking Point:** The organization is responsible, and the human reviewer who approved and sent the document is accountable for its accuracy, just as if they had copied an error from an old template. Tribunals and courts (such as *Moffatt v. Air Canada* and *Mata v. Avianca*) have ruled that organizations cannot treat software as a separate legal entity. That is why every external asset requires a named human sign-off against primary sources.

### Q2. "Will a blameless mistake policy make people sloppy or lower our quality bar?"
**Talking Point:** No. Blameless reporting does not mean zero standards; it separates honest mistakes reported early from willful policy violations. When staff fear punishment for raising their hand, small errors stay hidden until residents or auditors find them. Microsoft WorkLab's 2026 Work Trend Index found that psychological safety pairs with stronger critical thinking about AI outputs (+22 points when managers model careful review).

### Q3. "Can we just put a 'Generated with AI, may contain errors' banner on public flyers or chatbots to cover ourselves?"
**Talking Point:** No. Disclaimers are helpful for being transparent about how a tool works, but they do not excuse bad advice or inaccessible documents. New York City's MyCity business chatbot displayed prominent pilot warnings and still hurt public trust when it told small businesses they could break labor and housing laws. Rely on human verification and accessibility checks, not disclaimers.

### Q4. "What if I accidentally paste a resident's name, HR note, or private spreadsheet into a free personal AI tool?"
**Talking Point:** Stop immediately, close the tab, do not paste the data into another AI tool to fix it, and send a short same-day note to `[IT / Privacy Contact]` and your supervisor. You will not be shamed for reporting an honest slip promptly. Early notice lets IT assess retention settings, request deletion where supported, and help our team adjust our workflow safely.

### Q5. "Why does AI content create ADA accessibility risk if our website already has an accessible template?"
**Talking Point:** AI makes it fast to spin up standalone flyers, infographics, slide decks, and PDFs that bypass your website template. Image generators lock words inside flat pictures that screen readers cannot read, and AI-exported PDFs often lack heading tags and reading order. Every public file needs our 60-second WCAG 2.1 AA check before posting.

### Q6. "Are we adopting AI to cut jobs or pile twice as much work onto staff?"
**Talking Point:** No. Our goal is to remove repetitive drafting and formatting friction so staff can spend more time on complex judgment, backlog relief, and direct service to our community. Any time saved through AI stays with the team to improve quality and manage existing demand, and we involve staff and HR early whenever workflows change.

### Q7. "When should I skip AI completely and do the task by hand?"
**Talking Point:** Skip AI when a task involves restricted Red-tier data in an unapproved tool, when verifying the AI draft takes longer than writing a short note yourself, when a sensitive HR, legal, or resident dispute requires direct personal care, or when an official policy or union agreement restricts automated processing.

### Q8. "How do I check AI-generated citations, policy numbers, or statistics without spending an hour?"
**Talking Point:** Keep the primary source open alongside your draft. Ask AI to list the exact section or page it relied on from documents you uploaded, and never publish a statute, fee, deadline, or case citation you have not opened and verified yourself. If the tool invents a source, treat it as a red flag and check the whole draft line by line.

### Q9. "Are my AI prompts and drafts subject to public-records (FOIA / Sunshine) or audit requests?"
**Talking Point:** In public-sector and regulated workplaces, work-related AI prompts and outputs created on official business may be treated as agency records depending on your jurisdiction and retention schedule. Follow `[Insert Records Retention Policy Link]` and confirm specific public-records rules with our Clerk, Records Officer, or Legal team.

### Q10. "What if an AI tool gives a recommendation in a Tier 3 review that my professional judgment says is wrong?"
**Talking Point:** Trust your verified records and professional judgment, overrule the AI suggestion, and record a one-line entry in the **Human-in-the-Loop Override Log** below. Logging overrides protects your decision record and shows our pilot team where the tool needs better instructions or tighter limits.

---

## 7. Human-in-the-Loop Override Log (Tier 3 Mini-Tracker)

*Adapted from the AI Playbook for State and Local Governments (Hoover Institution). Record any case where a human reviewer rejects, edits, or escalates an AI suggestion in a high-impact workflow.*

| Date | Workflow / Tool | Summary of AI Suggestion | Human Final Decision / Override | Reason & Source Verified | Reviewer Initials |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `[YYYY-MM-DD]` | `[e.g., Permit Intake Triage]` | `[e.g., Flagged as exempt]` | `[e.g., Routed to full review]` | `[e.g., Local code Sec. 4.2 requires review]` | `[AB]` |
| | | | | | |
| | | | | | |
| | | | | | |
