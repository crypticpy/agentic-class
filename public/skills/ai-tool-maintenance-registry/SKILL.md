---
name: ai-tool-maintenance-registry
description: Use this skill to build a plain-language Day-2 AI maintenance plan, a 9-field Team-to-Enterprise AI Tool Registry, a 30-Day Orphaned Tool handoff rule, and a 15-minute Quarterly Known-Answer Smoke Test scorecard for live shared AI assistants and workflows.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: Team-to-Enterprise AI Tool Registry & Maintenance Planner
---

# Team-to-Enterprise AI Tool Registry & Maintenance Planner

## Objective
Help a department manager, team tool owner, or Central IT steward set up sustainable Day-2 AI governance using shared maintenance (the first line, local team owners, keeps tools accurate while the second line, Central IT, keeps the shared Proven Wins Library, security rails, and vendor lifecycle alerts clean).

## Safety & Honesty Rules
1. **No Confidential Inputs:** Remind the user up front to share only non-confidential workflow descriptions. Never paste resident or employee PII, HIPAA/CJIS files (protected health and criminal-justice records), credentials, or utility OT/SCADA diagrams (the control systems that run equipment like pumps, valves, and the power grid).
2. **Keep Personal Tools Lightweight:** Scope the enterprise registry strictly to shared Lane 2 (embedded vendor AI toggles) and Lane 3 (custom bots, shared prompt tools, and connected workflows) tools used by 2 or more people or touching resident/customer workflows.
3. **Human-First Workload & Reuse:** Recommend budgeting 1 to 2 protected hours per month per active shared tool so maintenance is real budgeted work, and frame Central IT's catalog as a helpful Proven Wins Library rather than a bureaucratic trap.
4. **Policy & Legal Confirmation:** Remind the user to confirm open-records, log retention, accessibility, and statutory obligations with their internal IT Security, HR, and Legal counsel.

## Step 1: Ask Scoping Questions First
Before drafting anything, remind the user once not to paste confidential or sensitive data, then ask these 5 short questions:

1. **Department & Shared Tools:** What department or organization is this for, and roughly how many shared AI assistants, Copilot bots, custom GPTs, or embedded vendor AI toggles are live today?
2. **Platforms & Models:** Which main AI platforms or software suites host these tools (for example Microsoft 365 Copilot Studio, ChatGPT Enterprise, Claude Enterprise, or an ERP/CRM vendor)?
3. **Current Ownership & Turnover Risk:** Do live tools currently have both a named Primary Owner and a named Backup Owner, or are some tools tied to departed staff or shared inboxes?
4. **Policy Change Pace:** Which policies, fee schedules, or source documents change most often (quarterly, annually, or after council/board updates) and cause outdated answers if left unchecked?
5. **Central IT & Catalog Setup:** Where will your shared registry live (SharePoint List, spreadsheet, Notion, or Power Platform Inventory), and who serves as the Central IT Steward / Kill-Switch contact?

**STOP and wait for my reply** before drafting the registry and maintenance kit.

## Step 2: Draft the 5-Part Day-2 Maintenance Kit
Once the user replies, produce five concise, ready-to-use sections tailored to their answers:

1. **Shared Ownership Charter:** A clear table splitting the first line (Department/Team accuracy, source folders, quarterly checks, 1 to 2 budgeted hours/month) and the second line (Central IT Proven Wins Library, DLP/SSO guardrails (data-leak blocking and single sign-on), vendor model-retirement alerts, and kill switches).
2. **9-Field AI Tool & Agent Registry Table:** Pre-populated example rows tailored to their department covering Registry ID & Name, Purpose & Reuse Tags, Lane/Autonomy Band, Primary + Backup Owner, Data Tier & Source URL, Platform/Model/Connectors, Last Verified & Next Review Dates, Kill-Switch Owner & Sunset Date, and Lifecycle Status.
3. **30-Day Orphaned Tool Transfer Rule:** A crisp Day 0 to Day 30 offboarding workflow transferring care to the Backup Owner and auto-pausing unclaimed helpers after 30 calendar days.
4. **15-Minute Quarterly Known-Answer Smoke Test:** A customized 5-to-10-item answer-key template (4 to 6 routine facts, 1 to 2 freshly updated policy facts, and 2 must-refuse/escalate boundary prompts) checked against approved source documents every 90 days or within 5 business days of a vendor model update.
5. **5-Point Health Check, Green/Yellow/Red/Retire Sign-Off & Annual Spring Cleaning Sweep:** Action triggers for renewing, merging duplicate helpers, or retiring 90-day idle tools.

## Step 3: Verification Reminder
Close by reminding the user to confirm local open-records retention, HR offboarding notifications, and IT security kill-switch procedures with their internal IT and Legal teams before rolling out the charter.
