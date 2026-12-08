export interface ExplainerSource {
  label: string;
  url: string;
}

export interface CompareRow {
  question: string;
  left: string;
  right: string;
}

export const EXPLAINERS_CHECKED = "2026-11-29";

/* ── Notebooks vs. Projects ─────────────────────────────────────────────── */

export const NOTEBOOK_VS_PROJECT = {
  title: "Notebook or Project: which one do I want?",
  intro:
    "Both keep your files in one place. The difference is what the AI draws on when it answers.",
  leftLabel: "Notebook",
  leftTag: "Answers from your sources",
  rightLabel: "Project",
  rightTag: "Remembers your project",
  rows: [
    {
      question: "What it is",
      left: "A research space. You add documents, and it answers from them and points to where each answer came from.",
      right:
        "A lasting work area that keeps your chats, files and standing instructions together.",
    },
    {
      question: "What the AI draws on",
      left: "Your sources first. That makes it easy to check a claim against the page it came from.",
      right:
        "Your files as background, plus its general knowledge, and web search where that is switched on.",
    },
    {
      question: "Best for",
      left: "\"What does our policy actually say?\" Checking facts, and building training material from one approved document.",
      right:
        "Ongoing work: planning, drafting and revising over many sittings without re-explaining the project.",
    },
    {
      question: "Watch out for",
      left: "It only knows what you added. A missing or out-of-date file means a missing or out-of-date answer.",
      right:
        "It can blend in things that are not in your files. Ask it to quote the file when accuracy matters.",
    },
  ] as CompareRow[],
  ruleOfThumb:
    "Need to be sure where a fact came from? Use a notebook. Need the AI to remember your project and help you make things? Use a project. Many real projects use both: check the facts in a notebook, then save a short Key Facts note into your Project Folder.",
  platforms: [
    {
      name: "Google Gemini",
      note: "Gemini Notebook (formerly NotebookLM) is the research tool. The same notebook also opens inside the Gemini app, but Google says chats there can include web searches, so use the Notebook site when you want answers tied to your sources.",
    },
    {
      name: "Microsoft Copilot",
      note: "Workspaces (formerly Notebooks) are shared team spaces for files and ongoing work; Projects are private to you. Microsoft does not promise source-only answers, so open the citations.",
    },
    {
      name: "ChatGPT and Claude",
      note: "There is no separate notebook. Use a Project and add the instruction: 'Answer only from these files and quote the section.'",
    },
  ],
  habit:
    "Whichever you use, open two or three citations yourself before you rely on an answer.",
  sources: [
    {
      label: "Google: NotebookLM is now Gemini Notebook",
      url: "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/",
    },
    {
      label: "Google: notebooks in Gemini Apps",
      url: "https://support.google.com/gemini/answer/16972047",
    },
    {
      label: "Microsoft: Copilot Notebooks is now Copilot Workspaces",
      url: "https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces",
    },
    {
      label: "OpenAI: Projects in ChatGPT",
      url: "https://help.openai.com/en/articles/10169521-projects-in-chatgpt",
    },
    {
      label: "Anthropic: What are Projects?",
      url: "https://support.claude.com/en/articles/9517075-what-are-projects",
    },
  ] as ExplainerSource[],
};

/* ── Chat project vs. coding project ────────────────────────────────────── */

export const CHAT_VS_CODING_PROJECT = {
  title: "A chat project vs. a coding project: what's the difference?",
  intro:
    "You already know chat Projects from Part 1 and Work Recipes. Tools like Claude Code, Codex, Cursor and Antigravity also talk about \"projects\", but they mean something a little different. (Lovable works the same way behind the scenes.)",
  leftLabel: "Chat project",
  leftTag: "The AI answers, you carry the result",
  rightLabel: "Coding project",
  rightTag: "The AI works inside a real folder",
  rows: [
    {
      question: "Where it lives",
      left: "On the AI tool's website, as a space holding the files you uploaded.",
      right:
        "In a real folder of files, on your computer or in a cloud workspace, usually backed up to GitHub.",
    },
    {
      question: "What the AI does",
      left: "Reads your files and replies. Nothing changes until you copy the answer somewhere.",
      right:
        "Reads the whole folder, edits the files, runs the app to test it, and keeps going until the task is done.",
    },
    {
      question: "Where your instructions live",
      left: "In the project's instructions box.",
      right:
        "In a plain text file inside the folder that the AI reads at the start of every session (Claude Code calls it CLAUDE.md). Same idea as a Saved Checklist.",
    },
    {
      question: "How you undo a mistake",
      left: "Ignore the answer, or start a new chat.",
      right:
        "Roll back to a Save Point. Because the AI changes real files, Save Points and made-up data matter much more here.",
    },
    {
      question: "Good for",
      left: "Plans, drafts, summaries and one-off checks.",
      right:
        "A small tool that has to keep working: several screens, saved records, a link you can share.",
    },
  ] as CompareRow[],
  blurTitle: "The line between the two is blurring",
  blurIntro:
    "Through 2026, the main AI tools have been folding these two worlds together. The assistant that drafts your memo and the one that builds your tracker are becoming the same assistant, working in the same app.",
  blurPoints: [
    {
      text: "Anthropic notes that Claude Cowork uses the same step-by-step work engine as Claude Code, built into the desktop app with no command window to open.",
      source: {
        label: "Anthropic: Cowork overview",
        url: "https://claude.com/docs/cowork/overview",
      },
    },
    {
      text: "In July 2026 OpenAI merged its Codex coding app into the ChatGPT desktop app, placing Chat, Work, and Codex modes side by side.",
      source: {
        label: "OpenAI: ChatGPT for your most ambitious work",
        url: "https://openai.com/index/chatgpt-for-your-most-ambitious-work/",
      },
    },
    {
      text: "Microsoft's Copilot Cowork includes a built-in App skill that creates lightweight apps from a plain description without coding, and accepts custom SKILL.md files in the same format as our Reusable Checklists.",
      source: {
        label: "Microsoft: Use Copilot Cowork",
        url: "https://learn.microsoft.com/en-us/copilot/cowork/use-cowork",
      },
    },
    {
      text: "Google gave Gemini Notebook a secure cloud computer so it can write and run code to analyze your sources, and describes Antigravity as a project-building workspace meant for everyday professionals, not only software developers.",
      source: {
        label: "Google: NotebookLM is now Gemini Notebook",
        url: "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/",
      },
      extraSource: {
        label: "Google Antigravity",
        url: "https://antigravity.google/",
      },
    },
    {
      text: "Industry reporting points to a shared shift across major AI tools toward assistants that can carry out multi-step projects rather than only answer single questions.",
      source: {
        label: "Every: The Urge to Merge (ChatGPT and Codex)",
        url: "https://every.to/context-window/the-urge-to-merge-chatgpt-and-codex",
      },
    },
  ],
  meaningTitle: "What this means for you",
  meaning: [
    "You do not need to become a programmer. Writing code is becoming something the assistant handles in the background while helping with your project.",
    "The habits you practiced earlier in the course and in Work Recipes carry right over: a clear Project Folder, a plan you approve before anything is built, Saved Checklists, review checkpoints, and safe Green data.",
    "The safety habits in the upcoming screens (starting with Save Points and folders on Screen 4 (Git & Save Gear) in Build a Starter App) matter even more here, because the assistant is editing real files instead of only replying in chat.",
  ],
  caveat:
    "A fair caution: this is still settling. Separate developer tools remain, not everyone welcomed the merged apps, and names and menus will keep changing. The habits above will outlast them.",
  sources: [
    {
      label: "Anthropic: Claude Code overview",
      url: "https://code.claude.com/docs/en/overview",
    },
  ] as ExplainerSource[],
};
