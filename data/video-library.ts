import raw from "./video-library.json";

export type VideoDomainId =
  | "office-productivity"
  | "data-analytics"
  | "app-building"
  | "agentic-automation"
  | "strategy-leadership"
  | "official-academies"
  | "open-universities";

export type VideoSkillTier = 1 | 2 | 3 | 4;

export type VideoAccessModel =
  | "free"
  | "free-videos-paid-labs"
  | "free-with-upsell"
  | "mixed-paywall";

export interface VideoDomain {
  id: VideoDomainId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface StandoutVideoLink {
  title: string;
  url: string;
}

export interface VideoHubEntry {
  id: string;
  name: string;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  kind: "practitioner" | "official" | "university";
  domain: VideoDomainId;
  tiers: VideoSkillTier[];
  rating: number;
  scale: string;
  accessModel: VideoAccessModel;
  accessLabel: string;
  caveat?: string;
  summary: string;
  standoutVideos: StandoutVideoLink[];
  tags: string[];
  checkedOn: "2026-12-07";
}

export interface WatchTrackWeek {
  week: number;
  title: string;
  focus: string;
  hubIds: string[];
}

export interface WatchTrack {
  id: string;
  badge: string;
  title: string;
  audience: string;
  tiers: VideoSkillTier[];
  weeks: WatchTrackWeek[];
}

export interface RatingCriterion {
  name: string;
  weight: string;
  detail: string;
}

export interface EcosystemAdvisory {
  id: string;
  title: string;
  tone: "warning" | "info";
  detail: string;
}

export interface VideoLibraryData {
  checkedOn: string;
  domains: VideoDomain[];
  channels: VideoHubEntry[];
  watchTracks: WatchTrack[];
  ratingRubric: RatingCriterion[];
  advisories: EcosystemAdvisory[];
}

export const VIDEO_LIBRARY: VideoLibraryData =
  raw as unknown as VideoLibraryData;
export const VIDEO_HUB_TOTAL = VIDEO_LIBRARY.channels.length;
export const VIDEO_WATCH_TRACK_TOTAL = VIDEO_LIBRARY.watchTracks.length;
