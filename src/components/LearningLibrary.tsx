"use client";

import { useState } from "react";
import {
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Library,
  Mail,
  MessageSquarePlus,
  PlayCircle,
  RotateCcw,
  Wrench,
} from "lucide-react";
import type {
  LearningPath,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
} from "@/lib/types";

interface LearningLibraryProps {
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  activePathId: string;
  completedLessonIds: string[];
  onSelectPath: (pathId: string) => void;
  onToggleLesson: (lessonId: string, resourceId?: string) => void;
  onResetProgress: () => void;
  onJumpToSkill: (slug: string) => void;
}

const FEEDBACK_EMAIL =
  process.env.NEXT_PUBLIC_FEEDBACK_EMAIL || "info@aboveearthproductions.com";
const GITHUB_REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ||
  "https://github.com/crypticpy/agentic-class";

export function LearningLibrary({
  paths,
  tracks,
  resources,
  skills,
  activePathId,
  completedLessonIds,
  onSelectPath,
  onToggleLesson,
  onResetProgress,
  onJumpToSkill,
}: LearningLibraryProps) {
  const [viewMode, setViewMode] = useState<"paths" | "directory">("paths");
  const mainTracks = tracks.filter((t) => t.id !== "public-sector");
  const [activeTrackId, setActiveTrackId] = useState<string>(mainTracks[0].id);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>(
    {}
  );
  const [expandedModules, setExpandedModules] = useState<
    Record<string, boolean>
  >({});
  const [showPublicSector, setShowPublicSector] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Lightweight topic request form state
  const [topicTitle, setTopicTitle] = useState("");
  const [topicDetails, setTopicDetails] = useState("");

  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));

  const activePath = paths.find((p) => p.id === activePathId) ?? paths[0];
  const allPathLessons = activePath.modules.flatMap((m) => m.lessons);
  const completedInPath = allPathLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const pathProgressPct =
    allPathLessons.length > 0
      ? Math.round((completedInPath / allPathLessons.length) * 100)
      : 0;

  const totalLessonsAcrossAllPaths = paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  // Directory view calculations (strictly <= 3 featured videos per track)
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

  const publicSectorItems = resources.filter(
    (r) => r.track === "public-sector"
  );

  async function handleCopyProgress() {
    const summary = [
      `AI at Work Playbook — Self-Paced Progress`,
      `Completed lessons: ${completedLessonIds.length} / ${totalLessonsAcrossAllPaths}`,
      `Current path: ${activePath.title} (${completedInPath}/${allPathLessons.length})`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }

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
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Section 6 · Self-Paced Learning &amp; Video Library
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              Guided Learning Paths &amp; Vetted Videos
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Learn on your own at home or work: follow a step-by-step path with
              5-minute practice exercises and saved browser progress, or switch
              to the full categorized library anytime.
            </p>
          </div>

          {/* Primary E-Learning vs. Directory Switch */}
          <div
            role="tablist"
            aria-label="Learning library view mode"
            className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 text-xs font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "paths"}
              onClick={() => setViewMode("paths")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${
                viewMode === "paths"
                  ? "bg-[var(--accent-teal)] text-white"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Guided Paths</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "directory"}
              onClick={() => setViewMode("directory")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${
                viewMode === "directory"
                  ? "bg-[var(--accent-teal)] text-white"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Library className="h-3.5 w-3.5" />
              <span>Browse All ({resources.length})</span>
            </button>
          </div>
        </div>

        {/* GUIDED E-LEARNING PATHS VIEW */}
        {viewMode === "paths" && (
          <div className="mt-7">
            {/* Path Selector Pills */}
            <div
              role="tablist"
              aria-label="Self-paced learning paths"
              className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {paths.map((path) => {
                const selected = path.id === activePath.id;
                const lessons = path.modules.flatMap((m) => m.lessons);
                const doneCount = lessons.filter((l) =>
                  completedLessonIds.includes(l.id)
                ).length;
                const allDone =
                  lessons.length > 0 && doneCount === lessons.length;

                return (
                  <button
                    key={path.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectPath(path.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      selected
                        ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        {path.shortLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          allDone
                            ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                            : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        {allDone && <Check className="h-3 w-3" />}
                        {doneCount}/{lessons.length}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
                      {path.levelLabel} · {path.totalTimeEstimate}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Path Card with Progress Bar */}
            <div className="editorial-card mt-4 p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-[var(--bg-sage-tint)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                    {activePath.levelLabel} · {activePath.totalTimeEstimate}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)]">
                    {activePath.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    {activePath.whoItsFor}
                  </p>
                </div>

                {/* Path Progress Widget */}
                <div className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:w-64">
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
                    <span>Your progress (saved locally)</span>
                    <span className="text-[var(--accent-teal-dark)]">
                      {pathProgressPct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-warm-tint)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-teal)] transition-all duration-300"
                      style={{ width: `${pathProgressPct}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                    <span>
                      {completedInPath} of {allPathLessons.length} lessons done
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyProgress}
                        className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] hover:underline"
                      >
                        <Copy className="h-3 w-3" />
                        <span>{copiedSummary ? "Copied!" : "Copy"}</span>
                      </button>
                      {completedLessonIds.length > 0 && (
                        <button
                          type="button"
                          onClick={onResetProgress}
                          className="inline-flex items-center gap-1 font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                          title="Reset saved browser progress"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modules (Module 1 visible by default = 3 lessons; Module 2 collapsible) */}
              <div className="mt-5 space-y-5">
                {activePath.modules.map((mod) => {
                  const isOpen =
                    expandedModules[mod.id] !== undefined
                      ? expandedModules[mod.id]
                      : mod.defaultOpen;
                  const modDone = mod.lessons.filter((l) =>
                    completedLessonIds.includes(l.id)
                  ).length;

                  return (
                    <div
                      key={mod.id}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedModules((prev) => ({
                            ...prev,
                            [mod.id]: !isOpen,
                          }))
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 text-left"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                              {mod.title}
                            </h4>
                            <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)] border border-[var(--border-subtle)]">
                              {modDone}/{mod.lessons.length} complete
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                            {mod.subtitle}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-4 space-y-3.5">
                          {mod.lessons.map((lesson) => {
                            const resource = resourceMap.get(lesson.resourceId);
                            const linkedSkill = lesson.linkedSkillSlug
                              ? skillMap.get(lesson.linkedSkillSlug)
                              : undefined;
                            const completed = completedLessonIds.includes(
                              lesson.id
                            );

                            if (!resource) return null;

                            return (
                              <div
                                key={lesson.id}
                                className={`rounded-xl border p-4 transition-colors ${
                                  completed
                                    ? "border-[#b9d6be] bg-[var(--safety-green-bg)]/45"
                                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                                }`}
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <div className="flex items-start gap-3">
                                    <span
                                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                        completed
                                          ? "bg-[var(--safety-green-ink)] text-white"
                                          : "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]"
                                      }`}
                                    >
                                      {completed ? (
                                        <Check className="h-3.5 w-3.5" />
                                      ) : (
                                        lesson.stepNumber
                                      )}
                                    </span>

                                    <div>
                                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[var(--ink-muted)]">
                                        <span className="inline-flex items-center gap-1 text-[var(--accent-terracotta)]">
                                          <Clock className="h-3 w-3" />
                                          ~{lesson.watchMinutes}m watch +{" "}
                                          {lesson.practiceMinutes}m practice
                                        </span>
                                        <span>•</span>
                                        <span>{resource.creator}</span>
                                        <span>•</span>
                                        <span
                                          className={`rounded-full px-2 py-0.5 ${
                                            lesson.safetyLevel === "green"
                                              ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                              : "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
                                          }`}
                                        >
                                          {lesson.safetyLevel === "green"
                                            ? "Green data practice"
                                            : "Yellow work tool"}
                                        </span>
                                      </div>

                                      <h5 className="mt-1 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                                        {resource.title}
                                      </h5>
                                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                                        {resource.why}
                                      </p>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      onToggleLesson(lesson.id, resource.id)
                                    }
                                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                      completed
                                        ? "bg-[var(--safety-green-ink)] text-white"
                                        : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                                    }`}
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                    <span>
                                      {completed
                                        ? "Completed"
                                        : "Mark Complete"}
                                    </span>
                                  </button>
                                </div>

                                {/* 5-Min Hands-On Try Exercise + Actions */}
                                <div className="mt-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
                                  <p className="text-[var(--ink-primary)]">
                                    <strong className="font-semibold text-[var(--accent-teal-dark)]">
                                      Try it ({lesson.practiceMinutes} min):
                                    </strong>{" "}
                                    {lesson.tryExercise}
                                  </p>
                                  <p className="mt-1.5 text-[var(--ink-muted)]">
                                    <strong className="font-semibold text-[var(--ink-secondary)]">
                                      Done when:
                                    </strong>{" "}
                                    {lesson.takeawayCheck}
                                  </p>

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <a
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                                    >
                                      <PlayCircle className="h-3.5 w-3.5" />
                                      <span>
                                        {resource.mediaType === "video"
                                          ? "Watch on YouTube"
                                          : "Open Guide"}
                                      </span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>

                                    {linkedSkill && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onJumpToSkill(linkedSkill.slug)
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                                      >
                                        <Wrench className="h-3 w-3 text-[var(--accent-teal)]" />
                                        <span>
                                          Use skill: {linkedSkill.slug}
                                        </span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BROWSE ALL RESOURCES DIRECTORY VIEW (Strictly <= 3 featured videos/track) */}
        {viewMode === "directory" && (
          <div className="mt-7">
            <div
              role="tablist"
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
          </div>
        )}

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
                department? Send a quick note via email or open a pre-filled
                GitHub Issue.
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
