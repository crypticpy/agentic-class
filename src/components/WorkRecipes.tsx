"use client";

import { onTabListKeyDown } from "@/lib/tabKeys";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  LayoutGrid,
  LifeBuoy,
  Megaphone,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ResourceRowMedia } from "./video";
import type {
  AccessTierId,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import {
  ExamplePanel,
  PracticeFileLinks,
  RenameLabels,
  TroubleshootingList,
} from "./learning-extras";

interface WorkRecipesProps {
  recipes: RecipeItem[];
  resources: ResourceItem[];
  skills: SkillAsset[];
  selectedTierId: AccessTierId;
  watchedResourceIds: string[];
  onToggleWatched: (resourceId: string) => void;
  onOpenTranslator: (term?: string) => void;
  onJumpToSkill: (slug: string) => void;
  onJumpToPath: (pathId: string) => void;
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  recipeStepChecks: Record<string, number[]>;
  onToggleRecipeStep: (
    recipeId: string,
    mode: "base" | "cowork",
    stepIndex: number
  ) => void;
}

const RECIPE_ICONS: Record<string, typeof LayoutGrid> = {
  "mini-app": LayoutGrid,
  dashboard: BarChart3,
  training: BookOpen,
  "event-flyer": Megaphone,
};

export function WorkRecipes({
  recipes,
  resources,
  skills,
  selectedTierId,
  watchedResourceIds,
  onToggleWatched,
  onOpenTranslator,
  onJumpToSkill,
  onJumpToPath,
  practiceFiles,
  examples,
  recipeStepChecks,
  onToggleRecipeStep,
}: WorkRecipesProps) {
  const defaultMode: "base" | "cowork" =
    selectedTierId === "paid-suite" || selectedTierId === "cowork-agents"
      ? "cowork"
      : "base";

  const [modeOverrides, setModeOverrides] = useState<
    Record<string, "base" | "cowork">
  >({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openExtras, setOpenExtras] = useState<
    Record<string, "trouble" | "example" | undefined>
  >({});
  const practiceMap = new Map(practiceFiles.map((f) => [f.id, f]));
  const exampleMap = new Map(examples.map((e) => [e.id, e]));

  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));

  async function copySkill(recipeId: string, skill?: SkillAsset) {
    if (!skill) return;
    await copyText(skill.copyPromptText);
    setCopiedId(recipeId);
    setTimeout(() => {
      setCopiedId((prev) => (prev === recipeId ? null : prev));
    }, 2200);
  }

  return (
    <section
      id="recipes"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
              Section 5 · Build Something Today
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              Four Everyday Work Recipes
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Pick a real project you can finish this week. Each card defaults
              to your selected access tier ({defaultMode === "cowork" ? "Cowork / Agent" : "Base Chat"}), pairs with a starter{" "}
              <button
                type="button"
                onClick={() => onOpenTranslator("Skill")}
                className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
              >
                Skill (Saved Checklist)
              </button>
              , and includes companion critique prompts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTranslator("Context Packet")}
            className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
          >
            Jumped straight here? Open Buzzword Translator →
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {recipes.map((recipe) => {
            const mode = modeOverrides[recipe.id] ?? defaultMode;
            const Icon = RECIPE_ICONS[recipe.id] ?? LayoutGrid;
            const matchingSkill = skillMap.get(recipe.matchingSkillSlug);
            const featuredVideos = recipe.featuredResourceIds
              .map((id) => resourceMap.get(id))
              .filter((r): r is ResourceItem => Boolean(r));
            const steps =
              mode === "base" ? recipe.startInBaseChat : recipe.upgradeToCowork;
            const isCopied = copiedId === recipe.id;
            const checkedSteps = recipeStepChecks[`${recipe.id}:${mode}`] ?? [];
            const recipePracticeFiles = (recipe.practiceFileIds ?? [])
              .map((id) => practiceMap.get(id))
              .filter((f): f is PracticeFile => Boolean(f));
            const example = recipe.exampleId
              ? exampleMap.get(recipe.exampleId)
              : undefined;
            const troubleshooting = recipe.troubleshooting ?? [];
            const openExtra = openExtras[recipe.id];

            return (
              <article
                key={recipe.id}
                id={`recipe-${recipe.id}`}
                className="editorial-card flex scroll-mt-28 flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-2xl font-semibold text-[var(--ink-primary)]">
                          {recipe.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-muted)]">
                          Best for: {recipe.bestFor}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                      <Clock className="h-3 w-3" />
                      {recipe.timeEstimate}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {recipe.tagline}
                  </p>

                  {/* Base Chat vs. Cowork/Agent Toggle */}
                  <div
                    role="tablist"
          onKeyDown={onTabListKeyDown}
                    aria-label={`${recipe.title} workflow tier`}
                    className="mt-5 grid grid-cols-2 rounded-xl bg-[var(--bg-warm-tint)] p-1 text-xs font-semibold"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === "base"}
                      tabIndex={mode === "base" ? 0 : -1}
                      onClick={() =>
                        setModeOverrides((prev) => ({
                          ...prev,
                          [recipe.id]: "base",
                        }))
                      }
                      className={`rounded-lg px-3 py-2 transition-colors ${
                        mode === "base"
                          ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      Start in Base Chat
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === "cowork"}
                      tabIndex={mode === "cowork" ? 0 : -1}
                      onClick={() =>
                        setModeOverrides((prev) => ({
                          ...prev,
                          [recipe.id]: "cowork",
                        }))
                      }
                      className={`rounded-lg px-3 py-2 transition-colors ${
                        mode === "cowork"
                          ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      Upgrade to Cowork / Agent
                    </button>
                  </div>

                  <p className="mt-4 text-xs font-medium text-[var(--ink-muted)]">
                    Tick each step as you go ({checkedSteps.length} of{" "}
                    {steps.length} done · saved in this browser)
                  </p>
                  <ol className="mt-2 space-y-1.5">
                    {steps.map((step, index) => {
                      const checked = checkedSteps.includes(index);
                      return (
                        <li key={step}>
                          <label
                            className={`flex cursor-pointer items-start gap-2.5 rounded-lg px-1.5 py-1 text-sm hover:bg-[var(--bg-canvas)] ${
                              checked
                                ? "text-[var(--ink-muted)]"
                                : "text-[var(--ink-primary)]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                onToggleRecipeStep(recipe.id, mode, index)
                              }
                              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-teal)]"
                            />
                            <span className="leading-relaxed">
                              <span className="font-semibold text-[var(--accent-terracotta-dark)]">
                                {index + 1}.
                              </span>{" "}
                              <span className={checked ? "line-through" : ""}>
                                {step}
                              </span>
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ol>

                  <RenameLabels texts={steps} className="mt-2" />
                  <PracticeFileLinks files={recipePracticeFiles} className="mt-3" />

                  {/* Help that stays tucked away until needed */}
                  {(troubleshooting.length > 0 || example) && (
                    <div className="mt-3">
                      <div className="flex flex-wrap gap-2">
                        {troubleshooting.length > 0 && (
                          <button
                            type="button"
                            aria-expanded={openExtra === "trouble"}
                            onClick={() =>
                              setOpenExtras((prev) => ({
                                ...prev,
                                [recipe.id]:
                                  openExtra === "trouble" ? undefined : "trouble",
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                          >
                            <LifeBuoy className="h-3.5 w-3.5" />
                            <span>When it goes wrong</span>
                          </button>
                        )}
                        {example && (
                          <button
                            type="button"
                            aria-expanded={openExtra === "example"}
                            onClick={() =>
                              setOpenExtras((prev) => ({
                                ...prev,
                                [recipe.id]:
                                  openExtra === "example" ? undefined : "example",
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>See an example</span>
                          </button>
                        )}
                      </div>
                      {openExtra && (
                        <div className="mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                          {openExtra === "trouble" && (
                            <TroubleshootingList notes={troubleshooting} />
                          )}
                          {openExtra === "example" && example && (
                            <ExamplePanel example={example} />
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Companion Critique / Gate Skills */}
                  {recipe.companionSkillSlugs.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-muted)]">
                        <Sparkles className="h-3 w-3 text-[var(--accent-ochre)]" />
                        Pair with:
                      </span>
                      {recipe.companionSkillSlugs.map((slug) => (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => onJumpToSkill(slug)}
                          className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
                        >
                          {slug}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* 1–2 Featured Videos (Synced with progress state) */}
                  {featuredVideos.length > 0 && (
                    <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                        Featured walkthrough{featuredVideos.length > 1 ? "s" : ""}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {featuredVideos.map((vid) => {
                          const watched = watchedResourceIds.includes(vid.id);
                          return (
                            <li
                              key={vid.id}
                              className="flex items-start justify-between gap-2 text-xs"
                            >
                              <a
                                href={vid.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start gap-2 text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)]"
                              >
                                <ResourceRowMedia resource={vid} />
                                <span>
                                  <strong className="font-semibold group-hover:underline">
                                    {vid.title}
                                  </strong>{" "}
                                  <span className="text-[var(--ink-muted)]">
                                    ({vid.creator}
                                    {vid.duration ? ` · ${vid.duration}` : ""})
                                  </span>
                                  <ExternalLink className="ml-1 inline h-3 w-3 text-[var(--ink-muted)]" />
                                </span>
                              </a>
                              <button
                                type="button"
                                onClick={() => onToggleWatched(vid.id)}
                                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                                  watched
                                    ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                    : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                                }`}
                              >
                                {watched ? "✓" : "Done?"}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Matching Skill + Safety Check + Next-Level Path D Hook */}
                <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  {matchingSkill && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copySkill(recipe.id, matchingSkill)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isCopied
                            ? "bg-[var(--safety-green-ink)] text-white"
                            : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied {matchingSkill.slug}!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy {matchingSkill.slug}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={matchingSkill.downloadUrl}
                        download="SKILL.md"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                        <span>SKILL.md</span>
                      </a>
                    </div>
                  )}

                  {recipe.id === "mini-app" && (
                    <button
                      type="button"
                      onClick={() => onJumpToPath("path-next-level-app")}
                      className="flex w-full items-center justify-between rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)] px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--accent-teal-dark)] transition-colors hover:bg-[var(--bg-sage-tint)]/80"
                    >
                      <span>
                        Want the full step-by-step path to build, secure &amp;
                        publish an app? Open Path D
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  )}

                  <div className="flex items-start gap-2.5 rounded-xl bg-[var(--safety-yellow-bg)] p-3 text-xs leading-relaxed text-[var(--safety-yellow-ink)]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong className="font-semibold">
                        Safety &amp; Quality Check:
                      </strong>{" "}
                      {recipe.safetyCheck}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
