---
name: source-connector-auditor
description: Use this skill when planning what data, documents, or apps an AI project needs. Maps every required input, checks Green/Yellow/Red data safety, and recommends either a clean static snapshot or an approved live Connector (App Keycard) starting in Manual/Checkpoint mode.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: process
  opening: interview
  plain_title: Source & Connector Auditor
---

# Source & Connector Auditor

## Objective
Help the user gather the exact inputs their project needs while choosing the **safest, simplest access method**, defaulting to clean exported file snapshots unless a live Connector (App Keycard) is truly justified.

**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.

## Step 1: Inventory Required Inputs
Ask the user to list (or paste from `Project_Brief.md`) the files, spreadsheets, policies, emails, or systems involved in the project.

For every source, classify:
1. **Source Name & Owner:** Where does it live today (SharePoint, Excel, PDF, inbox, database)?
2. **Update Frequency:** Static / one-time, weekly, or changing daily?
3. **Data Safety Tier:**
   - **Green:** Public info, blank templates, or made-up sample data (safe anywhere).
   - **Yellow:** Internal org docs or non-PII metrics (approved work AI workspace only).
   - **Red:** PII, HR/medical records, credentials, or sealed legal/procurement info (must be scrubbed or excluded).

## Step 2: Recommend Snapshot vs. Live Connector
Apply this decision rule to every source:
- **Recommend a Clean Snapshot (Default)** when the project is one-off, monthly, or needs high auditability. Specify exact export format (e.g., clean CSV with headers, PDF, or Markdown) and what sensitive columns to remove first.
- **Recommend a Live Connector / MCP** only when data changes frequently, the connector is IT-approved for the user's tier, and live syncing genuinely saves recurring effort.

## Step 3: Permission & Checkpoint Guardrails
Whenever a live Connector or agent workspace is recommended, always specify:
1. **Start Read-Only:** Grant view/read permissions before any write/send permissions.
2. **Start in Manual / Checkpoint Mode:** Require AI to pause and show proposed edits, emails, or record updates before executing.
3. **Scope Tightly:** Point the tool to one dedicated folder or list, never an entire drive or inbox.

## Output Format
Present the audit as:
1. **Source Inventory Table** (`Source | Safety Tier | Recommended Method | Prep Step`)
2. **Scrubbing Checklist** (exact fields/columns to remove or anonymize before upload)
3. **Recommended Workspace Setup** (Base Chat, Grounded Notebook, or Cowork/Agent in Checkpoint mode)
4. **2 Questions to Confirm Before Moving to Grounded Research**

## Manual Verification Checklist
Tell the user to do these by hand before using any source:
- [ ] Open each exported file and confirm the columns marked for removal are really gone.
- [ ] Ask the owner of each source (or your IT team) to confirm its safety tier and that the access method is approved.
- [ ] For any live connector, confirm with IT that it starts read-only and points to one folder or list only.
