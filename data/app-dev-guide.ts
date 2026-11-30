export interface ArtifactComparisonRow {
  dimension: string;
  artifact: string;
  realApp: string;
}

export interface EnvironmentOption {
  id: "cloud" | "local";
  label: string;
  plainTag: string;
  tools: string;
  bestWhen: string;
  pros: string[];
  tradeoffs: string[];
  workLaptopNote: string;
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
    realApp: "A multi-file Project Folder in a cloud workspace or on your laptop.",
  },
  {
    dimension: "What happens when you refresh or share",
    artifact: "Great for clicking through a preview, but entered data resets and you can't easily customize URLs or permissions.",
    realApp: "Has a real shareable HTTPS link (e.g., Vercel) and saves records in browser storage, Microsoft Lists/Sheets, or a database.",
  },
  {
    dimension: "How you recover from a bad AI edit",
    artifact: "Scroll up in chat and hope the previous version still works.",
    realApp: "Git Save Points ('commits') let you rewind to a clean working version in seconds.",
  },
  {
    dimension: "When it's the right tool",
    artifact: "Testing an idea, mocking up a layout, or running a 5-minute solo calculator.",
    realApp: "A repeatable team tool (like equipment sign-outs or an idea board) that people bookmark and revisit every week.",
  },
];

export const ENVIRONMENT_OPTIONS: EnvironmentOption[] = [
  {
    id: "cloud",
    label: "Cloud Sessions & Browser Sandboxes",
    plainTag: "Zero Installs · Best for Weekend #1 & Work Laptops",
    tools: "Lovable, Replit Agent, GitHub Codespaces, Claude Code on the web",
    bestWhen:
      "You're on a locked-down work computer, don't want to install developer tools, or want an instant preview link in 5 minutes.",
    pros: [
      "Zero local setup. Node, Python, Git, and live previews are already wired in your browser.",
      "Runs inside an isolated cloud container, so a broken experiment can never affect your laptop.",
      "Easy to share a live preview link with a teammate right away.",
    ],
    tradeoffs: [
      "Requires an internet connection and follows the platform's usage or free-tier limits.",
      "Before publishing real work data, verify your org allows external cloud builders (use Green dummy data to practice).",
    ],
    workLaptopNote:
      "If your IT department blocks software installs, a browser-based cloud sandbox (like GitHub Codespaces or Lovable with dummy data) is the cleanest way to learn.",
  },
  {
    id: "local",
    label: "Local Machine Workspaces",
    plainTag: "Full Ownership · Best Once You're Comfortable",
    tools: "Cursor, Claude Code CLI, Google Antigravity, VS Code + Copilot",
    bestWhen:
      "You want full ownership of your files in your own folder, zero platform ceilings, and direct GitHub + Vercel deploys.",
    pros: [
      "Files sit in one folder on your computer (for example, Projects/my-first-app), so you own the code directly.",
      "Works with any AI assistant, custom SKILL.md files, and direct GitHub or Vercel deploys.",
      "You can build and test privately on localhost before publishing anything online.",
    ],
    tradeoffs: [
      "Requires a one-time install of Node.js (or Python) and Git on your computer.",
      "Open only one dedicated AI-Projects/ folder. Never give an agent access to your entire Desktop or Documents.",
    ],
    workLaptopNote:
      "Great on a personal Mac/PC at home or an IT-approved developer workstation at the office.",
  },
];

export const SAFETY_GEAR_ITEMS: SafetyGearItem[] = [
  {
    id: "git-github",
    term: "Git & GitHub",
    plainName: "Save Game & Time Machine",
    everydayAnalogy:
      "Like Track Changes + video game save points. Every time your app works, you save a named checkpoint ('Working v1'). If AI edit #4 breaks the screen, you rewind cleanly instead of starting over.",
    whyItMatters:
      "AI coding tools sometimes fix one button while accidentally breaking another. Git gives you a quick undo, and GitHub keeps a safe cloud backup of your work.",
    starterHabit:
      "Before asking AI for any big new feature, save a named snapshot first. In Lovable, bookmark the version in History; in Cursor or Claude Code, say: 'Save a Git commit of our working version first.'",
  },
  {
    id: "virtual-env",
    term: "Virtual Environments (.venv / node_modules)",
    plainName: "Separate Project Toolboxes",
    everydayAnalogy:
      "Imagine keeping one giant shared toolbox for baking, bike repair, and woodworking. Updating one tool can break another hobby. A virtual environment gives each app its own private box of add-on packages.",
    whyItMatters:
      "Modern apps rely on small helper libraries. Keeping each project's dependencies inside its own folder (.venv for Python, node_modules for JavaScript/Next.js) stops Project B from breaking Project A.",
    starterHabit:
      "Never manually copy or email node_modules or .venv folders. Your package.json or requirements.txt list rebuilds them automatically.",
  },
  {
    id: "sandbox",
    term: "Sandboxes & Localhost Previews",
    plainName: "Padded Practice Room",
    everydayAnalogy:
      "A kitchen test-counter separated from the dining room. Inside a sandbox (a cloud container or one isolated AI-Projects/ folder), AI can run commands and render a private preview (localhost:3000) without touching your personal files or live work data.",
    whyItMatters:
      "Gives you confidence to experiment freely, click every button, and inspect errors in private before anyone else sees a live URL.",
    starterHabit:
      "Always build and test with Green dummy data inside a dedicated project folder first.",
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
    practiceFileLabel: "Download practice CSV (40 fake rows)",
    workedExampleUrl: "/examples/mini-app-spec.md",
    storageRecommendation:
      "Practice with browser localStorage or seed JSON first; for a real team rollout, ask IT: usually Microsoft Lists or SharePoint, or a secured database they support.",
    files: [
      {
        path: "Project_Brief.md",
        label: "1-page goals & boundaries",
        owner: "You + AI",
        plainEnglish:
          "Your plain-English anchor: who uses the sign-out app, the 3 screens in v1, and what's deliberately out of scope.",
        previewSnippet:
          "# Team Equipment Sign-Out (v1)\nGoal: Let staff check out shared gear in 15 seconds.\nIn scope: Available/Checked-Out list, Sign-Out form, Return button.\nOut of scope: Email reminders, user logins (v2).",
      },
      {
        path: "package.json",
        label: "Toolbox shopping list",
        owner: "AI (You Approve)",
        plainEnglish:
          "Lists the exact helper libraries this app needs and commands like 'npm run dev' (start preview) and 'npm run build' (check for errors).",
        previewSnippet:
          '{\n  "name": "equipment-signout",\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build"\n  }\n}',
      },
      {
        path: "node_modules/",
        label: "Isolated project toolbox",
        owner: "Auto-Generated (Don't Edit)",
        plainEnglish:
          "This project's private virtual environment of downloaded packages. Ignored by Git so your repo stays tiny.",
        previewSnippet:
          "(Auto-created by `npm install` — never edit by hand or upload to GitHub.)",
      },
      {
        path: ".gitignore & .env.local",
        label: "Safety & secret locker",
        owner: "You + AI",
        plainEnglish:
          ".gitignore keeps huge package folders and secret .env files out of GitHub so API keys never leak publicly.",
        previewSnippet:
          "# .gitignore\nnode_modules/\n.next/\n.env.local  # Secrets stay on your machine or Vercel dashboard",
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
          "Renders the search bar, Available/Checked-Out filter pills, Sign-Out form, and 1-click 'Mark Returned' button.",
        previewSnippet:
          "// Displays filterable equipment cards + Sign-Out drawer\n// Saves practice checkouts cleanly in browser storage",
      },
    ],
    buildSteps: [
      {
        step: 1,
        title: "Write the 5-Line Spec (No Code Yet)",
        whatHappens:
          "Paste 5 fake rows from equipment-checkout-log.csv and lock down 3 screens: Inventory List, Sign-Out Form, and Return Button.",
        promptExample:
          "Use the first-app-coach approach. Help me write Project_Brief.md for a 3-screen Team Equipment Sign-Out app using dummy data only. Wait for my approval before creating files.",
        safetyNote: "Use fake borrower names like 'Alex M.'—zero real employee emails or IDs.",
      },
      {
        step: 2,
        title: "Scaffold Inside Your Sandbox Folder",
        whatHappens:
          "Create one clean folder (AI-Projects/equipment-signout) or open a Cloud Sandbox, install its isolated toolbox, and preview at localhost:3000.",
        promptExample:
          "Scaffold the minimal working list view with 8 dummy equipment items, then explain each top-level file in 1 plain-English sentence.",
        safetyNote: "Never run an AI agent inside your root Desktop or Documents folder.",
      },
      {
        step: 3,
        title: "Take Git Save Point #1",
        whatHappens:
          "Once the list renders cleanly on screen, save a Git commit ('v1: working equipment list') so you have a guaranteed undo point.",
        promptExample:
          "Save this working version as a named snapshot called 'Working v1: equipment list'. If you are a coding tool, make a Git commit and confirm no secret files are included. If you are Lovable, tell me how to bookmark it in History.",
        safetyNote: "Ask the AI to confirm in plain words that no passwords or keys are in the saved files.",
      },
      {
        step: 4,
        title: "Add Sign-Out & Filter (And Debug Safely)",
        whatHappens:
          "Add the 'Check Out Item' form and 'Available Only' toggle. If anything errors, copy the exact error message from the browser's error log (the Console) to AI instead of starting over.",
        promptExample:
          "Add a Check Out button and Available/Checked-Out filter. Keep edits small. After you finish, tell me the 3 clicks I should test.",
        safetyNote: "Make Save Point #2 as soon as all 3 clicks work.",
      },
      {
        step: 5,
        title: "3-Point Security Check & Live URL",
        whatHappens:
          "Run the pre-launch check (your builder's security check for zero leaked keys, confirm dummy/Green data, confirm GitHub backup). For practice, publish to a free Vercel link; anyone with the link can open it. Before real records or a real team rollout, ask IT which approved storage and hosting to use.",
        promptExample:
          "Run a plain-English safety check: confirm there are no passwords, keys or real personal details anywhere in the app, and tell me whether it would build without errors before I publish it.",
        safetyNote: "Only connect a shared database after IT agrees, and after sign-ins and access rules (who may see which records) are switched on.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am a non-engineer building my first small multi-file web app: a Team Equipment Sign-Out tracker.",
      "",
      "Rules:",
      "1. Explain developer terms in plain English (Git = Save Point, node_modules = Isolated Toolbox, localhost = Private Preview).",
      "2. Use ONLY fake/dummy equipment and borrower names (Green data).",
      "3. Pause after each milestone for my sign-off before moving on.",
      "",
      "Milestone 1 (Start Here): Draft a 1-page Project_Brief.md covering our 3 screens (Equipment List, Sign-Out Form, Mark Returned), list 3 things out of scope for v1, and ask me whether I am building in a Cloud Sandbox or Local Folder.",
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
      "Great as a browser-storage demo or static board; upgrade later to Microsoft Lists, Forms + Power Automate, or a simple authenticated Supabase table.",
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
          "Tracks the exact UI framework and icons so any cloud workspace or laptop reproduces the same build cleanly.",
        previewSnippet:
          '{\n  "name": "lunch-learn-board",\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build"\n  }\n}',
      },
      {
        path: ".venv/ or node_modules/",
        label: "Isolated project toolbox",
        owner: "Auto-Generated (Don't Edit)",
        plainEnglish:
          "Keeps this app's packages completely separate from every other project on your machine.",
        previewSnippet:
          "(Rebuilt anytime with `npm install` or `python -m venv .venv`.)",
      },
      {
        path: ".gitignore",
        label: "Repo boundary rules",
        owner: "AI (You Approve)",
        plainEnglish:
          "Prevents temporary build caches, huge package folders, and private `.env` files from ever being uploaded to GitHub.",
        previewSnippet: "node_modules/\n.venv/\n.next/\n.env*",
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
          "Renders category filter pills, 1-click upvote buttons, sorting by Most Voted, and a clean 'Pitch an Idea' drawer.",
        previewSnippet:
          "// Renders topic cards sorted by votes + Pitch an Idea modal\n// Zero sensitive PII collected in v1",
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
        title: "Build the Board in Your Sandbox",
        whatHappens:
          "Generate the card grid and category filter pills inside your isolated folder or cloud workspace and open the live preview.",
        promptExample:
          "Create the starter Idea Board using 6 sample ideas and category filter pills. Explain what each file does in plain English before we add upvoting.",
        safetyNote: "Confirm the board looks clean on both desktop and phone widths.",
      },
      {
        step: 3,
        title: "Save Git Checkpoint #1",
        whatHappens:
          "Commit your clean working board before adding interactive upvoting and the 'Pitch an Idea' form.",
        promptExample:
          "Save a Git commit named 'Working v1: read-only idea board' so we can rewind safely if our next feature breaks layout.",
        safetyNote: "One habit prevents 90% of beginner vibe-coding frustration: commit before big edits.",
      },
      {
        step: 4,
        title: "Add 1-Click Upvotes & Pitch Form",
        whatHappens:
          "Wire up upvoting, auto-sorting by top votes, and a 3-field Pitch form—then verify adding a new card and refreshing.",
        promptExample:
          "Add 1-click upvoting (sorted highest first) and a simple 3-field 'Pitch an Idea' form saved in browser storage for our prototype. Tell me 3 quick tests to run.",
        safetyNote: "Note clearly in the UI that browser storage stays on one device until connected to a shared backend.",
      },
      {
        step: 5,
        title: "Decide Next Step: Automate or Deploy",
        whatHappens:
          "Verify zero secrets/PII, run `npm run build`, deploy to Vercel to share the concept—or decide if a simple Microsoft Form + Power Automate flow is even easier for your org.",
        promptExample:
          "Run `npm run build` and our 3-point security check, then give me a 3-step guide to publish this prototype to Vercel from GitHub.",
        safetyNote: "If collecting real staff submissions across teams, move to an IT-approved Microsoft List or secured Supabase table.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am a non-engineer building my first small web app: a Lunch-and-Learn Idea Board for my team.",
      "",
      "Rules:",
      "1. Explain developer terms in plain English (Git = Save Point, Virtual Environment = Separate Toolbox, Sandbox = Practice Room).",
      "2. Keep v1 simple, warm, and Green-data only (sample workshop topics, no real personal emails or logins yet).",
      "3. Pause after each milestone so I can test and approve before moving on.",
      "",
      "Milestone 1 (Start Here): Draft a 1-page Project_Brief.md for a Lunch-and-Learn Idea Board (browse topics, filter by category, 1-click upvote, and pitch a new idea), list what we are leaving out for v1, and ask whether I want to start in a Cloud Sandbox or a Local Folder.",
    ].join("\n"),
  },
];

export const APP_DEV_VIDEO_IDS = [
  "riley-cursor-noncoders",
  "replit-agent-2026",
  "irabor-github-codespaces",
  "kobina-git-12min",
  "python-made-plain-venv",
  "mikey-supabase-2026",
  "siteground-vibecoding-security",
  "bgp-fix-bugs-app-builders",
  "ojay-vercel-deploy",
  "stratvert-power-automate",
];
