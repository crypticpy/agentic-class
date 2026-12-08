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
  /** Short cost note shown beside the secondary link when it is not free. */
  secondaryCostLabel?: string;
  kind: "practitioner" | "official" | "university";
  domain: VideoDomainId;
  tiers: VideoSkillTier[];
  rating: number;
  scale: string;
  accessModel: VideoAccessModel;
  accessLabel: string;
  /** True when the free content still needs a free sign-up or sign-in. */
  needsFreeAccount?: boolean;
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

/**
 * Plain-language mix of entry kinds, for example
 * "48 channels, 9 academies, and 12 open courses".
 */
export function formatEntryMix(hubs: Pick<VideoHubEntry, "kind">[]): string {
  let channels = 0;
  let academies = 0;
  let courses = 0;
  for (const hub of hubs) {
    if (hub.kind === "official") academies += 1;
    else if (hub.kind === "university") courses += 1;
    else channels += 1;
  }
  const parts: string[] = [];
  if (channels) parts.push(`${channels} ${channels === 1 ? "channel" : "channels"}`);
  if (academies) {
    parts.push(`${academies} ${academies === 1 ? "academy" : "academies"}`);
  }
  if (courses) {
    parts.push(`${courses} ${courses === 1 ? "open course" : "open courses"}`);
  }
  if (parts.length === 0) return "0 channels";
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts[0]}, ${parts[1]}, and ${parts[2]}`;
}

export const VIDEO_ENTRY_MIX = formatEntryMix(VIDEO_LIBRARY.channels);
