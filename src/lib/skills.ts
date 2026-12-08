import fs from "node:fs";
import path from "node:path";
import { assetUrl } from "./assetUrl";
import type { SkillAsset, SkillCategory } from "./types";

const SKILL_ORDER = [
  // Everyday Day-1 Office Checklists (most approachable first)
  "meeting-action-extractor",
  "spreadsheet-reconciler",
  "team-newsletter-builder",
  "event-flyer-brief",
  "dashboard-kpi-builder",
  "training-sop-packager",
  "budget-scenario-planner",
  "charter-raci-builder",
  "comment-theme-coder",
  "vendor-quote-evaluator",
  "ticket-anomaly-analyzer",
  "interactive-event-builder",
  "survey-story-builder",
  "onboarding-hub-builder",
  "decision-router-builder",
  "business-case-builder",
  "process-mapper",
  "pmo-tracker-builder",
  // Everyday Research, Benchmarking & Workshops
  "peer-city-benchmarker",
  "trend-briefing-builder",
  "vendor-market-scanner",
  "workshop-and-vendor-training-kit",
  // Process, Critique & Multi-Step Workflows
  "put-ai-to-work-coach",
  "workload-auditor",
  "project-scaffolder",
  "plan-before-build",
  "strategy-critic",
  "design-story-critic",
  "ai-council-validator",
  "red-team-critic",
  "evidence-reader",
  "research-brief-writer",
  "workflow-chainer",
  "consulting-engagement-lead",
  "agent-team-designer",
  "agent-work-reviewer",
  "source-connector-auditor",
  "skill-packager",
  // Governance, Budgets & Risk
  "team-ai-guidelines-sheet",
  "risk-value-opportunity-matrix",
  "governance-lanes-and-shadow-ai-plan",
  "leadership-risk-qa-kit",
  "ai-cost-seat-budget-estimator",
  "it-business-justification-request",
  "vendor-embedded-ai-scorecard",
  "pilot-to-production-gate-kit",
  "ai-tool-maintenance-registry",
  // Apps & Folder Builders (Advanced)
  "first-app-coach",
  "mini-app-spec",
  "solo-agile-product-loop",
  "project-instructions-writer",
  "agent-build-reviewer",
];

const CATEGORY_ORDER: SkillCategory[] = [
  "deliverable",
  "process",
  "governance",
  "app-dev",
];

const PROMPT_PREFACE =
  "Follow the instructions below carefully. Keep your response clear, practical, and in plain language.";

// Every footer ends in one bracketed line so lessons can say "replace the
// bracketed last line" and the personalizer can swap that line for real notes.
// `metadata.opening` in each SKILL.md picks the footer:
//   interview: the checklist starts by asking questions; pasting is optional.
//   paste:     the checklist starts by reading the user's notes, data, or draft.
const OPENING_FOOTERS = {
  interview: [
    "Ready when you are. Start with Step 1 and ask me your questions before drafting anything.",
    "Notes or draft I already have (optional):",
    "[Paste your notes, brief, or draft here, or leave this line as is]",
  ],
  paste: [
    "My project context / draft:",
    "[Paste your notes, brief, data sample, or draft here]",
  ],
} as const;

function parseFrontmatter(raw: string): {
  frontmatter: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, body: raw.trim() };
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const frontmatter: Record<string, string> = {};

  for (const line of yamlBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed === "metadata:") continue;
    const colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1) continue;
    const key = trimmed.slice(0, colonIndex).trim();
    const rawValue = trimmed.slice(colonIndex + 1).trim();
    frontmatter[key] = rawValue.replace(/^["']|["']$/g, "");
  }

  return { frontmatter, body };
}

export function loadAllSkills(): SkillAsset[] {
  const skillsDir = path.join(process.cwd(), "public", "skills");

  // Keep core skills in pedagogical order, then auto-append any newly added SKILL.md folders
  const discovered = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        fs.existsSync(path.join(skillsDir, entry.name, "SKILL.md"))
    )
    .map((entry) => entry.name)
    .sort();

  const orderedSlugs = [
    ...SKILL_ORDER.filter((slug) => discovered.includes(slug)),
    ...discovered.filter((slug) => !SKILL_ORDER.includes(slug)),
  ];

  const skills = orderedSlugs.map((slug) => {
    const filePath = path.join(skillsDir, slug, "SKILL.md");
    const rawMarkdown = fs.readFileSync(filePath, "utf8");
    const { frontmatter, body } = parseFrontmatter(rawMarkdown);
    const lineCount = rawMarkdown.split(/\r?\n/).length;

    const rawCategory = frontmatter.category;
    const category: SkillCategory =
      rawCategory === "deliverable" ||
      rawCategory === "process" ||
      rawCategory === "governance" ||
      rawCategory === "app-dev"
        ? rawCategory
        : "process";

    const opening =
      frontmatter.opening === "interview" ? "interview" : "paste";
    const copyPromptText = [
      PROMPT_PREFACE,
      "",
      body,
      "",
      "---",
      ...OPENING_FOOTERS[opening],
    ].join("\n");

    return {
      slug,
      name: frontmatter.name || slug,
      plainTitle: frontmatter.plain_title || slug,
      description: frontmatter.description || "",
      category,
      author: frontmatter.author || "getting-started-ai-portal",
      version: frontmatter.version || "1.0",
      downloadUrl: assetUrl(`/skills/${slug}/SKILL.md`),
      zipUrl: assetUrl(`/skills/${slug}/${slug}.zip`),
      copyPromptText,
      bodyMarkdown: body,
      rawMarkdown,
      lineCount,
    };
  });

  // Keep the "All" view grouped in the same order as the category filter tabs
  // (stable sort, so SKILL_ORDER still decides the order inside each group).
  return skills.sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category)
  );
}
