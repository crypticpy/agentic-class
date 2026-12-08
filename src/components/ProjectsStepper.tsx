"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, GraduationCap, Hammer, Wrench } from "lucide-react";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import { SiteFrame } from "./SiteFrame";
import { WorkRecipes } from "./WorkRecipes";

interface ProjectsStepperProps {
  data: PortalData;
}

const LEGACY_STEP_REDIRECTS: Record<string, string> = {
  start: "/learn?part=1&screen=setup-safety",
  playbook: "/learn?part=1&screen=playbook-overview",
  blocks: "/learn?part=3&screen=building-blocks",
};

export function ProjectsStepper({ data }: ProjectsStepperProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeRecipeParam = searchParams.get("recipe");
  const activeRecipe = activeRecipeParam
    ? data.recipes.find((r) => r.id === activeRecipeParam)
    : undefined;
  const {
    state,
    hydrated,
    setPlatform,
    toggleWatchedResource,
    toggleRecipeStep,
    setSelfCheckAnswer,
  } = useLearningProgress();

  const totalLessons = COURSE_LESSON_TOTAL;

  useEffect(() => {
    const requested = searchParams.get("step");
    if (requested && LEGACY_STEP_REDIRECTS[requested]) {
      router.replace(LEGACY_STEP_REDIRECTS[requested]);
    }
  }, [router, searchParams]);

  function handleJumpToSkill(slug: string) {
    router.push(`/skills?skill=${encodeURIComponent(slug)}`);
  }

  function handleJumpToPath(pathId: string) {
    router.push(`/learn?path=${encodeURIComponent(pathId)}`);
  }

  return (
    <SiteFrame
      breadcrumbs={
        activeRecipe
          ? [
              { label: "Home", href: "/" },
              { label: "Work Recipes", href: "/projects" },
              { label: activeRecipe.title },
            ]
          : [
              { label: "Home", href: "/" },
              { label: "Work Recipes" },
            ]
      }
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
      hideProgressBar={Boolean(activeRecipe)}
    >
      {({ openTranslator }) => (
        <div>
          {/* Sibling Switcher: Work Recipes <-> Reusable Checklists (hidden inside walkthroughs to reduce chrome stacking) */}
          {!activeRecipe && (
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] print:hidden">
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
                <nav
                  aria-label="Toolkit sections"
                  className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
                >
                  <Link
                    href="/projects"
                    aria-current="page"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-white"
                  >
                    <Hammer className="h-3.5 w-3.5" />
                    <span>Work Recipes ({data.recipes.length})</span>
                  </Link>
                  <Link
                    href="/skills"
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    <span>Reusable Checklists ({data.skills.length})</span>
                  </Link>
                </nav>
                <span className="text-xs text-[var(--ink-muted)]">
                  4-step office workshops paired with reusable checklists
                </span>
              </div>
            </div>
          )}

          <WorkRecipes
            categories={data.workshopCategories}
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
            progressHydrated={hydrated}
            onToggleRecipeStep={toggleRecipeStep}
            selfCheckAnswers={state.selfCheckAnswers}
            onSelfCheckAnswer={setSelfCheckAnswer}
            platform={state.platform}
            onSelectPlatform={setPlatform}
          />

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                >
                  <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  <span>Browse {data.skills.length} Reusable Checklists</span>
                </Link>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Open Core Course</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
