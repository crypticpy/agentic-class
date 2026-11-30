import type { LearningLesson, LearningModule, LearningPath } from "./types";

export function lessonMinutes(lesson: LearningLesson): number {
  return lesson.watchMinutes + lesson.practiceMinutes;
}

export function moduleMinutes(mod: LearningModule): number {
  return mod.lessons.reduce((sum, lesson) => sum + lessonMinutes(lesson), 0);
}

export function pathMinutes(path: LearningPath): number {
  return path.modules.reduce((sum, mod) => sum + moduleMinutes(mod), 0);
}

/** Rounds to the nearest 5 minutes: 58 → "~1 hr", 102 → "~1 hr 40 min". */
export function formatMinutes(totalMinutes: number): string {
  const rounded = Math.max(5, Math.round(totalMinutes / 5) * 5);
  if (rounded < 60) return `~${rounded} min`;
  const hours = Math.floor(rounded / 60);
  const minutes = rounded % 60;
  return minutes === 0 ? `~${hours} hr` : `~${hours} hr ${minutes} min`;
}
