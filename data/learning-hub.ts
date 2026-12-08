import raw from "./learning-hub.json";

export type LearningHubTrackId =
  | "foundations"
  | "personal-agents"
  | "strategy-governance"
  | "process-data"
  | "it-leadership";

export type LearningHubRoleId = "staff" | "manager" | "executive" | "builder";
export type LearningHubCostTier =
  | "free"
  | "freemium"
  | "preview-paywall"
  | "paid";
export type LearningHubDeliveryBadge =
  | "Direct University"
  | "First-Party Lab"
  | "Open Ecosystem"
  | "Standards Body"
  | "This Portal";

export interface LearningHubRoleDef {
  id: LearningHubRoleId;
  label: string;
  shortDesc: string;
}

export interface LearningHubPlaylistStep {
  step: number;
  title: string;
  provider: string;
  costTier: LearningHubCostTier;
  why: string;
  href: string;
  internal: boolean;
}

export interface LearningHubPlaylist {
  roleId: LearningHubRoleId;
  title: string;
  subtitle: string;
  steps: LearningHubPlaylistStep[];
}

export interface LearningHubProgram {
  title: string;
  provider: string;
  kind: string;
  deliveryBadge?: LearningHubDeliveryBadge;
  level: string;
  cost: string;
  costTier: LearningHubCostTier;
  roles: LearningHubRoleId[];
  effort?: string;
  prereq?: string;
  bestFor: string;
  startLabel?: string;
  startUrl?: string;
  hubLabel?: string;
  url: string;
  internalHref?: string;
  verified: boolean;
}

export interface LearningHubTrackPracticeLink {
  label: string;
  href: string;
}

export interface LearningHubTrack {
  id: LearningHubTrackId;
  label: string;
  audience: string;
  roles: LearningHubRoleId[];
  summary: string;
  practiceNote: string;
  practiceLinks: LearningHubTrackPracticeLink[];
  items: LearningHubProgram[];
}

export interface LearningHubPlaybookItem {
  name: string;
  affiliation: string;
  kind: string;
  costTier: LearningHubCostTier;
  roles: LearningHubRoleId[];
  summary: string;
  startLabel: string;
  startUrl: string;
  hubLabel?: string;
  url: string;
  verified: boolean;
}

export interface LearningHubPlaybookPillar {
  id: string;
  title: string;
  summary: string;
  items: LearningHubPlaybookItem[];
}

export interface LearningHubBook {
  title: string;
  author: string;
  costTier: LearningHubCostTier;
  roles: LearningHubRoleId[];
  bestFor: string;
  url: string;
  verified: boolean;
}

export interface LearningHubVoice {
  name: string;
  kind: string;
  costTier: LearningHubCostTier;
  roles: LearningHubRoleId[];
  whyFollow: string;
  startLabel?: string;
  startUrl?: string;
  hubLabel?: string;
  url: string;
  verified: boolean;
}

export interface LearningHubCodeResource {
  name: string;
  affiliation: string;
  costTier: LearningHubCostTier;
  summary: string;
  startLabel: string;
  startUrl: string;
  hubLabel?: string;
  url: string;
  verified: boolean;
}

export interface LearningHubFieldNote {
  title: string;
  note: string;
}

export interface LearningHubPlanCourse {
  title: string;
  provider: string;
  costTier: LearningHubCostTier;
  effort: string;
  whyHere: string;
  href: string;
  internal: boolean;
}

export interface LearningHubPlanStage {
  stageNumber: number;
  stageLabel: string;
  goal: string;
  courses: LearningHubPlanCourse[];
}

export interface LearningHubPlan {
  id: string;
  parentRole: LearningHubRoleId;
  roleTitle: string;
  emergingTag: string;
  whoItsFor: string;
  outcomeSummary: string;
  estimatedTime: string;
  zeroBudgetOption: string;
  employerFundedUpgrade: string;
  portfolioProof: string;
  stages: LearningHubPlanStage[];
}

export interface LearningHubData {
  checkedOn: string;
  portfolioVsCert: {
    heading: string;
    body: string;
  };
  vettingNote?: {
    heading: string;
    body: string;
  };
  roles: LearningHubRoleDef[];
  rolePlaylists: LearningHubPlaylist[];
  learningPlans: LearningHubPlan[];
  tracks: LearningHubTrack[];
  playbookPillars: LearningHubPlaybookPillar[];
  books: LearningHubBook[];
  voicesAndCommunities: LearningHubVoice[];
  codeLevelResources: LearningHubCodeResource[];
  fieldNotes: LearningHubFieldNote[];
  studyPlanCoachPrompt: string;
}

export const LEARNING_HUB_ROUTE = "/resources";
export const LEARNING_HUB: LearningHubData = raw as unknown as LearningHubData;
export const LEARNING_HUB_PROGRAM_TOTAL = LEARNING_HUB.tracks.reduce(
  (sum, t) => sum + t.items.length,
  0
);
export const LEARNING_HUB_PLAYBOOK_TOTAL =
  LEARNING_HUB.playbookPillars.reduce((sum, p) => sum + p.items.length, 0) +
  LEARNING_HUB.books.length +
  LEARNING_HUB.voicesAndCommunities.length +
  LEARNING_HUB.codeLevelResources.length;
