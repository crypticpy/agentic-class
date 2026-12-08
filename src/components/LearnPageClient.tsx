"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ALL_COURSE_SCREENS,
  COURSE_LESSON_TOTAL,
  COURSE_PARTS,
  isCourseScreenDone,
  resolveCourseScreen,
  resolveLegacyAppBuilderRedirect,
  type CourseScreenDef,
} from "@data/course-outline";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
import {
  buildProgressSummary,
  buildReadinessBriefText,
} from "@/lib/progressSummary";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { CoursePlayer } from "./CoursePlayer";

interface LearnPageClientProps {
  data: PortalData;
}

type CourseLinkTarget = {
  part: string | null;
  screen: string | null;
  path: string | null;
  lesson: string | null;
  hash: string;
};

/** True when a link asked for a screen, part, or path that no longer exists. */
function isUnmatchedTarget(
  target: CourseLinkTarget,
  resolved: CourseScreenDef
): boolean {
  const hashLesson = target.hash.startsWith("lesson-")
    ? target.hash.slice("lesson-".length)
    : null;
  const requested = target.screen || target.lesson || hashLesson;
  if (requested) {
    return ![resolved.id, resolved.lessonId, resolved.secondaryLessonId].includes(
      requested
    );
  }
  if (target.part) {
    const partId = target.part.startsWith("part-")
      ? target.part
      : `part-${target.part}`;
    return resolved.partId !== partId;
  }
  if (target.path) {
    const part = COURSE_PARTS.find((p) => p.id === resolved.partId);
    return part?.legacyPathId !== target.path;
  }
  return false;
}

/**
 * Where a returning learner lands on a plain /learn visit: the last screen they
 * opened, or the next unfinished screen after it when they already checked it off.
 * With no saved position, the first unfinished screen in the whole course.
 */
function pickResumeScreenId(
  lastScreenId: string | undefined,
  completedLessonIds: string[],
  completedAppSteps: string[]
): string {
  const isDone = (screen: CourseScreenDef) =>
    isCourseScreenDone(screen, completedLessonIds, completedAppSteps);
  const lastIndex = ALL_COURSE_SCREENS.findIndex((s) => s.id === lastScreenId);
  if (lastIndex >= 0) {
    const last = ALL_COURSE_SCREENS[lastIndex];
    if (!isDone(last)) return last.id;
    const nextUnfinished = ALL_COURSE_SCREENS.slice(lastIndex + 1).find(
      (s) => !isDone(s)
    );
    return (nextUnfinished ?? last).id;
  }
  return (ALL_COURSE_SCREENS.find((s) => !isDone(s)) ?? ALL_COURSE_SCREENS[0])
    .id;
}

export function LearnPageClient({ data }: LearnPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [activeScreenId, setActiveScreenId] = useState<string>(
    COURSE_PARTS[0].screens[0].id
  );
  const landingScreenIdRef = useRef<string>(COURSE_PARTS[0].screens[0].id);
  const [movedNote, setMovedNote] = useState<string | null>(null);

  const {
    state,
    hydrated,
    setSelectedTierId,
    setPlatform,
    setActivePathId,
    toggleLesson,
    toggleStage,
    toggleAppStep,
    toggleWatchedResource,
    setLessonNote,
    setSelfCheckAnswer,
    setLastScreen,
    replaceProgress,
    resetProgress,
  } = useLearningProgress();

  const summary = useMemo(
    () =>
      buildProgressSummary({
        progress: state,
        paths: data.paths,
        resources: data.resources,
        skills: data.skills,
        recipes: data.recipes,
        stageTitles: PLAYBOOK_STAGES.map((s) => ({
          stage: s.stage,
          title: s.title,
        })),
      }),
    [state, data]
  );

  const readinessBriefText = useMemo(
    () => buildReadinessBriefText(summary, state, data.recipes.length),
    [summary, state, data.recipes.length]
  );

  const totalLessons = COURSE_LESSON_TOTAL;

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(searchKey);
    const hash = decodeURIComponent(window.location.hash.slice(1));

    // Redirect legacy /learn?part=4 or Starter App screen bookmarks to /build-an-app
    const legacyAppScreen = resolveLegacyAppBuilderRedirect({
      part: params.get("part"),
      screen: params.get("screen"),
      path: params.get("path"),
      lesson: params.get("lesson"),
      hash,
    });
    if (legacyAppScreen) {
      const requestedScreen = params.get("screen") || params.get("lesson");
      const requestedTool = params.get("tool");
      const targetScreen =
        requestedScreen === "d-2-lovable-build" ||
        requestedScreen === "d-10-replit-setup"
          ? requestedScreen
          : legacyAppScreen.id;
      const toolParam =
        requestedTool === "lovable" || requestedTool === "replit"
          ? `&tool=${encodeURIComponent(requestedTool)}`
          : "";
      router.replace(
        `/build-an-app?screen=${encodeURIComponent(targetScreen)}${toolParam}`
      );
      return;
    }

    const hasExplicitTarget = Boolean(
      params.get("part") ||
        params.get("screen") ||
        params.get("path") ||
        params.get("lesson") ||
        hash.startsWith("lesson-")
    );

    if (hasExplicitTarget) {
      const target: CourseLinkTarget = {
        part: params.get("part"),
        screen: params.get("screen"),
        path: params.get("path"),
        lesson: params.get("lesson"),
        hash,
      };
      const resolved = resolveCourseScreen(target);
      setActiveScreenId(resolved.id);
      if (isUnmatchedTarget(target, resolved)) {
        setMovedNote(
          `That link has moved. Showing Screen ${resolved.shortLabel} instead.`
        );
      } else {
        setMovedNote(null);
        setLastScreen("learn", resolved.id);
      }
      const part = COURSE_PARTS.find((p) => p.id === resolved.partId);
      if (part) setActivePathId(part.legacyPathId);
      return;
    }

    const resumeId = pickResumeScreenId(
      state.lastScreenIds?.learn,
      state.completedLessonIds,
      state.completedAppSteps
    );
    landingScreenIdRef.current = resumeId;
    setActiveScreenId(resumeId);
    setMovedNote(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, searchKey]);

  // Browser Back and Forward step between Core Course screens cleanly
  useEffect(() => {
    function onPopState() {
      const params = new URLSearchParams(window.location.search);
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (
        params.get("part") ||
        params.get("screen") ||
        params.get("path") ||
        params.get("lesson") ||
        hash.startsWith("lesson-")
      ) {
        const resolved = resolveCourseScreen({
          part: params.get("part"),
          screen: params.get("screen"),
          path: params.get("path"),
          lesson: params.get("lesson"),
          hash,
        });
        setActiveScreenId(resolved.id);
        setLastScreen("learn", resolved.id);
      } else {
        setActiveScreenId(landingScreenIdRef.current);
        setLastScreen("learn", landingScreenIdRef.current);
      }
      setMovedNote(null);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function handleSelectScreen(screen: CourseScreenDef) {
    if (screen.id === activeScreenId) return;
    setActiveScreenId(screen.id);
    setMovedNote(null);
    setLastScreen("learn", screen.id);
    const part = COURSE_PARTS.find((p) => p.id === screen.partId);
    if (part) {
      setActivePathId(part.legacyPathId);
      const url = new URL(window.location.href);
      url.searchParams.set("part", String(part.number));
      url.searchParams.set("screen", screen.id);
      url.searchParams.delete("path");
      url.searchParams.delete("lesson");
      url.hash = "";
      window.history.pushState({}, "", url.toString());
    }
  }

  function handlePrintSummary() {
    const root = document.documentElement;
    root.classList.add("print-summary-mode");

    let cleanedUp = false;
    let fallbackTimer: number | null = null;

    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      root.classList.remove("print-summary-mode");
      window.removeEventListener("afterprint", cleanup);
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.addEventListener("afterprint", cleanup, { once: true });
        window.print();
        if (!cleanedUp) {
          fallbackTimer = window.setTimeout(cleanup, 2500);
        }
      });
    });
  }

  function handleExportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-at-work-progress.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleImportProgress(fileText: string) {
    try {
      return replaceProgress(JSON.parse(fileText));
    } catch {
      return false;
    }
  }

  function handleJumpToSkill(slug: string) {
    router.push(`/skills?skill=${encodeURIComponent(slug)}`);
  }

  function handleJumpToRecipe(recipeId: string) {
    router.push(`/projects?recipe=${encodeURIComponent(recipeId)}`);
  }

  const activePart =
    COURSE_PARTS.find((p) =>
      p.screens.some((s) => s.id === activeScreenId)
    ) ?? COURSE_PARTS[0];
  const activeScreen =
    activePart.screens.find((s) => s.id === activeScreenId) ??
    activePart.screens[0];

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Core Course", href: "/learn" },
        { label: activePart.shortLabel },
        { label: activeScreen.shortLabel },
      ]}
      progressState={state}
      progressSummary={summary}
      hydrated={hydrated}
      totalLessons={totalLessons}
      hideProgressBar
      printSummary={{
        generatedOn: summary.generatedOn,
        totalDone: summary.totalDone,
        totalLessons: summary.totalLessons,
        bodyText: readinessBriefText,
      }}
    >
      {({ openTranslator }) => (
        <>
        {movedNote && (
          <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
            <p
              role="status"
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)]"
            >
              {movedNote}
            </p>
          </div>
        )}
        <CoursePlayer
          mode="course"
          paths={data.paths}
          resources={data.resources}
          skills={data.skills}
          recipes={data.recipes}
          practiceFiles={data.practiceFiles}
          examples={data.examples}
          activeScreenId={activeScreen.id}
          selectedTierId={state.selectedTierId}
          platform={state.platform}
          completedLessonIds={state.completedLessonIds}
          completedStages={state.completedStages}
          completedAppSteps={state.completedAppSteps}
          watchedResourceIds={state.watchedResourceIds}
          lessonNotes={state.lessonNotes}
          selfCheckAnswers={state.selfCheckAnswers}
          hasAnyProgress={
            state.lastUpdatedAt !== null ||
            state.completedLessonIds.length > 0 ||
            state.completedStages.length > 0 ||
            state.completedAppSteps.length > 0 ||
            state.briefNotes.topWorkflow.trim().length > 0 ||
            state.briefNotes.weeklyTimeReclaimed.trim().length > 0
          }
          onSelectScreen={handleSelectScreen}
          onSelectTier={setSelectedTierId}
          onSelectPlatform={setPlatform}
          onToggleLesson={toggleLesson}
          onToggleStage={toggleStage}
          onToggleAppStep={toggleAppStep}
          onToggleWatched={toggleWatchedResource}
          onNoteChange={setLessonNote}
          onSelfCheckAnswer={setSelfCheckAnswer}
          onCopySummary={() => copyText(readinessBriefText)}
          onPrintSummary={handlePrintSummary}
          onExportProgress={handleExportProgress}
          onImportProgress={handleImportProgress}
          onResetProgress={resetProgress}
          onOpenTranslator={openTranslator}
          onJumpToSkill={handleJumpToSkill}
          onJumpToRecipe={handleJumpToRecipe}
        />
        </>
      )}
    </SiteFrame>
  );
}
