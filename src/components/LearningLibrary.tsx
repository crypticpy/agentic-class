"use client";

import { useState } from "react";
import {
  BookOpen,
  Building2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Mail,
  MessageSquarePlus,
  PlayCircle,
} from "lucide-react";
import type { ResourceItem, ResourceTrack } from "@/lib/types";

interface LearningLibraryProps {
  tracks: ResourceTrack[];
  resources: ResourceItem[];
}

const FEEDBACK_EMAIL =
  process.env.NEXT_PUBLIC_FEEDBACK_EMAIL || "ai-playbook@example.org";
const GITHUB_REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ||
  "https://github.com/crypticpy/agentic-class";

export function LearningLibrary({ tracks, resources }: LearningLibraryProps) {
  const mainTracks = tracks.filter((t) => t.id !== "public-sector");
  const [activeTrackId, setActiveTrackId] = useState<string>(mainTracks[0].id);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>(
    {}
  );
  const [showPublicSector, setShowPublicSector] = useState(false);

  // Lightweight topic request form state
  const [topicTitle, setTopicTitle] = useState("");
  const [topicDetails, setTopicDetails] = useState("");

  const activeTrack =
    mainTracks.find((t) => t.id === activeTrackId) ?? mainTracks[0];
  const trackItems = resources.filter((r) => r.track === activeTrack.id);

  // Enforce strict progressive disclosure: at most 3 featured videos visible by default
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

  const publicSectorItems = resources.filter(
    (r) => r.track === "public-sector"
  );

  const encodedSubject = encodeURIComponent(
    `[AI at Work Playbook] Topic Request: ${topicTitle.trim() || "New Idea"}`
  );
  const encodedBody = encodeURIComponent(
    [
      `Topic or Workflow Requested: ${topicTitle.trim() || "(describe topic)"}`,
      "",
      `Details / Team Context:`,
      topicDetails.trim() || "(What tool or everyday task would help most?)",
      "",
      "Submitted from the Getting Started with AI at Work playbook.",
    ].join("\n")
  );

  const mailtoHref = `mailto:${FEEDBACK_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
  const githubIssueHref = `${GITHUB_REPO_URL}/issues/new?title=${encodedSubject}&body=${encodedBody}&labels=topic-request`;

  return (
    <section
      id="library"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Section 6 · Curated Learning Library
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            Vetted 2026 Videos &amp; Guides
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            No endless link dumps—each track highlights{" "}
            <strong>at most 3 featured videos</strong> up front so you can watch
            one today and expand the rest whenever you&apos;re ready.
          </p>
        </div>

        {/* Track Tabs */}
        <div
          role="tablist"
          aria-label="Learning library tracks"
          className="mt-7 flex flex-wrap gap-2"
        >
          {mainTracks.map((track) => {
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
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

        {/* Active Track Panel */}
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
                Plain-English picks to watch first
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
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                      <span className="inline-flex items-center gap-1">
                        <PlayCircle className="h-3.5 w-3.5" />
                        {vid.format}
                        {vid.duration ? ` · ${vid.duration}` : ""}
                      </span>
                      <ExternalLink className="h-3 w-3 text-[var(--ink-muted)]" />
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
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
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
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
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
                          </div>
                          <p className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                            {item.why}
                          </p>
                        </div>
                        <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Collapsible Public-Sector / Regulated Orgs Corner */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowPublicSector((prev) => !prev)}
            aria-expanded={showPublicSector}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-4 text-left shadow-xs transition-colors hover:border-[var(--accent-teal)]"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                <Building2 className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                  Working in Government or Regulated Orgs?
                </span>
                <span className="block text-xs text-[var(--ink-muted)]">
                  Optional corner: InnovateUS courses, Microsoft GCC guidance,
                  AI in City Work &amp; Texas DIR compliance
                </span>
              </span>
            </span>
            {showPublicSector ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
            )}
          </button>

          {showPublicSector && (
            <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="text-sm text-[var(--ink-secondary)]">
                Public-sector and regulated teams often work in Government
                Community Cloud (GCC / GCC High) environments where live
                connectors roll out conservatively. Remember: plain-text{" "}
                <strong className="text-[var(--ink-primary)]">SKILL.md</strong>{" "}
                checklists and clean snapshots work safely even before live
                connectors arrive.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {publicSectorItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 hover:border-[var(--accent-teal)]"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        {item.format} · {item.creator}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)] group-hover:underline">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        {item.why}
                      </p>
                    </div>
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Lightweight Topic-Request Feedback Box (mailto: + GitHub Issue) */}
        <div className="editorial-card mt-8 p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                <MessageSquarePlus className="h-4 w-4" />
                <span>Request a Topic or Recipe</span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)]">
                What everyday task should we add next?
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Want a new Work Recipe, a Connector Availability Matrix, or a
                starter{" "}
                <code className="font-mono text-xs">SKILL.md</code> for your
                department? Draft a quick note below and send it via email or
                open a pre-filled GitHub Issue.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <div>
                <label
                  htmlFor="topic-title"
                  className="block text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Topic or workflow idea
                </label>
                <input
                  id="topic-title"
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  placeholder="e.g., Grant proposal review skill, Meeting minutes to action tracker..."
                  className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="topic-details"
                  className="block text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Context or tools your team uses (optional)
                </label>
                <textarea
                  id="topic-details"
                  rows={2}
                  value={topicDetails}
                  onChange={(e) => setTopicDetails(e.target.value)}
                  placeholder="e.g., We use unlicensed Microsoft 365 Copilot Chat and Excel..."
                  className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email</span>
                </a>

                <a
                  href={githubIssueHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Open GitHub Issue</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
