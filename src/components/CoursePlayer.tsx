"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Flag,
  FolderCog,
  GraduationCap,
  Hammer,
  Library,
  PartyPopper,
  PlayCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  ALL_COURSE_SCREENS,
  APP_BUILDER_PART,
  APP_BUILDER_SCREENS,
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_PARTS,
  COURSE_SCREEN_TOTAL,
  countAppBuilderDone,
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
import { EditorialFigure } from "./EditorialDiagrams";
import { NotebookVsProject } from "./Explainers";
import { PlaybookSection } from "./PlaybookSection";
import { ProgressWidget } from "./library/ProgressWidget";
import {
  ArtifactVsAppScreen,
  StarterAppLabScreen,
  VersionControlGearScreen,
  WhereYouBuildScreen,
} from "./course/AppLabScreens";
import { OpenLessonView } from "./course/OpenLessonView";

interface CoursePlayerProps {
  mode?: "course" | "app-builder";
  paths: LearningPath[];
  tracks?: ResourceTrack[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  activeScreenId: string;
  initialHostingChoice?: "replit" | "lovable";
  onHostingChoiceChange?: (choice: "replit" | "lovable") => void;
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
  onToggleAppStep: (stepKey: string) => void;
  onToggleWatched: (resourceId: string) => void;
  onNoteChange: (lessonId: string, text: string) => void;
  onSelfCheckAnswer: (lessonId: string, qIdx: number, optIdx: number) => void;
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
  mode = "course",
  paths,
  resources,
  skills,
  recipes,
  practiceFiles,
  examples,
  activeScreenId,
  initialHostingChoice,
  onHostingChoiceChange,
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
  const [hostingChoice, setHostingChoice] = useState<"replit" | "lovable">(
    initialHostingChoice ?? "replit"
  );

  useEffect(() => {
    if (initialHostingChoice) {
      setHostingChoice(initialHostingChoice);
    }
  }, [initialHostingChoice]);

  function selectHostingChoice(choice: "replit" | "lovable") {
    setHostingChoice(choice);
    onHostingChoiceChange?.(choice);
  }
  const didMountRef = useRef(false);
  const isAppBuilder = mode === "app-builder";
  const screenPool = isAppBuilder ? APP_BUILDER_SCREENS : ALL_COURSE_SCREENS;
  const partsPool = isAppBuilder ? [APP_BUILDER_PART] : COURSE_PARTS;

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [activeScreenId]);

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

  const prerequisiteLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of [...ALL_COURSE_SCREENS, ...APP_BUILDER_SCREENS]) {
      const prefix = s.partId === "part-4" ? "App Screen" : "Screen";
      if (s.lessonId) map.set(s.lessonId, `${prefix} ${s.shortLabel}`);
      if (s.secondaryLessonId)
        map.set(s.secondaryLessonId, `${prefix} ${s.shortLabel}`);
    }
    return map;
  }, []);

  const activeScreenIndex = Math.max(
    0,
    screenPool.findIndex((s) => s.id === activeScreenId)
  );
  const activeScreen = screenPool[activeScreenIndex] ?? screenPool[0];
  const activePart =
    partsPool.find((p) => p.id === activeScreen.partId) ?? partsPool[0];
  const activePath =
    paths.find((p) => p.id === activePart.legacyPathId) ?? paths[0];
  const prevScreen =
    activeScreenIndex > 0 ? screenPool[activeScreenIndex - 1] : null;
  const nextScreen =
    activeScreenIndex < screenPool.length - 1
      ? screenPool[activeScreenIndex + 1]
      : null;

  const isScreenDone = (screen: CourseScreenDef): boolean =>
    isCourseScreenDone(screen, completedLessonIds, completedAppSteps);

  const partProgress = (part: CoursePartDef) => {
    const done = part.screens.filter(isScreenDone).length;
    return { done, total: part.screens.length };
  };

  const totalScreens = isAppBuilder
    ? APP_BUILDER_SCREEN_TOTAL
    : COURSE_SCREEN_TOTAL;
  const totalDoneScreens = isAppBuilder
    ? countAppBuilderDone(completedLessonIds, completedAppSteps)
    : countCourseLessonsDone(completedLessonIds, completedAppSteps);
  const overallPct =
    totalScreens > 0 ? Math.round((totalDoneScreens / totalScreens) * 100) : 0;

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

  useEffect(() => {
    if (activeScreen.kind !== "app-hosting-choice") return;
    if (initialHostingChoice) {
      setHostingChoice(initialHostingChoice);
      return;
    }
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
  }, [activeScreen.id, initialHostingChoice]);

  const capstoneRecipe = activePath.capstone
    ? recipes.find((r) => r.id === activePath.capstone?.recipeId)
    : undefined;

  const coachSkill = skillMap.get("first-app-coach");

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

  // On the last screen of either course the done toggle moves into the finish
  // panel, so learners mark the screen before following the Continue link.
  const finishToggleInPanel = !nextScreen;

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
        readingFirst={activeScreen.readingFirst}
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
      {/* Top Rail */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {isAppBuilder
                  ? "Build · Browser Prototypes & Safety Gear"
                  : "Self-Paced 3-Part Core Course · Cedar Hollow Parks & Recreation"}
              </p>
              <h1 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                {isAppBuilder
                  ? "Build a Starter App"
                  : "Learn AI Basics Safely"}
              </h1>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              {isAppBuilder ? (
                <nav
                  aria-label="Build tracks"
                  className="inline-flex flex-wrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold print:hidden"
                >
                  <Link
                    href="/put-ai-to-work"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    <span>Advanced Workflows</span>
                  </Link>
                  <Link
                    href="/build-an-app"
                    aria-current="page"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-white"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Build a Starter App</span>
                  </Link>
                  <Link
                    href="/build-bigger-projects"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    <FolderCog className="h-3.5 w-3.5" />
                    <span>Folder-Based AI Tools</span>
                  </Link>
                </nav>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>
                      {totalDoneScreens} of {totalScreens} screens done
                    </span>
                  </span>
                  <Link
                    href="/resources?tab=directory"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                  >
                    <Library className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Video &amp; Guide Library ({resources.length}) →</span>
                  </Link>
                </div>
              )}
              {isAppBuilder && (
                <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                  {totalDoneScreens} of {totalScreens} required screens done
                </p>
              )}
            </div>
          </div>

          {/* Compact part picker on phones (Core Course only) */}
          {!isAppBuilder && (
            <div className="mt-3 sm:hidden">
              <label htmlFor="course-part-picker" className="sr-only">
                Choose a part of the Core Course
              </label>
              <select
                id="course-part-picker"
                value={activePart.id}
                onChange={(e) => {
                  const part = COURSE_PARTS.find((p) => p.id === e.target.value);
                  if (part) onSelectScreen(part.screens[0]);
                }}
                className="w-full rounded-xl border border-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)]/75 px-3 py-2 text-xs font-semibold text-[var(--accent-terracotta-dark)]"
              >
                {COURSE_PARTS.map((part) => {
                  const { done, total } = partProgress(part);
                  return (
                    <option key={part.id} value={part.id}>
                      {part.shortLabel} ({done}/{total} done)
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* 3-Part Switcher (Core Course only, tablet and up) */}
          {!isAppBuilder && (
            <div
              role="tablist"
              onKeyDown={onTabListKeyDown}
              aria-label="Core Course parts 1 through 3"
              className="mt-3 hidden gap-2 sm:grid sm:grid-cols-3"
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
                            : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]"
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
          )}

          {/* Always-Visible Screen Strip */}
          <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-2.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--ink-primary)]">
                {activePart.title}
              </span>
              <span className="text-[var(--ink-muted)]">
                {isAppBuilder
                  ? `Screen ${activeScreenIndex + 1} of ${screenPool.length}`
                  : `Screen ${activeScreen.shortLabel.split(" ")[0]} · ${activeScreenIndex + 1} of ${screenPool.length} overall`}
              </span>
            </div>
            <div
              role="tablist"
              onKeyDown={onTabListKeyDown}
              aria-label={`Screens in ${activePart.title}`}
              className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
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
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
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
        </div>
      </div>

      {/* MAIN CONTENT BODY */}
      <div
        key={activeScreen.id}
        className="animate-editorial-in mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"
      >
        {/* Compact Part Story Intro Banner on the first screen of each Part */}
        {isFirstScreenInPart && activePath.whyStartHere && (
          <div className="mb-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 p-4 sm:p-5">
            {activePath.storyTitle && (
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                {isAppBuilder
                  ? `Starter App Story · ${activePath.storyTitle}`
                  : `Part ${activePart.number} Story · ${activePath.storyTitle}`}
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
                    {activePath.comparisonCallout.plainChatPoints.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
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
            selfCheckAnswers={selfCheckAnswers}
            onSelfCheckAnswer={onSelfCheckAnswer}
          />
        )}

        {activeScreen.kind === "playbook-only" && (
          <PlaybookSection
            resources={resources}
            skills={skills}
            completedStages={completedStages}
            watchedResourceIds={watchedResourceIds}
            onToggleStage={onToggleStage}
            onToggleWatched={onToggleWatched}
            onOpenTranslator={onOpenTranslator}
            onJumpToSkill={onJumpToSkill}
            embeddedInCourse
          />
        )}

        {activeScreen.kind === "lesson" &&
          activeScreen.lessonId &&
          renderLesson(
            activeScreen.lessonId,
            isAppBuilder
              ? `Build a Starter App · Screen ${activeScreen.shortLabel}`
              : `Part ${activePart.number} · Screen ${activeScreen.shortLabel}`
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

        {activeScreen.kind === "app-artifact-vs-app" && <ArtifactVsAppScreen />}

        {activeScreen.kind === "app-where-you-build" && <WhereYouBuildScreen />}

        {activeScreen.kind === "app-vcs-only" && (
          <VersionControlGearScreen onOpenTranslator={onOpenTranslator} />
        )}

        {activeScreen.kind === "app-starter-lab" && (
          <StarterAppLabScreen
            coachSkill={coachSkill}
            samplePlanExample={exampleMap.get("mini-app-spec")}
          />
        )}

        {activeScreen.kind === "app-hosting-choice" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Build a Starter App · Screen 8 · Optional Hosting Practice
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                    Choose Replit or Lovable (personal account, sample data
                    only)
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    If you only want to prototype inside Gemini Canvas, Claude
                    Artifacts, or ChatGPT (single-file HTML preview) for now,
                    skip straight to <strong>9. Save Points &amp; Undo</strong>.
                    This screen is optional and does not count toward your
                    total, so skipping it never stops you from finishing.
                    Otherwise, pick whichever hosted browser builder you want to
                    try below.
                  </p>
                  <p className="mt-2 rounded-xl border border-[#ead4a6] bg-[var(--safety-yellow-bg)] px-3 py-2 text-xs leading-relaxed text-[var(--safety-yellow-ink)]">
                    <strong>Free-tier &amp; visibility heads-up:</strong> Replit
                    Starter (free) projects are public by default and live{" "}
                    <strong>Publish</strong> requires paid Core/credits. Lovable
                    Free projects are also public by default (private/invite-only
                    requires a paid plan). Stick to made-up Green data only.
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
                  onClick={() => selectHostingChoice("replit")}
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
                  onClick={() => selectHostingChoice("lovable")}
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
                "Build a Starter App · Screen 8 · Option A (Replit)"
              )}
            {hostingChoice === "lovable" &&
              activeScreen.secondaryLessonId &&
              renderLesson(
                activeScreen.secondaryLessonId,
                "Build a Starter App · Screen 8 · Option B (Lovable)"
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
                  {isAppBuilder
                    ? `Optional Starter App Recipe · ${capstoneRecipe.timeEstimate}`
                    : `Optional Part ${activePart.number} Desk Recipe · ${capstoneRecipe.timeEstimate}`}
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
              className={
                isAppBuilder
                  ? "inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  : "inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] hover:bg-[var(--bg-canvas)]"
              }
            >
              <span>Open in Work Recipes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Final Completion Panel */}
        {!nextScreen && (
          <div className="mt-8 rounded-2xl border border-[#b9d6be] bg-[var(--safety-green-bg)] p-6">
            <p className="inline-flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--safety-green-ink)]">
              <PartyPopper className="h-5 w-5" />
              <span>
                {totalDoneScreens >= totalScreens
                  ? isAppBuilder
                    ? "You finished Build a Starter App!"
                    : "You finished all 3 Parts of the Core Course!"
                  : isAppBuilder
                    ? "This is the final screen of Build a Starter App"
                    : "This is the final screen of the Core Course"}
              </span>
            </p>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)]">
              You have marked {totalDoneScreens} of {totalScreens}
              {isAppBuilder ? " required" : ""} screens done
              {totalDoneScreens >= totalScreens
                ? "."
                : "; revisit any screen whenever you like."}{" "}
              {isAppBuilder
                ? "Save or print your progress summary, apply what you learned in a guided Work Recipe, or explore Folder-Based AI Tools on a personal computer."
                : "Apply these habits right away on a real desk deliverable in Work Recipes, grow into Advanced Workflows, prototype a Starter App, or explore Lead & Govern."}
            </p>
            {!isAppBuilder && (
              <EditorialFigure
                src="/images/four-stage-journey.webp"
                alt="Warm editorial roadmap showing all four stages of the learning journey: Stage 1 Learn AI Basics Safely (Core Course), Stage 2 Advanced Workflows and Build a Starter App, Stage 3 Folder-Based AI Tools, and Stage 4 Lead and Govern AI."
                className="mt-5 bg-[var(--bg-surface)] shadow-xs"
                caption="Your 4-stage roadmap from everyday chat habits to multi-step workflows, folder-based agents, and team governance."
              />
            )}
            {finishToggleInPanel && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#b9d6be] bg-[var(--bg-surface)] px-4 py-3">
                <button
                  type="button"
                  onClick={toggleCurrentScreenDone}
                  aria-pressed={activeButtonDone}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                    activeButtonDone
                      ? "bg-[var(--safety-green-ink)] text-white"
                      : "bg-[var(--accent-terracotta)] text-white shadow-sm hover:bg-[var(--accent-terracotta-dark)]"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>
                    {activeButtonDone ? "Done" : "Mark this screen done"}
                  </span>
                </button>
                <span className="text-xs text-[var(--ink-secondary)]">
                  {activeButtonDone
                    ? "This screen is checked off. Pick where to go next below."
                    : "Step 1: check off this last screen. Step 2: pick where to go next below."}
                </span>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2.5">
              {isAppBuilder ? (
                <>
                  <Link
                    href="/build-bigger-projects"
                    className={
                      activeButtonDone
                        ? "inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                        : "inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-terracotta)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--accent-terracotta-dark)] hover:bg-[var(--bg-warm-tint)]"
                    }
                  >
                    <FolderCog className="h-3.5 w-3.5" />
                    <span>Explore Folder-Based AI Tools</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Hammer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Try a Work Recipe</span>
                  </Link>
                  <Link
                    href="/skills"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                    <span>Browse {skills.length} Reusable Checklists</span>
                  </Link>
                  <Link
                    href="/videos?domain=app-building"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] transition-colors hover:border-[var(--accent-teal)]"
                  >
                    <PlayCircle className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Watch App Building Videos →</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/put-ai-to-work"
                    className={
                      activeButtonDone
                        ? "inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                        : "inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-terracotta)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--accent-terracotta-dark)] hover:bg-[var(--bg-warm-tint)]"
                    }
                  >
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    <span>Continue to Advanced Workflows</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Hammer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Try a Work Recipe</span>
                  </Link>
                  <Link
                    href="/build-an-app"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Code2 className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Build a Starter App</span>
                  </Link>
                  <Link
                    href="/field-guide"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                    <span>Lead &amp; Govern AI</span>
                  </Link>
                </>
              )}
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
              href={isAppBuilder ? "/put-ai-to-work" : "/"}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>
                {isAppBuilder ? "Back to Advanced Workflows" : "Back to Home"}
              </span>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {!finishToggleInPanel && (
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
            )}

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

        {nextScreen && (
          <div className="mt-8 flex justify-end">
            <ProgressWidget
              percent={overallPct}
              doneInPath={totalDoneScreens}
              totalInPath={totalScreens}
              hasAnyProgress={hasAnyProgress}
              onCopySummary={onCopySummary}
              onPrintSummary={onPrintSummary}
              onExport={onExportProgress}
              onImport={onImportProgress}
              onReset={onResetProgress}
            />
          </div>
        )}
      </div>
    </div>
  );
}
