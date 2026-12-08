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
  /** Overrides the generic badge text for this item's tier, for example "Free Path · Paid Exam". */
  costLabel?: string;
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
  /** Overrides the generic badge text for this item's tier, for example "Free Path · Paid Exam". */
  costLabel?: string;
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
  /** Overrides the generic badge text for this item's tier, for example "Free Path · Paid Exam". */
  costLabel?: string;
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
  /** Overrides the generic badge text for this item's tier, for example "Free Path · Paid Exam". */
  costLabel?: string;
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
  /** Overrides the generic badge text for this item's tier, for example "Free Path · Paid Exam". */
  costLabel?: string;
  effort: string;
  whyHere: string;
  href: string;
  internal: boolean;
  /** Part of the free "start here" core of the plan. */
  core?: boolean;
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
  /** Study pace used to turn the summed course hours into weeks. */
  hoursPerWeek: number;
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

/**
 * The one shared "can I learn this for $0?" test. Free and freemium items
 * qualify (freemium primary links point at the free path); preview-paywall
 * and paid items do not.
 */
export function isZeroBudget(tier: LearningHubCostTier): boolean {
  return tier === "free" || tier === "freemium";
}

export const COST_TIER_LABELS: Record<LearningHubCostTier, string> = {
  free: "Free",
  freemium: "Free to Learn · Paid Extras",
  "preview-paywall": "Module 1 Free · Paid Full Course",
  paid: "Paid",
};

export function costLabelFor(item: {
  costTier: LearningHubCostTier;
  costLabel?: string;
}): string {
  return item.costLabel ?? COST_TIER_LABELS[item.costTier];
}

export interface EffortHours {
  min: number;
  max: number;
  /** True when the real total can run longer than max ("38+ hrs", "per lab"). */
  openEnded: boolean;
}

const EFFORT_PATTERN =
  /(\d+(?:\.\d+)?)(?:\s*to\s*(\d+(?:\.\d+)?))?(\+)?\s*(min|hrs?)/i;

/** Reads effort strings such as "~60 min", "~1 to 2 hrs" or "~38+ hrs". */
export function parseEffortHours(effort: string): EffortHours | null {
  const match = EFFORT_PATTERN.exec(effort);
  if (!match) return null;
  const scale = match[4].toLowerCase() === "min" ? 1 / 60 : 1;
  const low = Number(match[1]) * scale;
  const high = (match[2] ? Number(match[2]) : Number(match[1])) * scale;
  return {
    min: low,
    max: high,
    openEnded: Boolean(match[3]) || /\bper\b/i.test(effort),
  };
}

/** Adds up course efforts; an unreadable effort marks the total open-ended. */
export function sumCourseHours(
  courses: Pick<LearningHubPlanCourse, "effort">[]
): EffortHours {
  return courses.reduce<EffortHours>(
    (total, course) => {
      const hours = parseEffortHours(course.effort);
      if (!hours) return { ...total, openEnded: true };
      return {
        min: total.min + hours.min,
        max: total.max + hours.max,
        openEnded: total.openEnded || hours.openEnded,
      };
    },
    { min: 0, max: 0, openEnded: false }
  );
}

function roundHours(hours: number): number {
  return hours < 1 ? 1 : Math.round(hours);
}

/** "about 29 to 31 hours" or "about 95 to 164+ hours". */
export function formatHoursRange(hours: EffortHours): string {
  const low = roundHours(hours.min);
  const high = roundHours(hours.max);
  const plus = hours.openEnded ? "+" : "";
  if (low === high) return `about ${low}${plus} ${low === 1 && !plus ? "hour" : "hours"}`;
  return `about ${low} to ${high}${plus} hours`;
}

/** "about 10 to 11 weeks at 3 hrs/week". */
export function formatWeeksAtPace(
  hours: EffortHours,
  hoursPerWeek: number
): string {
  const low = Math.max(1, Math.ceil(hours.min / hoursPerWeek));
  const high = Math.max(1, Math.ceil(hours.max / hoursPerWeek));
  const plus = hours.openEnded ? "+" : "";
  const span =
    low === high
      ? `${low}${plus} ${low === 1 && !plus ? "week" : "weeks"}`
      : `${low} to ${high}${plus} weeks`;
  return `about ${span} at ${hoursPerWeek} hrs/week`;
}
