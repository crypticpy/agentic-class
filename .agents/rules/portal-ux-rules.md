---
description: UX, simplicity, progressive disclosure, and plain-English guardrails for the Getting Started with AI at Work portal.
---

# Portal UX & Content Rules

1. **Plain-English Copy Always**
   - Assume the reader is a capable, busy non-technical knowledge worker—not a software engineer.
   - Whenever an industry term appears for the first time in a section, translate it inline in plain English:
     - *Context Packet* → Project Folder
     - *Skill (`SKILL.md`)* → Saved Checklist
     - *Connector* → App Keycard
     - *MCP* → Universal Plug
     - *Orchestrator* → Project Manager
   - Keep the **Buzzword Translator** drawer accessible from the top navigation bar and from inline term triggers.

2. **Dead-Simple Dual-Intent Entry**
   - Keep the hero uncluttered with two primary actions:
     1. **"I want to build something today"** → jumps directly to the 4 Everyday Work Recipes & Starter Skills.
     2. **"Teach me the process first"** → walks smoothly through Start Here → 6-Stage Playbook → Building Blocks.

3. **Strict Progressive Disclosure**
   - Display **at most 3 featured videos visible per track** by default in the Learning Library. Place any additional videos and articles behind an explicit *"Show all resources in this track"* toggle.
   - Keep deep technical details (MCP internals, multi-agent fleet trade-offs, full `SKILL.md` anatomy, Wharton persona study details) and the **"Working in Government or Regulated Orgs?"** panel inside collapsible accordions.
   - Keep full Markdown skill bodies collapsed behind a *"Preview skill"* toggle while keeping **Copy as Prompt** and **Download `SKILL.md`** immediately clickable.

4. **Mobile-First & Zero-Auth**
   - Every table, comparison matrix, and stepper must collapse gracefully on small screens (`375px+`) without horizontal clipping.
   - No login walls, no backend database dependencies, and fast static/SSG rendering on Vercel.
   - Every starter skill must offer **1-click Copy as Prompt** (ready for base chat tools) and **1-click Download `SKILL.md`** (for Claude, Copilot, Codex, and Antigravity).

5. **Calm Editorial Visual Discipline**
   - Use warm-paper surfaces, generous spacing, high contrast (`>= 4.5:1`), and warm educational illustrations—avoid loud SaaS neon gradients or dense dashboard chrome.
