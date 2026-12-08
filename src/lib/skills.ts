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
  "put-ai-to-work-coach",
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

function isInterviewFirstSkill(body: string): boolean {
  const step1Match = body.match(
    /(?:^|\n)(#{2,3}\s*(?:Step|Stage)\s*1[^\n]*\n[\s\S]*?)(?=\n#{2,3}\s|$)/i
  );
  if (!step1Match) return false;
  const block = step1Match[1];
  const inspectsPastedDataFirst =
    /\b(audit|inspect|read|review)\s+(?:both\s+|the\s+|their\s+|my\s+|every\s+)?(?:pasted|uploaded|attached|raw|provided|draft|csv|spreadsheet|table|file|source)/i.test(
      block
    );
  if (inspectsPastedDataFirst) return false;
  return (
    (/\bask\b/i.test(block) &&
      /\b(first|questions?)\b/i.test(block) &&
      /\b(stop|wait)\b/i.test(block)) ||
    /\bstop and wait\b/i.test(block) ||
    /\bstop after step 1\b/i.test(block)
  );
}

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

  return orderedSlugs.map((slug) => {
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

    const copyPromptText = isInterviewFirstSkill(body)
      ? [
          "Follow the instructions below carefully. Keep your response clear, practical, and in plain language.",
          "",
          body,
          "",
          "---",
          "Ready when you are. Ask me your Step 1 questions first.",
        ].join("\n")
      : [
          "Follow the instructions below carefully. Keep your response clear, practical, and in plain language.",
          "",
          body,
          "",
          "---",
          "My project context / draft:",
          "[Paste your notes, brief, data sample, or draft here]",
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
}
