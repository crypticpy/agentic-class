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
  whyThisStepMatters: string;
  whatHappens: string;
  promptExample: string;
  safetyNote: string;
}

export interface ExampleAppWalkthrough {
  id: "equipment-signout" | "lunch-and-learn";
  title: string;
  subtitle: string;
  workplaceScenario: string;
  whyConversationBeatsOneShot: {
    oneShot: string;
    conversationWay: string;
  };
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
    workplaceScenario:
      "Monday morning at Cedar Hollow Parks & Recreation, two coordinators show up for the same Projector Kit because someone accidentally overwrote row 14 on the shared checkout spreadsheet last Friday. You want a simple 3-screen tracker any front-desk clerk can use in 15 seconds—or a clear clickable prototype to show City IT.",
    whyConversationBeatsOneShot: {
      oneShot:
        "Typing 'make me an equipment checkout app' into a blank chat produces bloated login screens, fake analytics charts, and broken buttons when you ask for small edits.",
      conversationWay:
        "You set the scene first (who signs gear out vs. who reviews late returns), brainstorm 2 simple layouts, approve a 3-screen plan, build one screen at a time with Save Points, and run a quick Polish pass from a front-desk user's chair—repeating the Polish loop anytime you want to level it up.",
    },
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
        title: "Set the Scene, Brainstorm & Lock the 5-Line Plan",
        whyThisStepMatters:
          "Having a 2-minute scoping conversation first stops AI from guessing your workflow or adding login screens you never asked for.",
        whatHappens:
          "Paste 5 made-up rows from equipment-checkout-log.csv, talk through who checks gear out vs. who follows up on late returns, brainstorm 2 simple screen layouts, and lock down 3 screens: Inventory List, Sign-Out Form, and Return Button.",
        promptExample:
          "Use the first-app-coach approach. Here is our situation at Cedar Hollow: front-desk staff check out shared gear and our lead checks late returns. First, brainstorm 2 simple ways to lay this out using made-up data only. Once I pick one, draft a 1-page Project_Brief.md and wait for my approval before building.",
        safetyNote: "Use made-up borrower names like 'Alex M.' Never include real employee emails or IDs.",
      },
      {
        step: 2,
        title: "Build the First Screen in Your Primary AI Tool or Practice Space",
        whyThisStepMatters:
          "Building the simplest list screen first lets you test the layout and understand what each file does before adding forms or filters.",
        whatHappens:
          "Start in Gemini Canvas, Claude (Artifacts / Claude Code), or ChatGPT (Codex)—or in one clean project folder / browser builder—let AI build the list screen, and open the live preview.",
        promptExample:
          "Build the simplest working list view with 8 made-up equipment items, then explain each top-level file in 1 plain-English sentence.",
        safetyNote: "Never let an AI assistant work across your whole Desktop or Documents folder. Give it one project folder.",
      },
      {
        step: 3,
        title: "Take Save Point #1",
        whyThisStepMatters:
          "Taking a Save Point right after something works gives you a guaranteed 10-second rewind button before asking AI for bigger edits.",
        whatHappens:
          "Once the list shows cleanly on screen, save a named snapshot ('Working v1: equipment list') so you can roll back anytime.",
        promptExample:
          "Save this working version as a named snapshot called 'Working v1: equipment list'. If you are a coding tool, make a Git commit and confirm no secret files are included. If you are Lovable or Replit, tell me how to bookmark or checkpoint it.",
        safetyNote: "Ask the AI to confirm in plain words that no passwords or keys are in the saved files.",
      },
      {
        step: 4,
        title: "Add Sign-Out & Filter (And Fix Errors Calmly)",
        whyThisStepMatters:
          "Adding one small feature at a time makes it obvious what changed—and if an error pops up, giving AI the exact error message fixes it in one turn instead of breaking other screens.",
        whatHappens:
          "Add the 'Check Out Item' form and 'Available Only' toggle. If anything errors, copy the exact error message from the browser's error log (the Console) to AI instead of starting over.",
        promptExample:
          "Add a Check Out button and Available/Checked-Out filter. Keep edits small. After you finish, tell me the 3 clicks I should test.",
        safetyNote: "Make Save Point #2 as soon as all 3 clicks work.",
      },
      {
        step: 5,
        title: "Polish, Safety Check & Next Step (Repeat to Level Up)",
        whyThisStepMatters:
          "A quick Polish pass from a skeptical user's perspective helps you see around corners—catching confusing button labels, missing return dates, or data leaks before anyone else sees it. You can repeat this Polish step anytime to keep leveling up a finished draft.",
        whatHappens:
          "Run a plain-English Polish & Safety review (no passwords or keys exposed, made-up Green data only, clear buttons for busy front-desk staff). Use it as a clickable blueprint for leadership or City IT, or explore a personal practice link on your own.",
        promptExample:
          "Review our app as a busy front-desk clerk and a security-minded IT reviewer: point out 3 rough edges or blind spots, confirm zero passwords or real personal details appear anywhere, and propose the smallest Polish improvements before I share a practice preview.",
        safetyNote: "Never assume City IT can host a personal prototype as-is—use it as a clickable blueprint to align on requirements first.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. Let's have a short planning conversation before building anything.",
      "",
      "The Scene: At Cedar Hollow Parks & Recreation, our shared equipment checkout sheet keeps getting overwritten. I want a calm 3-screen Team Equipment Sign-Out tracker so front-desk staff can sign gear out in 15 seconds.",
      "",
      "Rules:",
      "1. Explain any technical term in plain English the first time you use it (for example: Git = Save Point, GitHub = Cloud Vault, localhost = Private Preview), and never ask me to type a command without saying what it does.",
      "2. Use ONLY made-up sample equipment and borrower names (Green data).",
      "3. Follow our rhythm: Set the scene -> Brainstorm -> Plan -> Build -> Polish, pausing for my approval at each milestone.",
      "",
      "Step 1 (Start Here): Ask me 2 quick clarifying questions if needed, brainstorm 2 simple layout options for our 3 screens (Equipment List, Sign-Out Form, Mark Returned), list 3 things to leave out of version 1, and ask which tool I am starting in (Gemini Canvas, Claude / Claude Code, ChatGPT / Codex, or an optional browser builder like Replit or Lovable).",
    ].join("\n"),
  },
  {
    id: "lunch-and-learn",
    title: "Lunch-and-Learn Idea Board",
    subtitle:
      "Let teammates pitch 20-minute workshop topics, upvote favorites, and see upcoming sessions in one friendly board.",
    workplaceScenario:
      "At Cedar Hollow, staff share great 20-minute workshop ideas in hallway chats and Teams threads, then those suggestions get buried by Friday. You want one friendly board where coworkers can browse topics, upvote favorites, and pitch a new idea in 20 seconds.",
    whyConversationBeatsOneShot: {
      oneShot:
        "Typing 'make an idea board app' in a blank chat usually produces a generic corporate forum packed with account profiles, comment moderation, and admin settings nobody asked for.",
      conversationWay:
        "You talk through the warm, low-friction vibe you want first, brainstorm categories together, approve a simple 3-card plan, build with Save Points, and run a Polish pass to make sure busy staff understand every button at a glance.",
    },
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
        title: "Set the Scene, Brainstorm & Frame the Board",
        whyThisStepMatters:
          "Sharing the warm team tone and 3 categories up front keeps the board inviting and stops AI from building an intimidating corporate portal.",
        whatHappens:
          "Brainstorm 3 clear categories (Everyday AI, Data & Excel, Design & Comms) and draft Project_Brief.md with 6 realistic sample workshop cards.",
        promptExample:
          "Use first-app-coach rules. Here is our scene at Cedar Hollow: we want staff to pitch and upvote 20-minute Lunch-and-Learn topics without needing a login. First brainstorm 2 friendly layout options, then draft Project_Brief.md using made-up sample data only.",
        safetyNote: "Use first names or team labels ('Operations Team')—no private emails.",
      },
      {
        step: 2,
        title: "Build the Board in Your Primary AI Tool or Practice Space",
        whyThisStepMatters:
          "Getting the card grid and category filters right first gives you a clean visual foundation before adding interactive voting or forms.",
        whatHappens:
          "Generate the card grid and category filter buttons inside Gemini Canvas, Claude, ChatGPT, or your practice workspace and open the live preview.",
        promptExample:
          "Create the starter Idea Board using 6 sample ideas and category filter buttons. Explain what each file does in plain English before we add upvoting.",
        safetyNote: "Confirm the board looks clean on both desktop and phone widths.",
      },
      {
        step: 3,
        title: "Take Save Point #1",
        whyThisStepMatters:
          "One 10-second snapshot before adding interactive features means you never lose a clean layout if the next edit goes sideways.",
        whatHappens:
          "Save your clean working board before adding upvoting and the 'Pitch an Idea' form.",
        promptExample:
          "Take a Save Point named 'Working v1: read-only idea board' (a Git commit if you are a coding tool, or bookmark/checkpoint in a browser builder) so we can rewind safely if our next feature breaks the layout.",
        safetyNote: "One habit prevents most beginner frustration: take a Save Point before big edits.",
      },
      {
        step: 4,
        title: "Add 1-Click Upvotes & Pitch Form",
        whyThisStepMatters:
          "Adding upvoting and the 3-field Pitch form together—then testing a page reload—verifies that staff interactions actually feel effortless.",
        whatHappens:
          "Add upvoting, automatic sorting by top votes, and a 3-field Pitch form. Then check that a new card is still there after you reload the page.",
        promptExample:
          "Add 1-click upvoting (sorted highest first) and a simple 3-field 'Pitch an Idea' form saved in this browser for our prototype. Tell me 3 quick tests to run.",
        safetyNote: "Say clearly on the page that entries stay on one device until the board is connected to shared storage.",
      },
      {
        step: 5,
        title: "Polish, Safety Check & Decide Next Step",
        whyThisStepMatters:
          "Stepping back for a Polish pass lets you see the board through a coworker's eyes—catching cluttered text, unclear buttons, or whether a simple Microsoft Form + Power Automate flow would be even easier for City IT to support.",
        whatHappens:
          "Run a quick Polish & Safety review (no passwords, keys, or personal details; clear 5-second readability), then decide whether to demo this prototype or move the real version into Microsoft Lists or Forms + Power Automate.",
        promptExample:
          "Review our Idea Board as a busy coworker visiting for the first time: suggest 3 small Polish fixes to make it clearer, run our 3-point safety check, and compare keeping this as a web prototype vs. moving it to a Microsoft List.",
        safetyNote: "If collecting real staff submissions across teams, move to an IT-approved Microsoft List or a secured database IT supports.",
      },
    ],
    starterPrompt: [
      "Act as my First App Coach. I am not a developer. Let's start with a quick planning conversation before building.",
      "",
      "The Scene: At Cedar Hollow Parks & Recreation, great workshop ideas get lost in Teams chat. I want a friendly Lunch-and-Learn Idea Board where staff browse topics, upvote favorites, and pitch a new 20-minute idea.",
      "",
      "Rules:",
      "1. Explain any technical term in plain English the first time you use it (Git = Save Point, Virtual Environment = Separate Toolbox, Sandbox = Safe Practice Space), and never ask me to type a command without saying what it does.",
      "2. Keep version 1 simple, warm, and Green-data only (sample workshop topics, no real personal emails or logins yet).",
      "3. Follow our rhythm: Set the scene -> Brainstorm -> Plan -> Build -> Polish, pausing for my approval at each milestone.",
      "",
      "Step 1 (Start Here): Brainstorm 2 simple layouts for our board, draft a 1-page Project_Brief.md (browse topics, filter by category, 1-click upvote, and pitch a new idea), list what we are leaving out for v1, and ask which tool I want to start in (Gemini Canvas, Claude / Claude Code, ChatGPT / Codex, or an optional browser builder like Replit or Lovable).",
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
