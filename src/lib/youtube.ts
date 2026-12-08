/** Returns the video id for a direct YouTube watch link, or null for anything else. */
export function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtube.com" && parsed.pathname === "/watch") {
      return parsed.searchParams.get("v");
    }
    if (host === "youtu.be") {
      return parsed.pathname.slice(1) || null;
    }
  } catch {
    // Not a valid URL
  }
  return null;
}

/**
 * Builds a YouTube link that queues the given videos, in order, as a temporary
 * playlist (no sign-in needed). Links that are not direct YouTube videos are
 * skipped. Returns null when no video ids remain.
 */
export function youTubePlaylistUrl(videoUrls: string[]): string | null {
  const ids = videoUrls
    .map(getYouTubeId)
    .filter((id): id is string => Boolean(id));
  if (ids.length === 0) return null;
  return `https://www.youtube.com/watch_videos?video_ids=${ids.map(encodeURIComponent).join(",")}`;
}

export function isYouTubeUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host === "youtube.com" || host === "youtu.be";
  } catch {
    return false;
  }
}

export function youTubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function youTubeEmbedUrl(videoId: string, startSeconds = 0): string {
  const start = startSeconds > 0 ? `&start=${Math.floor(startSeconds)}` : "";
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0${start}`;
}

/** "mm:ss" or "h:mm:ss" → seconds. Returns 0 for anything unreadable. */
export function timestampToSeconds(stamp: string): number {
  const parts = stamp.split(":").map((p) => Number(p));
  if (parts.length < 2 || parts.length > 3 || parts.some((n) => Number.isNaN(n))) {
    return 0;
  }
  return parts.reduce((total, n) => total * 60 + n, 0);
}
