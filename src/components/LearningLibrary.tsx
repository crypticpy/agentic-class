"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Flag,
  GraduationCap,
  Library,
  PartyPopper,
} from "lucide-react";
import type {
  LearningPath,
  PlatformId,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { formatMinutes, moduleMinutes, pathMinutes } from "@/lib/learningTime";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { LessonCard } from "./library/LessonCard";
import { PathSelector } from "./library/PathSelector";
import { ProgressWidget } from "./library/ProgressWidget";
import { PublicSectorCorner } from "./library/PublicSectorCorner";
import { ResourceDirectory } from "./library/ResourceDirectory";


interface LearningLibraryProps {
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  activePathId: string;
  completedLessonIds: string[];
  lessonNotes: Record<string, string>;
  selfCheckAnswers: Record<string, number>;
  hasAnyProgress: boolean;
  platform: PlatformId | null;
  onSelectPlatform: (platform: PlatformId) => void;
  /** Lesson to open, scroll to and highlight (from "Resume" or a shared link). */
  focusLessonId: string | null;
  onSelectPath: (pathId: string) => void;
  onToggleLesson: (lessonId: string, resourceId?: string) => void;
  onNoteChange: (lessonId: string, note: string) => void;
  onSelfCheckAnswer: (
    lessonId: string,
    questionIndex: number,
    optionIndex: number
  ) => void;
  onCopySummary: () => Promise<boolean>;
  onPrintSummary: () => void;
  onExportProgress: () => void;
  onImportProgress: (fileText: string) => boolean;
  onResetProgress: () => void;
  onJumpToSkill: (slug: string) => void;
  onJumpToRecipe: (recipeId: string) => void;
}

export function LearningLibrary({
  paths,
  tracks,
  resources,
  skills,
  recipes,
  practiceFiles,
  examples,
  activePathId,
  completedLessonIds,
  lessonNotes,
  selfCheckAnswers,
  hasAnyProgress,
  platform,
  onSelectPlatform,
  focusLessonId,
  onSelectPath,
  onToggleLesson,
  onNoteChange,
  onSelfCheckAnswer,
  onCopySummary,
  onPrintSummary,
  onExportProgress,
  onImportProgress,
  onResetProgress,
  onJumpToSkill,
  onJumpToRecipe,
}: LearningLibraryProps) {
  const [viewMode, setViewMode] = useState<"paths" | "directory">("paths");
  const mainTracks = tracks.filter((t) => t.id !== "public-sector");
  const [expandedModules, setExpandedModules] = useState<
    Record<string, boolean>
  >({});

  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));
  const lessonTitles = new Map(
    paths.flatMap((p) =>
      p.modules.flatMap((m) =>
        m.lessons.map(
          (l) => [l.id, `Lesson ${l.stepNumber}`] as const
        )
      )
    )
  );
  const practiceMap = new Map(practiceFiles.map((f) => [f.id, f]));
  const exampleMap = new Map(examples.map((e) => [e.id, e]));

  const activePath = paths.find((p) => p.id === activePathId) ?? paths[0];
  const allPathLessons = activePath.modules.flatMap((m) => m.lessons);
  const completedInPath = allPathLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const pathProgressPct =
    allPathLessons.length > 0
      ? Math.round((completedInPath / allPathLessons.length) * 100)
      : 0;

  const nextLessonId = allPathLessons.find(
    (l) => !completedLessonIds.includes(l.id)
  )?.id;
  const pathComplete =
    allPathLessons.length > 0 && completedInPath === allPathLessons.length;
  const capstoneRecipe = activePath.capstone
    ? recipes.find((r) => r.id === activePath.capstone?.recipeId)
    : undefined;

  // Open the right module and bring a requested lesson into view
  useEffect(() => {
    if (!focusLessonId) return;
    const lessonId = focusLessonId.split("@")[0];
    for (const path of paths) {
      const mod = path.modules.find((m) =>
        m.lessons.some((l) => l.id === lessonId)
      );
      if (!mod) continue;
      setViewMode("paths");
      setExpandedModules((prev) => ({ ...prev, [mod.id]: true }));
      const timer = setTimeout(() => {
        document
          .getElementById(`lesson-${lessonId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [focusLessonId, paths]);

  const publicSectorItems = resources.filter(
    (r) => r.track === "public-sector"
  );

  return (
    <section
      id="library"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Self-Paced · Guided Learning Paths
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              Guided Learning Paths &amp; Vetted Videos
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Learn on your own at home or work: follow a step-by-step path with
              10–20 minute practice exercises and saved browser progress, or switch
              to the full categorized library anytime.
            </p>
          </div>

          {/* Primary E-Learning vs. Directory Switch */}
          <div
            role="tablist"
            onKeyDown={onTabListKeyDown}
            aria-label="Learning library view mode"
            className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 text-xs font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "paths"}
              tabIndex={viewMode === "paths" ? 0 : -1}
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
              tabIndex={viewMode === "directory" ? 0 : -1}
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
            <PathSelector
              paths={paths}
              activePathId={activePath.id}
              completedLessonIds={completedLessonIds}
              onSelectPath={onSelectPath}
            />

            {/* Active Path Card with Progress Bar */}
            <div className="editorial-card mt-4 p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-[var(--bg-sage-tint)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                    {activePath.levelLabel} ·{" "}
                    {formatMinutes(pathMinutes(activePath))} self-paced
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)]">
                    {activePath.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    {activePath.whoItsFor}
                  </p>
                </div>

                <ProgressWidget
                  percent={pathProgressPct}
                  doneInPath={completedInPath}
                  totalInPath={allPathLessons.length}
                  hasAnyProgress={hasAnyProgress}
                  onCopySummary={onCopySummary}
                  onPrintSummary={onPrintSummary}
                  onExport={onExportProgress}
                  onImport={onImportProgress}
                  onReset={onResetProgress}
                />
              </div>

              {/* Story-Driven Path Setup Card */}
              {(activePath.whyStartHere || activePath.whyThisBeatsPlainChat) && (
                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 p-4 sm:p-5">
                  {activePath.storyTitle && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      The Story · {activePath.storyTitle}
                    </p>
                  )}
                  {activePath.whyStartHere && (
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {activePath.whyStartHere}
                    </p>
                  )}
                  {activePath.whyThisBeatsPlainChat &&
                    !activePath.comparisonCallout && (
                      <p className="mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        <strong className="font-semibold text-[var(--accent-teal-dark)]">
                          Why set it up this way vs. a quick chat prompt:
                        </strong>{" "}
                        {activePath.whyThisBeatsPlainChat}
                      </p>
                    )}
                </div>
              )}

              {/* Optional Side-by-Side Comparison (e.g., Path C One-Shot Chat vs. Multi-Step Folder Workflow) */}
              {activePath.comparisonCallout && (
                <div className="mt-4 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] p-4 sm:p-5">
                  <p className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                    {activePath.comparisonCallout.title}
                  </p>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
                      <p className="font-semibold text-[var(--ink-muted)]">
                        {activePath.comparisonCallout.plainChatLabel}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-[var(--ink-secondary)]">
                        {activePath.comparisonCallout.plainChatPoints.map(
                          (pt) => (
                            <li key={pt}>• {pt}</li>
                          )
                        )}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 p-3.5 text-xs">
                      <p className="font-semibold text-[var(--accent-teal-dark)]">
                        {activePath.comparisonCallout.workflowLabel}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-[var(--ink-primary)]">
                        {activePath.comparisonCallout.workflowPoints.map(
                          (pt) => (
                            <li key={pt}>• {pt}</li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-medium text-[var(--ink-primary)]">
                    {activePath.comparisonCallout.takeaway}
                  </p>
                </div>
              )}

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
                            <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)] border border-[var(--border-subtle)]">
                              {modDone}/{mod.lessons.length} complete
                            </span>
                            <span className="text-xs font-medium text-[var(--ink-muted)]">
                              {formatMinutes(moduleMinutes(mod))}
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
                              <LessonCard
                                key={lesson.id}
                                lesson={lesson}
                                resource={resource}
                                linkedSkill={linkedSkill}
                                practiceFiles={(lesson.practiceFileIds ?? [])
                                  .map((id) => practiceMap.get(id))
                                  .filter((f): f is PracticeFile => Boolean(f))}
                                example={
                                  lesson.exampleId
                                    ? exampleMap.get(lesson.exampleId)
                                    : undefined
                                }
                                completed={completed}
                                focused={
                                  focusLessonId?.split("@")[0] === lesson.id
                                }
                                upNext={lesson.id === nextLessonId}
                                platform={platform}
                                onSelectPlatform={onSelectPlatform}
                                prerequisiteTitle={
                                  lesson.guide?.prerequisiteLessonId
                                    ? lessonTitles.get(
                                        lesson.guide.prerequisiteLessonId
                                      )
                                    : undefined
                                }
                                note={lessonNotes[lesson.id] ?? ""}
                                selfCheckAnswers={Object.fromEntries(
                                  (lesson.selfCheck ?? [])
                                    .map((_, q) => [
                                      q,
                                      selfCheckAnswers[`${lesson.id}:${q}`],
                                    ])
                                    .filter(([, v]) => v !== undefined)
                                )}
                                onToggleLesson={onToggleLesson}
                                onJumpToSkill={onJumpToSkill}
                                onNoteChange={onNoteChange}
                                onSelfCheckAnswer={onSelfCheckAnswer}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Final project: put the path to work on something real */}
              {activePath.capstone && capstoneRecipe && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)] p-4 sm:p-5">
                  <div className="max-w-xl">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      <Flag className="h-3.5 w-3.5" />
                      Final project · {capstoneRecipe.timeEstimate}
                    </p>
                    <p className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      {capstoneRecipe.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                      {activePath.capstone.brief}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToRecipe(capstoneRecipe.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <span>Open the recipe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {pathComplete && (
                <div className="mt-5 rounded-2xl border border-[#b9d6be] bg-[var(--safety-green-bg)] p-4 sm:p-5">
                  <p className="inline-flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--safety-green-ink)]">
                    <PartyPopper className="h-5 w-5" />
                    Path complete: {activePath.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    You finished all {allPathLessons.length} lessons. Print or
                    copy a summary of what you covered (with your notes) to
                    keep, or to share with your manager.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onPrintSummary}
                      className="rounded-full bg-[var(--safety-green-ink)] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Print my summary
                    </button>
                    <button
                      type="button"
                      onClick={() => void onCopySummary()}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Copy as text
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* BROWSE ALL RESOURCES DIRECTORY VIEW (Strictly <= 3 featured videos/track) */}
        {viewMode === "directory" && (
          <ResourceDirectory tracks={mainTracks} resources={resources} />
        )}

        {/* Collapsible Public-Sector / Regulated Orgs Corner */}
        <PublicSectorCorner items={publicSectorItems} />
      </div>
    </section>
  );
}