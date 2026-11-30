export type AccessTierId =
  | "base-chat"
  | "grounded-notebooks"
  | "paid-suite"
  | "cowork-agents";

export interface ResourceTrack {
  id: string;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface ResourceItem {
  id: string;
  track: string;
  recipeId?: string;
  resourceKind: "lesson" | "playlist" | "channel" | "guide";
  format: string;
  duration?: string;
  mediaType: "video" | "article";
  title: string;
  creator: string;
  why: string;
  url: string;
  featured: boolean;
  recipeFeatured?: boolean;
  playbookStages?: number[];
}

export interface RecipeItem {
  id: string;
  title: string;
  tagline: string;
  timeEstimate: string;
  bestFor: string;
  matchingSkillSlug: string;
  companionSkillSlugs: string[];
  startInBaseChat: string[];
  upgradeToCowork: string[];
  featuredResourceIds: string[];
  safetyCheck: string;
}

export interface LearningLesson {
  id: string;
  stepNumber: number;
  resourceId: string;
  watchMinutes: number;
  practiceMinutes: number;
  safetyLevel: "green" | "yellow";
  tryExercise: string;
  takeawayCheck: string;
  linkedSkillSlug?: string;
}

export interface LearningModule {
  id: string;
  title: string;
  subtitle: string;
  defaultOpen: boolean;
  lessons: LearningLesson[];
}

export interface LearningPath {
  id: string;
  shortLabel: string;
  title: string;
  levelLabel: string;
  whoItsFor: string;
  totalTimeEstimate: string;
  recommendedForTiers: AccessTierId[];
  modules: LearningModule[];
}

export interface SkillAsset {
  slug: string;
  name: string;
  plainTitle: string;
  description: string;
  category: "process" | "deliverable";
  author: string;
  version: string;
  downloadUrl: string;
  copyPromptText: string;
  bodyMarkdown: string;
  rawMarkdown: string;
  lineCount: number;
}
