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

/** A single YouTube video in a week's watch order. */
export interface WatchListVideo {
  kind: "video";
  title: string;
  /** Always a direct "https://www.youtube.com/watch?v=ID" link. */
  url: string;
  hubId: string;
  creator: string;
  minutes: number;
  /** "YYYY-MM-DD" */
  published: string;
  why: string;
}

/** A course or reading step that lives off YouTube but sits in the watch order. */
export interface WatchListCourse {
  kind: "course";
  title: string;
  url: string;
  hubId: string;
  creator: string;
  effortLabel: string;
  costLabel: string;
  why: string;
}

export type WatchListItem = WatchListVideo | WatchListCourse;

export interface WatchTrackWeek {
  week: number;
  title: string;
  focus: string;
  hubIds: string[];
  /** Ordered watch list: the order is the suggested watch order. */
  watchList: WatchListItem[];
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

/** Video items of a watch list, in watch order. */
export function watchListVideos(items: WatchListItem[]): WatchListVideo[] {
  return items.filter((item): item is WatchListVideo => item.kind === "video");
}

/** Plain-language running time, for example "45 min", "1 hr", or "1 hr 11 min". */
export function formatWatchTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} hr`;
  return `${hours} hr ${minutes} min`;
}

/**
 * One-line summary of a week's watch list, for example
 * "4 videos, about 1 hr 11 min, plus 1 course step".
 */
export function formatWatchWeekSummary(items: WatchListItem[]): string {
  const videos = watchListVideos(items);
  const courseSteps = items.length - videos.length;
  const totalMinutes = videos.reduce((sum, video) => sum + video.minutes, 0);
  let summary = `${videos.length} ${videos.length === 1 ? "video" : "videos"}, about ${formatWatchTime(totalMinutes)}`;
  if (courseSteps > 0) {
    summary += `, plus ${courseSteps} course ${courseSteps === 1 ? "step" : "steps"}`;
  }
  return summary;
}

const MONTH_ABBREVIATIONS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * "2026-03-23" -> "Mar 2026". Parses the string directly (no Date object) so the
 * label never shifts with the reader's time zone or differs between server and client.
 */
export function formatPublishedMonth(published: string): string {
  const [year, month] = published.split("-");
  const label = MONTH_ABBREVIATIONS[Number(month) - 1];
  return label && year ? `${label} ${year}` : "";
}
