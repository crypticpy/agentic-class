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

export interface AppDevVideoGroup {
  id: "primary-tools" | "hosted-builders" | "foundations";
  label: string;
  subtitle: string;
  videoIds: string[];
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

export interface BuildLoopStep {
  step: number;
  title: string;
  whatHappens: string;
  promptExample: string;
  safetyNote: string;
}

export interface ExampleAppWalkthrough {
  id: "equipment-signout" | "lunch-and-learn";
  title: string;
  subtitle: string;
  timeEstimate: string;
  replaces: string;
  practiceFileUrl: string;
  practiceFileLabel: string;
  workedExampleUrl?: string;
  storageRecommendation: string;
  files: ExampleFileNode[];
  buildSteps: BuildLoopStep[];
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
    label: "Inside the AI Tool You Already Use",
    plainTag: "Easiest First Prototype · No Extra Accounts Needed",
    tools:
      "Claude (Artifacts & Claude Code), ChatGPT (Interactive previews & Codex), Gemini (Canvas builds right in the main panel), or Microsoft Copilot Studio if IT provides it",
    bestWhen:
      "You are building your first small app and want to focus on the idea, screens, and user flow without learning a separate developer platform first.",
    pros: [
      "Zero new builder accounts or setup screens. Gemini Canvas builds a clickable app right inside its main panel, and Claude and ChatGPT do the same.",
      "When you are ready for multi-file projects, Claude Code and ChatGPT Codex grow with you inside the same ecosystem you already use.",
      "Fastest way to turn a plain-English spec into something you can click through and show your supervisor.",
    ],
    tradeoffs: [
      "Quick in-chat previews are best for solo testing and demos—entered data usually resets when you refresh, and they are not permanent hosted websites.",
      "To host a live web link for others to test, you will eventually move the project to a hosted builder or a code host.",
    ],
    workLaptopNote:
      "Usually works right away inside the AI chat tool you already use. Keep it to made-up (Green) sample data unless you are inside an IT-approved city environment.",
  },
  {
    id: "hosted-builder",
    stageLabel: "Optional Next Step · Explore on Your Own",
    label: "Hosted Browser Builders (Replit or Lovable)",
    plainTag: "Personal Learning & Practice Hosting · Nothing to Install",
    tools: "Replit or Lovable (in your web browser, on a personal account)",
    bestWhen:
      "You have built a first prototype in Claude, ChatGPT, or Gemini and now want to see how hosting, live web links, and multi-file apps work—or you want to build something more complex when your city laptop blocks local coding tools.",
    pros: [
      "Gives you a complete online workspace with files, preview, checkpoints, and a 1-click practice link—without installing anything.",
      "Runs in an isolated browser sandbox, so it is a practical place to learn when work laptops block developer software.",
      "Dedicated Replit and Lovable setup videos on Screen 5 and in Path D walk you through setting up either tool properly.",
    ],
    tradeoffs: [
      "Can feel overwhelming if you jump here before trying a simple prototype in Claude, ChatGPT, or Gemini first.",
      "Built for personal exploration, not official city apps. Free plans cap daily messages, and city IT generally cannot adopt apps hosted on personal Replit or Lovable accounts.",
    ],
    workLaptopNote:
      "Explore Replit or Lovable on your own with made-up (Green) data to build familiarity. Some city networks block them on work laptops—if so, try them from a personal computer at home.",
  },
  {
    id: "local",
    stageLabel: "Personal Machine · Full Control",
    label: "On Your Own Computer (Local Coding Tools)",
    plainTag: "Full File Ownership · Best on a Personal Laptop",
    tools: "Claude Code, OpenAI Codex, Cursor, Google Antigravity, or VS Code with Copilot",
    bestWhen:
      "You are on a personal Mac or PC (or an IT-approved developer workstation), want the project folder directly on your machine, and are comfortable installing free tools.",
    pros: [
      "Files sit in one folder on your computer (for example, AI-Projects/my-first-app), so you own every line directly.",
      "Works smoothly with Git, GitHub, and your own SKILL.md checklists, with private local previews before anything goes online.",
      "No daily app-builder message caps locking up your workspace.",
    ],
    tradeoffs: [
      "Requires installing free developer runtimes (like Node.js or Python) and running terminal commands—many managed city laptops block these steps for security.",
      "Keep AI scoped to one dedicated AI-Projects/ folder. Never open your whole Desktop or Documents folder.",
    ],
    workLaptopNote:
      "Managed city laptops routinely block software installs, package downloads, or command-line tools. If you hit blocks at work, practice on a personal laptop or in Replit/Lovable with Green sample data.",
  },
];

export const CITY_IT_EXPECTATIONS: CityItExpectation[] = [
  {
    title: "Why centralized City IT usually can't just host your app",
    detail:
      "Even a well-built small app has to pass city-wide standards before going live: cybersecurity reviews, ADA/Section 508 accessibility, public records and data-retention rules, city single sign-on (Entra ID), licensing, and—most importantly—who fixes it at 8 a.m. if you change departments next year.",
  },
  {
    title: "Why coding steps get blocked on managed work laptops",
    detail:
      "City IT protects the municipal network by blocking unapproved software installs, terminal package downloads, and personal cloud accounts. Hitting a block on a work laptop is normal security policy, not a sign you did something wrong.",
  },
  {
    title: "How building prototypes on your own still pays off at work",
    detail:
      "Exploring app building with made-up (Green) data teaches you what is possible and gives you a clickable mock-up. Walking into a meeting with IT or leadership showing a working 3-screen prototype communicates your team's needs far better than a long email—even if IT builds the official version in Power Apps, Microsoft Lists, or an Azure DevOps-managed system.",
  },
];

export const VERSION_CONTROL_PRIMER: VersionControlConcept[] = [
  {
    id: "vcs",
    term: "Version Control System (VCS)",
    plainName: "Organized Change History",
    summary:
      "A version control system keeps an exact timeline of every edit made to a project's files—what changed, when, and why—so teams never juggle folders named 'app_final_v3_FIXED'. Git is the version control system almost every modern AI coding tool uses behind the scenes.",
    cityContext:
      "Think of it like legal redlines plus automatic archived drafts for an entire folder of files instead of one Word document.",
  },
  {
    id: "github",
    term: "GitHub",
    plainName: "Shared Cloud Vault for Code",
    summary:
      "Git runs on your project folder; GitHub is the website where that folder lives online. Once you start building apps, GitHub comes up constantly because it stores your online backup, lets teammates review changes, and connects to web hosts.",
    cityContext:
      "Great for personal learning projects with made-up (Green) data. Never upload real city records, internal passwords, or private spreadsheets to a public GitHub repository.",
  },
  {
    id: "azure-devops",
    term: "Azure DevOps",
    plainName: "Microsoft's Enterprise Code & Work Hub",
    summary:
      "Many city governments and Microsoft-based IT departments do not use public GitHub for internal apps—they use Azure DevOps. It combines private Git code storage (Repos), task tracking (Boards), and controlled software releases (Pipelines) inside your city's Microsoft security boundary.",
    cityContext:
      "You don't need to configure Azure DevOps yourself, but knowing what it is helps you speak the same language if City IT ever turns your prototype into an official city tool.",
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
      "Think of Track Changes paired with saved drafts. Whenever your app is working cleanly, you record a named snapshot ('Working version 1'). If a later edit breaks a screen, you restore the clean snapshot instead of starting over.",
    whyItMatters:
      "AI building tools sometimes fix one button while accidentally breaking another. Git gives you a reliable undo, and GitHub keeps an online backup of your files.",
    starterHabit:
      "Before asking AI for any big new feature, save a named snapshot first. In Lovable, bookmark the version in History; in Cursor or Claude Code, say: 'Save a Git commit of our working version first.'",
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
      "Leave the add-ons folder alone. Never edit, copy, or email it—the AI can rebuild it anytime from the project's short list of add-ons.",
  },
  {
    id: "sandbox",
    term: "Sandboxes & Private Previews",
    plainName: "Safe Practice Space",
    everydayAnalogy:
      "Like a staging area separated from the public counter. Inside a sandbox (an isolated online workspace or one dedicated AI-Projects folder), AI can build and show you a private preview without touching your everyday files or live department data. On your own computer, the preview address starts with 'localhost', which simply means 'visible on this computer only'.",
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
      "Turn a messy shared checkout spreadsheet into a calm, searchable 3-screen tracker for projectors, laptops, and event kits.",
    timeEstimate: "45–60 min with an AI coach",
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
          "Your plain-English anchor: who uses the sign-out app, the 3 screens in the first version, and what you are leaving out for now.",
        previewSnippet:
          "# Team Equipment Sign-Out (v1)\nGoal: Let staff check out shared gear in 15 seconds.\nIn scope: Available/Checked-Out list, Sign-Out form, Return button.\nOut of scope: Email reminders, user logins (v2).",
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
        label: "Clean Green dummy rows",
        owner: "You + AI",
        plainEnglish:
          "10 fictional items (Projector #1, Portable Mic Kit, Folding Canopy) so you can click and test safely without real employee info.",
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
    buildSteps: [
      {
        step: 1,
        title: "Write the 5-Line Plan (Nothing Built Yet)",
        whatHappens:
          "Paste 5 fake rows from equipment-checkout-log.csv and lock down 3 screens: Inventory List, Sign-Out Form, and Return Button.",
        promptExample:
          "Use the first-app-coach approach. Help me write Project_Brief.md for a 3-screen Team Equipment Sign-Out app using dummy data only. Wait for my approval before creating files.",
        safetyNote: "Use made-up borrower names like 'Alex M.' Never include real employee emails or IDs.",
      },
      {
        step: 2,
        title: "Build the First Screen in Your Practice Space",
        whatHappens:
          "Create one clean folder (AI-Projects/equipment-signout) or open an online workspace, let the AI set up the project, and open the private preview.",
        promptExample:
          "Build the simplest working list view with 8 dummy equipment items, then explain each top-level file in 1 plain-English sentence.",
        safetyNote: "Never let an AI assistant work across your whole Desktop or Documents folder. Give it one project folder.",
      },
      {
        step: 3,
        title: "Take Save Point #1",
        whatHappens:
          "Once the list shows cleanly on screen, take a Save Point ('v1: working equipment list') so you have a guaranteed undo point.",
        promptExample:
          "Save this working version as a named snapshot called 'Working v1: equipment list'. If you are a coding tool, make a Git commit and confirm no secret files are included. If you are Lovable, tell me how to bookmark it in History.",
        safetyNote: "Ask the AI to confirm in plain words that no passwords or keys are in the saved files.",
      },
      {
        step: 4,
        title: "Add Sign-Out & Filter (And Fix Errors Calmly)",
        whatHappens:
          "Add the 'Check Out Item' form and 'Available Only' toggle. If anything errors, copy the exact error message from the browser's error log (the Console) to AI instead of starting over.",
        promptExample:
          "Add a Check Out button and Available/Checked-Out filter. Keep edits small. After you finish, tell me the 3 clicks I should test.",
        safetyNote: "Make Save Point #2 as soon as all 3 clicks work.",
      },
      {
        step: 5,
        title: "3-Point Safety Check & Next Step",
        whatHappens:
          "Run the pre-launch check (no passwords or keys exposed, only made-up Green data is used, and your Save Point is in place). Keep it as a demo prototype to show leadership or IT, or explore publishing a personal practice link on your own (Replit, Lovable, or Vercel). Before real records or an official city rollout, talk with City IT—centralized IT will usually guide you toward Microsoft Lists, Power Apps, or an Azure DevOps-managed app.",
        promptExample:
          "Run a plain-English safety check: confirm there are no passwords, keys or real personal details anywhere in the app, and tell me whether it would build without errors before I share a practice link.",
        safetyNote: "Never assume City IT can host a personal prototype as-is—use it as a clickable blueprint to align on requirements first.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. I am building my first small web app: a Team Equipment Sign-Out tracker.",
      "",
      "Rules:",
      "1. Explain any technical term in plain English the first time you use it (for example: Git = Save Point, GitHub = Cloud Vault, localhost = Private Preview), and never ask me to type a command without saying what it does.",
      "2. Use ONLY made-up sample equipment and borrower names (Green data).",
      "3. Pause after each milestone for my sign-off before moving on.",
      "",
      "Milestone 1 (Start Here): Draft a 1-page Project_Brief.md covering our 3 screens (Equipment List, Sign-Out Form, Mark Returned), list 3 things out of scope for v1, and ask which tool I am starting in (Claude / Claude Code, ChatGPT / Codex, Gemini Canvas, or an optional browser builder like Replit or Lovable).",
    ].join("\n"),
  },
  {
    id: "lunch-and-learn",
    title: "Lunch-and-Learn Idea Board",
    subtitle:
      "Let teammates pitch 20-minute workshop topics, upvote favorites, and see upcoming sessions in one friendly board.",
    timeEstimate: "35–50 min with an AI coach",
    replaces: "Scattered Teams chat suggestions and forgotten email reply-alls.",
    practiceFileUrl: "/practice/lunch-and-learn-event-details.txt",
    practiceFileLabel: "Download practice notes (.txt)",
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
          "6 realistic, Green-data workshop topics ('Excel Copilot in 15 Min', 'Better Meeting Notes', 'Canva Flyer Basics') so the board feels inviting immediately.",
        previewSnippet:
          '[\n  { "id": "L-1", "topic": "Excel Copilot in 15 Min", "category": "Data", "votes": 14 },\n  { "id": "L-2", "topic": "Accessible Flyers Fast", "category": "Design", "votes": 9 }\n]',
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
    buildSteps: [
      {
        step: 1,
        title: "Frame the Board & Sample Ideas",
        whatHappens:
          "Draft Project_Brief.md with 6 sample workshop cards and 3 categories (Everyday AI, Data & Excel, Design & Comms).",
        promptExample:
          "Use first-app-coach rules. Draft Project_Brief.md for a Lunch-and-Learn Idea Board where staff browse topics, upvote favorites, and pitch a new 20-minute idea. Keep v1 login-free with Green dummy data.",
        safetyNote: "Use first names or team labels ('Operations Team')—no private emails.",
      },
      {
        step: 2,
        title: "Build the Board in Your Practice Space",
        whatHappens:
          "Generate the card grid and category filter buttons inside your project folder or online workspace and open the live preview.",
        promptExample:
          "Create the starter Idea Board using 6 sample ideas and category filter buttons. Explain what each file does in plain English before we add upvoting.",
        safetyNote: "Confirm the board looks clean on both desktop and phone widths.",
      },
      {
        step: 3,
        title: "Take Save Point #1",
        whatHappens:
          "Save your clean working board before adding upvoting and the 'Pitch an Idea' form.",
        promptExample:
          "Take a Save Point named 'Working v1: read-only idea board' (a Git commit, if you are a coding tool) so we can rewind safely if our next feature breaks the layout.",
        safetyNote: "One habit prevents most beginner frustration: take a Save Point before big edits.",
      },
      {
        step: 4,
        title: "Add 1-Click Upvotes & Pitch Form",
        whatHappens:
          "Add upvoting, automatic sorting by top votes, and a 3-field Pitch form. Then check that a new card is still there after you reload the page.",
        promptExample:
          "Add 1-click upvoting (sorted highest first) and a simple 3-field 'Pitch an Idea' form saved in this browser for our prototype. Tell me 3 quick tests to run.",
        safetyNote: "Say clearly on the page that entries stay on one device until the board is connected to shared storage.",
      },
      {
        step: 5,
        title: "Decide Next Step: Automate or Publish",
        whatHappens:
          "Confirm there are no passwords, keys, or personal details, ask the AI to verify the app builds cleanly, and publish a practice link to share the concept. Or decide whether a simple Microsoft Form with Power Automate is an easier fit for your agency.",
        promptExample:
          "Check that the app builds without errors and run our 3-point safety check, then give me a 3-step guide to publish this practice version to a free web link.",
        safetyNote: "If collecting real staff submissions across teams, move to an IT-approved Microsoft List or a secured database IT supports.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. I am building my first small web app: a Lunch-and-Learn Idea Board for my team.",
      "",
      "Rules:",
      "1. Explain any technical term in plain English the first time you use it (Git = Save Point, Virtual Environment = Separate Toolbox, Sandbox = Safe Practice Space), and never ask me to type a command without saying what it does.",
      "2. Keep v1 simple, warm, and Green-data only (sample workshop topics, no real personal emails or logins yet).",
      "3. Pause after each milestone so I can test and approve before moving on.",
      "",
      "Milestone 1 (Start Here): Draft a 1-page Project_Brief.md for a Lunch-and-Learn Idea Board (browse topics, filter by category, 1-click upvote, and pitch a new idea), list what we are leaving out for v1, and ask which tool I want to start in (Claude / Claude Code, ChatGPT / Codex, Gemini Canvas, or an optional browser builder like Replit or Lovable).",
    ].join("\n"),
  },
];

export const APP_DEV_VIDEO_GROUPS: AppDevVideoGroup[] = [
  {
    id: "primary-tools",
    label: "1. Start in Primary AI Tools",
    subtitle:
      "Build your first clickable app inside Gemini Canvas, Claude (Artifacts or Claude Code), or ChatGPT Codex before trying outside app builders.",
    videoIds: [
      "gemini-canvas-app",
      "claude-artifacts-app",
      "claude-code-beginners",
      "chatgpt-codex-beginners",
    ],
  },
  {
    id: "hosted-builders",
    label: "2. Explore Replit & Lovable (Personal Hosting)",
    subtitle:
      "Ready to practice hosting a live web link on your own, or working around a locked-down work laptop? Pick either Replit or Lovable and follow its setup guide.",
    videoIds: [
      "mikey-replit-2026",
      "james-nocode-lovable",
      "vlasyev-lovable",
      "irabor-github-codespaces",
    ],
  },
  {
    id: "foundations",
    label: "3. Version Control, Safety & Next Steps",
    subtitle:
      "Understand Git & GitHub, separate project toolboxes, where data lives, pre-launch security checks, fixing bugs, publishing, and when Power Automate is simpler.",
    videoIds: [
      "kobina-git-12min",
      "python-made-plain-venv",
      "riley-cursor-noncoders",
      "mikey-supabase-2026",
      "siteground-vibecoding-security",
      "bgp-fix-bugs-app-builders",
      "ojay-vercel-deploy",
      "stratvert-power-automate",
    ],
  },
];

export const APP_DEV_VIDEO_IDS = APP_DEV_VIDEO_GROUPS.flatMap(
  (g) => g.videoIds
);
