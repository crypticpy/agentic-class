"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import type {
  LearningPath,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import { copyText } from "@/lib/clipboard";
import { buildProgressSummary, summaryToText } from "@/lib/progressSummary";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { HeaderNav } from "./HeaderNav";
import { HeroSection } from "./HeroSection";
import { AccessSelfCheck } from "./AccessSelfCheck";
import { PlaybookSection } from "./PlaybookSection";
import { BuildingBlocksSection } from "./BuildingBlocksSection";
import { SkillsInventory } from "./SkillsInventory";
import { WorkRecipes } from "./WorkRecipes";
import { LearningLibrary } from "./LearningLibrary";
import { BuzzwordDrawer } from "./BuzzwordDrawer";

interface PortalShellProps {
  skills: SkillAsset[];
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
}

export function PortalShell({
  skills,
  paths,
  tracks,
  resources,
  recipes,
  practiceFiles,
  examples,
}: PortalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);
  const [focusedSkillSlug, setFocusedSkillSlug] = useState<string | null>(null);
  // "<lessonId>@<n>" so asking for the same lesson twice still scrolls to it
  const [focusLessonId, setFocusLessonId] = useState<string | null>(null);

  const {
    state,
    hydrated,
    setSelectedTierId,
    setActivePathId,
    toggleLesson,
    toggleWatchedResource,
    toggleStage,
    toggleRecipeStep,
    setLessonNote,
    setSelfCheckAnswer,
    replaceProgress,
    resetProgress,
  } = useLearningProgress();

  const summary = useMemo(
    () =>
      buildProgressSummary({
        progress: state,
        paths,
        resources,
        skills,
        recipes,
        stageTitles: PLAYBOOK_STAGES.map((s) => ({
          stage: s.stage,
          title: s.title,
        })),
      }),
    [state, paths, resources, skills, recipes]
  );

  const totalLessons = paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );
  const hasSavedProgress =
    hydrated &&
    (state.completedLessonIds.length > 0 || state.completedStages.length > 0);

  const setupDone = state.completedStages.includes(0);
  const stagesDone = state.completedStages.filter((n) => n > 0).length;

  function openTranslator(term?: string) {
    setHighlightedTerm(term ?? null);
    setDrawerOpen(true);
  }

  function handleJumpToSkill(slug: string) {
    setFocusedSkillSlug(slug);
    setTimeout(() => {
      const el = document.getElementById(`skill-${slug}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 60);
  }

  function handleJumpToPath(pathId: string) {
    setActivePathId(pathId);
    const el = document.getElementById("library");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function focusLesson(lessonId: string) {
    const path = paths.find((p) =>
      p.modules.some((m) => m.lessons.some((l) => l.id === lessonId))
    );
    if (!path) return false;
    if (path.id !== state.activePathId) setActivePathId(path.id);
    setFocusLessonId(`${lessonId}@${Date.now()}`);
    return true;
  }

  /** Takes a returning learner to the first lesson they haven't finished. */
  function handleResume() {
    const done = new Set(state.completedLessonIds);
    const active = paths.find((p) => p.id === state.activePathId) ?? paths[0];
    const next = active.modules
      .flatMap((m) => m.lessons)
      .find((l) => !done.has(l.id));
    if (next) focusLesson(next.id);
    else handleJumpToPath(active.id);
  }

  function handleJumpToRecipe(recipeId: string) {
    document
      .getElementById(`recipe-${recipeId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Shared links: #lesson-<id> opens that lesson, #path-<id> opens that path
  useEffect(() => {
    if (!hydrated) return;
    function applyHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash.startsWith("lesson-")) {
        focusLesson(hash.slice("lesson-".length));
      } else if (paths.some((p) => p.id === hash)) {
        handleJumpToPath(hash);
      }
    }
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
    // Runs once progress has loaded; the handlers only read stable data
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

  return (
    <>
    <div className="screen-root min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <HeaderNav onOpenTranslator={openTranslator} />

      {/* Subtle Returning-Learner Resume Bar */}
      {hasSavedProgress && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-teal-dark)]">
              <GraduationCap className="h-4 w-4 shrink-0" />
              <span>
                Welcome back: <strong>{state.completedLessonIds.length}</strong>{" "}
                of {totalLessons} guided lessons &amp;{" "}
                <strong>{stagesDone}</strong> of 6 playbook stages checked off
                {setupDone ? " (plus Stage 0 Setup)" : ""}.
              </span>
            </span>
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
            >
              <span>Resume where you left off</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <main>
        <HeroSection onOpenTranslator={openTranslator} />

        <AccessSelfCheck
          selectedTierId={state.selectedTierId}
          onSelectTier={setSelectedTierId}
          resources={resources}
          watchedResourceIds={state.watchedResourceIds}
          onToggleWatched={toggleWatchedResource}
          onJumpToPath={handleJumpToPath}
        />

        <PlaybookSection
          resources={resources}
          completedStages={state.completedStages}
          watchedResourceIds={state.watchedResourceIds}
          onToggleStage={toggleStage}
          onToggleWatched={toggleWatchedResource}
          onOpenTranslator={openTranslator}
          onJumpToSkill={handleJumpToSkill}
        />

        <BuildingBlocksSection onOpenTranslator={openTranslator} />

        <SkillsInventory
          skills={skills}
          selectedTierId={state.selectedTierId}
          focusedSkillSlug={focusedSkillSlug}
        />

        <WorkRecipes
          recipes={recipes}
          resources={resources}
          skills={skills}
          selectedTierId={state.selectedTierId}
          watchedResourceIds={state.watchedResourceIds}
          onToggleWatched={toggleWatchedResource}
          onOpenTranslator={openTranslator}
          onJumpToSkill={handleJumpToSkill}
          onJumpToPath={handleJumpToPath}
          practiceFiles={practiceFiles}
          examples={examples}
          recipeStepChecks={state.recipeStepChecks}
          onToggleRecipeStep={toggleRecipeStep}
        />

        <LearningLibrary
          paths={paths}
          tracks={tracks}
          resources={resources}
          skills={skills}
          activePathId={state.activePathId}
          recipes={recipes}
          practiceFiles={practiceFiles}
          examples={examples}
          completedLessonIds={state.completedLessonIds}
          lessonNotes={state.lessonNotes}
          selfCheckAnswers={state.selfCheckAnswers}
          hasAnyProgress={
            state.lastUpdatedAt !== null ||
            state.completedLessonIds.length > 0 ||
            state.completedStages.length > 0
          }
          focusLessonId={focusLessonId}
          onSelectPath={setActivePathId}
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
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
              Getting Started with AI at Work
            </p>
            <p className="mt-1">
              Open-standard{" "}
              <code className="font-mono text-xs">SKILL.md</code> bundles ·
              Self-paced guided learning paths · Built for home or office access
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openTranslator()}
              className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
            >
              Buzzword Translator
            </button>
            <a
              href="#top"
              className="font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      <BuzzwordDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        highlightedTerm={highlightedTerm}
      />
    </div>

    {/* Only appears on paper, when the learner chooses Print */}
    <div className="print-summary">
      <h1 style={{ fontSize: "18pt", fontWeight: 700 }}>
        Getting Started with AI at Work: my progress
      </h1>
      <p>
        As of {summary.generatedOn} · {summary.totalDone} of{" "}
        {summary.totalLessons} guided lessons completed
      </p>
      <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", marginTop: "1rem" }}>
        {summaryToText(summary).split("\n").slice(3).join("\n")}
      </pre>
    </div>
    </>
  );
}
