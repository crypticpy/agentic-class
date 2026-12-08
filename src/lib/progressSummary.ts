import {
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_PARTS,
  countAppBuilderDone,
  isCourseScreenDone,
} from "@data/course-outline";
import { WORK_SECTION } from "@data/put-ai-to-work";
import { BRIDGE_SECTION } from "@data/build-bigger-projects";
import { GUIDE_ENTRIES, guideProgressKey } from "@data/field-guide";
import { LEAD_GOVERN_MODULES, leadProgressKey } from "@data/lead-and-govern";
import type { LearningPath, RecipeItem, ResourceItem, SkillAsset } from "./types";
import type { LearningProgressState } from "./useLearningProgress";

export interface ProgressSummary {
  generatedOn: string;
  totalDone: number;
  totalLessons: number;
  paths: {
    id: string;
    title: string;
    done: number;
    total: number;
    lessons: { title: string; done: boolean; note: string }[];
  }[];
  stagesDone: string[];
  skillsUsed: string[];
  recipes: { title: string; done: number; total: number }[];
  postCourse: { title: string; done: number; total: number; unit: string }[];
}

interface SummaryInput {
  progress: LearningProgressState;
  paths: LearningPath[];
  resources: ResourceItem[];
  skills: Pick<SkillAsset, "slug" | "plainTitle">[];
  recipes: RecipeItem[];
  stageTitles: { stage: number; title: string }[];
}

/** Gathers everything a learner has done into one plain record they can copy, print or hand to a manager. */
export function buildProgressSummary({
  progress,
  paths,
  resources,
  skills,
  recipes,
  stageTitles,
}: SummaryInput): ProgressSummary {
  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));
  const doneLessonsSet = new Set(progress.completedLessonIds);
  const skillsUsed = new Set<string>();

  for (const path of paths) {
    for (const lesson of path.modules.flatMap((m) => m.lessons)) {
      if (doneLessonsSet.has(lesson.id) && lesson.linkedSkillSlug) {
        const skill = skillMap.get(lesson.linkedSkillSlug);
        if (skill) skillsUsed.add(skill.plainTitle);
      }
    }
  }

  const pathRows = COURSE_PARTS.map((part) => {
    const matchingPath = paths.find((p) => p.id === part.legacyPathId);
    const lessonMeta = new Map(
      (matchingPath?.modules.flatMap((m) => m.lessons) ?? []).map((l) => [
        l.id,
        l,
      ])
    );

    const screenRows = part.screens.map((screen) => {
      const done = isCourseScreenDone(
        screen,
        progress.completedLessonIds,
        progress.completedAppSteps
      );
      const lesson = screen.lessonId ? lessonMeta.get(screen.lessonId) : undefined;
      const title = lesson
        ? resourceMap.get(lesson.resourceId)?.title ?? screen.title
        : screen.title;
      const note = screen.lessonId
        ? (progress.lessonNotes[screen.lessonId] ?? "").trim()
        : "";
      return { title, done, note };
    });

    return {
      id: part.id,
      title: part.title,
      done: screenRows.filter((r) => r.done).length,
      total: screenRows.length,
      lessons: screenRows,
    };
  });

  const recipeRows = recipes
    .map((recipe) => {
      const walkthrough = progress.recipeStepChecks[`${recipe.id}:walkthrough`] ?? [];
      const base = progress.recipeStepChecks[`${recipe.id}:base`] ?? [];
      const cowork = progress.recipeStepChecks[`${recipe.id}:cowork`] ?? [];
      const walkthroughTotal = recipe.walkthroughSteps?.length ?? 0;
      const baseTotal = recipe.startInBaseChat.length;
      const coworkTotal = recipe.upgradeToCowork.length;

      if (walkthroughTotal > 0 && walkthrough.length >= walkthroughTotal) {
        return {
          title: recipe.title,
          done: walkthrough.length,
          total: walkthroughTotal,
        };
      }
      if (coworkTotal > 0 && cowork.length >= coworkTotal) {
        return {
          title: recipe.title,
          done: cowork.length,
          total: coworkTotal,
        };
      }
      if (baseTotal > 0 && base.length >= baseTotal) {
        return {
          title: recipe.title,
          done: base.length,
          total: baseTotal,
        };
      }
      if (walkthrough.length > 0 && walkthroughTotal > 0) {
        return {
          title: recipe.title,
          done: walkthrough.length,
          total: walkthroughTotal,
        };
      }
      const useCowork = cowork.length > base.length;
      return {
        title: recipe.title,
        done: useCowork ? cowork.length : base.length,
        total: useCowork ? coworkTotal : baseTotal,
      };
    })
    .filter((row) => row.done > 0);

  const workDone = WORK_SECTION.countDone(progress.completedAppSteps);
  const appBuilderDone = countAppBuilderDone(
    progress.completedLessonIds,
    progress.completedAppSteps
  );
  const bridgeDone = BRIDGE_SECTION.countDone(progress.completedAppSteps);
  const leadDone = LEAD_GOVERN_MODULES.filter((mod) =>
    progress.completedAppSteps.includes(leadProgressKey(mod.id))
  ).length;
  const guideDone = GUIDE_ENTRIES.filter((entry) =>
    progress.completedAppSteps.includes(guideProgressKey(entry.id))
  ).length;

  const postCourse = [
    {
      title: "Advanced Workflows",
      done: workDone,
      total: WORK_SECTION.screenTotal,
      unit: "screens",
    },
    {
      title: "Build a Starter App",
      done: appBuilderDone,
      total: APP_BUILDER_SCREEN_TOTAL,
      unit: "screens",
    },
    {
      title: "Folder-Based AI Tools",
      done: bridgeDone,
      total: BRIDGE_SECTION.screenTotal,
      unit: "screens",
    },
    {
      title: "Lead & Govern Playbook",
      done: leadDone,
      total: LEAD_GOVERN_MODULES.length,
      unit: "modules completed",
    },
    {
      title: "AI Concepts Field Guide",
      done: guideDone,
      total: GUIDE_ENTRIES.length,
      unit: "briefings read",
    },
  ].filter((row) => row.done > 0);

  return {
    generatedOn: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    totalDone: pathRows.reduce((sum, p) => sum + p.done, 0),
    totalLessons: pathRows.reduce((sum, p) => sum + p.total, 0),
    paths: pathRows,
    stagesDone: stageTitles
      .filter((s) => progress.completedStages.includes(s.stage))
      .map((s) => (s.stage === 0 ? `Setup: ${s.title}` : `Stage ${s.stage}: ${s.title}`)),
    skillsUsed: [...skillsUsed],
    recipes: recipeRows,
    postCourse,
  };
}

export function summaryToText(summary: ProgressSummary): string {
  const lines = [
    "Getting Started with AI at Work: Self-Paced Progress",
    `As of ${summary.generatedOn}`,
    `Core Course screens completed: ${summary.totalDone} of ${summary.totalLessons}`,
    "",
  ];
  for (const path of summary.paths) {
    if (path.done === 0) continue;
    lines.push(`${path.title} (${path.done}/${path.total})`);
    for (const lesson of path.lessons) {
      if (!lesson.done) continue;
      lines.push(`  ✓ ${lesson.title}`);
      if (lesson.note) lines.push(`    Notes: ${lesson.note}`);
    }
    lines.push("");
  }
  if (summary.postCourse.length > 0) {
    lines.push(
      "Build & Lead tracks:",
      ...summary.postCourse.map(
        (row) => `  ✓ ${row.title}: ${row.done} of ${row.total} ${row.unit}`
      ),
      ""
    );
  }
  if (summary.stagesDone.length > 0) {
    lines.push("Playbook stages checked off:", ...summary.stagesDone.map((s) => `  ✓ ${s}`), "");
  }
  if (summary.recipes.length > 0) {
    lines.push(
      "Work Recipes in progress:",
      ...summary.recipes.map((r) => `  ${r.title}: ${r.done} of ${r.total} steps`),
      ""
    );
  }
  if (summary.skillsUsed.length > 0) {
    lines.push(`Reusable checklists practiced: ${summary.skillsUsed.join(", ")}`);
  }
  return lines.join("\n").trim();
}

const SAFETY_GATE_STEP_KEY = "course-setup-safety";

/**
 * Produces the 1-Page Self-Attested AI Readiness & Impact Brief shared across
 * ProgressModal, LearnPageClient, BuildAnAppClient, and SiteFrame print view.
 */
export function buildReadinessBriefText(
  summary: ProgressSummary,
  state: LearningProgressState,
  recipesTotal: number
): string {
  const safetyGateDone = state.completedAppSteps.includes(SAFETY_GATE_STEP_KEY);
  const safetyStatus = safetyGateDone
    ? "Completed (1.1 Setup & Safety checked off)"
    : "Not yet completed (review 1.1 Setup & Safety before using workplace data)";

  const completedRecipes = summary.recipes.filter(
    (r) => r.total > 0 && r.done >= r.total
  );
  const inProgressRecipes = summary.recipes.filter(
    (r) => r.done > 0 && r.done < r.total
  );

  const workDone = WORK_SECTION.countDone(state.completedAppSteps);
  const appBuilderDone = countAppBuilderDone(
    state.completedLessonIds,
    state.completedAppSteps
  );
  const bridgeDone = BRIDGE_SECTION.countDone(state.completedAppSteps);
  const leadDone = LEAD_GOVERN_MODULES.filter((mod) =>
    state.completedAppSteps.includes(leadProgressKey(mod.id))
  ).length;
  const guideDone = GUIDE_ENTRIES.filter((entry) =>
    state.completedAppSteps.includes(guideProgressKey(entry.id))
  ).length;

  const lines: string[] = [
    "Self-Attested AI Readiness & Impact Brief",
    "Getting Started with AI at Work",
    "",
    `Date: ${summary.generatedOn}`,
    "Attestation: Self-attested from local browser progress. No login or server verification.",
    "",
    "DATA SAFETY GATE",
    `- Core Data Safety Gate (1.1 Setup & Safety): ${safetyStatus}`,
    "",
    "PROGRESS SUMMARY",
    `- Core Course (3 Parts): ${summary.totalDone} of ${summary.totalLessons} screens completed`,
    `- Practical Workshops (Work Recipes): ${completedRecipes.length} of ${recipesTotal} completed (${inProgressRecipes.length} in progress)`,
  ];

  if (completedRecipes.length > 0) {
    lines.push(
      `  Completed workshops: ${completedRecipes.map((r) => r.title).join(", ")}`
    );
  }
  if (inProgressRecipes.length > 0) {
    lines.push(
      `  Workshops in progress: ${inProgressRecipes
        .map((r) => `${r.title} (${r.done}/${r.total} steps)`)
        .join(", ")}`
    );
  }

  lines.push(
    `- Reusable Checklists practiced: ${
      summary.skillsUsed.length > 0
        ? `${summary.skillsUsed.length} (${summary.skillsUsed.join(", ")})`
        : "None recorded yet"
    }`,
    `- Advanced Workflows: ${workDone} of ${WORK_SECTION.screenTotal} screens completed`,
    `- Build a Starter App: ${appBuilderDone} of ${APP_BUILDER_SCREEN_TOTAL} screens completed`,
    `- Folder-Based AI Tools: ${bridgeDone} of ${BRIDGE_SECTION.screenTotal} screens completed`,
    `- Lead & Govern Playbook: ${leadDone} of ${LEAD_GOVERN_MODULES.length} modules completed`,
    `- AI Concepts Field Guide: ${guideDone} of ${GUIDE_ENTRIES.length} briefings read`
  );

  const trimmedWorkflow = state.briefNotes.topWorkflow.trim();
  const trimmedTime = state.briefNotes.weeklyTimeReclaimed.trim();
  if (trimmedWorkflow || trimmedTime) {
    lines.push("", "WORKFLOW & IMPACT REFLECTION");
    if (trimmedWorkflow) {
      lines.push(`- Top workflow improved: ${trimmedWorkflow}`);
    }
    if (trimmedTime) {
      lines.push(`- Estimated weekly time reclaimed: ${trimmedTime}`);
    }
  }

  const noteEntries = Object.entries(state.lessonNotes).filter(
    ([, v]) => v.trim().length > 0
  );
  if (noteEntries.length > 0) {
    lines.push("", "PERSONAL NOTES");
    for (const [id, text] of noteEntries) {
      lines.push(`- [${id}]: ${text.trim()}`);
    }
  }

  return lines.join("\n").trim();
}
