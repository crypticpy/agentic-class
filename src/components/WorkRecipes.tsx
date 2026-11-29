"use client";

import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  LayoutGrid,
  Megaphone,
  PlayCircle,
  ShieldAlert,
} from "lucide-react";
import type { RecipeItem, ResourceItem, SkillAsset } from "@/lib/types";

interface WorkRecipesProps {
  recipes: RecipeItem[];
  resources: ResourceItem[];
  skills: SkillAsset[];
}

const RECIPE_ICONS: Record<string, typeof LayoutGrid> = {
  "mini-app": LayoutGrid,
  dashboard: BarChart3,
  training: BookOpen,
  "event-flyer": Megaphone,
};

export function WorkRecipes({ recipes, resources, skills }: WorkRecipesProps) {
  const [modes, setModes] = useState<Record<string, "base" | "cowork">>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const resourceMap = new Map(resources.map((r) => [r.id, r]));
  const skillMap = new Map(skills.map((s) => [s.slug, s]));

  async function copySkill(recipeId: string, skill?: SkillAsset) {
    if (!skill) return;
    try {
      await navigator.clipboard.writeText(skill.copyPromptText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = skill.copyPromptText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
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
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
            Section 5 · Build Something Today
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            Four Everyday Work Recipes
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            Pick a real project you can finish this week. Each recipe shows how
            to start in plain base chat, how to upgrade when you have Cowork or
            an Agent, 1–2 vetted walkthrough videos, and the exact safety check to
            run before sharing.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {recipes.map((recipe) => {
            const mode = modes[recipe.id] ?? "base";
            const Icon = RECIPE_ICONS[recipe.id] ?? LayoutGrid;
            const matchingSkill = skillMap.get(recipe.matchingSkillSlug);
            const featuredVideos = recipe.featuredResourceIds
              .map((id) => resourceMap.get(id))
              .filter((r): r is ResourceItem => Boolean(r));
            const steps =
              mode === "base" ? recipe.startInBaseChat : recipe.upgradeToCowork;
            const isCopied = copiedId === recipe.id;

            return (
              <article
                key={recipe.id}
                className="editorial-card flex flex-col justify-between p-6"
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

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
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
                    aria-label={`${recipe.title} workflow tier`}
                    className="mt-5 grid grid-cols-2 rounded-xl bg-[var(--bg-warm-tint)] p-1 text-xs font-semibold"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === "base"}
                      onClick={() =>
                        setModes((prev) => ({ ...prev, [recipe.id]: "base" }))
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
                      onClick={() =>
                        setModes((prev) => ({ ...prev, [recipe.id]: "cowork" }))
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

                  <ol className="mt-4 space-y-2.5">
                    {steps.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-warm-tint)] text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>

                  {/* 1–2 Featured Videos */}
                  {featuredVideos.length > 0 && (
                    <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                        Featured walkthrough{featuredVideos.length > 1 ? "s" : ""}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {featuredVideos.map((vid) => (
                          <li key={vid.id}>
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-start justify-between gap-2 text-xs text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)]"
                            >
                              <span className="flex items-start gap-2">
                                <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
                                <span>
                                  <strong className="font-semibold group-hover:underline">
                                    {vid.title}
                                  </strong>{" "}
                                  <span className="text-[var(--ink-muted)]">
                                    ({vid.creator}
                                    {vid.duration ? ` · ${vid.duration}` : ""})
                                  </span>
                                </span>
                              </span>
                              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Matching Skill + Safety Check */}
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
                        download={`${matchingSkill.slug}-SKILL.md`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                        <span>SKILL.md</span>
                      </a>
                    </div>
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
