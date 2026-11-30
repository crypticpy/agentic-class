import type { AccessTierId, ToolRename } from "@/lib/types";

/** Tools that changed their name. Older videos and guides still use the old one. */
export const TOOL_RENAMES: ToolRename[] = [
  {
    oldName: "Copilot Notebook",
    newName: "Copilot Workspaces",
    since: "late 2026",
    note: "Microsoft renamed Copilot Notebooks to Copilot Workspaces. Everything works the same, and you may still see the old name while it rolls out.",
    sourceUrl:
      "https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces",
  },
  {
    oldName: "NotebookLM",
    newName: "Gemini Notebook",
    since: "July 2026",
    note: "Google renamed NotebookLM to Gemini Notebook. It is the same tool, and old links still work.",
    sourceUrl:
      "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/",
  },
  {
    oldName: "ChatGPT agent",
    newName: "ChatGPT Work",
    since: "July 2026",
    note: "OpenAI retired ChatGPT agent (agent mode). Multi-step tasks now run in ChatGPT Work.",
    sourceUrl: "https://help.openai.com/en/articles/11752874-chatgpt-agent",
  },
  {
    oldName: "ChatGPT Canvas",
    newName: "writing blocks",
    since: "May 2026",
    note: "ChatGPT no longer opens a side-by-side canvas panel. Long drafts now appear as a writing block in the chat that you can open full screen.",
    sourceUrl:
      "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
  },
  {
    oldName: "Custom GPTs",
    newName: "Plugins and Skills",
    since: "late 2026",
    note: "OpenAI is retiring custom GPTs. Work plans use Plugins and Skills; on a personal plan, paste your checklist into a Project's instructions.",
    sourceUrl:
      "https://help.openai.com/en/articles/8554397-creating-a-custom-gpt",
  },
  {
    oldName: "Gemini Gems",
    newName: "Skills",
    since: "November 2026",
    note: "On personal Google accounts, Gems are becoming Skills. A Skill can be made by uploading a SKILL.md file.",
    sourceUrl: "https://support.google.com/gemini/answer/15146780?hl=en",
  },
];

export interface AccessTier {
  id: AccessTierId;
  tierLabel: string;
  title: string;
  examples: string;
  plainEnglish: string;
  whatWorksHere: string[];
  recommendedStart: string;
  recommendedPathId: string;
  watchFirstResourceId: string;
  defaultRecipeMode: "base" | "cowork";
  ctaHref: string;
  ctaLabel: string;
}

export interface SafetyZone {
  level: "green" | "yellow" | "red";
  label: string;
  subtitle: string;
  examples: string[];
  rule: string;
}

export interface PlaybookStage {
  stage: number;
  title: string;
  plainTag: string;
  summary: string;
  whatYouDo: string[];
  feedbackLoop: string;
  relatedSkillSlug?: string;
  deepDiveTitle?: string;
  deepDiveBody?: string;
}

export interface BuildingBlock {
  term: string;
  plainName: string;
  whatItDoes: string;
  bestWhen: string;
  trustLevel: "Low Risk" | "Medium Risk" | "Higher Risk";
}

export interface BuzzwordEntry {
  term: string;
  plainEnglish: string;
  example: string;
}

export const ACCESS_TIERS: AccessTier[] = [
  {
    id: "base-chat",
    tierLabel: "Setup A · Free Chat",
    title: "Free Copilot Chat, ChatGPT, Claude, or Gemini",
    examples: "Unlicensed Microsoft 365 Copilot Chat, free ChatGPT, Claude, or Gemini",
    plainEnglish: "A standard chat window where you paste context and copy answers out—everything in this guide works here.",
    whatWorksHere: [
      "Every stage of the AI Project Playbook and Paths A–D works by pasting your Project Brief and checklists.",
      "Use 1-click 'Copy as Prompt' on any of our 12 Starter Skills.",
      "Export clean, non-sensitive snapshots (or anonymized samples) instead of connecting live apps."
    ],
    recommendedStart: "Start with the 10-minute AI Agents overview below, then walk through Steps 1 to 4 in order (and start at Path A in Guided Paths).",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "base",
    ctaHref: "/projects?step=playbook",
    ctaLabel: "Continue to Step 2: Playbook"
  },
  {
    id: "grounded-notebooks",
    tierLabel: "Setup B · Notebooks & Folders",
    title: "Grounded Notebooks & Project Folders",
    examples: "Microsoft Copilot Workspaces (formerly Copilot Notebooks), Gemini Notebook (formerly NotebookLM), ChatGPT Projects, Claude Projects",
    plainEnglish: "A dedicated folder where AI reads the exact files you drop in—great alongside the same step-by-step foundations.",
    whatWorksHere: [
      "Upload policies, SOPs, and clean data exports so AI cites your real sources.",
      "Keep your Project_Brief.md pinned inside the workspace across multi-day work.",
      "Still start at Path A Lesson 1 so Chat vs. Workflow vs. Agent and folder setup click first."
    ],
    recommendedStart: "Watch the 10-minute AI Agents overview first, then move through Steps 1 to 4 in order (and start at Path A in Guided Paths).",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "base",
    ctaHref: "/projects?step=playbook",
    ctaLabel: "Continue to Step 2: Playbook"
  },
  {
    id: "paid-suite",
    tierLabel: "Setup C · Paid Suite + Skills",
    title: "Paid Suite with Reusable Skills",
    examples: "Licensed Microsoft 365 Copilot, Claude Pro/Team, ChatGPT Plus/Enterprise",
    plainEnglish: "AI works inside your everyday docs, spreadsheets, slides, and saved checklists—with the same core foundations underneath.",
    whatWorksHere: [
      "Download any SKILL.md bundle from Starter Skills and load it once for consistent quality every time.",
      "Build interactive Excel dashboards, polished slide decks, and branded flyers in-app.",
      "Start at Path A Lesson 1 just like everyone else—having a paid license unlocks extra buttons, not a shortcut past the core habits."
    ],
    recommendedStart: "Watch the 10-minute AI Agents overview first, then continue to Step 2 (Playbook) and start Guided Paths at Path A.",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "cowork",
    ctaHref: "/projects?step=playbook",
    ctaLabel: "Continue to Step 2: Playbook"
  },
  {
    id: "cowork-agents",
    tierLabel: "Setup D · Cowork & Agents",
    title: "Cowork & Multi-Step Agents",
    examples: "Microsoft Copilot Cowork, Claude Cowork, or personal coding tools",
    plainEnglish: "An AI coworker that plans multi-step work across files while you review checkpoints—most effective once you master Steps 1–4.",
    whatWorksHere: [
      "Hand over a full Project Folder (Context Packet) and SKILL.md files to draft complete deliverables.",
      "Always pair multi-step tools with Manual / Checkpoint mode, Plan-Before-Build, and the AI Council.",
      "Walk through Path A → B → C → D in order so your folders, grounding, and review habits are rock-solid before delegating."
    ],
    recommendedStart: "Watch the 10-minute AI Agents overview first, then walk through Steps 1 to 4 in order (and Path A → B → C → D).",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "cowork",
    ctaHref: "/projects?step=playbook",
    ctaLabel: "Continue to Step 2: Playbook"
  }
];

export const SAFETY_ZONES: SafetyZone[] = [
  {
    level: "green",
    label: "Green — Safe Anywhere",
    subtitle: "Work or personal AI tools",
    examples: [
      "Public webpages, published policies, blank templates, made-up sample numbers",
      "Brainstorming headlines, outlines, structure, and learning exercises"
    ],
    rule: "Great for practicing at home or in any free/work chat."
  },
  {
    level: "yellow",
    label: "Yellow — Approved Work Tools Only",
    subtitle: "Signed-in org Copilot / enterprise workspace",
    examples: [
      "Internal SOPs, draft budgets, non-public project plans, meeting notes",
      "Internal team metrics without personal names or IDs"
    ],
    rule: "Use only inside your organization's licensed, protected AI environment. Never paste into personal accounts."
  },
  {
    level: "red",
    label: "Red — Never Paste Without Explicit Clearance",
    subtitle: "Restricted & regulated data",
    examples: [
      "Employee HR/medical records, SSNs, constituent PII, passwords, API keys",
      "Sealed legal, procurement, or security vulnerability details"
    ],
    rule: "Keep out of prompts and external builders. Scrub or replace with made-up sample values first."
  }
];

export const PLAYBOOK_STAGES: PlaybookStage[] = [
  {
    stage: 0,
    title: "Project Setup",
    plainTag: "Build your Project Folder first",
    summary: "Don't start by asking AI for the final answer. Have it organize your folder layout, a 1-page Project Brief, and a simple checklist first.",
    whatYouDo: [
      "Create one dedicated folder or Notebook for the project (your Context Packet).",
      "Answer 5 quick intake questions: goal, audience, deadline, inputs, and 'what good looks like'.",
      "Save the resulting Project_Brief.md so every future chat shares the same ground truth."
    ],
    feedbackLoop: "Review the Project Brief before moving on. Fixing a vague goal now prevents wasted drafts later.",
    relatedSkillSlug: "project-scaffolder"
  },
  {
    stage: 1,
    title: "Frame & Brainstorm",
    plainTag: "Explore options before picking one",
    summary: "Clarify who this is for, what decision or action it should drive, and test 2–3 contrasting angles before locking into a single approach.",
    whatYouDo: [
      "State the audience, real-world constraint (time, budget, format), and success metric.",
      "Ask for 3 distinct approaches—for example, a quick 1-page version vs. an executive version.",
      "Call out what is explicitly out of scope so the project stays small and finishable."
    ],
    feedbackLoop: "Pick the clearest option and add your decision back into Project_Brief.md."
  },
  {
    stage: 2,
    title: "Sources & Connector Audit",
    plainTag: "Decide live access vs. clean snapshot",
    summary: "List the exact files and numbers you need, then choose whether to export a clean snapshot into your folder or turn on a live Connector (App Keycard).",
    whatYouDo: [
      "Default to a clean, exported snapshot (CSV, PDF, Word doc) for one-off projects—it's safer and easier to verify.",
      "Use a live Connector only when data changes daily and your org has approved it.",
      "Always start agent tools in Manual / Checkpoint permission mode so AI asks before editing or sending anything."
    ],
    feedbackLoop: "Confirm every source passes the Green/Yellow/Red data safety check before uploading.",
    relatedSkillSlug: "source-connector-auditor"
  },
  {
    stage: 3,
    title: "Grounded Research",
    plainTag: "Facts with citations, not guesses",
    summary: "Gather facts, policy rules, and benchmarks inside a grounded workspace (like Copilot Workspaces or Gemini Notebook) with mandatory citations.",
    whatYouDo: [
      "Instruct AI: 'Use only the attached sources. Cite the document and section for every claim.'",
      "Ask AI to list missing information separately instead of filling gaps with assumptions.",
      "Save a short, verified Key_Facts.md summary into your Project Folder."
    ],
    feedbackLoop: "Spot-check 3–5 cited numbers or policy lines against the original source."
  },
  {
    stage: 4,
    title: "Review & Pressure-Test (The AI Council)",
    plainTag: "Check for blind spots before building",
    summary: "AI tends to be overly polite unless you ask for candid feedback. Pair a clear rubric with a four-role review panel that must raise concrete concerns—run it here before planning, and run it again after drafting as a Polish pass.",
    whatYouDo: [
      "Run a Strategy Lens (executive clarity, logic gaps) and a Design Lens (visual hierarchy, clutter).",
      "Run the AI Council: Strategy Lead, Design Critic, Skeptic/Evidence Checker, and End-User Advocate.",
      "Require at least 2 concrete objections per role—then decide which fixes you actually accept."
    ],
    feedbackLoop: "Update your brief or outline with the fixes you agree with; dismiss ones that don't fit your context.",
    relatedSkillSlug: "ai-council-validator",
    deepDiveTitle: "Why expert personas need explicit critique rubrics (Wharton study)",
    deepDiveBody: "Research from Wharton Generative AI Labs ('Playing Pretend') found that simply telling AI to 'act as an expert' does not reliably improve factual accuracy by itself. The authors suggest personas may still help with perspective and tone, and recommend clear task instructions instead. That's why we pair expert lenses with explicit rubrics (like MECE logic checks, citation audits, and our AI Council rule requiring at least two concrete objections per reviewer)."
  },
  {
    stage: 5,
    title: "Plan-Before-Build Gate",
    plainTag: "Approve the blueprint before building",
    summary: "Require AI to read your compiled Project Folder, ask clarifying questions, and show a numbered step-by-step plan for your sign-off before creating deliverables.",
    whatYouDo: [
      "Paste or load your Project Brief, verified facts, and critique notes.",
      "Tell AI: 'Do not draft the final deliverable yet. Ask up to 3 clarifying questions and propose a numbered plan.'",
      "Approve or adjust the plan. This single habit catches misunderstandings before AI generates a full draft."
    ],
    feedbackLoop: "Human sign-off is mandatory here before moving from planning to execution.",
    relatedSkillSlug: "plan-before-build"
  },
  {
    stage: 6,
    title: "Execute, Critique & Capture",
    plainTag: "Build, verify, and save what worked",
    summary: "Generate the deliverable (in Chat, Cowork, or an Agent), run one final critique and fact-check pass, and package repeatable steps into a reusable SKILL.md checklist.",
    whatYouDo: [
      "Execute the approved plan one milestone at a time.",
      "Verify all numbers, dates, links, and policy claims against your original sources (run Strategy or Design Critic as a final pass).",
      "If you'll repeat this task next month, run the Skill Packager to save your winning steps as a clean SKILL.md file."
    ],
    feedbackLoop: "Keep yourself in the final reviewer's chair. You own the accuracy, tone, and final sign-off.",
    relatedSkillSlug: "skill-packager"
  }
];

export const BUILDING_BLOCKS: BuildingBlock[] = [
  {
    term: "Prompt",
    plainName: "One-Time Request",
    whatItDoes: "A single instruction you type in a chat box for the task right in front of you.",
    bestWhen: "Quick drafts, brainstorming, rewording an email, or one-off questions.",
    trustLevel: "Low Risk"
  },
  {
    term: "Skill (SKILL.md)",
    plainName: "Saved Checklist",
    whatItDoes: "A plain-text instruction file (following the open agentskills.io format) that teaches AI your repeatable rules, rubric, and output structure.",
    bestWhen: "Any task you repeat—executive critiques, dashboards, SOP training packs, or branded flyers.",
    trustLevel: "Low Risk"
  },
  {
    term: "Connector",
    plainName: "App Keycard",
    whatItDoes: "Grants AI permission to read or act inside another app (like SharePoint, Outlook, Excel, or Slack).",
    bestWhen: "Work that needs live, frequently changing information from an approved org app.",
    trustLevel: "Medium Risk"
  },
  {
    term: "MCP",
    plainName: "Universal Plug",
    whatItDoes: "Model Context Protocol—the shared USB-C-like standard that lets different AI tools plug into connectors and data sources cleanly.",
    bestWhen: "Behind the scenes when your IT team or power tools connect AI to internal systems.",
    trustLevel: "Medium Risk"
  },
  {
    term: "Plugin / Extension",
    plainName: "Third-Party Add-On",
    whatItDoes: "An external app bundle that adds new actions, templates, or code execution inside your AI workspace (e.g., Adobe Express in Copilot).",
    bestWhen: "Specialized outputs like polished design assets, diagrams, or approved business workflows.",
    trustLevel: "Higher Risk"
  },
  {
    term: "Agent / Orchestrator",
    plainName: "Project Manager",
    whatItDoes: "An AI system that breaks a goal into steps, applies Skills, uses approved tools, and checks progress—sometimes coordinating helper sub-agents.",
    bestWhen: "Multi-step projects with clear inputs, checkpoints, and a human reviewing the final output.",
    trustLevel: "Higher Risk"
  }
];

export const FLOW_STEPS = [
  { label: "Goal", sub: "Your brief" },
  { label: "Agent plans", sub: "Step-by-step" },
  { label: "Skill defines quality", sub: "Saved checklist" },
  { label: "Connector / MCP", sub: "Approved access" },
  { label: "Agent executes", sub: "Drafts work" },
  { label: "Human reviews", sub: "Final sign-off" }
];

export const TRUST_LADDER = [
  {
    rung: "1. Plain-Text Skills (Safest to Inspect)",
    badge: "Read Every Line",
    detail: "A SKILL.md file is just readable text—like a recipe card. You can open it, verify every instruction in 30 seconds, and share it without giving away passwords or live access."
  },
  {
    rung: "2. Clean File Snapshots (Contained)",
    badge: "Bounded Scope",
    detail: "Uploading exported PDFs or CSVs into a dedicated Project Folder or Notebook lets AI read only what you hand it—it cannot wander into the rest of your inbox or drive."
  },
  {
    rung: "3. Live Connectors & MCP (Use Checkpoints)",
    badge: "Review Permissions",
    detail: "Live App Keycards are powerful, but always start with read-only access or Manual / Checkpoint mode so AI asks before sending emails, editing files, or updating records."
  },
  {
    rung: "4. Third-Party Plugins & Autonomous Agents (Highest Governance)",
    badge: "IT-Approved Only",
    detail: "Verify vendor approval before enabling third-party plugins or letting agents run unsupervised actions—especially with Yellow or Red work data."
  }
];

export const BUZZWORDS: BuzzwordEntry[] = [
  {
    term: "Context Packet",
    plainEnglish: "Project Folder",
    example: "The single folder or Notebook holding your Project Brief, clean data exports, and approved policies."
  },
  {
    term: "Skill (SKILL.md)",
    plainEnglish: "Saved Checklist",
    example: "A portable plain-text playbook file you can reuse in Claude, Copilot, Codex, or Antigravity."
  },
  {
    term: "Connector",
    plainEnglish: "App Keycard",
    example: "A permission link letting AI look inside SharePoint, Teams, Excel, or Drive."
  },
  {
    term: "MCP (Model Context Protocol)",
    plainEnglish: "Universal Plug",
    example: "Think of it like USB-C for AI—one common plug format connecting AI tools to external apps."
  },
  {
    term: "Orchestrator",
    plainEnglish: "Project Manager",
    example: "A lead agent that splits a larger assignment into clear subtasks and checks the results."
  },
  {
    term: "Grounded Workspace",
    plainEnglish: "Source-Locked Notebook",
    example: "Tools like Gemini Notebook (formerly NotebookLM) that answer from the documents you provide and show where each answer came from. A Project is different: it remembers your files and instructions, but can also draw on general knowledge."
  },
  {
    term: "Plan-Before-Build Gate",
    plainEnglish: "Blueprint Sign-Off",
    example: "Asking AI to show its numbered plan and clarifying questions before writing the final output."
  },
  {
    term: "AI Council",
    plainEnglish: "Structured Critique Panel",
    example: "Running 4 distinct reviewer roles with mandatory objections so AI doesn't just flatter your draft."
  },
  {
    term: "Checkpoint Mode",
    plainEnglish: "Ask-Before-Acting Mode",
    example: "A safety setting where an agent pauses for your click before editing files or sending messages."
  },
  {
    term: "Version Control System (VCS)",
    plainEnglish: "Organized Change History for Files",
    example: "Software that records every change made to a project's files, who made it, and why, so you can undo mistakes or compare versions without naming folders 'final_v3_REAL'. Git is the most common version control system."
  },
  {
    term: "Git & GitHub",
    plainEnglish: "Save Points (Git) + Cloud Vault (GitHub)",
    example: "Git saves snapshots ('commits') inside your project folder so you can rewind if an AI edit breaks something. GitHub is the online library where those saved projects live, back up, and connect to web hosts."
  },
  {
    term: "Azure DevOps",
    plainEnglish: "Microsoft's Enterprise Code & Project Hub",
    example: "Microsoft's all-in-one platform (Boards, Repos, Pipelines) that many city governments and centralized IT departments use instead of public GitHub to store internal code, track work, and release approved agency apps."
  },
  {
    term: "Row-Level Security (RLS)",
    plainEnglish: "Per-Person Database Lock",
    example: "Database rules ensuring logged-in people can only view or edit their own records, which is critical in AI-built apps."
  },
  {
    term: "Virtual Environment (.venv / node_modules)",
    plainEnglish: "Separate Project Toolbox",
    example: "An isolated folder of add-on packages per project so installing a new library for App B never breaks App A."
  },
  {
    term: "Sandbox",
    plainEnglish: "Safe Practice Space",
    example: "An isolated online workspace or dedicated AI-Projects/ folder where AI can test code without touching your personal files or live work systems."
  },
  {
    term: "Primary AI Tools vs. Hosted Builders",
    plainEnglish: "Start Where You Chat, Host Later",
    example: "Start your first prototype inside Claude (Artifacts / Claude Code), ChatGPT (Codex), or Gemini (Canvas). Explore hosted browser builders like Replit or Lovable on your own later when you want to practice hosting a live link or when a work laptop blocks local coding tools."
  }
];
