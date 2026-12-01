"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flag,
  GraduationCap,
  Library,
  PartyPopper,
  Wrench,
} from "lucide-react";
import {
  ALL_COURSE_SCREENS,
  COURSE_LESSON_TOTAL,
  COURSE_PARTS,
  countCourseLessonsDone,
  isCourseScreenDone,
  type CoursePartDef,
  type CourseScreenDef,
} from "@data/course-outline";
import type {
  AccessTierId,
  LearningLesson,
  LearningPath,
  PlatformId,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { AccessSelfCheck } from "./AccessSelfCheck";
import { BuildingBlocksSection } from "./BuildingBlocksSection";
import { NotebookVsProject } from "./Explainers";
import { PlaybookSection } from "./PlaybookSection";
import { ProgressWidget } from "./library/ProgressWidget";
import { PublicSectorCorner } from "./library/PublicSectorCorner";
import { ResourceDirectory } from "./library/ResourceDirectory";
import {
  ArtifactVsAppScreen,
  StarterAppLabScreen,
  VersionControlGearScreen,
  WhereYouBuildScreen,
} from "./course/AppLabScreens";
import { OpenLessonView } from "./course/OpenLessonView";

interface CoursePlayerProps {
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  activeScreenId: string;
  courseResetKey?: number;
  selectedTierId: AccessTierId;
  platform: PlatformId | null;
  completedLessonIds: string[];
  completedStages: number[];
  completedAppSteps: string[];
  watchedResourceIds: string[];
  lessonNotes: Record<string, string>;
  selfCheckAnswers: Record<string, number>;
  hasAnyProgress: boolean;
  onSelectScreen: (screen: CourseScreenDef) => void;
  onSelectTier: (tierId: AccessTierId) => void;
  onSelectPlatform: (platform: PlatformId) => void;
  onToggleLesson: (lessonId: string, resourceId?: string) => void;
  onToggleStage: (stageNumber: number) => void;
  onToggleAppStep: (stepId: string) => void;
  onToggleWatched: (resourceId: string) => void;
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
  onOpenTranslator: (term?: string) => void;
  onJumpToSkill: (slug: string) => void;
  onJumpToRecipe: (recipeId: string) => void;
}

export function CoursePlayer({
  paths,
  tracks,
  resources,
  skills,
  recipes,
  practiceFiles,
  examples,
  activeScreenId,
  courseResetKey,
  selectedTierId,
  platform,
  completedLessonIds,
  completedStages,
  completedAppSteps,
  watchedResourceIds,
  lessonNotes,
  selfCheckAnswers,
  hasAnyProgress,
  onSelectScreen,
  onSelectTier,
  onSelectPlatform,
  onToggleLesson,
  onToggleStage,
  onToggleAppStep,
  onToggleWatched,
  onNoteChange,
  onSelfCheckAnswer,
  onCopySummary,
  onPrintSummary,
  onExportProgress,
  onImportProgress,
  onResetProgress,
  onOpenTranslator,
  onJumpToSkill,
  onJumpToRecipe,
}: CoursePlayerProps) {
  const [viewMode, setViewMode] = useState<"course" | "directory">("course");
  const [hostingChoice, setHostingChoice] = useState<"replit" | "lovable">(
    "replit"
  );
  const didMountRef = useRef(false);

  // Clicking "The Course" in the breadcrumb or header exits the resource directory back to the course
  useEffect(() => {
    if (courseResetKey) {
      setViewMode("course");
    }
  }, [courseResetKey]);

  // Post-render scroll-to-top fix: always snap to top cleanly after screen/view switches
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [activeScreenId, viewMode]);

  const resourceMap = useMemo(
    () => new Map(resources.map((r) => [r.id, r])),
    [resources]
  );
  const skillMap = useMemo(
    () => new Map(skills.map((s) => [s.slug, s])),
    [skills]
  );
  const practiceMap = useMemo(
    () => new Map(practiceFiles.map((f) => [f.id, f])),
    [practiceFiles]
  );
  const exampleMap = useMemo(
    () => new Map(examples.map((e) => [e.id, e])),
    [examples]
  );
  const lessonMap = useMemo(() => {
    const map = new Map<string, LearningLesson>();
    for (const p of paths) {
      for (const m of p.modules) {
        for (const l of m.lessons) {
          map.set(l.id, l);
        }
      }
    }
    return map;
  }, [paths]);

  // Map lessonId -> Course screen label (e.g., "Screen 1.3") for prerequisite banners
  const prerequisiteLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of ALL_COURSE_SCREENS) {
      if (s.lessonId) map.set(s.lessonId, `Screen ${s.shortLabel}`);
      if (s.secondaryLessonId)
        map.set(s.secondaryLessonId, `Screen ${s.shortLabel}`);
    }
    return map;
  }, []);

  const activeScreenIndex = Math.max(
    0,
    ALL_COURSE_SCREENS.findIndex((s) => s.id === activeScreenId)
  );
  const activeScreen =
    ALL_COURSE_SCREENS[activeScreenIndex] ?? ALL_COURSE_SCREENS[0];
  const activePart =
    COURSE_PARTS.find((p) => p.id === activeScreen.partId) ?? COURSE_PARTS[0];
  const activePath =
    paths.find((p) => p.id === activePart.legacyPathId) ?? paths[0];
  const prevScreen =
    activeScreenIndex > 0 ? ALL_COURSE_SCREENS[activeScreenIndex - 1] : null;
  const nextScreen =
    activeScreenIndex < ALL_COURSE_SCREENS.length - 1
      ? ALL_COURSE_SCREENS[activeScreenIndex + 1]
      : null;

  const isScreenDone = (screen: CourseScreenDef): boolean =>
    isCourseScreenDone(screen, completedLessonIds, completedAppSteps);

  const partProgress = (part: CoursePartDef) => {
    const done = part.screens.filter(isScreenDone).length;
    return { done, total: part.screens.length };
  };

  const totalCourseLessons = COURSE_LESSON_TOTAL;
  const totalDoneLessons = countCourseLessonsDone(completedLessonIds);
  const overallPct =
    totalCourseLessons > 0
      ? Math.round((totalDoneLessons / totalCourseLessons) * 100)
      : 0;

  const activeScreenDone = isScreenDone(activeScreen);
  const activeHostingLessonId =
    activeScreen.kind === "app-hosting-choice"
      ? hostingChoice === "replit"
        ? activeScreen.lessonId
        : activeScreen.secondaryLessonId
      : undefined;
  const activeButtonDone =
    activeScreen.kind === "app-hosting-choice"
      ? Boolean(
          activeHostingLessonId &&
            completedLessonIds.includes(activeHostingLessonId)
        )
      : activeScreenDone;
  const isFirstScreenInPart = activePart.screens[0]?.id === activeScreen.id;
  const isLastScreenInPart =
    activePart.screens[activePart.screens.length - 1]?.id === activeScreen.id;

  // If the learner already completed Option B (Lovable) on Screen 4.7, open on Option B by default
  useEffect(() => {
    if (activeScreen.kind !== "app-hosting-choice") return;
    const replitDone = Boolean(
      activeScreen.lessonId && completedLessonIds.includes(activeScreen.lessonId)
    );
    const lovableDone = Boolean(
      activeScreen.secondaryLessonId &&
        completedLessonIds.includes(activeScreen.secondaryLessonId)
    );
    if (lovableDone && !replitDone) {
      setHostingChoice("lovable");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeScreen.id]);

  const capstoneRecipe = activePath.capstone
    ? recipes.find((r) => r.id === activePath.capstone?.recipeId)
    : undefined;

  const mainTracks = tracks.filter((t) => t.id !== "public-sector");
  const publicSectorItems = resources.filter(
    (r) => r.track === "public-sector"
  );
  const coachSkill = skillMap.get("first-app-coach");

  /** Explicit "mark this screen done" toggle. Moving to the next screen never marks anything by itself. */
  function toggleCurrentScreenDone() {
    if (activeScreen.kind === "app-hosting-choice") {
      if (activeHostingLessonId) {
        onToggleLesson(
          activeHostingLessonId,
          lessonMap.get(activeHostingLessonId)?.resourceId
        );
      }
      return;
    }
    if (activeScreen.lessonId) {
      onToggleLesson(
        activeScreen.lessonId,
        lessonMap.get(activeScreen.lessonId)?.resourceId
      );
      return;
    }
    if (activeScreen.progressStepKey) {
      onToggleAppStep(activeScreen.progressStepKey);
    }
  }

  function handleNextClick() {
    if (nextScreen) onSelectScreen(nextScreen);
  }

  function renderLesson(lessonId: string, labelPrefix: string) {
    const lesson = lessonMap.get(lessonId);
    if (!lesson) return null;
    const resource = resourceMap.get(lesson.resourceId);
    if (!resource) return null;

    const linkedSkill = lesson.linkedSkillSlug
      ? skillMap.get(lesson.linkedSkillSlug)
      : undefined;
    const lessonPracticeFiles = (lesson.practiceFileIds ?? [])
      .map((id) => practiceMap.get(id))
      .filter((f): f is PracticeFile => Boolean(f));
    const example = lesson.exampleId
      ? exampleMap.get(lesson.exampleId)
      : undefined;
    const prerequisiteTitle = lesson.guide?.prerequisiteLessonId
      ? prerequisiteLabelMap.get(lesson.guide.prerequisiteLessonId)
      : undefined;

    return (
      <OpenLessonView
        key={lesson.id}
        screenLabel={labelPrefix}
        lesson={lesson}
        resource={resource}
        linkedSkill={linkedSkill}
        practiceFiles={lessonPracticeFiles}
        example={example}
        completed={completedLessonIds.includes(lesson.id)}
        note={lessonNotes[lesson.id] ?? ""}
        selfCheckAnswers={Object.fromEntries(
          (lesson.selfCheck ?? [])
            .map((_, q) => [q, selfCheckAnswers[`${lesson.id}:${q}`]])
            .filter(([, v]) => v !== undefined)
        )}
        platform={platform}
        prerequisiteTitle={prerequisiteTitle}
        onSelectPlatform={onSelectPlatform}
        onToggleLesson={onToggleLesson}
        onJumpToSkill={onJumpToSkill}
        onNoteChange={onNoteChange}
        onSelfCheckAnswer={onSelfCheckAnswer}
      />
    );
  }

  return (
    <div>
      {/* Unified Course Top Rail: Mode Toggle + Progress + 4 Parts + Active Part Screen Strip */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                Self-Paced 4-Part Course · Cedar Hollow Parks &amp; Recreation
              </p>
              <h1 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                Getting Started with AI at Work
              </h1>
            </div>

            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              {/* Mode Toggle */}
              <div
                role="tablist"
                onKeyDown={onTabListKeyDown}
                aria-label="Course view mode"
                className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "course"}
                  tabIndex={viewMode === "course" ? 0 : -1}
                  onClick={() => setViewMode("course")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                    viewMode === "course"
                      ? "bg-[var(--accent-teal)] text-white"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>The Course (4 Parts)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "directory"}
                  tabIndex={viewMode === "directory" ? 0 : -1}
                  onClick={() => setViewMode("directory")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                    viewMode === "directory"
                      ? "bg-[var(--accent-teal)] text-white"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <Library className="h-3.5 w-3.5" />
                  <span>All {resources.length} Resources</span>
                </button>
              </div>

            </div>
          </div>

          {viewMode === "course" && (
            <>
              {/* 4-Part Switcher */}
              <div
                role="tablist"
                onKeyDown={onTabListKeyDown}
                aria-label="Course parts 1 through 4"
                className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
              >
                {COURSE_PARTS.map((part) => {
                  const isActive = part.id === activePart.id;
                  const { done, total } = partProgress(part);
                  const partComplete = done === total && total > 0;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onSelectScreen(part.screens[0])}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? "border-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)]/75 shadow-xs ring-1 ring-[var(--accent-terracotta)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            isActive
                              ? "text-[var(--accent-terracotta-dark)]"
                              : "text-[var(--ink-primary)]"
                          }`}
                        >
                          {part.shortLabel}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            partComplete
                              ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                              : "bg-[var(--bg-surface)] text-[var(--ink-muted)] border border-[var(--border-subtle)]"
                          }`}
                        >
                          {partComplete && <Check className="h-3 w-3" />}
                          {done}/{total}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Always-Visible Screen Strip for the Active Part */}
              <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-2.5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {activePart.title}
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    Screen {activeScreenIndex + 1} of{" "}
                    {ALL_COURSE_SCREENS.length}
                  </span>
                </div>
                <div
                  role="tablist"
                  onKeyDown={onTabListKeyDown}
                  aria-label={`Screens in ${activePart.title}`}
                  className="flex flex-wrap gap-1.5"
                >
                  {activePart.screens.map((screen) => {
                    const active = screen.id === activeScreen.id;
                    const done = isScreenDone(screen);
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        tabIndex={active ? 0 : -1}
                        onClick={() => onSelectScreen(screen)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white shadow-xs"
                            : done
                              ? "border-[#b9d6be] bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)] hover:border-[var(--accent-teal)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {done && (
                          <Check
                            className={`h-3 w-3 shrink-0 ${
                              active ? "text-white" : "text-[var(--safety-green-ink)]"
                            }`}
                          />
                        )}
                        <span>{screen.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* MAIN CONTENT BODY */}
      {viewMode === "course" ? (
        <div
          key={activeScreen.id}
          className="animate-editorial-in mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"
        >
          {/* Compact Part Story Intro Banner on the first screen of each Part */}
          {isFirstScreenInPart && activePath.whyStartHere && (
            <div className="mb-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 p-4 sm:p-5">
              {activePath.storyTitle && (
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                  Part {activePart.number} Story · {activePath.storyTitle}
                </p>
              )}
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                {activePath.whyStartHere}
              </p>
            </div>
          )}

          {/* Path C One-Shot Chat vs. Multi-Step Folder Comparison on Screen 3.3 */}
          {activeScreen.id === "c-2-copilot-cowork" &&
            activePath.comparisonCallout && (
              <div className="mb-6 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] p-4 sm:p-5">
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
                      {activePath.comparisonCallout.workflowPoints.map((pt) => (
                        <li key={pt}>• {pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-[var(--ink-primary)]">
                  {activePath.comparisonCallout.takeaway}
                </p>
              </div>
            )}

          {/* ACTIVE SCREEN RENDERER */}
          {activeScreen.kind === "setup-safety" && (
            <AccessSelfCheck
              selectedTierId={selectedTierId}
              onSelectTier={onSelectTier}
              resources={resources}
              watchedResourceIds={watchedResourceIds}
              onToggleWatched={onToggleWatched}
              embeddedInCourse
            />
          )}

          {activeScreen.kind === "lesson" &&
            activeScreen.lessonId &&
            renderLesson(
              activeScreen.lessonId,
              `Part ${activePart.number} · Screen ${activeScreen.shortLabel}`
            )}

          {activeScreen.kind === "playbook-and-lesson" && (
            <div className="space-y-8">
              <PlaybookSection
                resources={resources}
                completedStages={completedStages}
                watchedResourceIds={watchedResourceIds}
                onToggleStage={onToggleStage}
                onToggleWatched={onToggleWatched}
                onOpenTranslator={onOpenTranslator}
                onJumpToSkill={onJumpToSkill}
                embeddedInCourse
              />
              {activeScreen.lessonId &&
                renderLesson(
                  activeScreen.lessonId,
                  `Part ${activePart.number} · Screen ${activeScreen.shortLabel} · Hands-On Practice`
                )}
            </div>
          )}

          {activeScreen.kind === "building-blocks" && (
            <div className="space-y-6">
              <BuildingBlocksSection
                onOpenTranslator={onOpenTranslator}
                embeddedInCourse
              />
              <NotebookVsProject />
            </div>
          )}

          {activeScreen.kind === "app-artifact-vs-app" && (
            <ArtifactVsAppScreen />
          )}

          {activeScreen.kind === "app-where-you-build" && (
            <WhereYouBuildScreen />
          )}

          {activeScreen.kind === "app-vcs-and-lesson" && (
            <div className="space-y-8">
              <VersionControlGearScreen onOpenTranslator={onOpenTranslator} />
              {activeScreen.lessonId &&
                renderLesson(
                  activeScreen.lessonId,
                  `Part ${activePart.number} · Screen ${activeScreen.shortLabel} · Hands-On Practice`
                )}
            </div>
          )}

          {activeScreen.kind === "app-starter-lab" && (
            <StarterAppLabScreen coachSkill={coachSkill} />
          )}

          {activeScreen.kind === "app-hosting-choice" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      Part 4 · Screen {activeScreen.shortLabel.split(" ")[0]} · Optional Hosting Practice
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      Choose Replit or Lovable (personal account, sample data
                      only)
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                      If you only want to prototype inside Gemini Canvas, Claude
                      Artifacts, or ChatGPT for now, you can skip straight to{" "}
                      <strong>4.8 Save Points &amp; Undo</strong>. Otherwise,
                      pick whichever hosted browser builder you want to try
                      below.
                    </p>
                  </div>
                  {nextScreen && (
                    <button
                      type="button"
                      onClick={() => onSelectScreen(nextScreen)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    >
                      <span>Skip optional hosting →</span>
                    </button>
                  )}
                </div>

                <div
                  role="tablist"
                  onKeyDown={onTabListKeyDown}
                  aria-label="Choose Replit or Lovable setup guide"
                  className="mt-4 inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={hostingChoice === "replit"}
                    tabIndex={hostingChoice === "replit" ? 0 : -1}
                    onClick={() => setHostingChoice("replit")}
                    className={`rounded-full px-4 py-2 transition-colors ${
                      hostingChoice === "replit"
                        ? "bg-[var(--accent-teal)] text-white"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    Option A: Set Up Replit
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={hostingChoice === "lovable"}
                    tabIndex={hostingChoice === "lovable" ? 0 : -1}
                    onClick={() => setHostingChoice("lovable")}
                    className={`rounded-full px-4 py-2 transition-colors ${
                      hostingChoice === "lovable"
                        ? "bg-[var(--accent-teal)] text-white"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    Option B: Set Up Lovable
                  </button>
                </div>
              </div>

              {hostingChoice === "replit" &&
                activeScreen.lessonId &&
                renderLesson(
                  activeScreen.lessonId,
                  "Part 4 · Screen 4.7 · Option A (Replit)"
                )}
              {hostingChoice === "lovable" &&
                activeScreen.secondaryLessonId &&
                renderLesson(
                  activeScreen.secondaryLessonId,
                  "Part 4 · Screen 4.7 · Option B (Lovable)"
                )}
            </div>
          )}

          {/* Part Capstone Recipe Card on the last screen of each Part */}
          {isLastScreenInPart && activePath.capstone && capstoneRecipe && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)] p-5">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  <Flag className="h-3.5 w-3.5" />
                  <span>
                    Optional Part {activePart.number} Desk Recipe ·{" "}
                    {capstoneRecipe.timeEstimate}
                  </span>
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
                <span>Open in Work Recipes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Final Course Completion Panel on Screen 4.13 */}
          {!nextScreen && (
            <div className="mt-8 rounded-2xl border border-[#b9d6be] bg-[var(--safety-green-bg)] p-6">
              <p className="inline-flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--safety-green-ink)]">
                <PartyPopper className="h-5 w-5" />
                <span>
                  {totalDoneLessons >= totalCourseLessons
                    ? "You finished all 4 Parts!"
                    : "This is the last screen of the course"}
                </span>
              </p>
              <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)]">
                You have marked {totalDoneLessons} of {totalCourseLessons}{" "}
                hands-on lessons done
                {totalDoneLessons >= totalCourseLessons
                  ? "."
                  : "; go back to any screen whenever you like."}{" "}
                Print or copy your progress summary (including your personal
                notes) to keep for your desk or share with your supervisor, or
                continue into Put AI to Work to put AI to work like a teammate,
                growing across five levels from Client to Director.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/put-ai-to-work"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                >
                  <span>Continue to Put AI to Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={onPrintSummary}
                  className="rounded-full bg-[var(--safety-green-ink)] px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  Print My Summary
                </button>
                <button
                  type="button"
                  onClick={() => void onCopySummary()}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  Copy Summary as Text
                </button>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <span>Open Work Recipes</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Browse All {skills.length} Starter Skills</span>
                </Link>
              </div>
            </div>
          )}

          {/* Clean Bottom Prev / Next Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
            {prevScreen ? (
              <button
                type="button"
                onClick={() => onSelectScreen(prevScreen)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back: {prevScreen.shortLabel}</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleCurrentScreenDone}
                aria-pressed={activeButtonDone}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                  activeButtonDone
                    ? "bg-[var(--safety-green-ink)] text-white"
                    : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                <span>
                  {activeButtonDone
                    ? "Done"
                    : activeScreen.kind === "app-hosting-choice"
                      ? "I did this optional practice"
                      : "Mark this screen done"}
                </span>
              </button>

              {nextScreen && (
                <button
                  type="button"
                  onClick={handleNextClick}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <span>Next: {nextScreen.shortLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <ProgressWidget
              percent={overallPct}
              doneInPath={totalDoneLessons}
              totalInPath={totalCourseLessons}
              hasAnyProgress={hasAnyProgress}
              onCopySummary={onCopySummary}
              onPrintSummary={onPrintSummary}
              onExport={onExportProgress}
              onImport={onImportProgress}
              onReset={onResetProgress}
            />
          </div>
        </div>
      ) : (
        /* BROWSE ALL 64 RESOURCES DIRECTORY VIEW + PUBLIC SECTOR CORNER */
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <ResourceDirectory tracks={mainTracks} resources={resources} />
          <PublicSectorCorner items={publicSectorItems} />
        </div>
      )}
    </div>
  );
}
