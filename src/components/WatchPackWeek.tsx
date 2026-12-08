import { ChevronDown, ExternalLink, GraduationCap } from "lucide-react";
import {
  formatPublishedMonth,
  formatWatchTime,
  formatWatchWeekSummary,
  watchListVideos,
  type VideoHubEntry,
  type WatchListItem,
  type WatchTrackWeek,
} from "@data/video-library";
import { isYouTubeUrl, youTubePlaylistUrl } from "@/lib/youtube";
import { YouTubeLogo } from "./video";

function WatchListEntry({ item, position }: { item: WatchListItem; position: number }) {
  const isCourse = item.kind === "course";

  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="mt-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sage-tint)] text-[11px] font-bold text-[var(--accent-teal-dark)] sm:mt-0.5"
      >
        {position}
      </span>
      <div
        className={`min-w-0 flex-1 ${
          isCourse
            ? "rounded-lg border border-dashed border-[var(--accent-ochre)]/40 bg-[var(--bg-amber-tint)]/60 px-3 py-2"
            : ""
        }`}
      >
        {isCourse && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
            <GraduationCap className="h-3 w-3" aria-hidden="true" />
            <span>Course step</span>
          </span>
        )}
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-1.5 text-sm font-semibold leading-snug text-[var(--ink-primary)] underline-offset-4 transition-colors hover:text-[var(--accent-teal-dark)] hover:underline sm:min-h-0"
        >
          <span className="min-w-0">{item.title}</span>
          <ExternalLink
            className="h-3 w-3 shrink-0 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>

        {item.kind === "video" ? (
          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-[var(--ink-muted)]">
            {isYouTubeUrl(item.url) && <YouTubeLogo className="h-3 w-[1.05rem] shrink-0" />}
            <span className="font-medium text-[var(--ink-secondary)]">{item.creator}</span>
            <span aria-hidden="true">·</span>
            <span>{formatWatchTime(item.minutes)}</span>
            {formatPublishedMonth(item.published) && (
              <>
                <span aria-hidden="true">·</span>
                <span>{formatPublishedMonth(item.published)}</span>
              </>
            )}
          </p>
        ) : (
          <>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-[var(--ink-muted)]">
              <span className="font-medium text-[var(--ink-secondary)]">{item.creator}</span>
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                {item.costLabel}
              </span>
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              <span className="font-semibold">Time:</span> {item.effortLabel}
            </p>
          </>
        )}

        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {item.why}
        </p>
      </div>
    </li>
  );
}

/**
 * One week of a watch pack: what the week covers, a one-click YouTube queue of
 * its videos, the ordered watch list (collapsible), and the channels behind it.
 */
export function WatchPackWeek({
  week,
  hubById,
  defaultOpen,
}: {
  week: WatchTrackWeek;
  hubById: Map<string, VideoHubEntry>;
  defaultOpen: boolean;
}) {
  const videos = watchListVideos(week.watchList);
  const courseStepCount = week.watchList.length - videos.length;
  const playlistUrl = youTubePlaylistUrl(videos.map((video) => video.url));
  const itemCount = week.watchList.length;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
      <div className="flex items-center gap-2">
        <span className="shrink-0 rounded-full bg-[var(--accent-teal)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
          Week {week.week}
        </span>
        <h4 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
          {week.title}
        </h4>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {week.focus}
      </p>

      {itemCount > 0 && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            {playlistUrl && (
              <a
                href={playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)] sm:min-h-0"
              >
                <YouTubeLogo className="h-3 w-[1.05rem]" />
                <span>Play this week on YouTube</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="sr-only">
                  {" "}
                  (Week {week.week}, {videos.length} videos in order, opens in a new tab)
                </span>
              </a>
            )}
            <p className="text-xs font-semibold text-[var(--ink-primary)]">
              {formatWatchWeekSummary(week.watchList)}
            </p>
          </div>
          {playlistUrl && (
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
              Opens YouTube with {videos.length === 1 ? "this video" : `these ${videos.length} videos`}{" "}
              queued in order. No sign-in needed.
              {courseStepCount > 0 &&
                " Course steps are not on YouTube, so open them from the watch list."}
            </p>
          )}

          <details
            open={defaultOpen}
            className="group mt-3 border-t border-[var(--border-subtle)] pt-1"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-teal-dark)] sm:min-h-9 [&::-webkit-details-marker]:hidden">
              <span>
                Week {week.week} watch list, in order ({itemCount}{" "}
                {itemCount === 1 ? "item" : "items"})
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            {/* role="list" keeps list semantics in Safari, where list-style: none drops them */}
            <ol role="list" className="mt-2 space-y-3.5 pb-1">
              {week.watchList.map((item, index) => (
                <WatchListEntry
                  key={`${index}-${item.url}`}
                  item={item}
                  position={index + 1}
                />
              ))}
            </ol>
          </details>
        </>
      )}

      <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
          Channels behind this week
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {week.hubIds.map((hubId) => {
            const hub = hubById.get(hubId);
            if (!hub) return null;
            const isYT = isYouTubeUrl(hub.url);
            return (
              <a
                key={`${week.week}-${hub.id}`}
                href={hub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
              >
                {isYT && <YouTubeLogo className="h-3 w-[1.05rem] shrink-0" />}
                <span>{hub.name}</span>
                <ExternalLink
                  className="h-3 w-3 shrink-0 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
