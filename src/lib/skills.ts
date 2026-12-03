import fs from "node:fs";
import path from "node:path";
import { assetUrl } from "./assetUrl";
import type { SkillAsset, SkillCategory } from "./types";

const SKILL_ORDER = [
  "project-scaffolder",
  "source-connector-auditor",
  "strategy-critic",
  "design-story-critic",
  "ai-council-validator",
  "plan-before-build",
  "skill-packager",
  "first-app-coach",
  "mini-app-spec",
  "dashboard-kpi-builder",
  "training-sop-packager",
  "event-flyer-brief",
];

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

    const copyPromptText = [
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
