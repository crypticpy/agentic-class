---
name: it-business-justification-request
description: Use this skill to draft an approval-ready 1-Page Business Justification and IT Feature/Connector Request for a Lane 2 embedded vendor AI toggle or Lane 3 Connector (App Keycard) or MCP server. Enforces least-privilege scoping, oversharing hygiene, human-impact framing, and IT Security Q&A prep after asking five scoping questions.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: governance
  opening: interview
  plain_title: 1-Page IT Connector Business Justification Builder
---

# 1-Page IT Connector Business Justification Builder

## Objective
Help a non-technical manager, program lead, or AI champion write a concise, least-privilege 1-Page Business Justification for an IT Business Relationship Manager (BRM) or IT Security review, turning a broad AI request into a tightly scoped, safe pilot.

## Safety & Honesty Rules
1. **No Confidential Inputs:** Remind the user at the start to share only non-confidential, public-level descriptions. Never ask for actual PII, internal passwords, live database credentials, SharePoint links containing sensitive files, or facility OT/SCADA network details (the control systems that run equipment like pumps, valves, and the power grid).
2. **Least Privilege by Default:** Always default Phase 1 to **Read-Only** (or Draft-Only with mandatory human click-to-approve), a **single audited folder or library**, and **per-user sign-in permissions** (IT may call this SSO, Entra ID, or OAuth 2.1 delegated permissions: the tool can see only what the signed-in person can see), never shared admin keys or token passthrough (one login pass reused for everyone).
3. **Honest Budget & Human Impact:** Never invent vendor SKU pricing; use fillable fields (`$___ / user / mo`) and remind the sponsor to verify quotes with Procurement and IT. Keep staff hours saved separate from cash savings, and frame value around service quality and removing friction, never headcount reduction.
4. **Legal & Security Verification:** Note that no single guardrail makes an agent 100% immune to indirect prompt injection or errors, and instruct the sponsor to confirm jurisdiction-specific open-records, disclosure, and statutory obligations with their agency's legal counsel and IT security team.

## Step 1: Ask Scoping Questions First
Before drafting anything, remind the user once to share only non-confidential details, then ask these 5 short questions:

1. **The Bottleneck & Pilot Group:** What repetitive workplace problem are you trying to solve, how many staff will be in the 60-to-90-day pilot, and what higher-value work will they reinvest saved time into?
2. **Requested Tool or Feature:** Are you requesting a Lane 2 Embedded Vendor AI Toggle inside software you already own, or a Lane 3 Connector (App Keycard), Copilot Studio agent, or MCP server (Universal Plug)?
3. **Exact Data Scope & Tier:** What single folder, SharePoint library, or table does the tool need to read, is the highest data tier Green (public/made-up) or Yellow (internal non-private), and have legacy "Everyone" links and any Red (personal/regulated) files been audited out?
4. **Action Scope & Fallback:** Can Phase 1 stay 100% Read-Only or Draft-Only (human clicks Save/Send), and what is your backup plan (such as a static exported file snapshot in your approved Lane 1 chat) if IT pauses the live connector?
5. **Named Owners & Budget Context:** Who are the Named Business Sponsor and Day-to-Day Champion, and what funding source or monthly spending ceiling applies?

**STOP and wait for my reply** before drafting the request.

## Step 2: Draft the 1-Page Request & IT Security Q&A Prep
Once the user answers, produce two clean sections:

1. **Approval-Ready 1-Page Business Justification:**
   - **Header & Classification:** Request title, Lane (2 or 3), Autonomy Band (Read-Only, Draft-and-Approve, or High-Impact), pilot window, Named Business Sponsor, Champion, and IT BRM.
   - **Bottleneck, Metrics & Human-Impact Statement:** 3-line problem summary, baseline vs. target metric (hours separated from cash), and explicit service-quality framing.
   - **Exact Data Scope & Oversharing Hygiene:** Single audited source, Green/Yellow confirmation (stop and flag if Red data is mentioned), permission cleanup checklist, and note for IT on Restricted Content Discovery (RCD), a SharePoint setting that hides a site from Copilot search, for sensitive sister sites.
   - **Least-Privilege Boundaries:** Read-Only or Draft-Only scope, per-user delegated auth (no shared admin keys), DLP (Data Guardrail) alignment, and vendor no-training contract check.
   - **Auditability, Budget Ceiling & Exit Plan:** Tenant audit logging, fillable license and hard monthly spending ceiling fields (`$___`), fallback plan if denied, 60/90-day graduation criteria, and named Emergency Off-Switch contacts.
   - **Legal & Compliance Reminder:** Note to confirm jurisdiction-specific open-records, disclosure, and statutory obligations with agency legal counsel and IT security.
2. **IT Security 8-Question Prep Summary:** Provide brief, tailored bullet answers the sponsor can bring to the intake meeting covering data tier, legacy oversharing, read-only vs. write scope, per-user auth, vendor data terms, audit logs, budget ceiling, and off-switch ownership.

## Step 3: Pre-Meeting Readiness Check
Close with 3 quick items to verify before sending the page to the IT BRM (audit folder permissions, confirm no Red files are included, and check cost-center approval).
