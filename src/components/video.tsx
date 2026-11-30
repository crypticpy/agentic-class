"use client";

import { BookOpen, ExternalLink, PlayCircle, X } from "lucide-react";
import type { ResourceItem } from "@/lib/types";
import {
  getYouTubeId,
  isYouTubeUrl,
  youTubeEmbedUrl,
  youTubeThumbnailUrl,
} from "@/lib/youtube";

/** The familiar red play badge, so video links are recognizable at a glance. */
export function YouTubeLogo({ className = "h-4 w-[1.4rem]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="28" height="20" rx="5" fill="#FF0000" />
      <polygon points="11,5.5 19.5,10 11,14.5" fill="#FFFFFF" />
    </svg>
  );
}

/** Small leading icon for a resource row: YouTube badge, play icon, or book. */
export function ResourceIcon({
  resource,
  className = "",
}: {
  resource: ResourceItem;
  className?: string;
}) {
  if (isYouTubeUrl(resource.url)) {
    return <YouTubeLogo className={`h-3.5 w-5 shrink-0 ${className}`} />;
  }
  const Icon = resource.mediaType === "video" ? PlayCircle : BookOpen;
  return (
    <Icon
      className={`h-4 w-4 shrink-0 text-[var(--accent-terracotta)] ${className}`}
    />
  );
}

/** Video still with the YouTube badge and an optional length label. Place inside a link or button with `group`. */
export function VideoThumbnail({
  videoId,
  badge,
  size = "md",
  className = "",
}: {
  videoId: string;
  badge?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={`relative block aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--ink-primary)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={youTubeThumbnailUrl(videoId)}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/0">
        <YouTubeLogo
          className={
            size === "sm"
              ? "h-5 w-7 drop-shadow-md"
              : "h-9 w-[3.15rem] drop-shadow-md"
          }
        />
      </span>
      {badge && (
        <span
          className={`absolute rounded bg-black/80 font-semibold text-white ${
            size === "sm"
              ? "bottom-1 right-1 px-1 text-xs"
              : "bottom-1.5 right-1.5 px-1.5 py-0.5 text-xs"
          }`}
        >
          {badge}
        </span>
      )}
    </span>
  );
}

/** Thumbnail for any resource that is a direct YouTube video; renders nothing otherwise. */
export function ResourceThumbnail({
  resource,
  className,
}: {
  resource: ResourceItem;
  className?: string;
}) {
  const videoId = getYouTubeId(resource.url);
  if (!videoId) return null;
  return (
    <VideoThumbnail
      videoId={videoId}
      badge={resource.duration}
      className={className}
    />
  );
}

/** Leading media for a compact resource row: a small video still when there is one, otherwise an icon. */
export function ResourceRowMedia({ resource }: { resource: ResourceItem }) {
  const videoId = getYouTubeId(resource.url);
  if (!videoId) return <ResourceIcon resource={resource} className="mt-0.5" />;
  return (
    <span className="block w-24 shrink-0">
      <VideoThumbnail videoId={videoId} badge={resource.duration} size="sm" />
    </span>
  );
}

interface LessonVideoProps {
  videoId: string;
  title: string;
  url: string;
  /** Label on the thumbnail, e.g. the video's real length. */
  badge: string;
  playing: boolean;
  /** Where to start playback, in seconds. */
  startSeconds: number;
  onPlay: () => void;
  onClose: () => void;
}

/** Click-to-play lesson video: the thumbnail swaps for the player in place, so the exercise stays on screen. */
export function LessonVideo({
  videoId,
  title,
  url,
  badge,
  playing,
  startSeconds,
  onPlay,
  onClose,
}: LessonVideoProps) {
  const openOnYouTube = (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline"
    >
      <YouTubeLogo className="h-3 w-[1.05rem]" />
      <span>Open on YouTube</span>
      <ExternalLink className="h-3 w-3" />
    </a>
  );

  if (playing) {
    return (
      <div>
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--ink-primary)]">
          <iframe
            key={startSeconds}
            src={youTubeEmbedUrl(videoId, startSeconds)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <X className="h-3 w-3" />
            <span>Close video</span>
          </button>
          {openOnYouTube}
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play video here: ${title}`}
        className="group block w-full text-left"
      >
        <VideoThumbnail videoId={videoId} badge={badge} />
      </button>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        <span className="font-medium text-[var(--ink-muted)]">
          Plays right here
        </span>
        {openOnYouTube}
      </div>
    </div>
  );
}
