---
name: mini-app-spec
description: Use this skill when turning an operational spreadsheet, email chain, or manual form into a small internal app or clickable prototype. Produces a plain-English app specification, data fields, up to 3 user screens, a starter build prompt, and a security/privacy checklist before building in any tool.
metadata:
  author: getting-started-ai-portal
  version: "1.1"
  category: deliverable
  plain_title: Small Internal App Spec
---

# Small Internal App Spec Builder

## Objective
Convert a messy tracking spreadsheet or manual intake process into a clear, build-ready plan for a chat tool preview (Gemini Canvas, Claude Artifacts, or a single-file HTML export from ChatGPT or Copilot), Copilot Studio, Power Apps, Microsoft Lists, or a browser builder like Replit or Lovable, without over-building or exposing sensitive data.

## Step 1: Clarify the Everyday Workflow
If not already provided, ask the user for:
- The spreadsheet columns (or 5 made-up sample rows)
- Who enters information vs. who reviews or approves it
- Where the app will live (inside Microsoft 365 vs. an external prototype)

## Step 2: Produce the Plain-English App Spec

### 1. Problem & First Version Boundary
- **One-Sentence Purpose:** What manual pain point does this replace?
- **In Scope for Version 1:** 3 core actions only (e.g., submit request, view status, mark complete)
- **Out of Scope for Version 1:** Notifications, complex permissions, or integrations to save for later

### 2. Clean Data Table (Fields & Validation)
Provide a clean table with: `Field Name | Type (Text, Choice, Date, Person) | Required? | Example Value | Validation Rule`.

### 3. Screens & User Flow (Max 3 Screens)
Describe each screen in plain English (no more than 3; move anything else to Out of Scope):
- **Home / List View:** Default columns, search/filter controls, and status badges
- **Add / Edit Form:** Grouped fields with helper text
- **Action View:** The one key action button (for example, Mark Returned or Mark Complete)

### 4. Starter Build Prompt (Ready for Any Tool)
Include a concise copy-paste build prompt that works in whichever tool the user names (Gemini Canvas, Claude Artifacts, ChatGPT, Copilot Studio, Replit, or Lovable). If no tool is named, write it for a single-file HTML preview using made-up data only, with no logins, no database, and no more than 3 screens.

## Step 3: Mandatory Security & Privacy Checklist
Always close with these 5 checks:
- [ ] **No Red Data in External Prototypes:** Never store PII, SSNs, HR records, or secrets in public/external app builders.
- [ ] **Access Scope Verified:** Confirm exactly who can view, add, edit, or delete rows.
- [ ] **Test With Sample Data First:** Verify all forms and filters using 5–10 made-up rows before inviting teammates.
- [ ] **Backup / Export Path:** Confirm records can be exported cleanly to CSV/Excel.
- [ ] **Owner Assigned:** Name one person responsible for maintaining or retiring the app.
