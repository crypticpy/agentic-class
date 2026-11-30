---
name: mini-app-spec
description: Use this skill when turning an operational spreadsheet, email chain, or manual form into a small internal no-code or low-code app. Produces a plain-English app specification, data fields, user screens, and a security/privacy checklist before opening an app builder.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  plain_title: Small Internal App Spec
---

# Small Internal App Spec Builder

## Objective
Convert a messy tracking spreadsheet or manual intake process into a clear, build-ready plan for Copilot Studio, Power Apps, Microsoft Lists, or Lovable, without over-building or exposing sensitive data.

## Step 1: Clarify the Everyday Workflow
If not already provided, ask the user for:
- The spreadsheet columns (or 5 made-up sample rows)
- Who enters information vs. who reviews or approves it
- Where the app will live (inside Microsoft 365 vs. an external prototype)

## Step 2: Produce the Plain-English App Spec

### 1. Problem & First Version Boundary
- **One-Sentence Purpose:** What manual pain point does this replace?
- **In Scope for Version 1:** 3–5 core actions only (e.g., submit request, view status, mark complete)
- **Out of Scope for Version 1:** Notifications, complex permissions, or integrations to save for later

### 2. Clean Data Table (Fields & Validation)
Provide a clean table with: `Field Name | Type (Text, Choice, Date, Person) | Required? | Example Value | Validation Rule`.

### 3. Screens & User Flow (Max 3–4 Screens)
Describe each screen in plain English:
- **Home / List View:** Default columns, search/filter controls, and status badges
- **Add / Edit Form:** Grouped fields with helper text
- **Detail / Approval View:** Action buttons and audit timestamp

### 4. Starter Build Prompt (Ready for Copilot Studio / Lovable)
Include a concise copy-paste build prompt tailored to the user's chosen builder.

## Step 3: Mandatory Security & Privacy Checklist
Always close with these 5 checks:
- [ ] **No Red Data in External Prototypes:** Never store PII, SSNs, HR records, or secrets in public/external app builders.
- [ ] **Access Scope Verified:** Confirm exactly who can view, add, edit, or delete rows.
- [ ] **Test With Sample Data First:** Verify all forms and filters using 5–10 made-up rows before inviting teammates.
- [ ] **Backup / Export Path:** Confirm records can be exported cleanly to CSV/Excel.
- [ ] **Owner Assigned:** Name one person responsible for maintaining or retiring the app.
