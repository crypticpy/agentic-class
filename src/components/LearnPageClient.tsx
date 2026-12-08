"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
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

export function LearnPageClient({ data }: LearnPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [activeScreenId, setActiveScreenId] = useState<string>(
    COURSE_PARTS[0].screens[0].id
  );
  const landingScreenIdRef = useRef<string>(COURSE_PARTS[0].screens[0].id);
  const didInitRef = useRef(false);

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
      didInitRef.current = true;
      const resolved = resolveCourseScreen({
        part: params.get("part"),
        screen: params.get("screen"),
        path: params.get("path"),
        lesson: params.get("lesson"),
        hash,
      });
      setActiveScreenId(resolved.id);
      const part = COURSE_PARTS.find((p) => p.id === resolved.partId);
      if (part) setActivePathId(part.legacyPathId);
      return;
    }

    const savedPart = COURSE_PARTS.find(
      (p) => p.legacyPathId === state.activePathId
    );
    if (
      savedPart &&
      (state.completedLessonIds.length > 0 || state.completedAppSteps.length > 0)
    ) {
      const firstUnfinished = savedPart.screens.find(
        (s) =>
          !isCourseScreenDone(s, state.completedLessonIds, state.completedAppSteps)
      );
      const resumeId = (firstUnfinished ?? savedPart.screens[0]).id;
      landingScreenIdRef.current = resumeId;
      setActiveScreenId(resumeId);
    } else if (didInitRef.current) {
      setActiveScreenId(COURSE_PARTS[0].screens[0].id);
    }
    didInitRef.current = true;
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
      } else {
        setActiveScreenId(landingScreenIdRef.current);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function handleSelectScreen(screen: CourseScreenDef) {
    if (screen.id === activeScreenId) return;
    setActiveScreenId(screen.id);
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
      )}
    </SiteFrame>
  );
}
