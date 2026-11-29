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
  format: string;
  duration?: string;
  mediaType: "video" | "article";
  title: string;
  creator: string;
  why: string;
  url: string;
  featured: boolean;
  recipeFeatured?: boolean;
}

export interface RecipeItem {
  id: string;
  title: string;
  tagline: string;
  timeEstimate: string;
  bestFor: string;
  matchingSkillSlug: string;
  startInBaseChat: string[];
  upgradeToCowork: string[];
  featuredResourceIds: string[];
  safetyCheck: string;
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
