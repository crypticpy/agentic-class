"use client";

import { onTabListKeyDown } from "@/lib/tabKeys";
import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import type { ResourceItem, ResourceTrack } from "@/lib/types";
import { ResourceIcon, ResourceThumbnail } from "../video";

interface ResourceDirectoryProps {
  /** Tracks shown as tabs (the public-sector corner is rendered separately). */
  tracks: ResourceTrack[];
  resources: ResourceItem[];
}

export function ResourceDirectory({
  tracks: mainTracks,
  resources,
}: ResourceDirectoryProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(mainTracks[0].id);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>(
    {}
  );

  // Strictly <= 3 featured videos per track in the default view
  const activeTrack =
    mainTracks.find((t) => t.id === activeTrackId) ?? mainTracks[0];
  const trackItems = resources.filter((r) => r.track === activeTrack.id);
  const featuredVideos = trackItems
    .filter((r) => r.mediaType === "video" && r.featured)
    .slice(0, 3);
  const featuredArticles = trackItems.filter(
    (r) => r.mediaType === "article" && r.featured
  );
  const visibleDefaultIds = new Set([
    ...featuredVideos.map((v) => v.id),
    ...featuredArticles.map((a) => a.id),
  ]);
  const overflowItems = trackItems.filter((r) => !visibleDefaultIds.has(r.id));
  const isTrackExpanded = Boolean(expandedTracks[activeTrack.id]);

  return (
    <div className="mt-7">
      <div
        role="tablist"
          onKeyDown={onTabListKeyDown}
        aria-label="Learning library tracks"
        className="flex flex-wrap gap-2"
      >
        {mainTracks.map((track) => {
          const isSelected = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTrackId(track.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isSelected
                  ? "bg-[var(--accent-teal)] text-white shadow-xs"
                  : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {track.label}
            </button>
          );
        })}
      </div>

      <div className="editorial-card mt-5 p-6 sm:p-7">
        <p className="text-sm text-[var(--ink-secondary)]">
          {activeTrack.summary}
        </p>

        {/* Featured Videos (Strictly <= 3) */}
        <div className="mt-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
              Featured Videos (Top {featuredVideos.length})
            </h3>
            <span className="text-xs text-[var(--ink-muted)]">
              Plain-language picks to watch first
            </span>
          </div>

          <div className="mt-3 grid gap-3.5 md:grid-cols-3">
            {featuredVideos.map((vid) => (
              <a
                key={vid.id}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-terracotta)]"
              >
                <div>
                  <ResourceThumbnail resource={vid} className="mb-3" />
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                    <span className="inline-flex items-center gap-1.5">
                      <ResourceIcon resource={vid} />
                      {vid.format}
                      {vid.duration ? ` · ${vid.duration}` : ""}
                    </span>
                    <ExternalLink
                      className="h-3 w-3 text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-terracotta-dark)]">
                    {vid.title}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                    {vid.creator}
                  </p>
                </div>
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {vid.why}
                </p>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        {/* Essential Guides & Standards */}
        {featuredArticles.length > 0 && (
          <div className="mt-7">
            <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
              Essential Guides &amp; References
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {featuredArticles.map((art) => (
                <a
                  key={art.id}
                  href={art.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {art.format} · {art.creator}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)] group-hover:underline">
                      {art.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {art.why}
                    </p>
                  </div>
                  <ExternalLink
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Overflow Accordion */}
        {overflowItems.length > 0 && (
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() =>
                setExpandedTracks((prev) => ({
                  ...prev,
                  [activeTrack.id]: !prev[activeTrack.id],
                }))
              }
              aria-expanded={isTrackExpanded}
              className="flex w-full items-center justify-between rounded-xl bg-[var(--bg-warm-tint)]/75 px-4 py-3 text-left text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]"
            >
              <span>
                {isTrackExpanded
                  ? `Hide additional resources in ${activeTrack.shortLabel}`
                  : `Show ${overflowItems.length} more vetted resources in ${activeTrack.shortLabel}`}
              </span>
              {isTrackExpanded ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              )}
            </button>

            {isTrackExpanded && (
              <ul className="mt-3 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                {overflowItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-4 px-4 py-3.5 text-sm transition-colors hover:bg-[var(--bg-surface)]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                          <span className="font-semibold text-[var(--accent-teal-dark)]">
                            {item.format}
                            {item.duration ? ` (${item.duration})` : ""}
                          </span>
                          <span>•</span>
                          <span>{item.creator}</span>
                          {item.lastVerified && (
                            <>
                              <span>•</span>
                              <span>
                                Link checked{" "}
                                {new Date(
                                  `${item.lastVerified}T12:00:00`
                                ).toLocaleDateString("en-US", {
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                          {item.why}
                        </p>
                      </div>
                      <ExternalLink
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
