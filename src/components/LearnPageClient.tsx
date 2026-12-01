"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  COURSE_LESSON_TOTAL,
  COURSE_PARTS,
  isCourseScreenDone,
  resolveCourseScreen,
  type CourseScreenDef,
} from "@data/course-outline";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
import { buildProgressSummary, summaryToText } from "@/lib/progressSummary";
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
  const [courseResetKey, setCourseResetKey] = useState(0);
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

  const totalLessons = COURSE_LESSON_TOTAL;

  // Resolve URL query params (?part=, ?screen=, legacy ?path=, ?lesson=, #lesson-...)
  // Also re-runs whenever Next.js searchParams change (e.g., clicking "The Course" in nav or breadcrumb)
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(searchKey);
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const hasExplicitTarget = Boolean(
      params.get("part") ||
        params.get("screen") ||
        params.get("path") ||
        params.get("lesson") ||
        hash.startsWith("lesson-")
    );

    setCourseResetKey((n) => n + 1);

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

    // Returning learner with no explicit URL params: resume their active Part's first unfinished screen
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
      setActiveScreenId((firstUnfinished ?? savedPart.screens[0]).id);
    } else if (didInitRef.current) {
      setActiveScreenId(COURSE_PARTS[0].screens[0].id);
    }
    didInitRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, searchKey]);

  function handleSelectScreen(screen: CourseScreenDef) {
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
      window.history.replaceState({}, "", url.toString());
    }
  }

  function handlePrintSummary() {
    const root = document.documentElement;
    root.classList.add("print-summary-mode");
    const cleanup = () => {
      root.classList.remove("print-summary-mode");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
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
        { label: "The Course", href: "/learn" },
        { label: activePart.shortLabel },
        { label: activeScreen.shortLabel },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
      hideProgressBar
      printSummary={{
        generatedOn: summary.generatedOn,
        totalDone: summary.totalDone,
        totalLessons: summary.totalLessons,
        bodyText: summaryToText(summary).split("\n").slice(3).join("\n"),
      }}
    >
      {({ openTranslator }) => (
        <CoursePlayer
          paths={data.paths}
          tracks={data.tracks}
          resources={data.resources}
          skills={data.skills}
          recipes={data.recipes}
          practiceFiles={data.practiceFiles}
          examples={data.examples}
          activeScreenId={activeScreen.id}
          courseResetKey={courseResetKey}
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
            state.completedAppSteps.length > 0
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
          onCopySummary={() => copyText(summaryToText(summary))}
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
