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
  /** ISO date (YYYY-MM-DD) the link and details were last checked. */
  lastVerified?: string;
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
  /** "When it goes wrong" notes shown behind a toggle. */
  troubleshooting?: TroubleshootingNote[];
  /** Ids from data/practice-files.json. */
  practiceFileIds?: string[];
  /** Id of a worked example under public/examples/. */
  exampleId?: string;
}

/** A fictional, Green-data file learners can download to practise with. */
export interface PracticeFile {
  id: string;
  /** Path under public/, e.g. "/practice/facility-booking-policy.pdf". */
  file: string;
  label: string;
  kind: "PDF" | "CSV" | "Text";
  description: string;
}

/** A finished sample output, loaded at build time from public/examples/<id>.md. */
export interface WorkedExample {
  id: string;
  title: string;
  /** One line on how it was made, e.g. which skill ran on which practice file. */
  intro: string;
  skillSlug?: string;
  bodyMarkdown: string;
  downloadUrl: string;
}

export interface ToolRename {
  /** Text to look for in lesson and recipe copy. */
  oldName: string;
  newName: string;
  since: string;
  note: string;
  sourceUrl: string;
}

export interface PathCapstone {
  recipeId: string;
  brief: string;
}

export interface TroubleshootingNote {
  problem: string;
  likelyCause: string;
  fix: string;
}

export interface VideoTimestamp {
  label: string;
  /** "mm:ss" from the video's own chapters or transcript. */
  start: string;
}

export interface SelfCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  /** Shown after answering, whichever option was picked. */
  explanation: string;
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
  /** One sentence connecting the video to the exercise when they cover different ground. */
  bridgingLine?: string;
  /** Up to 3 short "what to watch for" bullets. */
  watchFor?: string[];
  timestamps?: VideoTimestamp[];
  /** Parts of the video a learner can safely skip. */
  skipNote?: string;
  /** Short caution when the video shows something not to copy with work data. */
  safetyNote?: string;
  /** Ids from data/practice-files.json. */
  practiceFileIds?: string[];
  /** Id of a worked example under public/examples/. */
  exampleId?: string;
  selfCheck?: SelfCheckQuestion[];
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
  recommendedForTiers: AccessTierId[];
  /** Work Recipe that serves as this path's final project. */
  capstone?: PathCapstone;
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
