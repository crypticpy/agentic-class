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

export interface WorkshopCategory {
  id: string;
  label: string;
  summary: string;
  order: number;
}

export interface RecipeStoryIntro {
  scenario: string;
  whyThisBeatsPlainChat: string;
  whyPolishMatters: string;
}

export interface RecipeMicroStep {
  action: string;
  why: string;
}

export interface RecipeWalkthroughStep {
  stepNumber: number;
  title: string;
  whatThisMeans: string;
  howToDoIt: RecipeMicroStep[];
  whatYouShouldSee: string;
  showPracticeFiles?: boolean;
  showAnswerKeys?: boolean;
  showSkillPrompt?: boolean;
  showWorkedExample?: boolean;
  showCompanionSkills?: boolean;
  showSafetyAndFixes?: boolean;
  showPlatformHelp?: boolean;
  copyPrompt?: string;
  copyPromptLabel?: string;
  quickTip?: string;
}

export type WorkshopLevel = 1 | 2 | 3;

export interface PromptHighlight {
  id: string;
  label: string;
  exactText: string;
  tone: "terracotta" | "teal" | "ochre";
  whyItIsHere: string;
  ifYouSkipIt: string;
  reuseAnywhere: string;
}

export interface AnnotatedPrompt {
  intro: string;
  starterPrompt: string;
  highlights: PromptHighlight[];
  whySkillGoesFurther: string;
}

export interface LegoBlockMeta {
  level: WorkshopLevel;
  levelLabel: string;
  buildsOn: string[];
  newBlocks: string[];
}

export interface ScaleUpPath {
  adaptPromptSwaps: string[];
  authorYourOwnSkill: string;
  connectToolsNext: string;
}

export interface RecipeItem {
  id: string;
  wave: number;
  level: WorkshopLevel;
  category: string;
  icon?: string;
  title: string;
  tagline: string;
  deliverables: string[];
  dataHabitBadge: string;
  safetyLevel: "green" | "yellow";
  timeEstimate: string;
  bestFor: string;
  story: RecipeStoryIntro;
  legoBlocks: LegoBlockMeta;
  annotatedPrompt: AnnotatedPrompt;
  scaleUp: ScaleUpPath;
  walkthroughSteps: RecipeWalkthroughStep[];
  matchingSkillSlug: string;
  companionSkillSlugs: string[];
  startInBaseChat: string[];
  upgradeToCowork: string[];
  featuredResourceIds: string[];
  safetyCheck: string;
  /** "When it goes wrong" notes shown behind a toggle. */
  troubleshooting?: TroubleshootingNote[];
  /** Practice files shown on Step 1 (ids from data/practice-files.json). */
  practiceFileIds?: string[];
  /** Answer keys shown on Step 3 (ids from data/practice-files.json). */
  answerKeyFileIds?: string[];
  /** Id of a worked example under public/examples/. */
  exampleId?: string;
  /** Feature types the recipe relies on, for "on your platform" help. */
  capabilities?: CapabilityId[];
  /** Optional per-platform caveat notes shown inside PlatformHelp. */
  platformNotes?: Partial<Record<PlatformId, string>>;
  /** Optional link to a deeper part of The Course shown on Step 4. */
  relatedCoursePart?: { label: string; href: string };
  /** Optional 1-2 quick data-habit check questions shown on Step 4. */
  selfCheck?: SelfCheckQuestion[];
}

/** A fictional, Green-data file learners can download to practice with. */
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

/** The four AI assistants learners are most likely to have. */
export type PlatformId = "copilot" | "chatgpt" | "claude" | "gemini";

/** Agent tools covered by Build Bigger Projects. */
export type AgentToolId = "claude-code" | "codex" | "antigravity";

/** One tool's answer for one topic in data/agent-tool-map.json. */
export interface AgentToolEntry {
  name: string;
  how: string;
  caveat?: string;
  sourceUrl: string;
  verified: boolean;
}

export interface AgentToolMap {
  checkedOn: string;
  tools: { id: AgentToolId; label: string; maker: string }[];
  topics: Record<
    string,
    { label: string; tools: Record<AgentToolId, AgentToolEntry> }
  >;
}

/** A kind of feature a lesson relies on; each platform has its own name for it. */
export type CapabilityId =
  | "chat-upload"
  | "grounded-workspace"
  | "project-space"
  | "editable-page"
  | "saved-checklist"
  | "agent-mode"
  | "spreadsheet-ai"
  | "image-flyer"
  | "small-app"
  | "single-file-html"
  | "long-research"
  | "custom-agents"
  | "scheduled-tasks"
  | "parallel-tasks";

export interface PlatformFeature {
  /** What the feature is called on that platform today. */
  name: string;
  whereToFind: string;
  freeTier: "yes" | "limited" | "no";
  planNote: string;
  caveat: string;
  sourceUrl: string;
  verified: boolean;
}

export interface PlatformCapability {
  /** Plain-Language description of the feature. */
  plain: string;
  copilot: PlatformFeature;
  chatgpt: PlatformFeature;
  claude: PlatformFeature;
  gemini: PlatformFeature;
}

export interface PlatformMap {
  checkedOn: string;
  capabilities: Partial<Record<CapabilityId, PlatformCapability>>;
}

export interface LessonGuideVisual {
  src: string;
  alt: string;
  caption?: string;
}

export interface LessonGuideStep {
  title: string;
  /** 1 crisp sentence explaining WHY we are doing this step before asking the learner to act. */
  why?: string;
  detail: string;
  /** Optional inline teaching diagram shown right inside the step. */
  visual?: LessonGuideVisual;
  /** Exact text to paste into the AI, written to work on any platform. */
  prompt?: string;
  /** What the learner should see if the step worked. */
  expect?: string;
  /** Renders the matching button or links inside the step. */
  show?: "skillPrompt" | "practiceFiles" | "example";
}

/** Everything a beginner needs to finish a lesson's exercise on their own. */
export interface LessonGuide {
  goal: string;
  youNeed: string[];
  prerequisiteLessonId?: string | null;
  steps: LessonGuideStep[];
  whyItMatters: string;
  stuck: { problem: string; fix: string }[];
  capabilities: CapabilityId[];
  /** Only where this exercise differs on a platform. */
  platformNotes?: Partial<Record<PlatformId, string>>;
}

export interface PathComparisonCallout {
  title: string;
  plainChatLabel: string;
  plainChatPoints: string[];
  workflowLabel: string;
  workflowPoints: string[];
  takeaway: string;
}

export interface LearningLesson {
  id: string;
  stepNumber: number;
  resourceId: string;
  watchMinutes: number;
  practiceMinutes: number;
  safetyLevel: "green" | "yellow";
  /** Plain-Language lesson headline shown first on the card (above the video title). */
  lessonTitle?: string;
  /** 1-2 sentences setting up the workplace situation and why we are doing this step now. */
  scenarioHook?: string;
  /** Concrete benefit of this setup over typing a one-off prompt in a blank chat. */
  whyBetterThanPlainChat?: string;
  /** Short handoff showing what you have now and what comes next. */
  nextBridge?: string;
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
  guide?: LessonGuide;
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
  /** Story-driven framing shown at the top of the path before Module 1. */
  storyTitle?: string;
  whyStartHere?: string;
  whyThisBeatsPlainChat?: string;
  comparisonCallout?: PathComparisonCallout;
  recommendedForTiers: AccessTierId[];
  /** Work Recipe that serves as this path's final project. */
  capstone?: PathCapstone;
  modules: LearningModule[];
}

export type SkillCategory =
  | "deliverable"
  | "process"
  | "governance"
  | "app-dev";

export interface SkillAsset {
  slug: string;
  name: string;
  plainTitle: string;
  description: string;
  category: SkillCategory;
  author: string;
  version: string;
  downloadUrl: string;
  zipUrl: string;
  copyPromptText: string;
  bodyMarkdown: string;
  rawMarkdown: string;
  lineCount: number;
}
