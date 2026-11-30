"use client";

import { useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import type {
  LearningPath,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
} from "@/lib/types";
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
}

export function PortalShell({
  skills,
  paths,
  tracks,
  resources,
  recipes,
}: PortalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);
  const [focusedSkillSlug, setFocusedSkillSlug] = useState<string | null>(null);

  const {
    state,
    hydrated,
    setSelectedTierId,
    setActivePathId,
    toggleLesson,
    toggleWatchedResource,
    toggleStage,
    resetProgress,
  } = useLearningProgress();

  const totalLessons = paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );
  const hasSavedProgress =
    hydrated &&
    (state.completedLessonIds.length > 0 || state.completedStages.length > 0);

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

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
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
                <strong>{state.completedStages.length}</strong> of 7 playbook
                stages checked off.
              </span>
            </span>
            <button
              type="button"
              onClick={() => handleJumpToPath(state.activePathId)}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
            >
              <span>Resume learning path</span>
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
        />

        <LearningLibrary
          paths={paths}
          tracks={tracks}
          resources={resources}
          skills={skills}
          activePathId={state.activePathId}
          completedLessonIds={state.completedLessonIds}
          onSelectPath={setActivePathId}
          onToggleLesson={toggleLesson}
          onResetProgress={resetProgress}
          onJumpToSkill={handleJumpToSkill}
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
              <code className="font-mono text-[11px]">SKILL.md</code> bundles ·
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
  );
}
