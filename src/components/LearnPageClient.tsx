"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import type { PortalData } from "@/lib/portalData";
import { copyText } from "@/lib/clipboard";
import { buildProgressSummary, summaryToText } from "@/lib/progressSummary";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { LearningLibrary } from "./LearningLibrary";

interface LearnPageClientProps {
  data: PortalData;
}

export function LearnPageClient({ data }: LearnPageClientProps) {
  const router = useRouter();
  const [focusLessonId, setFocusLessonId] = useState<string | null>(null);

  const {
    state,
    hydrated,
    setPlatform,
    setActivePathId,
    toggleLesson,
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

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    const requestedPath = params.get("path");
    if (requestedPath && data.paths.some((p) => p.id === requestedPath)) {
      setActivePathId(requestedPath);
    }

    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash.startsWith("lesson-")) {
      const lessonId = hash.slice("lesson-".length);
      const path = data.paths.find((p) =>
        p.modules.some((m) => m.lessons.some((l) => l.id === lessonId))
      );
      if (path) {
        setActivePathId(path.id);
        setFocusLessonId(`${lessonId}@${Date.now()}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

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
    router.push(
      `/projects?step=recipes&recipe=${encodeURIComponent(recipeId)}`
    );
  }

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Guided Learning Paths" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
      printSummary={{
        generatedOn: summary.generatedOn,
        totalDone: summary.totalDone,
        totalLessons: summary.totalLessons,
        bodyText: summaryToText(summary).split("\n").slice(3).join("\n"),
      }}
    >
      {() => (
        <div>
          <LearningLibrary
            paths={data.paths}
            tracks={data.tracks}
            resources={data.resources}
            skills={data.skills}
            recipes={data.recipes}
            practiceFiles={data.practiceFiles}
            examples={data.examples}
            activePathId={state.activePathId}
            completedLessonIds={state.completedLessonIds}
            lessonNotes={state.lessonNotes}
            selfCheckAnswers={state.selfCheckAnswers}
            hasAnyProgress={
              state.lastUpdatedAt !== null ||
              state.completedLessonIds.length > 0 ||
              state.completedStages.length > 0
            }
            platform={state.platform}
            onSelectPlatform={setPlatform}
            focusLessonId={focusLessonId}
            onSelectPath={(pathId) => {
              setActivePathId(pathId);
              const url = new URL(window.location.href);
              url.searchParams.set("path", pathId);
              window.history.replaceState({}, "", url.toString());
            }}
            onToggleLesson={toggleLesson}
            onNoteChange={setLessonNote}
            onSelfCheckAnswer={setSelfCheckAnswer}
            onCopySummary={() => copyText(summaryToText(summary))}
            onPrintSummary={handlePrintSummary}
            onExportProgress={handleExportProgress}
            onImportProgress={handleImportProgress}
            onResetProgress={resetProgress}
            onJumpToSkill={handleJumpToSkill}
            onJumpToRecipe={handleJumpToRecipe}
          />

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/build-an-app"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Build an App</span>
              </Link>
              <Link
                href="/skills"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
              >
                <span>Browse All {data.skills.length} Starter Skills</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
