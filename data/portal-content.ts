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
  {
    oldName: "Scheduled prompts",
    newName: "Scheduled tasks",
    since: "late 2026",
    note: "Microsoft renamed Copilot's Scheduled prompts to Scheduled tasks. Older scheduled prompts stop on December 31, 2026 and need to be made again.",
    sourceUrl: "https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts",
  },
  {
    oldName: "Gemini Spark",
    newName: "Tasks in Gemini",
    since: "November 2026",
    note: "Google's agent has had three names: Gemini Agent, then Gemini Spark, and now Tasks in Gemini. It works on personal Google accounts only.",
    sourceUrl: "https://support.google.com/gemini/answer/17094507",
  },
  {
    oldName: "Copilot Deep Research",
    newName: "Researcher",
    since: "August 2026",
    note: "Microsoft replaced Deep Research in personal Copilot with Researcher, which needs a paid plan.",
    sourceUrl: "https://learn.microsoft.com/en-us/copilot/manage/faq-researcher",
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
    tierLabel: "Setup A · Free",
    title: "Free Accounts (Home or Unlicensed Work Chat)",
    examples: "Free ChatGPT, Claude, Gemini, or unlicensed Microsoft 365 Copilot Chat at work",
    plainEnglish: "A free chat account where you paste context and copy answers out. Every part of this course works here.",
    whatWorksHere: [
      "Every lesson in Parts 1 to 4 works using 1-click Copy as Prompt and clean exported files.",
      "Starter Skills automatically highlight Copy as Prompt first. Some exercises upload a practice file; if your tool blocks uploads, paste the file's text instead.",
      "Stick to Green (public or made-up) sample data whenever using a personal free account."
    ],
    recommendedStart: "You are in the right place. Check the Data Safety cards below, then click Next to start Screen 1.2 (Chat vs. Workflow vs. Agent).",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "base",
    ctaHref: "/learn?part=1&screen=a-1-agents-explained",
    ctaLabel: "Next: Chat vs. Workflow vs. Agent"
  },
  {
    id: "grounded-notebooks",
    tierLabel: "Setup B · Basic / $20 mo",
    title: "Basic Work License or $20/mo Entry Subscription",
    examples: "Work-provided Microsoft 365 Copilot, ChatGPT Plus ($20/mo), Claude Pro ($20/mo), or Google AI Pro ($20/mo)",
    plainEnglish: "Your everyday paid plan with Projects/Workspaces, higher upload limits, and Office or Docs helpers, built on the same core habits.",
    whatWorksHere: [
      "Use Projects, Workspaces, or Gemini Notebook to keep policies and drafts grounded in one folder.",
      "Starter Skills highlight Copy as Prompt first, with 1-click SKILL.md downloads ready whenever your tool supports uploads.",
      "Work-provided Microsoft 365 Copilot covers internal Yellow work documents inside your organization's security boundary."
    ],
    recommendedStart: "A paid plan gives you handy workspaces, and it works best on top of the Part 1 habits. Check Data Safety below, then click Next.",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "base",
    ctaHref: "/learn?part=1&screen=a-1-agents-explained",
    ctaLabel: "Next: Chat vs. Workflow vs. Agent"
  },
  {
    id: "paid-suite",
    tierLabel: "Setup C · Pro+ / Ultra",
    title: "Advanced Pro+, Max, or Ultra Plans",
    examples: "Claude Max, ChatGPT Pro, Google AI Ultra, or Enterprise Team seats with Cowork & reusable Skills",
    plainEnglish: "High-capacity subscriptions with reusable SKILL.md uploads, Cowork modes, and bigger context windows for multi-step projects.",
    whatWorksHere: [
      "Starter Skills automatically highlight Download SKILL.md first so you can install checklists once and reuse them.",
      "Work Recipes default to the Cowork / Agent view alongside the Quick Base Chat option.",
      "Always pair higher-power modes with Manual / Checkpoint approval and our Parts 1 to 3 folder habits."
    ],
    recommendedStart: "Start with Part 1 so your Project Folder, source-grounding, and review habits are in place before you hand AI multi-step work.",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "cowork",
    ctaHref: "/learn?part=1&screen=a-1-agents-explained",
    ctaLabel: "Next: Chat vs. Workflow vs. Agent"
  },
  {
    id: "cowork-agents",
    tierLabel: "Setup D · Builder Tools",
    title: "Already Using Coding & App Tools",
    examples: "Claude Code, Copilot Cowork / Studio, OpenAI Codex, Cursor, Replit, or Lovable",
    plainEnglish: "You are already experimenting with coding agents or browser app builders. This course gives you the structure, safety checks, and IT habits to use them well.",
    whatWorksHere: [
      "Starter Skills highlight Download SKILL.md first so you can drop checklists straight into your workspace.",
      "Parts 1 to 3 build the exact Project Brief, Plan-Before-Build, and AI Council habits that keep coding tools on track.",
      "Part 4 covers Version Control (Git, GitHub, Azure DevOps), centralized IT realities, and starter app previews."
    ],
    recommendedStart: "Review Data Safety below and move through Parts 1 to 4 in order, or jump straight to Part 4 anytime using the Part bar at the top.",
    recommendedPathId: "path-foundations",
    watchFirstResourceId: "jeff-su-ai-agents",
    defaultRecipeMode: "cowork",
    ctaHref: "/learn?part=1&screen=a-1-agents-explained",
    ctaLabel: "Next: Chat vs. Workflow vs. Agent"
  }
];

export const SAFETY_ZONES: SafetyZone[] = [
  {
    level: "green",
    label: "Green: Safe Anywhere",
    subtitle: "Work or personal AI tools",
    examples: [
      "Public webpages, published policies, blank templates, made-up sample numbers",
      "Brainstorming headlines, outlines, structure, and learning exercises"
    ],
    rule: "Great for practicing at home or in any free/work chat."
  },
  {
    level: "yellow",
    label: "Yellow: Approved Work Tools Only",
    subtitle: "Signed-in org Copilot / enterprise workspace",
    examples: [
      "Internal SOPs, draft budgets, non-public project plans, meeting notes",
      "Internal team metrics without personal names or IDs"
    ],
    rule: "Use only inside your organization's licensed, protected AI environment. Never paste into personal accounts."
  },
  {
    level: "red",
    label: "Red: Never Paste Without Explicit Clearance",
    subtitle: "Restricted & regulated data",
    examples: [
      "Employee HR/medical records, SSNs, customer or client PII, passwords, API keys",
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
      "Save the resulting Project_Brief.md so every future chat starts from the same baseline facts."
    ],
    feedbackLoop: "Review the Project Brief before moving on. Fixing a vague goal now prevents wasted drafts later.",
    relatedSkillSlug: "project-scaffolder"
  },
  {
    stage: 1,
    title: "Frame & Brainstorm",
    plainTag: "Explore options before picking one",
    summary: "Clarify who this is for, what decision or action it should drive, and test 2 to 3 contrasting angles before locking into a single approach.",
    whatYouDo: [
      "State the audience, real-world constraint (time, budget, format), and success metric.",
      "Ask for 3 distinct approaches (for example, a quick 1-page version vs. an executive version).",
      "Call out what is explicitly out of scope so the project stays small and finishable."
    ],
    feedbackLoop: "Pick the clearest option and add your decision back into Project_Brief.md."
  },
  {
    stage: 2,
    title: "Sources & Connector Audit",
    plainTag: "Decide live access vs. clean snapshot",
    summary: "List the files and numbers you need. For most projects, export a clean copy into your folder instead of turning on a live App Keycard (Connector).",
    whatYouDo: [
      "Default to a clean, exported snapshot (CSV, PDF, Word doc) for one-off projects. It is safer and easier to verify.",
      "Use a live Connector only when data changes daily and your org has approved it.",
      "If you later use agent tools (Part 3), start them in Manual / Checkpoint permission mode so AI asks before editing or sending anything."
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
    feedbackLoop: "Spot-check 3 to 5 cited numbers or policy lines against the original source."
  },
  {
    stage: 4,
    title: "Review & Pressure-Test (The AI Council)",
    plainTag: "Check for blind spots before building",
    summary: "AI tends to be overly polite unless you ask for candid feedback. Pair a clear rubric with a four-role review panel that must raise concrete concerns. Run it here before planning, and run it again after drafting as a Polish pass.",
    whatYouDo: [
      "Run a Strategy Lens (executive clarity, logic gaps) and a Design Lens (visual hierarchy, clutter).",
      "Run the AI Council: Strategy Lead, Design & Clarity Critic, Skeptic & Evidence Checker, and End-User Advocate.",
      "Require at least 2 concrete objections per role, then decide which fixes you actually accept."
    ],
    feedbackLoop: "Update your brief or outline with the fixes you agree with; dismiss ones that don't fit your context.",
    relatedSkillSlug: "ai-council-validator",
    deepDiveTitle: "Why expert personas need explicit critique rubrics (Wharton study)",
    deepDiveBody: "Research from Wharton Generative AI Labs ('Playing Pretend') found that simply telling AI to 'act as an expert' does not reliably improve factual accuracy by itself. The authors suggest personas may still help with perspective and tone, and recommend clear task instructions instead. That's why we pair expert lenses with explicit rubrics (like MECE logic checks, meaning no gaps and no overlaps, citation audits, and our AI Council rule requiring at least two concrete objections per reviewer)."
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
    summary: "Create your draft, run a final fact-check and critique pass, and save repeatable steps as a SKILL.md checklist for next time.",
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
    bestWhen: "Any task you repeat, such as executive critiques, dashboards, SOP training packs, or branded flyers.",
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
    whatItDoes: "Model Context Protocol: the shared USB-C-like standard that lets different AI tools plug into connectors and data sources using one common format.",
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
    whatItDoes: "An AI system that breaks a goal into steps, applies Skills, uses approved tools, and checks progress, sometimes coordinating helper sub-agents.",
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
    detail: "A SKILL.md file is just readable text, like a recipe card. You can open it, verify every instruction in 30 seconds, and share it without giving away passwords or live access."
  },
  {
    rung: "2. Clean File Snapshots (Contained)",
    badge: "Bounded Scope",
    detail: "Uploading exported PDFs or CSVs into a dedicated Project Folder or Notebook lets AI read only what you hand it. It cannot wander into the rest of your inbox or drive."
  },
  {
    rung: "3. Live Connectors & MCP (Use Checkpoints)",
    badge: "Review Permissions",
    detail: "Live App Keycards are powerful, but always start with read-only access or Manual / Checkpoint mode so AI asks before sending emails, editing files, or updating records."
  },
  {
    rung: "4. Third-Party Plugins & Autonomous Agents (Highest Governance)",
    badge: "IT-Approved Only",
    detail: "Verify vendor approval before enabling third-party plugins or letting agents run unsupervised actions, especially with Yellow or Red work data."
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
    example: "Think of it like USB-C for AI: one common plug format connecting AI tools to external apps."
  },
  {
    term: "Orchestrator",
    plainEnglish: "Project Manager (Level 3)",
    example: "A lead agent that splits a larger assignment into clear subtasks for specialist helpers and checks the handoffs."
  },
  {
    term: "Sub-agent",
    plainEnglish: "Specialist Helper",
    example: "A helper with one narrow job and its own instructions, such as a critic that only sees your recommendation. A lead agent can start several and collect their work."
  },
  {
    term: "Deep Research",
    plainEnglish: "Long Assignment",
    example: "A research mode that reads many sources for several minutes and returns a written report with links. It needs a clear one-page brief and a citation check."
  },
  {
    term: "Scheduled Task",
    plainEnglish: "Scheduled Briefing (Standing Order)",
    example: "Work you ask for once that then runs on a schedule, such as a briefing prepared every Monday morning."
  },
  {
    term: "Agent Fleet",
    plainEnglish: "Several Teams at Once (Level 5: Director)",
    example: "Running several agent teams at once on separate multi-step projects, with finished drafts landing in one inbox for your review."
  },
  {
    term: "Multi-Model Workflow",
    plainEnglish: "Playing to Each Model's Strengths",
    example: "Using different AI models for different jobs (such as writing, coding, analysis, or critique) inside multi-model platforms like Microsoft Copilot, Antigravity, Replit, or Lovable."
  },
  {
    term: "Swarm",
    plainEnglish: "Self-Coordinating Agent Group (Skip for Now)",
    example: "A large group of AI agents messaging each other and self-organizing with minimal human checkpoints. Good to recognize the term, but currently too expensive and unpredictable for everyday office work."
  },
  {
    term: "Agent Loop",
    plainEnglish: "Keep Going Until Done",
    example: "What makes an agent different from a chat: it picks a step, uses a tool, looks at the result, and picks the next step, until the job is finished or it needs to ask you."
  },
  {
    term: "Context Window",
    plainEnglish: "Desk Space",
    example: "Everything the AI can see right now: your instructions, the files it has read, and the conversation so far. When the desk fills up on a long job, early instructions can fall off the edge."
  },
  {
    term: "Agentic Development Environment",
    plainEnglish: "Agent Workbench",
    example: "An app such as Claude Code, Codex, or Antigravity where the AI works directly in a folder of files on your computer while you approve what it does."
  },
  {
    term: "AGENTS.md / CLAUDE.md",
    plainEnglish: "House Rules File",
    example: "A short plain-text file in a project folder that an agent tool reads at the start of every session: what the project is, the rules, and how to check the work."
  },
  {
    term: "Plan Mode",
    plainEnglish: "Propose First, Change Nothing",
    example: "A setting in agent tools where the AI reads the folder and shows you its plan, and no file is created or changed until you approve."
  },
  {
    term: "Permission Mode",
    plainEnglish: "Approval Level",
    example: "A setting in agent tools that runs from asking before every change to having no limits at all. Start on the most cautious level and never choose the one with no limits."
  },
  {
    term: "Worktree",
    plainEnglish: "A Separate Copy to Work In",
    example: "A second copy of a project folder, managed by Git, so that two agents can work at the same time without overwriting each other. The copies are combined afterward."
  },
  {
    term: "Multi-Agent Workspace",
    plainEnglish: "Control Room",
    example: "An app with no AI of its own that runs several agents side by side, each on a separate copy of the project, and shows you what each one changed."
  },
  {
    term: "Agent Harness",
    plainEnglish: "The Toolkit Around a Model",
    example: "The program around an AI model that gives it a loop, tools, and memory. Some are free and open source: you install one yourself and connect a model of your choice."
  },
  {
    term: "Bot",
    plainEnglish: "An Agent You Message Like a Colleague",
    example: "An agent added to a team chat tool such as Slack or Teams. You tag it by name in a channel, and it replies in the thread. An administrator decides what it can read and do."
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
    example: "Microsoft's all-in-one platform (Boards, Repos, Pipelines) that many large organizations and centralized IT departments use instead of public GitHub to store internal code, track work, and release approved workplace apps."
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
  },
  {
    term: "Small-Group Suppression (n < 5) & Roll-Up",
    plainEnglish: "Hiding Tiny Survey Groups (and Stopping Subtraction Leaks)",
    example: "Never chart a separate average or quote for a team with fewer than 5 responses. If only one group has fewer than 5 people, combine it with a related larger group (like Operations & Facilities) so readers cannot subtract the other groups from the overall total to guess its score."
  },
  {
    term: "Median vs. Mean",
    plainEnglish: "Typical Middle Number vs. Simple Average",
    example: "If 9 people commute 24 minutes and 1 person commutes 240 minutes, the mean (average) jumps to 45 minutes while the median (middle value) stays right at 24 minutes."
  },
  {
    term: "PMO (Project Management Office)",
    plainEnglish: "Shared Project Tracking & Weekly Rollup",
    example: "Even a 5-person team can run a lightweight PMO using one shared spreadsheet or Microsoft List with 5 fixed status dropdowns and a Friday 5-minute summary."
  },
  {
    term: "Excel Data Validation & Conditional Formatting",
    plainEnglish: "Locked Dropdown Choices & Auto-Highlight Colors",
    example: "Data Validation forces teammates to pick from a set list (like On Track, At Risk, Blocked) instead of free-typing. Conditional Formatting automatically turns rows yellow when a date is more than 14 days old."
  },
  {
    term: "SUMIFS & COUNTIF",
    plainEnglish: "Add or Count Only Rows That Match a Rule",
    example: "=SUMIFS(D2:D17, F2:F17, \"Recurring\") totals only recurring budget lines while skipping one-time purchases automatically."
  },
  {
    term: "Cycle Time & Approval SLA",
    plainEnglish: "Start-to-Finish Days & Target Turnaround Promise",
    example: "Cycle time measures how many days a request takes from submission to completion. An approval SLA (Service Level Agreement) is a simple team target, such as reviewing requests within 2 business days."
  },
  {
    term: "Single-File HTML & Mermaid Diagram",
    plainEnglish: "One Clickable Webpage File & Text-to-Flowchart",
    example: "A single-file HTML page puts design and interactive buttons in one file you can save on your computer and double-click to open in Chrome or Edge. A Mermaid diagram is a short block of plain text that tools turn into a clean flowchart."
  },
  {
    term: "XLOOKUP & Key Normalization (TRIM / UPPER)",
    plainEnglish: "Matching Two Spreadsheets After Cleaning IDs",
    example: "XLOOKUP looks up an Employee ID from Sheet A inside Sheet B. Key normalization uses =TRIM(UPPER(...)) to strip extra spaces, match letter case, and fix missing leading zeros (like EMP-4 vs. EMP-004) first so real matches aren't missed."
  },
  {
    term: "RACI Matrix",
    plainEnglish: "Clear Project Roles (One Final Owner Per Task)",
    example: "Stands for Responsible (does the work), Accountable (the single final owner), Consulted (gives input), and Informed (kept updated). Every row gets exactly one Accountable person, never 'Everyone'."
  },
  {
    term: "Truth Table",
    plainEnglish: "Complete Rule Grid Checked Before Building",
    example: "A simple table listing every combination of policy rules and boundary numbers (like exact $500 or $1,000) so an interactive 'Which Form?' helper never routes someone to the wrong form."
  },
  {
    term: "Weighted Scoring Matrix",
    plainEnglish: "Apples-to-Apples Vendor Scorecard",
    example: "Scores competing vendor quotes on a 1-5 scale across weighted criteria (such as Cost 35%, Features 30%, Support 20%, Flexibility 15%) so priorities stay transparent and auditable."
  },
  {
    term: "SSO & MFA",
    plainEnglish: "Work Login (Single Sign-On) & Extra Sign-In Code",
    example: "SSO lets staff sign into a new tool using their normal Microsoft 365 work account. MFA (Multi-Factor Authentication) is the extra phone code or app approval that protects your account."
  },
  {
    term: "SOP (Standard Operating Procedure)",
    plainEnglish: "Official Step-by-Step Team Guide",
    example: "Your organization's approved written instructions for a repeatable task, stamped with an Owner and Next Review Date so staff know it is current."
  },
  {
    term: "Codebook, Deduplicate & Parking Lot",
    plainEnglish: "Topic List, Remove Repeats, and Save-for-Later List",
    example: "A codebook is an agreed list of 4 to 6 short theme labels for coding open comments. Deduplicate means removing exact repeat rows before counting. A Parking Lot holds good side ideas so they don't derail your current project."
  },
  {
    term: "Workslop",
    plainEnglish: "Pretty-Looking Drafts Coworkers Have to Fix",
    example: "Polished-looking AI output that skips real fact-checking and passes the burden of reading, verifying, and fixing mistakes onto coworkers or supervisors."
  },
  {
    term: "Shadow AI",
    plainEnglish: "Unapproved Personal AI at Work",
    example: "Using personal AI accounts, free web tools, or unvetted browser extensions for work tasks without IT visibility or workplace data protections."
  },
  {
    term: "Model Drift",
    plainEnglish: "When a Silent AI Update Changes Results",
    example: "When an AI vendor updates a model behind the scenes and an existing prompt, saved checklist, or workflow starts behaving differently than it did last month."
  },
  {
    term: "Federated Governance",
    plainEnglish: "Central Guardrails, Team-Owned Workflows",
    example: "Two-level oversight where central IT sets organization-wide safety guardrails and approved connectors while individual teams own day-to-day workflow quality and review."
  },
  {
    term: "Hallucination",
    plainEnglish: "Confident Made-Up Fact",
    example: "When an AI states a plausible-sounding fact, quote, citation, policy rule, or number that it actually invented instead of reading from your source."
  },
  {
    term: "Prompt Injection",
    plainEnglish: "Hidden Instructions Inside a Source",
    example: "Hidden instructions tucked inside a document, email, or webpage that try to trick an AI assistant into ignoring your rules or sharing information it shouldn't."
  },
  {
    term: "Token",
    plainEnglish: "Small Text Chunk Used to Measure AI Limits",
    example: "A small chunk of text, roughly three-quarters of a word, used to measure AI reading limits (context window) and usage costs."
  },
  {
    term: "PII (Personally Identifiable Information)",
    plainEnglish: "Details That Identify a Real Person",
    example: "Names, email addresses, ID numbers, home addresses, or combinations of details that can identify a real person (Red-zone data)."
  },
  {
    term: "DLP (Data Loss Prevention)",
    plainEnglish: "Automatic Guardrails Against Data Leaks",
    example: "Automatic IT guardrails that stop sensitive files or records from being pasted, uploaded, or shared outside approved workplace systems."
  },
  {
    term: "HIPAA",
    plainEnglish: "U.S. Patient Health Privacy Rules",
    example: "U.S. health privacy rules requiring strict protection and signed agreements before patient health information touches any software tool."
  },
  {
    term: "FERPA",
    plainEnglish: "U.S. Student Records Privacy Law",
    example: "U.S. education privacy law keeping identifiable student records, grades, and accommodation notes out of unapproved tools."
  },
  {
    term: "FOIA / Public Records",
    plainEnglish: "Open-Records Disclosure Laws",
    example: "Open-records laws in public agencies meaning work prompts, drafts, and outputs saved on agency systems may be subject to public disclosure."
  },
  {
    term: "WCAG / ADA Title II",
    plainEnglish: "Digital Accessibility Standards",
    example: "Web accessibility standards ensuring digital pages, documents, and visuals work with screen readers, keyboards, captions, and high contrast."
  },
  {
    term: "VPAT (Accessibility Conformance Report)",
    plainEnglish: "Vendor Accessibility Scorecard",
    example: "A vendor's standardized scorecard showing how well their software meets accessibility rules before your organization buys or rolls it out."
  },
  {
    term: "SCORM",
    plainEnglish: "Standard Training Course Zip Package",
    example: "A standard zip-package format that corporate and agency Learning Management Systems (LMS) use to launch a course and record completion."
  },
  {
    term: "A2A (Agent-to-Agent)",
    plainEnglish: "Open Standard for Agent Handoffs",
    example: "An open standard that lets separate specialized AI assistants hand tasks and status updates directly to one another."
  }
];
