---
description: UX, simplicity, progressive disclosure, and plain-English guardrails for the Getting Started with AI at Work portal.
---

# Portal UX & Content Rules

1. **Plain-English Copy Always**
   - Assume the reader is a capable, busy non-technical knowledge worker, manager, or public-sector sponsor—not a software engineer.
   - Whenever an industry term appears for the first time in a section, translate it inline in plain English:
     - *Context Packet* → Project Folder
     - *Skill (`SKILL.md`)* → Reusable Checklist
     - *Connector* → App Keycard
     - *MCP* → Universal Plug
     - *Orchestrator* → Project Manager
   - Keep the **Buzzword Translator** modal and **My Saved Progress** modal accessible from the top navigation bar across every route.

2. **Four Clear Intent-Based Front Doors**
   - Keep `/` focused around one unified mental model—four plain-English doors plus a calm secondary strip to the **Learning Hub**:
     1. **Learn AI Basics Safely** → 3-Part Core Course (`/learn`)
     2. **Practical AI Applications** → Practical Toolkit (`/projects` Work Recipes & `/skills` Reusable Checklists)
     3. **Build Workflows & Projects** → Build & Automate (`/put-ai-to-work` Advanced Workflows, `/build-an-app` Build a Starter App, `/build-bigger-projects` Folder-Based AI Tools)
     4. **Lead & Govern AI** → Lead & Govern (`/field-guide`, with Leadership, Governance & Judgment first)

3. **Strict Progressive Disclosure**
   - Display **at most 3 featured videos visible per track** by default in the Course Video & Walkthrough Directory. Place additional items behind explicit expand toggles.
   - Surface the **6 Recommended Starter Workshops** first on `/projects` with a 1-click *"Browse all 19 workshops"* toggle.
   - Keep code-level developer references (MCP internals, agent harnesses, developer control rooms, raw `SKILL.md` YAML) behind collapsible panels or the `IT & Technical Builders` filter.

4. **Mobile-First & Zero-Auth**
   - Every table, comparison matrix, and stepper must collapse gracefully on small screens (`375px+`) without horizontal clipping, and the 6-pillar desktop header must fit cleanly at `1024px+`.
   - No login walls, no backend database dependencies, and fast static/SSG rendering on Vercel.
   - Every reusable checklist supports **1-click Copy as Prompt**, **`<slug>-SKILL.md` download**, and **pre-built `<slug>.zip` download** (`public/skills/<slug>/<slug>.zip`) for Claude / Cowork uploads without filename collisions.

5. **Calm Editorial Visual Discipline**
   - Use warm-paper surfaces, generous spacing, high contrast (`>= 4.5:1`), and warm educational illustrations—avoid loud SaaS neon gradients, em dashes, British spellings, or AI hype words.
