import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

const expectedSkills = [
  "project-scaffolder",
  "source-connector-auditor",
  "strategy-critic",
  "design-story-critic",
  "ai-council-validator",
  "plan-before-build",
  "mini-app-spec",
  "dashboard-kpi-builder",
  "training-sop-packager",
  "event-flyer-brief",
];

// 1. Validate all 10 agentskills.io SKILL.md files
for (const slug of expectedSkills) {
  const filePath = path.join(root, "public", "skills", slug, "SKILL.md");
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing skill file: ${filePath}`);
    continue;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);
  if (lines.length >= 500) {
    errors.push(`${slug}: exceeds 500 lines (${lines.length})`);
  }

  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!fmMatch) {
    errors.push(`${slug}: missing valid YAML frontmatter delimited by ---`);
    continue;
  }

  const fmLines = fmMatch[1].split(/\r?\n/);
  const nameLine = fmLines.find((l) => l.startsWith("name:"));
  const descLine = fmLines.find((l) => l.startsWith("description:"));

  const name = nameLine ? nameLine.slice("name:".length).trim() : "";
  const desc = descLine ? descLine.slice("description:".length).trim() : "";

  if (name !== slug) {
    errors.push(`${slug}: frontmatter name "${name}" does not match folder`);
  }
  if (!/^[a-z0-9-]+$/.test(name) || name.length > 64) {
    errors.push(`${slug}: invalid name format or > 64 chars`);
  }
  if (desc.length < 1 || desc.length > 1024) {
    errors.push(`${slug}: description length out of bounds (${desc.length})`);
  }
  if (!desc.startsWith("Use this skill")) {
    errors.push(`${slug}: description should begin with "Use this skill..."`);
  }
}

// 2. Validate resources.json
const resourcesJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "resources.json"), "utf8")
);
const resourceIds = new Set();
const featuredVideoCountByTrack = new Map();

for (const item of resourcesJson.resources) {
  if (resourceIds.has(item.id)) {
    errors.push(`Duplicate resource id: ${item.id}`);
  }
  resourceIds.add(item.id);

  if (!item.url || !item.url.startsWith("https://")) {
    errors.push(`Invalid URL for resource ${item.id}: ${item.url}`);
  }

  if (item.mediaType === "video" && item.featured) {
    featuredVideoCountByTrack.set(
      item.track,
      (featuredVideoCountByTrack.get(item.track) || 0) + 1
    );
  }
}

for (const [track, count] of featuredVideoCountByTrack.entries()) {
  if (count > 3) {
    errors.push(`Track "${track}" has ${count} featured videos (max 3 allowed)`);
  }
}

// 3. Validate recipes.json
const recipesJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "recipes.json"), "utf8")
);
if (recipesJson.recipes.length !== 4) {
  errors.push(`Expected 4 recipes, found ${recipesJson.recipes.length}`);
}
for (const recipe of recipesJson.recipes) {
  if (!expectedSkills.includes(recipe.matchingSkillSlug)) {
    errors.push(`Recipe ${recipe.id} references unknown skill: ${recipe.matchingSkillSlug}`);
  }
  if (
    recipe.featuredResourceIds.length < 1 ||
    recipe.featuredResourceIds.length > 2
  ) {
    errors.push(
      `Recipe ${recipe.id} should reference 1-2 featured videos (found ${recipe.featuredResourceIds.length})`
    );
  }
  for (const resId of recipe.featuredResourceIds) {
    if (!resourceIds.has(resId)) {
      errors.push(`Recipe ${recipe.id} references missing resource: ${resId}`);
    }
  }
}

// 4. Validate editorial images
for (const img of [
  "hero-playbook.jpg",
  "playbook-journey.jpg",
  "building-blocks-visual.jpg",
]) {
  const imgPath = path.join(root, "public", "images", img);
  if (!fs.existsSync(imgPath)) {
    errors.push(`Missing image asset: ${imgPath}`);
  }
}

if (errors.length > 0) {
  console.error("Content validation FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `Validation passed: ${expectedSkills.length} SKILL.md bundles, ${resourcesJson.resources.length} verified resources (<=3 featured videos/track), ${recipesJson.recipes.length} recipes, and 3 editorial visuals.`
);
