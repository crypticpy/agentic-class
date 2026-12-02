import raw from "./learning-hub.json";

export type LearningHubTrackId =
  | "foundations"
  | "personal-agents"
  | "strategy-governance"
  | "it-leadership";

export interface LearningHubProgram {
  title: string;
  provider: string;
  kind: string;
  level: string;
  cost: string;
  effort?: string;
  prereq?: string;
  bestFor: string;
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
  summary: string;
  practiceNote: string;
  practiceLinks: LearningHubTrackPracticeLink[];
  items: LearningHubProgram[];
}

export interface LearningHubRolePick {
  role: string;
  pick: string;
  why: string;
  trackId: LearningHubTrackId;
}

export interface LearningHubBook {
  title: string;
  author: string;
  bestFor: string;
  url: string;
  verified: boolean;
}

export interface LearningHubVoice {
  name: string;
  kind: string;
  whyFollow: string;
  url: string;
  verified: boolean;
}

export interface LearningHubFieldNote {
  title: string;
  note: string;
}

export interface LearningHubData {
  checkedOn: string;
  portfolioVsCert: {
    heading: string;
    body: string;
  };
  quickPickByRole: LearningHubRolePick[];
  tracks: LearningHubTrack[];
  books: LearningHubBook[];
  voicesAndCommunities: LearningHubVoice[];
  fieldNotes: LearningHubFieldNote[];
  studyPlanCoachPrompt: string;
}

export const LEARNING_HUB_ROUTE = "/resources";
export const LEARNING_HUB: LearningHubData = raw as unknown as LearningHubData;
export const LEARNING_HUB_PROGRAM_TOTAL = LEARNING_HUB.tracks.reduce(
  (sum, t) => sum + t.items.length,
  0
);
