---
name: mini-app-spec
description: Use this skill when turning an operational spreadsheet, email chain, or manual form into a small internal app or clickable prototype. Produces a plain-language app specification, data fields, up to 3 user screens, a starter build prompt, and a security/privacy checklist before building in any tool.
metadata:
  author: getting-started-ai-portal
  version: "1.1"
  category: app-dev
  opening: paste
  plain_title: Small Internal App Spec
---

# Small Internal App Spec Builder

## Objective
Convert a messy tracking spreadsheet or manual intake process into a clear, build-ready plan for a chat tool preview (Gemini Canvas, Claude Artifacts, or a single-file HTML export from ChatGPT or Copilot), Copilot Studio, Power Apps, Microsoft Lists, or a browser builder like Replit or Lovable, without over-building or exposing sensitive data.

**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

## Step 1: Clarify the Everyday Workflow
If not already provided, ask the user for:
- The spreadsheet columns (or 5 made-up sample rows)
- Who enters information vs. who reviews or approves it
- Where the app will live (inside Microsoft 365 vs. an external prototype)

**STOP after Step 1** and propose the Version 1 scope boundary (3 core actions In Scope, everything else Out of Scope) and clean field list for the user's approval before writing the full spec and build prompt in Step 2.

## Step 2: Produce the Plain-Language App Spec & Self-Check Loop
Before presenting the final spec and build prompt (or clickable HTML prototype), run an internal self-check pass and fix any gap yourself:
- Verify the design stays strictly at **3 screens or fewer** with no unrequested logins, notifications, or complex admin panels.
- Verify every required field in the Data Table has an explicit type and plain-language validation rule.
- Verify no real personal details (names, emails, IDs) or passwords appear anywhere in sample rows or prototype code, and any browser preview clearly notes local-only storage (wrapping browser storage safely so sandboxed previews never break).

### 1. Problem & First Version Boundary
- **One-Sentence Purpose:** What manual pain point does this replace?
- **In Scope for Version 1:** 3 core actions only (e.g., submit request, view status, mark complete)
- **Out of Scope for Version 1:** Notifications, complex permissions, or integrations to save for later

### 2. Clean Data Table (Fields & Validation)
Provide a clean table with: `Field Name | Type (Text, Choice, Date, Person) | Required? | Example Value | Validation Rule`.

### 3. Screens & User Flow (Max 3 Screens)
Describe each screen in plain language (no more than 3; move anything else to Out of Scope):
- **Home / List View:** Default columns, search/filter controls, and status badges
- **Add / Edit Form:** Grouped fields with helper text
- **Action View:** The one key action button (for example, Mark Returned or Mark Complete)

### 4. Starter Build Prompt (Ready for Any Tool)
Include a concise copy-paste build prompt that works in whichever tool the user names (Gemini Canvas, Claude Artifacts, ChatGPT, Copilot Studio, Replit, or Lovable). If no tool is named, write it for a single-file HTML preview using made-up data only, with no logins, no database, and no more than 3 screens.

## Optional Tool & Connector Handoff (Agent / Cowork Mode)
_This section needs a paid plan with an agent tool such as Claude Cowork or Copilot Cowork, plus a connector your IT team has approved. In a regular chat, skip it._
- When graduating a validated prototype to a real shared office tool, map the Step 2 Data Table directly into Microsoft Lists, SharePoint, or Power Apps (approved organizational App Keycards) so live records inherit proper IT permissions, backups, and audit logs.
- If your team scopes recurring internal trackers, offer to pair with `skill-packager` to save your organization's approved hosting options and IT security questions into a custom team `SKILL.md`.

## Step 3: Mandatory Security & Privacy Checklist
Always close with these 5 checks:
- [ ] **No Red (personal/regulated) Data in External Prototypes:** Use Green (public/made-up) sample rows only, keep Yellow (internal non-private) data inside approved work tools, and never store personal details (names, emails, SSNs, HR records) or passwords in public/external app builders.
- [ ] **Access Scope Verified:** Confirm exactly who can view, add, edit, or delete rows.
- [ ] **Test With Sample Data First:** Verify all forms and filters using 5 to 10 made-up rows before inviting teammates.
- [ ] **Backup / Export Path:** Confirm records export without errors to CSV or Excel.
- [ ] **Owner Assigned:** Name one person responsible for maintaining or retiring the app.
