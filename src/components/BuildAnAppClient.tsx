"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  APP_BUILDER_SCREENS,
  COURSE_LESSON_TOTAL,
  countAppBuilderDone,
  isCourseScreenDone,
  resolveAppBuilderScreen,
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

interface BuildAnAppClientProps {
  data: PortalData;
}

export function BuildAnAppClient({ data }: BuildAnAppClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [activeScreenId, setActiveScreenId] = useState<string>(
    APP_BUILDER_SCREENS[0].id
  );
  const [hostingChoice, setHostingChoice] = useState<
    "replit" | "lovable" | undefined
  >(undefined);
  const landingScreenIdRef = useRef<string>(APP_BUILDER_SCREENS[0].id);
  const didResumeRef = useRef(false);

  function resolveHostingChoiceFromParams(
    params: URLSearchParams,
    hash: string
  ): "replit" | "lovable" | undefined {
    const tool = params.get("tool")?.toLowerCase();
    if (tool === "lovable") return "lovable";
    if (tool === "replit") return "replit";
    const candidate =
      params.get("screen") ||
      params.get("step") ||
      params.get("lesson") ||
      (hash.startsWith("lesson-") ? hash.slice("lesson-".length) : null);
    if (candidate === "d-2-lovable-build") return "lovable";
    if (candidate === "d-10-replit-setup") return "replit";
    return undefined;
  }

  const {
    state,
    hydrated,
    setSelectedTierId,
    setPlatform,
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

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(searchKey);
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const hasExplicitTarget = Boolean(
      params.get("screen") ||
        params.get("step") ||
        params.get("lesson") ||
        params.get("tool") ||
        hash.startsWith("lesson-")
    );

    if (hasExplicitTarget) {
      didResumeRef.current = true;
      const explicitChoice = resolveHostingChoiceFromParams(params, hash);
      if (explicitChoice) {
        setHostingChoice(explicitChoice);
      }
      const resolved = resolveAppBuilderScreen({
        screen:
          params.get("screen") ||
          (explicitChoice ? "hosting-practice" : null),
        step: params.get("step"),
        lesson: params.get("lesson"),
        hash,
      });
      setActiveScreenId(resolved.id);
      return;
    }

    if (!didResumeRef.current) {
      didResumeRef.current = true;
      const done = countAppBuilderDone(
        state.completedLessonIds,
        state.completedAppSteps
      );
      const firstUnfinished = APP_BUILDER_SCREENS.find(
        (s) =>
          !isCourseScreenDone(s, state.completedLessonIds, state.completedAppSteps)
      );
      if (done > 0 && firstUnfinished) {
        landingScreenIdRef.current = firstUnfinished.id;
        setActiveScreenId(firstUnfinished.id);
        return;
      }
    }

    setActiveScreenId(APP_BUILDER_SCREENS[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, searchKey]);

  useEffect(() => {
    function onPopState() {
      const params = new URLSearchParams(window.location.search);
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (
        params.get("screen") ||
        params.get("step") ||
        params.get("lesson") ||
        params.get("tool") ||
        hash.startsWith("lesson-")
      ) {
        const explicitChoice = resolveHostingChoiceFromParams(params, hash);
        if (explicitChoice) {
          setHostingChoice(explicitChoice);
        }
        const resolved = resolveAppBuilderScreen({
          screen:
            params.get("screen") ||
            (explicitChoice ? "hosting-practice" : null),
          step: params.get("step"),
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
    const url = new URL(window.location.href);
    url.searchParams.set("screen", screen.id);
    url.searchParams.delete("step");
    url.searchParams.delete("lesson");
    url.searchParams.delete("tool");
    url.hash = "";
    window.history.pushState({}, "", url.toString());
  }

  function handleHostingChoiceChange(choice: "replit" | "lovable") {
    setHostingChoice(choice);
    const url = new URL(window.location.href);
    url.searchParams.set(
      "screen",
      choice === "lovable" ? "d-2-lovable-build" : "hosting-practice"
    );
    url.searchParams.delete("tool");
    url.searchParams.delete("step");
    url.searchParams.delete("lesson");
    url.hash = "";
    window.history.replaceState({}, "", url.toString());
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

  const activeScreen =
    APP_BUILDER_SCREENS.find((s) => s.id === activeScreenId) ??
    APP_BUILDER_SCREENS[0];

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Build & Automate", href: "/put-ai-to-work" },
        { label: "Build a Starter App", href: "/build-an-app" },
        { label: activeScreen.shortLabel },
      ]}
      progressState={state}
      progressSummary={summary}
      hydrated={hydrated}
      totalLessons={COURSE_LESSON_TOTAL}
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
          mode="app-builder"
          paths={data.paths}
          resources={data.resources}
          skills={data.skills}
          recipes={data.recipes}
          practiceFiles={data.practiceFiles}
          examples={data.examples}
          activeScreenId={activeScreen.id}
          initialHostingChoice={hostingChoice}
          onHostingChoiceChange={handleHostingChoiceChange}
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
