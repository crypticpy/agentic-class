export type ConnectorSupport =
  | "Built-in"
  | "Official Connector"
  | "Via MCP / Admin"
  | "Limited / Manual";

export interface ConnectorRow {
  app: string;
  category: "Files & Docs" | "Email & Chat" | "Tasks & Code" | "Design & Custom";
  copilot: ConnectorSupport;
  claude: ConnectorSupport;
  chatgpt: ConnectorSupport;
  gemini: ConnectorSupport;
  plainNote: string;
}

export interface VendorConnectorDoc {
  platform: string;
  label: string;
  url: string;
}

export interface ExternalSkillRepo {
  id: string;
  name: string;
  maintainer: string;
  badge: string;
  summary: string;
  bestFor: string;
  url: string;
}

export const CONNECTOR_MATRIX_VERIFIED = "2026-11-30";

export const CONNECTOR_MATRIX_ROWS: ConnectorRow[] = [
  {
    app: "SharePoint & OneDrive",
    category: "Files & Docs",
    copilot: "Built-in",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Via MCP / Admin",
    plainNote:
      "Native inside licensed Microsoft 365 Copilot. For one-off work, downloading a clean PDF/CSV snapshot still works on every tier.",
  },
  {
    app: "Google Drive (Docs, Sheets, Slides)",
    category: "Files & Docs",
    copilot: "Official Connector",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Built-in",
    plainNote:
      "Native in Gemini Workspace. Supported as an authenticated connector across paid Claude, ChatGPT, and M365 Copilot plans.",
  },
  {
    app: "Outlook & Microsoft Teams",
    category: "Email & Chat",
    copilot: "Built-in",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Limited / Manual",
    plainNote:
      "Start with read-only or Checkpoint mode before letting any assistant send emails or post messages on your behalf.",
  },
  {
    app: "Gmail & Google Calendar",
    category: "Email & Chat",
    copilot: "Via MCP / Admin",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Built-in",
    plainNote:
      "Available directly in Gemini Workspace and via OAuth connectors in paid Claude and ChatGPT workspaces.",
  },
  {
    app: "Slack & Notion",
    category: "Email & Chat",
    copilot: "Official Connector",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Via MCP / Admin",
    plainNote:
      "Great for summarizing team channels or wikis when org-approved. Scope access to specific channels or pages.",
  },
  {
    app: "GitHub, Jira & Asana",
    category: "Tasks & Code",
    copilot: "Official Connector",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Via MCP / Admin",
    plainNote:
      "Widely supported across paid plans for tracking tickets, project status, and app repositories.",
  },
  {
    app: "Canva & Adobe Express",
    category: "Design & Custom",
    copilot: "Official Connector",
    claude: "Official Connector",
    chatgpt: "Official Connector",
    gemini: "Limited / Manual",
    plainNote:
      "Copilot supports the Adobe Express Agent directly; Canva connects across ChatGPT and Claude, or you can paste any Flyer Brief by hand.",
  },
  {
    app: "Custom Internal Databases (MCP)",
    category: "Design & Custom",
    copilot: "Via MCP / Admin",
    claude: "Via MCP / Admin",
    chatgpt: "Via MCP / Admin",
    gemini: "Via MCP / Admin",
    plainNote:
      "All four platforms now support Model Context Protocol (MCP) for IT-managed connections to internal systems.",
  },
];

export const VENDOR_CONNECTOR_DOCS: VendorConnectorDoc[] = [
  {
    platform: "Microsoft 365 Copilot",
    label: "Copilot Connectors Overview",
    url: "https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-copilot-connector",
  },
  {
    platform: "Claude",
    label: "Claude Connectors & Remote MCP",
    url: "https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp",
  },
  {
    platform: "ChatGPT",
    label: "Connectors & Apps in ChatGPT",
    url: "https://help.openai.com/en/articles/11487775-connectors-in-chatgpt",
  },
  {
    platform: "Google Gemini",
    label: "Gemini Apps & Workspace Extensions",
    url: "https://support.google.com/gemini/answer/13695044",
  },
];

export const EXTERNAL_SKILL_REPOS: ExternalSkillRepo[] = [
  {
    id: "agentskills-spec-repo",
    name: "agentskills/agentskills",
    maintainer: "Agent Skills Open Standard",
    badge: "Open Standard",
    summary:
      "The official open specification, format rules, and examples powering portable SKILL.md files across Claude, Copilot, Codex, and Antigravity.",
    bestFor: "Checking the exact rules before writing or sharing team skills.",
    url: "https://github.com/agentskills/agentskills",
  },
  {
    id: "anthropics-skills",
    name: "anthropics/skills",
    maintainer: "Anthropic (Official)",
    badge: "Official Reference",
    summary:
      "Anthropic's public collection of reference skills, including document workflows for Word (docx), PDF, PowerPoint (pptx), and Excel (xlsx).",
    bestFor: "Seeing well-structured real-world SKILL.md examples for office documents.",
    url: "https://github.com/anthropics/skills",
  },
  {
    id: "github-awesome-copilot",
    name: "github/awesome-copilot",
    maintainer: "GitHub Community",
    badge: "Community Hub",
    summary:
      "Curated community library of agent skills, reusable instructions, and prompts for GitHub Copilot and everyday workflows.",
    bestFor: "Browsing community-contributed checklists and prompt patterns.",
    url: "https://github.com/github/awesome-copilot",
  },
  {
    id: "openai-skills",
    name: "openai/skills",
    maintainer: "OpenAI (Archive / Reference)",
    badge: "Reference Catalog",
    summary:
      "OpenAI's public skill catalog for Codex and agent workflows (useful as a structural reference alongside newer plugin bundles).",
    bestFor: "Comparing how different platforms organize reusable instruction files.",
    url: "https://github.com/openai/skills",
  },
];
