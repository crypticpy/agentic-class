"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2 } from "lucide-react";
import type { PortalData } from "@/lib/portalData";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { AccessSelfCheck } from "./AccessSelfCheck";
import { PlaybookSection } from "./PlaybookSection";
import { BuildingBlocksSection } from "./BuildingBlocksSection";
import { WorkRecipes } from "./WorkRecipes";
import { NotebookVsProject } from "./Explainers";

interface ProjectsStepperProps {
  data: PortalData;
}

const STEPS = [
  { id: "start", short: "1. Start & Safety", title: "Access Check & Data Safety" },
  { id: "playbook", short: "2. 6-Stage Playbook", title: "The 6-Stage Project Playbook" },
  { id: "blocks", short: "3. Building Blocks", title: "Modern Building Blocks & Trust" },
  { id: "recipes", short: "4. Work Recipes", title: "Four Everyday Work Recipes" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

export function ProjectsStepper({ data }: ProjectsStepperProps) {
  const router = useRouter();
  const [stepId, setStepId] = useState<StepId>("start");
  const {
    state,
    hydrated,
    setPlatform,
    setSelectedTierId,
    toggleWatchedResource,
    toggleStage,
    toggleRecipeStep,
  } = useLearningProgress();

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("step");
    if (requested && STEPS.some((s) => s.id === requested)) {
      setStepId(requested as StepId);
    }
  }, []);

  function goToStep(next: StepId) {
    setStepId(next);
    const url = new URL(window.location.href);
    url.searchParams.set("step", next);
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const activeIndex = STEPS.findIndex((s) => s.id === stepId);
  const currentStep = STEPS[activeIndex] ?? STEPS[0];
  const prevStep = activeIndex > 0 ? STEPS[activeIndex - 1] : null;
  const nextStep =
    activeIndex < STEPS.length - 1 ? STEPS[activeIndex + 1] : null;
  const pct = Math.round(((activeIndex + 1) / STEPS.length) * 100);

  function handleJumpToSkill(slug: string) {
    router.push(`/skills?skill=${encodeURIComponent(slug)}`);
  }

  function handleJumpToPath(pathId: string) {
    router.push(`/learn?path=${encodeURIComponent(pathId)}`);
  }

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "AI Projects", href: "/projects" },
        { label: currentStep.short },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <div>
          {/* Focused Top Stepper Rail with Progress Bar */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Track 1 · AI Projects
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Step {activeIndex + 1} of {STEPS.length}. Use the tabs below
                    or arrow keys to move between screens.
                  </p>
                </div>
                <Link
                  href="/build-an-app"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/40 bg-[var(--bg-sage-tint)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-teal-dark)] hover:bg-[var(--bg-sage-tint)]/80"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Next track: Build an App →</span>
                </Link>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-warm-tint)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-terracotta)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div
                role="tablist"
                onKeyDown={onTabListKeyDown}
                aria-label="Track 1 screens"
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {STEPS.map((step, idx) => {
                  const active = step.id === stepId;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={active ? 0 : -1}
                      onClick={() => goToStep(step.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)] ring-1 ring-[var(--accent-terracotta)]"
                          : idx < activeIndex
                            ? "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {step.short}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Single Focused Screen Body */}
          {stepId === "start" && (
            <AccessSelfCheck
              selectedTierId={state.selectedTierId}
              onSelectTier={setSelectedTierId}
              resources={data.resources}
              watchedResourceIds={state.watchedResourceIds}
              onToggleWatched={toggleWatchedResource}
              onJumpToPath={handleJumpToPath}
            />
          )}

          {stepId === "playbook" && (
            <PlaybookSection
              resources={data.resources}
              completedStages={state.completedStages}
              watchedResourceIds={state.watchedResourceIds}
              onToggleStage={toggleStage}
              onToggleWatched={toggleWatchedResource}
              onOpenTranslator={openTranslator}
              onJumpToSkill={handleJumpToSkill}
            />
          )}

          {stepId === "blocks" && (
            <>
              <BuildingBlocksSection onOpenTranslator={openTranslator} />
              <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
                <NotebookVsProject defaultOpen />
              </div>
            </>
          )}

          {stepId === "recipes" && (
            <WorkRecipes
              recipes={data.recipes}
              resources={data.resources}
              skills={data.skills}
              selectedTierId={state.selectedTierId}
              watchedResourceIds={state.watchedResourceIds}
              onToggleWatched={toggleWatchedResource}
              onOpenTranslator={openTranslator}
              onJumpToSkill={handleJumpToSkill}
              onJumpToPath={handleJumpToPath}
              practiceFiles={data.practiceFiles}
              examples={data.examples}
              recipeStepChecks={state.recipeStepChecks}
              onToggleRecipeStep={toggleRecipeStep}
              platform={state.platform}
              onSelectPlatform={setPlatform}
            />
          )}

          {/* Click-Forward Screen Navigation Footer */}
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => goToStep(prevStep.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back: {prevStep.title}</span>
                </button>
              ) : (
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              )}

              {nextStep ? (
                <button
                  type="button"
                  onClick={() => goToStep(nextStep.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <span>Next: {nextStep.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <Link
                  href="/build-an-app"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                >
                  <span>Next Track: Build Your First Real App</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
