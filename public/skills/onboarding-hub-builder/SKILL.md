---
name: onboarding-hub-builder
description: Use this skill when turning approved team SOPs into a clickable single-file HTML New-Hire Onboarding Hub or mini training website. Grounds every fact strictly in the attached SOP with section citations, flags retired links and missing policy details, and stamps a visible Owner and Last Verified Date on every page.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Mini Training Website & New-Hire Hub Builder
---

# Mini Training Website & New-Hire Hub Builder

## Objective
Turn an approved onboarding guide or team SOP into a welcoming, tabbed single-file HTML new-hire mini-site (preview live in Claude Artifacts or Gemini Canvas, or save as `onboarding-hub.html` and double-click in Chrome or Edge) that cites every policy section and never invents missing rules.


**Data Safety Rule:** Never paste real personal, medical, financial, or confidential records into an unapproved AI tool; remove names and IDs first.
## Grounding & Maintenance Rules
1. **Source-Locked Facts Only:** Use ONLY facts present in the attached SOP or guide. Never invent dollar amounts, links, phone extensions, or deadlines.
2. **Flag Stale Links & Missing Details Openly:** If the source contains a retired internal URL or omits a specific fee/policy detail, flag it as `[Confirm Current Link]` or `[Not Stated: Ask Owner]` instead of guessing.
3. **Mandatory Freshness Stamp:** Display the **Document Owner**, **Source SOP #**, **Last Verified Date**, and **Next Scheduled Review Date** visibly at the top or footer of the mini-site so new hires know the page is current.
4. **Accessible Multi-Tab Layout:** Keep navigation to 4 clear tabs (for example, `Day 1`, `Week 1`, `Everyday Tools`, `Who to Ask`) with high-contrast dark text on a warm light background and printable checklists.

## Step 1: SOP Grounding & Freshness Audit
Inspect the pasted SOP and report:
- Source SOP number, Owner, Effective Date, and Next Review Date
- Key verified facts organized into 4 clean tabs (with exact section numbers)
- Any outdated/broken links or missing details flagged as `[Confirm Before Publishing]`

**STOP after Step 1** and ask the user to confirm the verified facts and flagged link/policy gaps before generating the HTML mini-site in Step 2.

## Step 2: Single-File Interactive HTML Onboarding Hub & Self-Check Loop
Before presenting the finished HTML mini-site, run an internal self-check pass and fix any gap yourself:
- Verify no unstated fees, benefits, phone extensions, or live URLs were invented outside the attached SOP, and confirm every flagged link/gap stays visibly marked `[Confirm Before Publishing]`.
- Verify all 4 navigation tabs switch without errors, meet accessible contrast, and clearly state on the Week 1 checklist that checkboxes save in this browser only (wrapping any browser-storage code safely so sandboxed previews never crash).
- Verify the **Source & Last Verified** footer displays the exact SOP #, Document Owner, Effective Date, and Next Scheduled Review Date.

Generate one clean, self-contained HTML file featuring:
- Warm, welcoming header with the 4-tab switcher (`Day 1`, `Week 1`, `Everyday Tools`, `Who to Ask`)
- Interactive Week 1 checklist (with an honest note that checkboxes save in this browser only)
- Clean contact cards under `Who to Ask`
- A visible **Source & Last Verified** footer naming the SOP #, Owner, Effective Date, and Next Review Date

## Step 3: Safe Sharing & Maintenance Plan
Give a 3-bullet note explaining how to share the finished mini-site safely inside the workplace (approved SharePoint/intranet folder, or Print-to-PDF if IT blocks `.html` files) and set a calendar reminder for the Next Scheduled Review Date.

## Optional Tool & Connector Handoff (Agent / Cowork Mode)
_This section needs a paid plan with an agent tool such as Claude Cowork or Copilot Cowork, plus a connector your IT team has approved. In a regular chat, skip it._
- If running inside an approved agent workspace with a SharePoint or Confluence Connector (App Keycard), check the official SOP folder on the Next Scheduled Review Date, compare the new revision against the published HTML facts, and propose exact line-by-line edits for the Document Owner to approve.
- If the department builds multiple SOP mini-sites, offer to pair with `skill-packager` to save the 4-tab layout and freshness footer into a custom team `SKILL.md`.

## Step 4: Manual Verification Checklist
- [ ] Click all 4 tabs and verify every phone extension, time, and contact matches the SOP
- [ ] Confirm stale links and missing dollar amounts remain flagged until verified by the Owner
- [ ] Verify the Document Owner and Next Review Date are clearly stamped on the page
