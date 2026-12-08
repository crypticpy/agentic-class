import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const errors = [];

const skillsDir = path.join(root, "public", "skills");
const expectedSkills = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

if (expectedSkills.length < 12) {
  errors.push(`Expected at least 12 skills in public/skills/, found ${expectedSkills.length}`);
}

// 1. Validate all discovered agentskills.io SKILL.md files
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
  const nameLine = fmLines.find((l) => l.trim().startsWith("name:"));
  const descLine = fmLines.find((l) => l.trim().startsWith("description:"));
  const plainTitleLine = fmLines.find((l) => l.trim().startsWith("plain_title:"));
  const categoryLine = fmLines.find((l) => l.trim().startsWith("category:"));
  const openingLine = fmLines.find((l) => l.trim().startsWith("opening:"));

  const name = nameLine ? nameLine.trim().slice("name:".length).trim().replace(/^["']|["']$/g, "") : "";
  const desc = descLine ? descLine.trim().slice("description:".length).trim().replace(/^["']|["']$/g, "") : "";
  const plainTitle = plainTitleLine
    ? plainTitleLine.trim().slice("plain_title:".length).trim().replace(/^["']|["']$/g, "")
    : "";
  const category = categoryLine
    ? categoryLine.trim().slice("category:".length).trim().replace(/^["']|["']$/g, "")
    : "";
  const opening = openingLine
    ? openingLine.trim().slice("opening:".length).trim().replace(/^["']|["']$/g, "")
    : "";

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
  if (!plainTitle) {
    errors.push(`${slug}: missing frontmatter plain_title`);
  }
  if (!["deliverable", "process", "governance", "app-dev"].includes(category)) {
    errors.push(
      `${slug}: invalid or missing frontmatter category "${category}" (expected deliverable | process | governance | app-dev)`
    );
  }
  if (!["interview", "paste"].includes(opening)) {
    errors.push(
      `${slug}: invalid or missing frontmatter metadata.opening "${opening}" (expected interview | paste)`
    );
  }
  if (/chatgpt canvas/i.test(raw)) {
    errors.push(`${slug}: references retired feature "ChatGPT Canvas"`);
  }
}

// 2. Validate resources.json
const resourcesJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "resources.json"), "utf8")
);
const resourceMap = new Map();
const featuredVideoCountByTrack = new Map();

for (const item of resourcesJson.resources) {
  if (resourceMap.has(item.id)) {
    errors.push(`Duplicate resource id: ${item.id}`);
  }
  resourceMap.set(item.id, item);

  if (!item.url || !item.url.startsWith("https://")) {
    errors.push(`Invalid URL for resource ${item.id}: ${item.url}`);
  }
  if (!["lesson", "playlist", "channel", "guide"].includes(item.resourceKind)) {
    errors.push(`Invalid resourceKind for ${item.id}: ${item.resourceKind}`);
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

// 3. Validate recipes.json (extensible categories + templated workshops)
const recipesJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "recipes.json"), "utf8")
);
const categoryIds = new Set();
if (!Array.isArray(recipesJson.categories) || recipesJson.categories.length < 1) {
  errors.push("recipes.json must define a non-empty categories array");
} else {
  for (const cat of recipesJson.categories) {
    if (!cat.id || !cat.label || !cat.summary) {
      errors.push(`Workshop category is missing id, label, or summary: ${JSON.stringify(cat)}`);
    } else if (categoryIds.has(cat.id)) {
      errors.push(`Duplicate workshop category id: ${cat.id}`);
    } else {
      categoryIds.add(cat.id);
    }
  }
}

if (!Array.isArray(recipesJson.recipes) || recipesJson.recipes.length < 4) {
  errors.push(`Expected at least 4 recipes, found ${recipesJson.recipes?.length ?? 0}`);
}
const recipeIds = new Set();
for (const recipe of recipesJson.recipes) {
  if (recipeIds.has(recipe.id)) {
    errors.push(`Duplicate recipe id: ${recipe.id}`);
  }
  recipeIds.add(recipe.id);
  if (![1, 2, 3].includes(recipe.level)) {
    errors.push(`Recipe ${recipe.id} must have a valid complexity level (1, 2, or 3)`);
  }
  const canonicalLevelLabels = {
    1: "Basic · Core Orchestrator Habits",
    2: "Method · Methodologies & Tool Rules",
    3: "System · Interwoven Systems & Skills",
  };
  if (!recipe.annotatedPrompt) {
    errors.push(`Recipe ${recipe.id} is missing required annotatedPrompt (Interactive Prompt X-Ray)`);
  } else {
    const ap = recipe.annotatedPrompt;
    if (!ap.intro || !ap.starterPrompt || !ap.whySkillGoesFurther || !Array.isArray(ap.highlights) || ap.highlights.length < 3) {
      errors.push(`Recipe ${recipe.id} annotatedPrompt is incomplete (needs intro, starterPrompt, whySkillGoesFurther, and >=3 highlights)`);
    } else {
      const spans = [];
      const seenHighlightIds = new Set();
      for (const h of ap.highlights) {
        if (!h.id || !h.label || !h.exactText || !h.whyItIsHere || !h.ifYouSkipIt || !h.reuseAnywhere) {
          errors.push(`Recipe ${recipe.id} annotatedPrompt highlight "${h.id || "?"}" is missing required fields`);
          continue;
        }
        if (seenHighlightIds.has(h.id)) {
          errors.push(`Recipe ${recipe.id} annotatedPrompt has duplicate highlight id "${h.id}"`);
        }
        seenHighlightIds.add(h.id);
        if (!["terracotta", "teal", "ochre"].includes(h.tone)) {
          errors.push(`Recipe ${recipe.id} annotatedPrompt highlight "${h.id}" has invalid tone "${h.tone}"`);
        }
        const idx = ap.starterPrompt.indexOf(h.exactText);
        if (idx === -1) {
          errors.push(`Recipe ${recipe.id} annotatedPrompt highlight "${h.id}" exactText was not found verbatim in starterPrompt`);
        } else {
          if (ap.starterPrompt.indexOf(h.exactText, idx + 1) !== -1) {
            errors.push(`Recipe ${recipe.id} annotatedPrompt highlight "${h.id}" exactText appears more than once in starterPrompt`);
          }
          spans.push({ id: h.id, start: idx, end: idx + h.exactText.length });
        }
      }
      spans.sort((a, b) => a.start - b.start);
      for (let i = 1; i < spans.length; i++) {
        if (spans[i].start < spans[i - 1].end) {
          errors.push(`Recipe ${recipe.id} annotatedPrompt highlights "${spans[i - 1].id}" and "${spans[i].id}" overlap`);
        }
      }
    }
  }
  if (!recipe.legoBlocks) {
    errors.push(`Recipe ${recipe.id} is missing required legoBlocks metadata`);
  } else {
    const lb = recipe.legoBlocks;
    if (
      lb.level !== recipe.level ||
      lb.levelLabel !== canonicalLevelLabels[recipe.level] ||
      !Array.isArray(lb.buildsOn) ||
      !Array.isArray(lb.newBlocks) ||
      lb.newBlocks.length < 1 ||
      lb.buildsOn.some((item) => typeof item !== "string" || !item.trim()) ||
      lb.newBlocks.some((item) => typeof item !== "string" || !item.trim())
    ) {
      errors.push(`Recipe ${recipe.id} legoBlocks is malformed, has empty items, or levelLabel mismatches canonical "${canonicalLevelLabels[recipe.level]}" depth label`);
    }
  }
  if (!recipe.scaleUp) {
    errors.push(`Recipe ${recipe.id} is missing required scaleUp progression guidance`);
  } else {
    const su = recipe.scaleUp;
    if (
      !Array.isArray(su.adaptPromptSwaps) ||
      su.adaptPromptSwaps.length < 2 ||
      su.adaptPromptSwaps.some((item) => typeof item !== "string" || !item.trim()) ||
      !su.authorYourOwnSkill?.trim() ||
      !su.connectToolsNext?.trim()
    ) {
      errors.push(`Recipe ${recipe.id} scaleUp is incomplete or has empty items`);
    }
  }
  const xrayBlob = JSON.stringify({ annotatedPrompt: recipe.annotatedPrompt, scaleUp: recipe.scaleUp });
  if (/(?<!formerly\s)NotebookLM/i.test(xrayBlob)) {
    errors.push(`Recipe ${recipe.id} annotatedPrompt/scaleUp references retired "NotebookLM" without "Gemini Notebook (formerly NotebookLM)"`);
  }
  if (!categoryIds.has(recipe.category)) {
    errors.push(`Recipe ${recipe.id} references unknown category: ${recipe.category}`);
  }
  if (!Array.isArray(recipe.deliverables) || recipe.deliverables.length < 1) {
    errors.push(`Recipe ${recipe.id} needs at least 1 deliverable badge`);
  }
  if (!recipe.dataHabitBadge) {
    errors.push(`Recipe ${recipe.id} needs a dataHabitBadge`);
  }
  if (!["green", "yellow"].includes(recipe.safetyLevel)) {
    errors.push(`Recipe ${recipe.id} has invalid safetyLevel: ${recipe.safetyLevel}`);
  }
  if (
    !recipe.story?.scenario ||
    !recipe.story?.whyThisBeatsPlainChat ||
    !recipe.story?.whyPolishMatters
  ) {
    errors.push(`Recipe ${recipe.id} needs complete story framing (scenario, whyThisBeatsPlainChat, whyPolishMatters)`);
  }
  if (!Array.isArray(recipe.walkthroughSteps) || recipe.walkthroughSteps.length < 3) {
    errors.push(`Recipe ${recipe.id} needs at least 3 walkthroughSteps`);
  } else {
    for (const step of recipe.walkthroughSteps) {
      if (!step.title || !step.whatThisMeans || !step.whatYouShouldSee) {
        errors.push(`Recipe ${recipe.id} step ${step.stepNumber} missing title, whatThisMeans, or whatYouShouldSee`);
      }
      if (!Array.isArray(step.howToDoIt) || step.howToDoIt.length < 1) {
        errors.push(`Recipe ${recipe.id} step ${step.stepNumber} needs howToDoIt micro-steps`);
      } else {
        for (const micro of step.howToDoIt) {
          if (!micro.action || !micro.why) {
            errors.push(`Recipe ${recipe.id} step ${step.stepNumber} has a micro-step missing action or why`);
          }
        }
      }
    }
  }
  if (!expectedSkills.includes(recipe.matchingSkillSlug)) {
    errors.push(
      `Recipe ${recipe.id} references unknown skill: ${recipe.matchingSkillSlug}`
    );
  }
  for (const comp of recipe.companionSkillSlugs || []) {
    if (!expectedSkills.includes(comp)) {
      errors.push(`Recipe ${recipe.id} references unknown companion skill: ${comp}`);
    }
  }
  if (recipe.featuredResourceIds.length > 2) {
    errors.push(
      `Recipe ${recipe.id} should reference at most 2 optional featured videos (found ${recipe.featuredResourceIds.length})`
    );
  }
  if (/chatgpt canvas/i.test(JSON.stringify(recipe))) {
    errors.push(`Recipe ${recipe.id} references retired feature "ChatGPT Canvas"`);
  }
  const finalStep = recipe.walkthroughSteps?.[recipe.walkthroughSteps.length - 1];
  if (finalStep) {
    const stepText = JSON.stringify(finalStep);
    if (
      /(Design & Story Critic|Strategy Critic|AI Council|Skill Packager)/i.test(stepText) &&
      !finalStep.showCompanionSkills
    ) {
      errors.push(
        `Recipe ${recipe.id} final step mentions a companion skill but does not set showCompanionSkills: true`
      );
    }
  }
  for (const resId of recipe.featuredResourceIds) {
    const res = resourceMap.get(resId);
    if (!res) {
      errors.push(`Recipe ${recipe.id} references missing resource: ${resId}`);
    } else if (res.resourceKind === "channel") {
      errors.push(
        `Recipe ${recipe.id} featured video ${resId} should be a direct lesson, not a channel tab`
      );
    }
  }
}

// 4. Validate learning-paths.json
const pathsJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "learning-paths.json"), "utf8")
);
const lessonIds = new Set();
for (const learningPath of pathsJson.paths) {
  for (const mod of learningPath.modules) {
    if (mod.defaultOpen && mod.lessons.length > 3) {
      errors.push(
        `Module ${mod.id} defaults open with ${mod.lessons.length} lessons (max 3 allowed)`
      );
    }
    for (const lesson of mod.lessons) {
      if (lessonIds.has(lesson.id)) {
        errors.push(`Duplicate lesson id: ${lesson.id}`);
      }
      lessonIds.add(lesson.id);
      const res = resourceMap.get(lesson.resourceId);
      if (!res) {
        errors.push(
          `Lesson ${lesson.id} references missing resourceId: ${lesson.resourceId}`
        );
      } else if (res.resourceKind === "channel") {
        errors.push(
          `Lesson ${lesson.id} must link to a direct lesson/guide, not channel ${lesson.resourceId}`
        );
      }
      if (lesson.linkedSkillSlug && !expectedSkills.includes(lesson.linkedSkillSlug)) {
        errors.push(
          `Lesson ${lesson.id} references unknown linkedSkillSlug: ${lesson.linkedSkillSlug}`
        );
      }
    }
  }
}

// 4b. Lesson extras, practice files and worked examples
const practiceJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "practice-files.json"), "utf8")
);
const practiceIds = new Set();
for (const file of practiceJson.files) {
  practiceIds.add(file.id);
  const fullPath = path.join(root, "public", file.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Practice file ${file.id} is missing: public${file.file}`);
  } else if (fs.statSync(fullPath).size === 0) {
    errors.push(`Practice file ${file.id} is empty (0 bytes): public${file.file}`);
  }
}
const practiceDir = path.join(root, "public", "practice");
for (const entry of fs.readdirSync(practiceDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const fullPath = path.join(practiceDir, entry.name);
  if (fs.statSync(fullPath).size === 0) {
    errors.push(`Practice directory file is empty (0 bytes): public/practice/${entry.name}`);
  }
}
const exampleExists = (id) =>
  fs.existsSync(path.join(root, "public", "examples", `${id}.md`));
const platformMap = JSON.parse(
  fs.readFileSync(path.join(root, "data", "platform-map.json"), "utf8")
);
for (const [capId, cap] of Object.entries(platformMap.capabilities)) {
  for (const platform of ["copilot", "chatgpt", "claude", "gemini"]) {
    const cell = cap[platform];
    if (!cell?.name || !cell.whereToFind || !["yes", "limited", "no"].includes(cell.freeTier)) {
      errors.push(`Platform map: ${capId} is incomplete for ${platform}`);
    }
  }
}
const allLessonIds = new Set(
  pathsJson.paths.flatMap((p) => p.modules.flatMap((m) => m.lessons.map((l) => l.id)))
);
const stampPattern = /^(\d{1,2}:)?\d{1,2}:\d{2}$/;

for (const learningPath of pathsJson.paths) {
  if (!learningPath.storyTitle || !learningPath.whyStartHere) {
    errors.push(`Path ${learningPath.id} needs v3 story framing (storyTitle, whyStartHere)`);
  }
  const capstone = learningPath.capstone;
  if (!capstone || !recipesJson.recipes.some((r) => r.id === capstone.recipeId)) {
    errors.push(`Path ${learningPath.id} needs a capstone with a valid recipeId`);
  }
  const pathTotalLessons = learningPath.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );
  for (const mod of learningPath.modules) {
    for (const lesson of mod.lessons) {
      if (!lesson.lessonTitle || !lesson.scenarioHook || !lesson.whyBetterThanPlainChat) {
        errors.push(`Lesson ${lesson.id} needs v3 story framing (lessonTitle, scenarioHook, whyBetterThanPlainChat)`);
      }
      // Catch out-of-bounds or self-referential "before Lesson N" cross-references inside a lesson guide
      const guideText = JSON.stringify(lesson.guide ?? {});
      for (const m of guideText.matchAll(/\bLesson\s+(\d+)\b/g)) {
        const refNum = Number(m[1]);
        if (refNum < 1 || refNum > pathTotalLessons) {
          errors.push(`Lesson ${lesson.id} references out-of-range Lesson ${refNum} (path has ${pathTotalLessons})`);
        }
      }
      if (new RegExp(`before Lesson ${lesson.stepNumber}\\b`, "i").test(guideText)) {
        errors.push(`Lesson ${lesson.id} self-references "before Lesson ${lesson.stepNumber}"`);
      }
      const res = resourceMap.get(lesson.resourceId);
      if (!Array.isArray(lesson.selfCheck) || lesson.selfCheck.length < 2) {
        errors.push(`Lesson ${lesson.id} needs at least 2 selfCheck questions`);
      }
      for (const q of lesson.selfCheck ?? []) {
        if (
          !q.question ||
          !q.explanation ||
          !Array.isArray(q.options) ||
          q.options.length < 2 ||
          !Number.isInteger(q.correctIndex) ||
          q.correctIndex < 0 ||
          q.correctIndex >= q.options.length
        ) {
          errors.push(`Lesson ${lesson.id} has a malformed selfCheck question`);
        }
      }
      if (res?.mediaType === "video" && !(lesson.watchFor?.length > 0)) {
        errors.push(`Video lesson ${lesson.id} needs "watchFor" notes`);
      }
      for (const stamp of lesson.timestamps ?? []) {
        if (!stampPattern.test(stamp.start) || !stamp.label) {
          errors.push(`Lesson ${lesson.id} has a bad timestamp: ${stamp.start}`);
        }
      }
      for (const id of lesson.practiceFileIds ?? []) {
        if (!practiceIds.has(id)) {
          errors.push(`Lesson ${lesson.id} references unknown practice file: ${id}`);
        }
      }
      const guide = lesson.guide;
      if (
        !guide ||
        !guide.goal ||
        !guide.whyItMatters ||
        !(guide.youNeed?.length > 0) ||
        !(guide.steps?.length >= 3)
      ) {
        errors.push(`Lesson ${lesson.id} needs a step-by-step guide (goal, youNeed, 3+ steps, whyItMatters)`);
      } else {
        for (const step of guide.steps) {
          if (!step.title || !step.detail || !step.why) {
            errors.push(`Lesson ${lesson.id} has a guide step without a title, why, or detail`);
          }
          if (step.visual?.src && !fs.existsSync(path.join(root, "public", step.visual.src))) {
            errors.push(`Lesson ${lesson.id} references missing step visual: public${step.visual.src}`);
          }
          if (step.show === "skillPrompt" && !lesson.linkedSkillSlug) {
            errors.push(`Lesson ${lesson.id} shows a skill prompt in a step but has no linked skill`);
          }
          if (step.show === "practiceFiles" && !(lesson.practiceFileIds?.length > 0)) {
            errors.push(`Lesson ${lesson.id} shows practice files in a step but lists none`);
          }
          if (step.show === "example" && !lesson.exampleId) {
            errors.push(`Lesson ${lesson.id} shows an example in a step but has none`);
          }
        }
        if (guide.prerequisiteLessonId && !allLessonIds.has(guide.prerequisiteLessonId)) {
          errors.push(`Lesson ${lesson.id} has an unknown prerequisite: ${guide.prerequisiteLessonId}`);
        }
        for (const cap of guide.capabilities ?? []) {
          if (!platformMap.capabilities[cap]) {
            errors.push(`Lesson ${lesson.id} uses capability "${cap}" that is missing from data/platform-map.json`);
          }
        }
      }
      if (lesson.exampleId && !exampleExists(lesson.exampleId)) {
        errors.push(`Lesson ${lesson.id} references missing example: ${lesson.exampleId}`);
      }
    }
  }
}
for (const recipe of recipesJson.recipes) {
  if (!(recipe.troubleshooting?.length > 0)) {
    errors.push(`Recipe ${recipe.id} needs "troubleshooting" notes`);
  }
  for (const id of recipe.practiceFileIds ?? []) {
    if (!practiceIds.has(id)) {
      errors.push(`Recipe ${recipe.id} references unknown practice file: ${id}`);
    }
  }
  for (const id of recipe.answerKeyFileIds ?? []) {
    if (!practiceIds.has(id)) {
      errors.push(`Recipe ${recipe.id} references unknown answer key file: ${id}`);
    }
  }
  for (const cap of recipe.capabilities ?? []) {
    if (!platformMap.capabilities[cap]) {
      errors.push(`Recipe ${recipe.id} uses capability "${cap}" that is missing from data/platform-map.json`);
    }
  }
  for (const q of recipe.selfCheck ?? []) {
    if (
      !q.question ||
      !q.explanation ||
      !Array.isArray(q.options) ||
      q.options.length < 2 ||
      !Number.isInteger(q.correctIndex) ||
      q.correctIndex < 0 ||
      q.correctIndex >= q.options.length
    ) {
      errors.push(`Recipe ${recipe.id} has a malformed selfCheck question`);
    }
  }
  if (recipe.exampleId && !exampleExists(recipe.exampleId)) {
    errors.push(`Recipe ${recipe.id} references missing example: ${recipe.exampleId}`);
  }
}
for (const res of resourcesJson.resources) {
  if (/youtube\.com\/watch|youtu\.be\//.test(res.url) && !res.duration) {
    errors.push(`Video ${res.id} needs a "duration"`);
  }
  if (res.lastVerified && !/^\d{4}-\d{2}-\d{2}$/.test(res.lastVerified)) {
    errors.push(`Resource ${res.id} has a bad lastVerified date`);
  }
}

// 4c. Guided sections: Put AI to Work and Build Bigger Projects
const courseOutlineSrc = fs.readFileSync(
  path.join(root, "data", "course-outline.ts"),
  "utf8"
);
const agentToolMap = JSON.parse(
  fs.readFileSync(path.join(root, "data", "agent-tool-map.json"), "utf8")
);
const agentToolIds = agentToolMap.tools.map((t) => t.id);
for (const [topicId, topic] of Object.entries(agentToolMap.topics)) {
  for (const toolId of agentToolIds) {
    const entry = topic.tools?.[toolId];
    if (!entry?.name || !entry?.how || !entry?.sourceUrl || typeof entry.verified !== "boolean") {
      errors.push(`Agent tool map: ${topicId} is incomplete for ${toolId}`);
    }
  }
}
const sectionScreenIds = {};
function validateSection(sectionName, fileName, routeKey) {
const workJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", fileName), "utf8")
);
const workDeptIds = new Set(workJson.departments.map((d) => d.id));
const workScreenIds = new Set();
let workScreenCount = 0;
for (const unit of workJson.units) {
  if (!["live", "coming"].includes(unit.status)) {
    errors.push(`${sectionName}: ${unit.id} has a bad status`);
  }
  if (unit.status === "coming") {
    if (!Array.isArray(unit.comingScreens) || unit.comingScreens.length < 1) {
      errors.push(`${sectionName}: coming unit ${unit.id} needs comingScreens`);
    }
    continue;
  }
  if (!Array.isArray(unit.screens) || unit.screens.length < 1) {
    errors.push(`${sectionName}: live unit ${unit.id} has no screens`);
    continue;
  }
  for (const screen of unit.screens) {
    const where = `${sectionName} ${screen.label} (${screen.id})`;
    workScreenCount += 1;
    if (workScreenIds.has(screen.id)) errors.push(`${where}: duplicate screen id`);
    workScreenIds.add(screen.id);
    for (const field of ["title", "shortLabel", "leaveWith", "coachGoal", "coachFocus"]) {
      if (!screen[field]) errors.push(`${where}: missing ${field}`);
    }
    if (!Array.isArray(screen.idea) || screen.idea.length < 2) {
      errors.push(`${where}: "idea" needs at least 2 paragraphs`);
    }
    if (!screen.brief?.goal || !(screen.brief.done?.length >= 2)) {
      errors.push(`${where}: brief needs a goal and at least 2 "done" items`);
    }
    if (!(screen.brief?.checkpoints?.length >= 2) || !(screen.brief?.hints?.length >= 2)) {
      errors.push(`${where}: brief needs at least 2 checkpoints and 2 hints`);
    }
    if (!screen.check?.title || !(screen.check.steps?.length >= 2)) {
      errors.push(`${where}: every screen needs a "check the work" habit with 2+ steps`);
    }
    for (const deptId of workDeptIds) {
      if (!screen.departments?.[deptId]) {
        errors.push(`${where}: missing department example for ${deptId}`);
      }
    }
    if (screen.kind !== "concept" && !screen.worked) {
      errors.push(`${where}: pattern and capstone screens need a worked example`);
    }
    if (screen.worked) {
      if (!screen.worked.prompt || !screen.worked.intro) {
        errors.push(`${where}: worked example needs an intro and a prompt`);
      }
      if (screen.worked.exampleId && !exampleExists(screen.worked.exampleId)) {
        errors.push(`${where}: missing example ${screen.worked.exampleId}`);
      }
      for (const id of screen.worked.practiceFileIds ?? []) {
        if (!practiceIds.has(id)) errors.push(`${where}: unknown practice file ${id}`);
      }
    }
    if (screen.skillSlug && !expectedSkills.includes(screen.skillSlug)) {
      errors.push(`${where}: unknown skill ${screen.skillSlug}`);
    }
    for (const capId of screen.capabilities ?? []) {
      if (!platformMap.capabilities[capId]) {
        errors.push(`${where}: unknown platform capability ${capId}`);
      }
    }
    // A screen that leans on research, agents or scheduling must say what to do without them.
    const gated = ["long-research", "agent-mode", "custom-agents", "scheduled-tasks", "parallel-tasks"];
    if ((screen.capabilities ?? []).some((c) => gated.includes(c)) && !screen.fallback) {
      errors.push(`${where}: needs a "fallback" for accounts without the feature`);
    }
    for (const topicId of screen.toolTopics ?? []) {
      if (!agentToolMap.topics[topicId]) {
        errors.push(`${where}: unknown agent tool topic ${topicId}`);
      }
    }
    if (screen.visual === "translations" && !(workJson.translations?.length >= 3)) {
      errors.push(`${where}: the translations visual needs at least 3 rows`);
    }
    if (typeof screen.coachContext !== "string" || screen.coachContext.trim().length < 120) {
      errors.push(`${where}: needs a self-contained "coachContext" (>= 120 chars) so the Coach prompt works in a fresh AI chat`);
    }
    for (const link of screen.buildsOn ?? []) {
      const sectionLink = link.href.match(/^\/(put-ai-to-work|build-bigger-projects)\?screen=([a-z0-9-]+)$/);
      if (sectionLink) {
        if (!sectionScreenIds[sectionLink[1]]?.has(sectionLink[2])) {
          errors.push(`${where}: "builds on" link points to missing screen ${link.href}`);
        }
        continue;
      }
      const courseScreen = link.href.match(/^\/learn\?part=\d&screen=([a-z0-9-]+)$/);
      const appBuilderScreen = link.href.match(/^\/build-an-app\?screen=([a-z0-9-]+)$/);
      const recipeLink = link.href.match(/^\/projects\?recipe=([a-z0-9-]+)$/);
      const leadModuleLink = link.href.match(/^\/field-guide\?module=([a-z0-9-]+)$/);
      if (courseScreen) {
        if (!courseOutlineSrc.includes(`id: "${courseScreen[1]}"`)) {
          errors.push(`${where}: "builds on" link points to missing course screen ${courseScreen[1]}`);
        }
      } else if (appBuilderScreen) {
        if (!courseOutlineSrc.includes(`id: "${appBuilderScreen[1]}"`)) {
          errors.push(`${where}: "builds on" link points to missing Build a Starter App screen ${appBuilderScreen[1]}`);
        }
      } else if (recipeLink) {
        if (!recipeIds.has(recipeLink[1])) {
          errors.push(`${where}: "builds on" link points to missing recipe ${recipeLink[1]}`);
        }
      } else if (leadModuleLink) {
        // Valid Lead & Govern module bridge
      } else {
        errors.push(`${where}: unrecognised "builds on" link ${link.href}`);
      }
    }
  }
}
for (const token of ["{goal}", "{context}", "{checkpoints}", "{done}", "{focus}"]) {
  if (!workJson.coachPreamble?.includes(token)) {
    errors.push(`${sectionName}: coachPreamble is missing ${token}`);
  }
}
sectionScreenIds[routeKey] = workScreenIds;
return workScreenCount;
}
const workScreenCount = validateSection("Put AI to Work", "put-ai-to-work.json", "put-ai-to-work");
const bridgeScreenCount = validateSection("Build Bigger Projects", "build-bigger-projects.json", "build-bigger-projects");

// 4c-2. Lead & Govern Playbook (data/lead-and-govern.json) & Markdown Templates
const leadJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "lead-and-govern.json"), "utf8")
);
const leadPillarIds = new Set();
const leadModuleIds = new Set();
const leadTemplateSlugs = new Set();

if (!Array.isArray(leadJson.pillars) || leadJson.pillars.length !== 3) {
  errors.push(`Lead & Govern: expected 3 pillars, found ${leadJson.pillars?.length ?? 0}`);
} else {
  for (const pillar of leadJson.pillars) {
    if (!pillar.id || !pillar.title || !pillar.summary) {
      errors.push(`Lead & Govern: pillar ${pillar.id ?? "?"} is incomplete`);
    } else if (leadPillarIds.has(pillar.id)) {
      errors.push(`Lead & Govern: duplicate pillar id ${pillar.id}`);
    } else {
      leadPillarIds.add(pillar.id);
    }
  }
}

if (!Array.isArray(leadJson.templates) || leadJson.templates.length < 9) {
  errors.push(`Lead & Govern: expected at least 9 templates, found ${leadJson.templates?.length ?? 0}`);
} else {
  for (const tpl of leadJson.templates) {
    if (!tpl.slug || !tpl.title || !tpl.pillarId || !tpl.moduleId || !tpl.summary || !tpl.bestFor || !tpl.downloadMdUrl || !tpl.skillSlug) {
      errors.push(`Lead & Govern: template ${tpl.slug ?? "?"} is missing required fields`);
      continue;
    }
    if (leadTemplateSlugs.has(tpl.slug)) {
      errors.push(`Lead & Govern: duplicate template slug ${tpl.slug}`);
    }
    leadTemplateSlugs.add(tpl.slug);
    const mdPath = path.join(root, "public", "templates", `${tpl.slug}.md`);
    if (!fs.existsSync(mdPath)) {
      errors.push(`Lead & Govern: missing Markdown template file ${mdPath}`);
    }
    if (!expectedSkills.includes(tpl.skillSlug)) {
      errors.push(`Lead & Govern: template ${tpl.slug} references missing skillSlug ${tpl.skillSlug}`);
    }
  }
}

if (!Array.isArray(leadJson.modules) || leadJson.modules.length < 9) {
  errors.push(`Lead & Govern: expected at least 9 modules, found ${leadJson.modules?.length ?? 0}`);
} else {
  for (const mod of leadJson.modules) {
    const where = `Lead & Govern (${mod.id ?? "?"})`;
    if (!mod.id || leadModuleIds.has(mod.id)) {
      errors.push(`${where}: missing or duplicate module id`);
      continue;
    }
    leadModuleIds.add(mod.id);
    if (!leadPillarIds.has(mod.pillarId)) {
      errors.push(`${where}: unknown pillarId ${mod.pillarId}`);
    }
    for (const field of ["title", "plain", "oneLine", "frameworkTitle", "templateSlug", "coachTopic"]) {
      if (!mod[field]) errors.push(`${where}: missing ${field}`);
    }
    if (!leadTemplateSlugs.has(mod.templateSlug)) {
      errors.push(`${where}: templateSlug "${mod.templateSlug}" not found in templates list`);
    }
    if (!(mod.explain?.length >= 3)) errors.push(`${where}: explain needs >= 3 paragraphs`);
    if (!(mod.frameworkParts?.length >= 4)) errors.push(`${where}: frameworkParts needs >= 4 items`);
    if (!mod.scenario?.title || !(mod.scenario?.text?.length >= 2)) {
      errors.push(`${where}: scenario needs title and >= 2 paragraphs`);
    }
    if (!(mod.doThis?.length >= 3) || !(mod.avoidThis?.length >= 3)) {
      errors.push(`${where}: needs >= 3 doThis and >= 3 avoidThis items`);
    }
    if (!(mod.leadershipQAs?.length >= 3)) {
      errors.push(`${where}: needs >= 3 leadershipQAs`);
    }
    if (!(mod.citations?.length >= 4)) {
      errors.push(`${where}: needs >= 4 verified citations`);
    } else {
      for (const c of mod.citations) {
        if (!c.title || !c.publisher || !c.year || !c.why || !/^https:\/\//.test(c.url ?? "")) {
          errors.push(`${where}: incomplete or non-https citation ${c.title ?? "?"}`);
        }
      }
    }
    if (!(mod.coachQuestions?.length >= 3)) errors.push(`${where}: needs >= 3 coachQuestions`);
    if (!(mod.askYourself?.length >= 2)) errors.push(`${where}: needs >= 2 askYourself items`);
    if (mod.image?.src) {
      const imgFile = path.join(root, "public", mod.image.src.replace(/^\//, ""));
      if (!fs.existsSync(imgFile)) {
        errors.push(`${where}: missing image ${imgFile}`);
      }
    }
  }
}

for (const token of ["{topic}", "{context}", "{questions}"]) {
  if (!leadJson.coachPreamble?.includes(token)) {
    errors.push(`Lead & Govern: coachPreamble is missing ${token}`);
  }
}

// 4d. The Field Guide (data/field-guide.json)
const guideJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "field-guide.json"), "utf8")
);
const guideIds = new Set();
for (const chapter of guideJson.chapters) {
  for (const entry of chapter.entries) guideIds.add(entry.id);
}
let guideEntryCount = 0;
for (const chapter of guideJson.chapters) {
  if (!chapter.title || !chapter.summary || !(chapter.entries?.length >= 1)) {
    errors.push(`Field Guide: chapter ${chapter.id} needs a title, a summary and at least one page`);
    continue;
  }
  for (const entry of chapter.entries) {
    const where = `Field Guide (${entry.id})`;
    guideEntryCount += 1;
    for (const field of ["title", "plain", "oneLine", "teachTopic", "partsTitle"]) {
      if (!entry[field]) errors.push(`${where}: missing ${field}`);
    }
    if (!(entry.explain?.length >= 3)) errors.push(`${where}: "explain" needs at least 3 paragraphs`);
    if (!(entry.parts?.length >= 3)) errors.push(`${where}: needs at least 3 parts`);
    if (!entry.example?.title || !(entry.example.text?.length >= 1)) errors.push(`${where}: needs an example`);
    if (!(entry.reachFor?.length >= 2) || !(entry.leaveIt?.length >= 2)) {
      errors.push(`${where}: needs at least 2 "reach for it" and 2 "leave it" lines`);
    }
    if (!(entry.teachQuestions?.length >= 3)) errors.push(`${where}: needs at least 3 teach-me questions`);
    if (!(entry.askYourself?.length >= 2)) errors.push(`${where}: needs at least 2 questions to ask yourself`);
    for (const tool of entry.tools ?? []) {
      if (!tool.name || !tool.maker || !tool.what || !tool.needs || typeof tool.verified !== "boolean") {
        errors.push(`${where}: tool ${tool.name ?? "(unnamed)"} is incomplete`);
      }
      if (!/^https:\/\//.test(tool.url ?? "")) errors.push(`${where}: tool ${tool.name} needs an https link`);
    }
    for (const link of entry.related ?? []) {
      const sectionLink = link.href.match(/^\/(put-ai-to-work|build-bigger-projects|build-an-app)(\?screen=([a-z0-9-]+))?$/);
      const courseLink = link.href.match(/^\/learn\?part=\d&screen=([a-z0-9-]+)$/);
      const guideLink = link.href.match(/^\/field-guide\?topic=([a-z0-9-]+)$/);
      const leadLink = link.href.match(/^\/field-guide\?module=([a-z0-9-]+)$/);
      const guideViewLink = link.href.match(/^\/field-guide(\?view=(templates|concepts))?$/);
      const hubLink = link.href.match(/^\/resources(\?[a-z0-9=&-]+)?$/);
      const toolkitLink = link.href.match(/^\/(projects|skills)(\?[a-z0-9=&-]+)?$/);
      if (sectionLink) {
        if (sectionLink[3] && sectionLink[1] !== "build-an-app" && !sectionScreenIds[sectionLink[1]]?.has(sectionLink[3])) {
          errors.push(`${where}: link to missing screen ${link.href}`);
        }
      } else if (courseLink) {
        if (!courseOutlineSrc.includes(`id: "${courseLink[1]}"`)) errors.push(`${where}: link to missing course screen ${courseLink[1]}`);
      } else if (guideLink) {
        if (!guideIds.has(guideLink[1])) errors.push(`${where}: link to missing guide page ${guideLink[1]}`);
      } else if (leadLink) {
        if (!leadModuleIds.has(leadLink[1])) errors.push(`${where}: link to missing Lead & Govern module ${leadLink[1]}`);
      } else if (guideViewLink || hubLink || toolkitLink) {
        // Valid Lead & Govern, Learning Hub, or Toolkit deep link
      } else {
        errors.push(`${where}: unrecognised link ${link.href}`);
      }
    }
  }
}
for (const token of ["{topic}", "{context}", "{questions}"]) {
  if (!guideJson.teachPreamble?.includes(token)) errors.push(`Field Guide: teachPreamble is missing ${token}`);
}

// 4e. Learning Hub (data/learning-hub.json) & Skill ZIP Bundles
// Minimal ZIP reader: walks the central directory and returns each entry's
// name and uncompressed bytes (stored or deflate only; no zip64).
function readZipEntries(buf) {
  const minEocd = 22;
  let eocd = -1;
  for (let i = buf.length - minEocd; i >= Math.max(0, buf.length - minEocd - 0xffff); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd === -1) throw new Error("no end-of-central-directory record");
  const entryCount = buf.readUInt16LE(eocd + 10);
  let ptr = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < entryCount; n++) {
    if (buf.readUInt32LE(ptr) !== 0x02014b50) throw new Error("bad central directory header");
    const method = buf.readUInt16LE(ptr + 10);
    const compressedSize = buf.readUInt32LE(ptr + 20);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.toString("utf8", ptr + 46, ptr + 46 + nameLen);
    if (buf.readUInt32LE(localOffset) !== 0x04034b50) throw new Error(`bad local header for ${name}`);
    const dataStart =
      localOffset + 30 + buf.readUInt16LE(localOffset + 26) + buf.readUInt16LE(localOffset + 28);
    const raw = buf.subarray(dataStart, dataStart + compressedSize);
    let data;
    if (method === 0) data = raw;
    else if (method === 8) data = zlib.inflateRawSync(raw);
    else throw new Error(`unsupported compression method ${method} for ${name}`);
    entries.push({ name, data });
    ptr += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

for (const slug of expectedSkills) {
  const zipPath = path.join(root, "public", "skills", slug, `${slug}.zip`);
  if (!fs.existsSync(zipPath)) {
    errors.push(`Skill ${slug} is missing its downloadable ZIP bundle: ${zipPath}`);
    continue;
  }
  const skillPath = path.join(root, "public", "skills", slug, "SKILL.md");
  if (!fs.existsSync(skillPath)) continue;
  let entries;
  try {
    entries = readZipEntries(fs.readFileSync(zipPath));
  } catch (err) {
    errors.push(`Skill ${slug}: ${slug}.zip could not be read (${err.message})`);
    continue;
  }
  const expectedEntry = `${slug}/SKILL.md`;
  if (entries.length !== 1 || entries[0].name !== expectedEntry) {
    errors.push(
      `Skill ${slug}: ${slug}.zip must contain exactly "${expectedEntry}", found [${entries.map((e) => e.name).join(", ")}]`
    );
  } else if (!entries[0].data.equals(fs.readFileSync(skillPath))) {
    errors.push(`Skill ${slug}: ${slug}.zip entry is out of sync with SKILL.md (rebuild the zip)`);
  }
}
const hubJson = JSON.parse(
  fs.readFileSync(path.join(root, "data", "learning-hub.json"), "utf8")
);
let hubProgramCount = 0;
let hubPlaybookCount = 0;
if (!hubJson.portfolioVsCert?.heading || !hubJson.portfolioVsCert?.body) {
  errors.push("Learning Hub: missing portfolioVsCert framing note");
}
if (!hubJson.vettingNote?.heading || !hubJson.vettingNote?.body) {
  errors.push("Learning Hub: missing vettingNote framing note");
}
if (!Array.isArray(hubJson.rolePlaylists) || hubJson.rolePlaylists.length < 4) {
  errors.push("Learning Hub: expected 4 rolePlaylists");
}
if (!Array.isArray(hubJson.learningPlans) || hubJson.learningPlans.length < 6) {
  errors.push(`Learning Hub: expected at least 6 chained learningPlans, found ${hubJson.learningPlans?.length ?? 0}`);
} else {
  for (const plan of hubJson.learningPlans) {
    if (!plan.id || !plan.roleTitle || !plan.whoItsFor || !plan.outcomeSummary || !plan.zeroBudgetOption || !plan.employerFundedUpgrade || !plan.portfolioProof) {
      errors.push(`Learning Hub: learningPlan ${plan.id ?? "?"} is missing required metadata`);
      continue;
    }
    if (!Array.isArray(plan.stages) || plan.stages.length !== 4) {
      errors.push(`Learning Hub: learningPlan ${plan.id} must have exactly 4 stages`);
      continue;
    }
    for (const stage of plan.stages) {
      if (!stage.stageLabel || !stage.goal || !(stage.courses?.length >= 1)) {
        errors.push(`Learning Hub: learningPlan ${plan.id} stage ${stage.stageNumber ?? "?"} is incomplete`);
        continue;
      }
      for (const c of stage.courses) {
        if (!c.title || !c.provider || !c.costTier || !c.effort || !c.whyHere || !c.href) {
          errors.push(`Learning Hub: learningPlan ${plan.id} course ${c.title ?? "?"} is incomplete`);
        }
        if (!c.internal && !/^https:\/\//.test(c.href ?? "")) {
          errors.push(`Learning Hub: learningPlan ${plan.id} external course ${c.title} needs https:// URL`);
        }
      }
    }
  }
}
if (!Array.isArray(hubJson.tracks) || hubJson.tracks.length < 5) {
  errors.push("Learning Hub: expected at least 5 tracks");
} else {
  const allowedBadges = new Set([
    "Direct University",
    "First-Party Lab",
    "Open Ecosystem",
    "Standards Body",
    "This Portal",
  ]);
  for (const track of hubJson.tracks) {
    if (!track.id || !track.label || !track.summary || !(track.items?.length >= 2)) {
      errors.push(`Learning Hub: track ${track.id ?? "?"} is incomplete`);
      continue;
    }
    for (const item of track.items) {
      hubProgramCount += 1;
      if (!item.title || !item.provider || !item.kind || !item.bestFor || !item.costTier || typeof item.verified !== "boolean") {
        errors.push(`Learning Hub (${track.id}): item ${item.title ?? "?"} is incomplete`);
      }
      if (!item.deliveryBadge || !allowedBadges.has(item.deliveryBadge)) {
        errors.push(`Learning Hub (${track.id}): item ${item.title ?? "?"} missing valid deliveryBadge`);
      }
      if (!item.internalHref && !/^https:\/\//.test(item.url ?? "")) {
        errors.push(`Learning Hub (${track.id}): item ${item.title} needs an https:// URL`);
      }
    }
  }
}
for (const pillar of hubJson.playbookPillars ?? []) {
  if (!pillar.id || !pillar.title || !(pillar.items?.length >= 2)) {
    errors.push(`Learning Hub: playbookPillar ${pillar.id ?? "?"} is incomplete`);
    continue;
  }
  for (const item of pillar.items) {
    hubPlaybookCount += 1;
    if (!item.name || !item.affiliation || !item.summary || !/^https:\/\//.test(item.startUrl ?? "") || !/^https:\/\//.test(item.url ?? "")) {
      errors.push(`Learning Hub (${pillar.id}): playbook item ${item.name ?? "?"} is incomplete`);
    }
  }
}
for (const book of hubJson.books ?? []) {
  hubPlaybookCount += 1;
  if (!book.title || !book.author || !book.bestFor || !/^https:\/\//.test(book.url ?? "")) {
    errors.push(`Learning Hub: book ${book.title ?? "?"} is incomplete`);
  }
}
for (const voice of hubJson.voicesAndCommunities ?? []) {
  hubPlaybookCount += 1;
  if (!voice.name || !voice.kind || !voice.whyFollow || !/^https:\/\//.test(voice.url ?? "")) {
    errors.push(`Learning Hub: voice ${voice.name ?? "?"} is incomplete`);
  }
}
for (const codeItem of hubJson.codeLevelResources ?? []) {
  hubPlaybookCount += 1;
  if (!codeItem.name || !codeItem.affiliation || !codeItem.summary || !/^https:\/\//.test(codeItem.startUrl ?? "") || !/^https:\/\//.test(codeItem.url ?? "")) {
    errors.push(`Learning Hub: codeLevelResource ${codeItem.name ?? "?"} is incomplete`);
  }
}
if (!hubJson.studyPlanCoachPrompt || hubJson.studyPlanCoachPrompt.length < 250) {
  errors.push("Learning Hub: studyPlanCoachPrompt must be self-contained (>= 250 chars)");
}

// 4f. Validate Video Directory (data/video-library.json)
const videoLibPath = path.join(root, "data", "video-library.json");
const videoLibJson = JSON.parse(fs.readFileSync(videoLibPath, "utf8"));
const videoDomainIds = new Set();
const videoHubIds = new Set();
let videoStandoutCount = 0;
let videoWatchListCount = 0;

if (!Array.isArray(videoLibJson.domains) || videoLibJson.domains.length < 7) {
  errors.push(`Video Library: expected >= 7 domains, found ${videoLibJson.domains?.length ?? 0}`);
} else {
  for (const dom of videoLibJson.domains) {
    if (!dom.id || !dom.label || !dom.shortLabel || !dom.description) {
      errors.push(`Video Library: domain ${dom.id ?? "?"} is incomplete`);
    } else if (videoDomainIds.has(dom.id)) {
      errors.push(`Video Library: duplicate domain id ${dom.id}`);
    } else {
      videoDomainIds.add(dom.id);
    }
  }
}

if (!Array.isArray(videoLibJson.channels) || videoLibJson.channels.length < 60) {
  errors.push(`Video Library: expected >= 60 vetted hubs, found ${videoLibJson.channels?.length ?? 0}`);
} else {
  for (const ch of videoLibJson.channels) {
    const where = `Video Library (${ch.id ?? "?"})`;
    if (!ch.id || !ch.name || !ch.summary || !ch.accessLabel || !ch.scale) {
      errors.push(`${where}: missing required text fields`);
      continue;
    }
    if (videoHubIds.has(ch.id)) {
      errors.push(`${where}: duplicate hub id`);
    }
    videoHubIds.add(ch.id);
    if (!videoDomainIds.has(ch.domain)) {
      errors.push(`${where}: unknown domain "${ch.domain}"`);
    }
    if (!["practitioner", "official", "university"].includes(ch.kind)) {
      errors.push(`${where}: invalid kind "${ch.kind}"`);
    }
    if (!["free", "free-videos-paid-labs", "free-with-upsell", "mixed-paywall"].includes(ch.accessModel)) {
      errors.push(`${where}: invalid accessModel "${ch.accessModel}"`);
    }
    if (typeof ch.rating !== "number" || ch.rating < 1 || ch.rating > 5) {
      errors.push(`${where}: invalid rating ${ch.rating}`);
    }
    if (!Array.isArray(ch.tiers) || ch.tiers.length === 0 || ch.tiers.some((t) => ![1, 2, 3, 4].includes(t))) {
      errors.push(`${where}: invalid tiers`);
    }
    if (!/^https:\/\//.test(ch.url ?? "")) {
      errors.push(`${where}: invalid url ${ch.url}`);
    }
    if (ch.secondaryUrl && !/^https:\/\//.test(ch.secondaryUrl)) {
      errors.push(`${where}: invalid secondaryUrl ${ch.secondaryUrl}`);
    }
    for (const vid of ch.standoutVideos ?? []) {
      videoStandoutCount += 1;
      if (!vid.title || !/^https:\/\//.test(vid.url ?? "")) {
        errors.push(`${where}: invalid standoutVideo ${vid.title ?? "?"}`);
      }
    }
  }
}

if (!Array.isArray(videoLibJson.watchTracks) || videoLibJson.watchTracks.length < 3) {
  errors.push(`Video Library: expected >= 3 watchTracks, found ${videoLibJson.watchTracks?.length ?? 0}`);
} else {
  for (const tr of videoLibJson.watchTracks) {
    if (!tr.id || !tr.title || !tr.audience || !(tr.weeks?.length >= 4)) {
      errors.push(`Video Library: watchTrack ${tr.id ?? "?"} needs title, audience, and 4 weeks`);
      continue;
    }
    for (const wk of tr.weeks) {
      const wkWhere = `Video Library: watchTrack ${tr.id} week ${wk.week}`;
      for (const hid of wk.hubIds ?? []) {
        if (!videoHubIds.has(hid)) {
          errors.push(`${wkWhere} references unknown hubId "${hid}"`);
        }
      }
      if (/[–—]/.test(wk.focus ?? "")) {
        errors.push(`${wkWhere}: focus contains an em or en dash`);
      }

      // Ordered watch list: 3 to 5 YouTube videos plus at most 2 course steps.
      if (!Array.isArray(wk.watchList) || wk.watchList.length === 0) {
        errors.push(`${wkWhere}: watchList must be a non-empty array`);
        continue;
      }
      const wkVideoIds = new Set();
      let wkVideos = 0;
      let wkCourses = 0;
      wk.watchList.forEach((item, idx) => {
        const itemWhere = `${wkWhere} watchList[${idx}]`;
        if (!item.title?.trim() || !item.creator?.trim()) {
          errors.push(`${itemWhere}: title and creator are required`);
        }
        if (!videoHubIds.has(item.hubId)) {
          errors.push(`${itemWhere}: unknown hubId "${item.hubId}"`);
        } else if (!(wk.hubIds ?? []).includes(item.hubId)) {
          errors.push(`${itemWhere}: hubId "${item.hubId}" is not in this week's hubIds`);
        }
        if (!item.why?.trim()) {
          errors.push(`${itemWhere}: why is required`);
        } else if (item.why.length > 140) {
          errors.push(`${itemWhere}: why is ${item.why.length} chars (max 140)`);
        }
        const dashFields = ["why"];
        if (item.kind === "video") {
          wkVideos += 1;
          const idMatch = /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/.exec(item.url ?? "");
          if (!idMatch) {
            errors.push(`${itemWhere}: video url must be https://www.youtube.com/watch?v=<11-char id>, got ${item.url}`);
          } else if (wkVideoIds.has(idMatch[1])) {
            errors.push(`${itemWhere}: duplicate video id ${idMatch[1]} in this week`);
          } else {
            wkVideoIds.add(idMatch[1]);
          }
          if (!Number.isInteger(item.minutes) || item.minutes <= 0) {
            errors.push(`${itemWhere}: minutes must be a positive integer, got ${item.minutes}`);
          }
          if (!/^\d{4}-\d{2}-\d{2}$/.test(item.published ?? "")) {
            errors.push(`${itemWhere}: published must be YYYY-MM-DD, got ${item.published}`);
          }
        } else if (item.kind === "course") {
          wkCourses += 1;
          if (!/^https:\/\//.test(item.url ?? "")) {
            errors.push(`${itemWhere}: course url must be https, got ${item.url}`);
          }
          if (!item.effortLabel?.trim() || !item.costLabel?.trim()) {
            errors.push(`${itemWhere}: course needs effortLabel and costLabel`);
          }
          dashFields.push("effortLabel", "costLabel");
        } else {
          errors.push(`${itemWhere}: kind must be "video" or "course", got ${item.kind}`);
        }
        for (const field of dashFields) {
          if (/[–—]/.test(item[field] ?? "")) {
            errors.push(`${itemWhere}: ${field} contains an em or en dash`);
          }
        }
      });
      if (wkVideos < 3 || wkVideos > 5) {
        errors.push(`${wkWhere}: expected 3 to 5 videos in watchList, found ${wkVideos}`);
      }
      if (wkCourses > 2) {
        errors.push(`${wkWhere}: expected at most 2 course steps in watchList, found ${wkCourses}`);
      }
      videoWatchListCount += wkVideos;
    }
  }
}

// 4g. Static counts in the Library dropdown (src/components/HeaderNav.tsx)
const headerNavSrc = fs.readFileSync(
  path.join(root, "src", "components", "HeaderNav.tsx"),
  "utf8"
);
const headerNavCounts = [
  { pattern: /(\d+) vetted programs/, actual: hubProgramCount, what: "Learning Hub track programs" },
  {
    pattern: /(\d+) role-based career plans/,
    actual: hubJson.learningPlans?.length ?? 0,
    what: "Learning Hub learningPlans",
  },
  { pattern: /(\d+) vetted channels/, actual: videoHubIds.size, what: "Video Directory channels" },
];
for (const { pattern, actual, what } of headerNavCounts) {
  const m = headerNavSrc.match(pattern);
  if (!m) {
    errors.push(`HeaderNav.tsx: could not find the "${pattern.source}" count (update this check if the label changed)`);
  } else if (Number(m[1]) !== actual) {
    errors.push(`HeaderNav.tsx: says "${m[0]}" but data has ${actual} ${what}`);
  }
}

// 5. Validate editorial images
const editorialImages = [
  "hero-playbook.webp",
  "playbook-journey.webp",
  "building-blocks-visual.webp",
  "app-safety-gear.webp",
  "who-decides-diagram.webp",
  "project-folder-anatomy.webp",
  "grounded-vs-open-chat.webp",
  "five-csv-traps.webp",
  "ai-council-roles.webp",
  "where-app-data-lives.webp",
  "work-hero.webp",
  "five-levels-ladder.webp",
  "research-brief-anatomy.webp",
  "chain-with-gates.webp",
  "engagement-phases.webp",
  "standing-team-memory.webp",
  "ten-minute-review.webp",
  "ready-when-you-arrive.webp",
  "morning-desk.webp",
  "bridge-hero.webp",
  "chat-vs-agent-tool.webp",
  "permission-dial.webp",
  "project-loop.webp",
  "three-tests.webp",
  "four-stage-journey.webp",
  "guide-hero.webp",
  "guide-ai-as-teacher.webp",
  "guide-agent-loop.webp",
  "guide-context-desk.webp",
  "guide-sub-agents.webp",
  "guide-orchestration-patterns.webp",
  "guide-fleet.webp",
  "guide-simple-wins.webp",
  "guide-agent-workbench.webp",
  "guide-control-room.webp",
  "guide-run-your-own.webp",
  "guide-team-chat-agents.webp",
  "guide-six-questions.webp",
  "guide-keeping-up.webp",
  "guide-connectors.webp",
  "guide-good-enough.webp",
  "guide-project-ideas.webp",
  "guide-leading-governance.webp",
  "guide-leading-teams.webp",
  "lead-risk-value-quadrant.webp",
  "lead-learning-ecosystem.webp",
  "lead-cost-decision-tree.webp",
  "lead-it-connector-gate.webp",
  "lead-embedded-ai-sweep.webp",
  "lead-governance-lanes.webp",
  "lead-ongoing-maintenance.webp",
  "solo-agile-product-loop.webp",
  "learning-hub-hero.webp",
];
for (const img of editorialImages) {
  const imgPath = path.join(root, "public", "images", img);
  if (!fs.existsSync(imgPath)) {
    errors.push(`Missing image asset: ${imgPath}`);
  }
}

// 6. Sync check: src/app/layout.tsx metadata skill count matches public/skills/
const layoutPath = path.join(root, "src", "app", "layout.tsx");
if (fs.existsSync(layoutPath)) {
  const layoutSrc = fs.readFileSync(layoutPath, "utf8");
  const skillCountMatch = layoutSrc.match(/\b(\d+)\s+reusable checklists\b/i);
  if (!skillCountMatch) {
    errors.push(
      `src/app/layout.tsx metadata description must mention "${expectedSkills.length} reusable checklists"`
    );
  } else if (Number(skillCountMatch[1]) !== expectedSkills.length) {
    errors.push(
      `src/app/layout.tsx metadata mentions "${skillCountMatch[1]} reusable checklists", out of sync with public/skills/ (${expectedSkills.length})`
    );
  }
}

// 6b. Validate template & SCORM bundles and Spanish handouts
const leaderZipPath = path.join(root, "public", "templates", "leader-templates-bundle.zip");
if (!fs.existsSync(leaderZipPath)) {
  errors.push("Missing public/templates/leader-templates-bundle.zip");
} else {
  const zipBuf = fs.readFileSync(leaderZipPath);
  if (!zipBuf.includes(Buffer.from("espanol/guia-equipo-ia-y-datos.html"))) {
    errors.push(
      "public/templates/leader-templates-bundle.zip is missing Spanish handouts under espanol/ (run npm run bundle:templates)"
    );
  }
}

const scormZipPath = path.join(
  root,
  "public",
  "templates",
  "scorm-launch-kit",
  "scorm-launch-wrapper.zip"
);
const scormIndexPath = path.join(
  root,
  "public",
  "templates",
  "scorm-launch-kit",
  "index.html"
);
if (!fs.existsSync(scormZipPath)) {
  errors.push("Missing public/templates/scorm-launch-kit/scorm-launch-wrapper.zip");
}
if (fs.existsSync(scormIndexPath)) {
  const scormHtml = fs.readFileSync(scormIndexPath, "utf8");
  if (/YOUR-PORTAL-URL\.example\.org/i.test(scormHtml)) {
    errors.push(
      "public/templates/scorm-launch-kit/index.html still contains placeholder YOUR-PORTAL-URL.example.org"
    );
  }
}

// 7. Non-blocking freshness warning for data/*.json checkedOn / lastVerified dates older than 180 days
const STALE_DAYS_THRESHOLD = 180;
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const nowDate = new Date();
const todayUtcMs = Date.UTC(
  nowDate.getUTCFullYear(),
  nowDate.getUTCMonth(),
  nowDate.getUTCDate()
);
const dataDir = path.join(root, "data");
const dataJsonFiles = fs
  .readdirSync(dataDir)
  .filter(
    (f) =>
      f.endsWith(".json") &&
      !f.endsWith(".example.json") &&
      !f.endsWith(".local.json")
  )
  .sort();

const staleDateWarnings = [];
for (const fileName of dataJsonFiles) {
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, fileName), "utf8"));
  function scanCheckedOn(node, trail) {
    if (Array.isArray(node)) {
      node.forEach((item, idx) => scanCheckedOn(item, `${trail}[${idx}]`));
    } else if (node && typeof node === "object") {
      for (const [key, val] of Object.entries(node)) {
        const nextTrail = trail ? `${trail}.${key}` : key;
        if ((key === "checkedOn" || key === "lastVerified") && typeof val === "string") {
          const m = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
          if (m) {
            const checkedMs = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
            const ageDays = Math.floor((todayUtcMs - checkedMs) / MS_PER_DAY);
            if (ageDays > STALE_DAYS_THRESHOLD) {
              staleDateWarnings.push(
                `data/${fileName} (${nextTrail}="${val}") is ${ageDays} days old (> ${STALE_DAYS_THRESHOLD} days)`
              );
            }
          }
        } else if (val && typeof val === "object") {
          scanCheckedOn(val, nextTrail);
        }
      }
    }
  }
  scanCheckedOn(parsed, "");
}

if (staleDateWarnings.length > 0) {
  console.warn(
    "Freshness warning (non-blocking):\n" +
      staleDateWarnings.map((w) => ` - ${w}`).join("\n")
  );
}

if (errors.length > 0) {
  console.error(
    "Content validation FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n")
  );
  process.exit(1);
}

console.log(
  `Validation passed: ${expectedSkills.length} SKILL.md + ZIP bundles, ${resourcesJson.resources.length} verified resources (<=3 featured videos/track), ${recipesJson.recipes.length} recipes, ${pathsJson.paths.length} guided learning paths (${lessonIds.size} lessons), ${workScreenCount} Advanced Workflows screens, ${bridgeScreenCount} Folder Tools screens, ${leadModuleIds.size} Lead & Govern modules + ${leadTemplateSlugs.size} templates, ${guideEntryCount} AI Concepts briefings, ${hubProgramCount} Learning Hub programs + ${hubPlaybookCount} playbooks/books/voices, ${videoHubIds.size} Video Directory channels + ${videoStandoutCount} standout videos + ${videoWatchListCount} watch-pack videos, and ${editorialImages.length} editorial visuals.`
);
