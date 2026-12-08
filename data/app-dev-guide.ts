export interface ArtifactComparisonRow {
  dimension: string;
  artifact: string;
  realApp: string;
}

export interface EnvironmentOption {
  id: "primary-ai" | "hosted-builder" | "local";
  stageLabel: string;
  label: string;
  plainTag: string;
  tools: string;
  bestWhen: string;
  pros: string[];
  tradeoffs: string[];
  workLaptopNote: string;
}

export interface VersionControlConcept {
  id: string;
  term: string;
  plainName: string;
  summary: string;
  cityContext: string;
  learnMoreUrl?: string;
  learnMoreLabel?: string;
}

export interface CityItExpectation {
  title: string;
  detail: string;
}

export interface SafetyGearItem {
  id: string;
  term: string;
  plainName: string;
  everydayAnalogy: string;
  whyItMatters: string;
  starterHabit: string;
}

export interface ExampleFileNode {
  path: string;
  label: string;
  owner: "You + AI" | "AI (You Approve)" | "Auto-Generated (Don't Edit)";
  plainEnglish: string;
  previewSnippet: string;
}

export interface ExampleAppWalkthrough {
  id: "equipment-signout" | "lunch-and-learn";
  title: string;
  subtitle: string;
  workplaceScenario: string;
  timeEstimate: string;
  replaces: string;
  practiceFileUrl: string;
  practiceFileLabel: string;
  workedExampleUrl?: string;
  storageRecommendation: string;
  files: ExampleFileNode[];
  starterPrompt: string;
}

export const ARTIFACT_VS_APP_ROWS: ArtifactComparisonRow[] = [
  {
    dimension: "Where it lives",
    artifact: "Inside a single chat panel (Claude Artifact, Gemini Canvas, Copilot Page).",
    realApp: "A Project Folder holding several files, kept in an online workspace or on your computer.",
  },
  {
    dimension: "What happens when you refresh or share",
    artifact: "Great for clicking through a preview, but entered data resets and you can't easily choose the link or who may open it.",
    realApp: "Has a real web link you can share, and keeps records where you choose: in this browser, a Microsoft List or Google Sheet, or a database (a shared table of records).",
  },
  {
    dimension: "How you recover from a bad AI edit",
    artifact: "Scroll up in chat and hope the previous version still works.",
    realApp: "Save Points let you rewind to a clean working version in seconds. (The tool behind them is called Git, and it calls each one a 'commit'.)",
  },
  {
    dimension: "When it's the right tool",
    artifact: "Testing an idea, mocking up a layout, or running a quick calculator just for you.",
    realApp: "A repeatable team tool (like equipment sign-outs or an idea board) that people bookmark and revisit every week.",
  },
];

export const ENVIRONMENT_OPTIONS: EnvironmentOption[] = [
  {
    id: "primary-ai",
    stageLabel: "Start Here · Step 1",
    label: "Inside the AI Chat Tool You Already Use",
    plainTag: "Easiest First Prototype · No Installs Needed",
    tools:
      "Gemini Canvas (builds right in the main panel), Claude Artifacts, ChatGPT (single-file HTML preview), or Microsoft Copilot Studio if IT provides it",
    bestWhen:
      "You are building your first small prototype and want to focus on the idea, screens, and user flow without learning a developer platform first.",
    pros: [
      "No new builder accounts or software installs. Gemini Canvas builds a clickable app right inside its main panel, Claude Artifacts previews it beside the chat, and ChatGPT builds a single-file HTML prototype you can save as a .html file and double-click to preview in your browser.",
      "Fastest way to turn a plain-language plan into something clickable you can test and show your supervisor.",
      "Great starting point before deciding whether you even want to explore multi-file coding tools later.",
    ],
    tradeoffs: [
      "In-chat previews are best for solo testing and demos. Entered data usually stays only in your browser or resets on refresh, and they are not permanent hosted websites.",
      "To host a live practice web link or manage multi-file folders, you will eventually explore a hosted browser builder or a local coding tool.",
    ],
    workLaptopNote:
      "Runs inside a standard browser chat window with no installs. Stick strictly to made-up sample data unless you are inside an IT-approved work environment.",
  },
  {
    id: "hosted-builder",
    stageLabel: "Optional Next Step · Explore on Your Own",
    label: "Hosted Browser Builders (Replit or Lovable)",
    plainTag: "Personal Learning & Practice Hosting · Nothing to Install",
    tools: "Replit or Lovable (in your web browser, on a personal account)",
    bestWhen:
      "You have built a first prototype in Gemini Canvas, Claude Artifacts, or ChatGPT and now want to learn how hosting, live web links, and multi-file apps work, or you want to build something bigger when a work laptop blocks local coding tools.",
    pros: [
      "Gives you a complete online workspace with files, preview, checkpoints, and a practice publish link with nothing to install.",
      "Runs in an isolated browser sandbox, making it a practical place to practice multi-file apps without touching your laptop settings.",
      "Dedicated Replit and Lovable setup guides on Screen 8 walk you through setting up either tool.",
    ],
    tradeoffs: [
      "Can feel overwhelming if you jump here before trying a simple prototype in Gemini, Claude, or ChatGPT first.",
      "Built for personal learning, not official workplace apps. Free plans cap daily messages, and IT teams generally cannot adopt apps hosted on personal Replit or Lovable accounts.",
    ],
    workLaptopNote:
      "Explore Replit or Lovable on your own with made-up sample data to get comfortable. Many workplace networks block them on work laptops; if yours does, try them from a personal computer at home.",
  },
  {
    id: "local",
    stageLabel: "Personal Machine · Full Control",
    label: "On Your Own Computer (Local Coding Tools)",
    plainTag: "Full File Ownership · Best on a Personal Laptop",
    tools:
      "Claude Code, OpenAI Codex, Cursor, Google Antigravity, or VS Code with Copilot",
    bestWhen:
      "You are on a personal Mac or PC (or an IT-approved developer workstation), have a paid AI coding plan if required, and want full control over files and Git on your own machine. When you are ready to try Claude Code, Codex, or Antigravity with a project House Rules file (AGENTS.md / CLAUDE.md), Build Bigger Projects walks you through your first folder project step by step.",
    pros: [
      "Files sit in one folder on your computer (for example, AI-Projects/my-first-app), so you own every line directly.",
      "Works well with Git, GitHub, and your own SKILL.md checklists, with private local previews before anything goes online.",
      "No daily browser-builder message caps locking up your workspace.",
    ],
    tradeoffs: [
      "Tools like Claude Code, Codex, and Cursor require paid plans, software installs, or command-line access that managed work laptops routinely block.",
      "Keep AI scoped to one dedicated AI-Projects/ folder. Never open your whole Desktop or Documents folder.",
    ],
    workLaptopNote:
      "Managed work laptops routinely block developer installs, package downloads, and command-line tools. Practice locally on a personal laptop at home, or use Replit or Lovable in a browser with made-up sample data.",
  },
];

export const CITY_IT_EXPECTATIONS: CityItExpectation[] = [
  {
    title: "Why centralized IT usually can't just host your app",
    detail:
      "Even a well-built small app has to pass organization-wide standards before going live: security reviews, accessibility checks, records and data-retention rules, workplace single sign-on, licensing, and long-term support if you change roles next year.",
  },
  {
    title: "Why coding steps get blocked on managed work laptops",
    detail:
      "IT protects the workplace network by blocking unapproved software installs, terminal package downloads, and personal cloud accounts. Hitting a block on a work laptop is normal security policy, not a sign you did something wrong.",
  },
  {
    title: "How building prototypes on your own still pays off at work",
    detail:
      "Exploring app building with made-up sample data shows you what is possible and gives you a clickable mock-up. Walking into a meeting with IT or leadership showing a working 3-screen prototype communicates your team's needs far better than a long email, even if IT builds the official version in Power Apps, Microsoft Lists, or an Azure DevOps-managed system.",
  },
];

export const VERSION_CONTROL_PRIMER: VersionControlConcept[] = [
  {
    id: "vcs",
    term: "Version Control System (VCS)",
    plainName: "Organized Change History",
    summary:
      "A version control system keeps an exact timeline of every edit made to a project's files (what changed, when, and why) so teams never juggle folders named 'app_final_v3_FIXED'. Git is the version control system almost every modern AI coding tool uses behind the scenes.",
    cityContext:
      "Think of it like document redlines plus automatic archived drafts for an entire folder of files instead of a single Word document.",
  },
  {
    id: "github",
    term: "GitHub",
    plainName: "Shared Cloud Vault for Code",
    summary:
      "Git runs on your project folder; GitHub is the website where that folder lives online. Once you start building apps, GitHub comes up constantly because it stores your online backup, lets teammates review changes, and connects to web hosts.",
    cityContext:
      "Great for personal learning projects with made-up sample data. Never upload real work records, internal passwords, or private spreadsheets to a personal GitHub account, public or private.",
  },
  {
    id: "azure-devops",
    term: "Azure DevOps",
    plainName: "Microsoft's Enterprise Code & Work Hub",
    summary:
      "Many large organizations and Microsoft-based IT departments do not use public GitHub for internal apps. They use Azure DevOps, which combines private Git code storage (Repos), task tracking (Boards), and controlled software releases (Pipelines) inside your organization's Microsoft security boundary.",
    cityContext:
      "You do not need to set up Azure DevOps yourself, but knowing what it is helps you speak the same language if your IT team ever turns your prototype into an official workplace tool.",
    learnMoreUrl:
      "https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops?view=azure-devops",
    learnMoreLabel: "Microsoft Learn: What is Azure DevOps?",
  },
];

export const SAFETY_GEAR_ITEMS: SafetyGearItem[] = [
  {
    id: "git-github",
    term: "Git & GitHub",
    plainName: "Save Points & Undo",
    everydayAnalogy:
      "Think of Track Changes paired with saved drafts. Whenever your app is working the way you want, you record a named snapshot ('Working version 1'). If a later edit breaks a screen, you restore that snapshot instead of starting over.",
    whyItMatters:
      "AI building tools sometimes fix one button while accidentally breaking another. Git gives you a reliable undo, and GitHub keeps an online backup of your files.",
    starterHabit:
      "Before asking AI for any big new feature, save a named snapshot first: bookmark the version in Lovable History, note a Checkpoint in Replit, save a copy of your working code in Gemini Canvas, Claude Artifacts, or ChatGPT, or say 'Save a Git commit of our working version first' in a local coding tool.",
  },
  {
    id: "virtual-env",
    term: "Virtual Environments",
    plainName: "Separate Project Toolboxes",
    everydayAnalogy:
      "Imagine keeping one shared supply closet for two different departments: swapping one tool can disrupt someone else's work. A virtual environment gives each app its own private set of supporting files.",
    whyItMatters:
      "Modern apps rely on small ready-made add-ons. Keeping each project's add-ons in its own folder prevents Project B from breaking Project A. You may see that folder named node_modules or .venv; the AI manages it for you.",
    starterHabit:
      "Leave the add-ons folder alone. Never edit, copy, or email it. The AI can rebuild it anytime from the project's short list of add-ons.",
  },
  {
    id: "sandbox",
    term: "Sandboxes & Private Previews",
    plainName: "Safe Practice Space",
    everydayAnalogy:
      "Like a staging area separated from the front desk. Inside a sandbox (an isolated online workspace or one dedicated AI-Projects folder), AI can build and show you a private preview without touching your everyday files or live department data. On your own computer, the preview address starts with 'localhost', which simply means 'visible on this computer only'.",
    whyItMatters:
      "Lets you test freely, click every button, and resolve errors privately before anyone else ever sees a live link.",
    starterHabit:
      "Always build and test with safe, made-up sample data inside one dedicated project folder first.",
  },
];

export const EXAMPLE_APPS: ExampleAppWalkthrough[] = [
  {
    id: "equipment-signout",
    title: "Team Equipment Sign-Out",
    subtitle:
      "Turn a messy shared checkout spreadsheet into a simple, searchable 3-screen tracker for projectors, laptops, and event kits.",
    workplaceScenario:
      "Monday morning at Cedar Hollow Parks & Recreation, two coordinators show up for the same Projector Kit because someone accidentally overwrote row 14 on the shared checkout spreadsheet last Friday. You want a simple 3-screen tracker any front-desk clerk can use in 15 seconds, or a clear clickable prototype to show your IT team.",
    timeEstimate: "45-60 min with an AI coach",
    replaces: "Shared Excel sheets where people overwrite rows or forget return dates.",
    practiceFileUrl: "/practice/equipment-checkout-log.csv",
    practiceFileLabel: "Download practice sheet (40 made-up rows)",
    workedExampleUrl: "/examples/mini-app-spec.md",
    storageRecommendation:
      "Practice with records saved in this browser, or a small sample file, first; for a real team rollout, ask IT: usually Microsoft Lists or SharePoint, or a secured database they support.",
    files: [
      {
        path: "Project_Brief.md",
        label: "1-page goals & boundaries",
        owner: "You + AI",
        plainEnglish:
          "Your plain-language anchor: who uses the sign-out app, the 3 screens in the first version, and what you are leaving out for now.",
        previewSnippet:
          "# Team Equipment Sign-Out (v1)\nGoal: Let staff check out shared gear in 15 seconds.\nIn scope: Equipment List, Sign-Out Form, Mark Returned.\nOut of scope: Email reminders, user logins (v2).",
      },
      {
        path: "package.json",
        label: "Toolbox shopping list",
        owner: "AI (You Approve)",
        plainEnglish:
          "The project's shopping list: the add-ons this app needs, plus the short commands the AI uses to start the preview and check for errors.",
        previewSnippet:
          '{\n  "name": "equipment-signout",\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build"\n  }\n}',
      },
      {
        path: "node_modules/",
        label: "Add-ons folder (hands off)",
        owner: "Auto-Generated (Don't Edit)",
        plainEnglish:
          "The add-ons themselves, downloaded automatically. The folder is large and can be rebuilt on demand, so it is left out of your Save Points and backup.",
        previewSnippet:
          "(Created automatically. Never edit by hand or upload to GitHub.)",
      },
      {
        path: ".gitignore & .env.local",
        label: "Safety & secret locker",
        owner: "You + AI",
        plainEnglish:
          "Two guard files. One lists what must stay out of your GitHub backup; the other holds any passwords or keys (secrets) so they never appear in public.",
        previewSnippet:
          "# .gitignore\nnode_modules/\n.next/\n.env.local  # Secrets stay on your computer, never on GitHub",
      },
      {
        path: "data/seed-equipment.json",
        label: "Clean Green sample rows",
        owner: "You + AI",
        plainEnglish:
          "3 fictional items (Projector Kit A, Wireless Mic Set, Folding Canopy #2) so you can click and test safely without real employee info.",
        previewSnippet:
          '[\n  { "id": "EQ-01", "item": "Projector Kit A", "status": "Available" },\n  { "id": "EQ-02", "item": "Wireless Mic Set", "status": "Checked Out" }\n]',
      },
      {
        path: "src/app/page.tsx",
        label: "The clickable screen",
        owner: "AI (You Approve)",
        plainEnglish:
          "Draws the search bar, Available/Checked-Out filter buttons, Sign-Out form, and 1-click 'Mark Returned' button.",
        previewSnippet:
          "// Shows filterable equipment cards and the Sign-Out panel\n// Saves practice checkouts in this browser",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. Let's have a short planning conversation before building anything.",
      "",
      "The Scene: At Cedar Hollow Parks & Recreation, our shared equipment checkout sheet keeps getting overwritten. I want a simple, uncluttered 3-screen Team Equipment Sign-Out tracker so front-desk staff can sign gear out in 15 seconds.",
      "",
      "Rules:",
      "1. Explain any technical term in plain language the first time you use it (for example: Git = Save Point, GitHub = Cloud Vault, localhost = Private Preview), and never ask me to type a command without saying what it does.",
      "2. Use ONLY made-up sample equipment and borrower names (Green data).",
      "3. Follow our rhythm, pausing for my approval after each step: set the scene, brainstorm, plan, build, then polish.",
      "",
      "Step 1 (Start Here): Ask me 2 quick clarifying questions if needed, brainstorm 2 simple layout options for our 3 screens (Equipment List, Sign-Out Form, Mark Returned), list 3 things to leave out of version 1, and ask which tool I am starting in (Gemini Canvas, Claude Artifacts, ChatGPT, or an optional browser builder like Replit or Lovable).",
    ].join("\n"),
  },
  {
    id: "lunch-and-learn",
    title: "Lunch-and-Learn Idea Board",
    subtitle:
      "Let teammates pitch 20-minute workshop topics, upvote favorites, and see upcoming sessions in one friendly board.",
    workplaceScenario:
      "At Cedar Hollow, staff share great 20-minute workshop ideas in hallway chats and Teams threads, then those suggestions get buried by Friday. You want one friendly board where coworkers can browse topics, upvote favorites, and pitch a new idea in 20 seconds.",
    timeEstimate: "35-50 min with an AI coach",
    replaces: "Scattered Teams chat suggestions and forgotten email reply-alls.",
    practiceFileUrl: "/practice/lunch-and-learn-ideas.csv",
    practiceFileLabel: "Download practice ideas (.csv)",
    storageRecommendation:
      "Great as a practice board saved in one browser. For real use, move to Microsoft Lists or Forms + Power Automate, or a secured database IT supports.",
    files: [
      {
        path: "Project_Brief.md",
        label: "1-page goals & tone",
        owner: "You + AI",
        plainEnglish:
          "Defines the friendly community feel, 3 simple cards (Topic, Host, Votes), and keeps logins/admin dashboards out of v1.",
        previewSnippet:
          "# Lunch-and-Learn Idea Board (v1)\nGoal: Collect & upvote staff workshop ideas in one place.\nIn scope: Topic cards, 1-click Upvote, Suggest a Topic form, Category filter.",
      },
      {
        path: "package.json",
        label: "Toolbox shopping list",
        owner: "AI (You Approve)",
        plainEnglish:
          "The project's shopping list of add-ons, so any online workspace or laptop can rebuild the same app.",
        previewSnippet:
          '{\n  "name": "lunch-learn-board",\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build"\n  }\n}',
      },
      {
        path: "node_modules/",
        label: "Add-ons folder (hands off)",
        owner: "Auto-Generated (Don't Edit)",
        plainEnglish:
          "Keeps this app's add-ons completely separate from every other project on your computer.",
        previewSnippet:
          "(Created automatically. The AI can rebuild it at any time.)",
      },
      {
        path: ".gitignore",
        label: "What stays out of the backup",
        owner: "AI (You Approve)",
        plainEnglish:
          "Keeps temporary files, the large add-ons folder, and any private settings files from ever being uploaded to GitHub.",
        previewSnippet: "node_modules/\n.next/\n.env*",
      },
      {
        path: "data/starter-ideas.json",
        label: "Sample workshop cards",
        owner: "You + AI",
        plainEnglish:
          "Made-up workshop topics from the practice file ('Excel Copilot in 15 Minutes', 'Turning SOPs into Job Aids', 'Accessible Flyers Fast') so the board feels inviting right away.",
        previewSnippet:
          '[\n  { "id": "L-1", "topic": "Excel Copilot in 15 Minutes", "category": "Data & Excel", "votes": 14 },\n  { "id": "L-2", "topic": "Accessible Flyers Fast", "category": "Design & Comms", "votes": 9 }\n]',
      },
      {
        path: "src/app/page.tsx",
        label: "Interactive idea board",
        owner: "AI (You Approve)",
        plainEnglish:
          "Draws the category filter buttons, 1-click upvote buttons, sorting by Most Voted, and a clean 'Pitch an Idea' panel.",
        previewSnippet:
          "// Shows topic cards sorted by votes and the Pitch an Idea form\n// No personal details collected in v1",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. Let's start with a quick planning conversation before building.",
      "",
      "The Scene: At Cedar Hollow Parks & Recreation, great workshop ideas get lost in Teams chat. I want a friendly Lunch-and-Learn Idea Board where staff browse topics, upvote favorites, and pitch a new 20-minute idea.",
      "",
      "Rules:",
      "1. Explain any technical term in plain language the first time you use it (for example, a Save Point is a saved copy of the board we can go back to), and never ask me to type a command without saying what it does.",
      "2. Keep version 1 simple and friendly. Use only made-up workshop topics and first names: no real email addresses and no logins yet.",
      "3. Follow our rhythm, pausing for my approval after each step: set the scene, brainstorm, plan, build, then polish.",
      "",
      "Step 1 (Start Here): Brainstorm 2 simple layouts for our board, draft a 1-page project brief (a short plan covering how staff browse topics, filter by category, upvote with 1 click, and pitch a new idea), list what we are leaving out of version 1, and ask which tool I want to start in (Gemini Canvas, Claude Artifacts, ChatGPT, or an optional browser builder like Replit or Lovable).",
    ].join("\n"),
  },
];
