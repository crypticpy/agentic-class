"use client";

import { onTabListKeyDown } from "@/lib/tabKeys";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Wrench,
} from "lucide-react";
import { EditorialFigure } from "./EditorialDiagrams";
import { ResourceRowMedia } from "./video";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import type { ResourceItem, SkillAsset } from "@/lib/types";

const PLAYBOOK_SKILL_FALLBACK_TITLES: Record<string, string> = {
  "project-scaffolder": "Project Folder & Brief Scaffolder",
  "source-connector-auditor": "Source & Connector Auditor",
  "ai-council-validator": "4-Role AI Council Review",
  "plan-before-build": "Plan-Before-Build Gate",
  "skill-packager": "Reusable Checklist Packager",
};

interface PlaybookSectionProps {
  resources: ResourceItem[];
  skills?: SkillAsset[];
  completedStages: number[];
  watchedResourceIds: string[];
  onToggleStage: (stageNumber: number) => void;
  onToggleWatched: (resourceId: string) => void;
  onOpenTranslator: (term?: string) => void;
  onJumpToSkill?: (slug: string) => void;
  onCompletePlaybook?: () => void;
  embeddedInCourse?: boolean;
}

export function PlaybookSection({
  resources,
  skills = [],
  completedStages,
  watchedResourceIds,
  onToggleStage,
  onToggleWatched,
  onOpenTranslator,
  onCompletePlaybook,
  embeddedInCourse = false,
}: PlaybookSectionProps) {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [showDeepDive, setShowDeepDive] = useState(false);

  // Shared links: #stage-3 opens Stage 3
  useEffect(() => {
    function applyHash() {
      const match = window.location.hash.match(/^#stage-(\d+)$/);
      if (!match) return;
      const wanted = Number(match[1]);
      if (!PLAYBOOK_STAGES.some((s) => s.stage === wanted)) return;
      setActiveStage(wanted);
      setShowDeepDive(false);
      document
        .getElementById("playbook")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const stage =
    PLAYBOOK_STAGES.find((s) => s.stage === activeStage) ?? PLAYBOOK_STAGES[0];
  const setupStage = PLAYBOOK_STAGES[0];
  const mainStages = PLAYBOOK_STAGES.slice(1);

  const stageResources = resources
    .filter((r) => r.playbookStages?.includes(stage.stage))
    .slice(0, 2);

  const isStageDone = completedStages.includes(stage.stage);

  return (
    <section
      id="playbook"
      className={
        embeddedInCourse
          ? "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 p-5 sm:p-6"
          : "border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
      }
    >
      <div className={embeddedInCourse ? "" : "mx-auto max-w-6xl px-4 sm:px-6"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {embeddedInCourse
                ? "Part 1 · Screen 1.3 · The 6-Stage Project Method"
                : "The Method · 6-Stage Project Playbook"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              The 6-Stage AI Project Playbook
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Good results with AI rarely come from a clever one-line prompt.
              This playbook turns our everyday conversational rhythm (
              <em>Set the scene, Brainstorm, Plan, Build, Polish</em>) into a
              repeatable project checklist. Start with{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                Stage 0 Setup
              </strong>{" "}
              for your{" "}
              <button
                type="button"
                onClick={() => onOpenTranslator("Context Packet")}
                className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
              >
                Context Packet (Project Folder)
              </button>
              , then move through Stages 1 to 6.
            </p>
            {embeddedInCourse && (
              <p className="mt-2.5 rounded-xl border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/75 px-3.5 py-2 text-xs leading-relaxed text-[var(--ink-primary)]">
                <strong className="font-semibold text-[var(--accent-teal-dark)]">
                  How to use this map today:
                </strong>{" "}
                Skim Stages 1 to 6 as your roadmap for Parts 1 to 3. Next, on{" "}
                <strong>Screen 1.4</strong>, you will practice{" "}
                <strong>Stage 0 (Project Folder &amp; Brief)</strong> hands-on.
              </p>
            )}
          </div>

          <div className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            {completedStages.includes(0) ? "Setup done" : "Setup to do"} ·{" "}
            {completedStages.filter((n) => n > 0).length} of {mainStages.length}{" "}
            stages checked
          </div>
        </div>

        {/* Warm Editorial Visual Journey Map */}
        <EditorialFigure
          src="/images/playbook-journey.webp"
          alt="Seven-stop AI project rhythm from Stage 0 Folder Setup through Stage 1 Frame Options, Stage 2 Audit Sources, Stage 3 Cite Facts, Stage 4 Critic Pass, Stage 5 Approve Plan, and Stage 6 Build and Save."
          className="mt-7 shadow-sm"
        />

        {/* Stage 0 Pre-Flight Pill + Balanced 6-Stage Grid (Fixes 7-card orphan on mobile) */}
        <div
          role="tablist"
          onKeyDown={onTabListKeyDown}
          aria-label="Playbook stages 0 through 6"
          className="mt-6 space-y-2.5"
        >
          <button
            type="button"
            role="tab"
            id="stage-tab-0"
            aria-selected={activeStage === 0}
            tabIndex={activeStage === 0 ? 0 : -1}
            aria-controls="playbook-stage-panel"
            onClick={() => {
              setActiveStage(0);
              setShowDeepDive(false);
            }}
            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-all ${
              activeStage === 0
                ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-strong)]"
            }`}
          >
            <span className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                Pre-Flight · Stage 0
              </span>
              <span className="text-sm font-semibold text-[var(--ink-primary)]">
                {setupStage.title} · {setupStage.plainTag}
              </span>
            </span>
            {completedStages.includes(0) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-xs font-semibold text-[var(--safety-green-ink)]">
                <Check className="h-3 w-3" /> Done
              </span>
            )}
          </button>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {mainStages.map((item) => {
              const isSelected = item.stage === activeStage;
              const done = completedStages.includes(item.stage);
              return (
                <button
                  key={item.stage}
                  type="button"
                  role="tab"
                  id={`stage-tab-${item.stage}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  aria-controls="playbook-stage-panel"
                  onClick={() => {
                    setActiveStage(item.stage);
                    setShowDeepDive(false);
                  }}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`block text-xs font-semibold uppercase tracking-wide ${
                        isSelected
                          ? "text-[var(--accent-terracotta)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      Stage {item.stage}
                    </span>
                    {done && (
                      <Check
                        className="h-3.5 w-3.5 text-[var(--safety-green-ink)]"
                        aria-label="Completed"
                      />
                    )}
                  </div>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                    {item.title.replace(" (The AI Council)", "")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <div
          id="playbook-stage-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${stage.stage}`}
          className="editorial-card mt-4 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                {stage.stage === 0 ? "Pre-Flight · Stage 0" : `Stage ${stage.stage}`}{" "}
                · {stage.plainTag}
              </span>
              <h3 className="mt-2.5 text-2xl font-semibold text-[var(--ink-primary)]">
                {stage.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const willMarkDone = !isStageDone;
                  onToggleStage(stage.stage);
                  if (embeddedInCourse && stage.stage === 6 && willMarkDone) {
                    onCompletePlaybook?.();
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isStageDone
                    ? "bg-[var(--safety-green-ink)] text-white"
                    : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                <span>{isStageDone ? "Stage Checked Off" : "Mark Stage Done"}</span>
              </button>

              {stage.relatedSkillSlug && (
                <Link
                  href={`/skills?skill=${encodeURIComponent(stage.relatedSkillSlug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta-dark)]"
                >
                  <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  <span>
                    Open checklist:{" "}
                    {skills.find((s) => s.slug === stage.relatedSkillSlug)
                      ?.plainTitle ??
                      PLAYBOOK_SKILL_FALLBACK_TITLES[stage.relatedSkillSlug] ??
                      stage.relatedSkillSlug}
                  </span>
                  <ExternalLink
                    className="h-3 w-3 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </div>
          </div>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)]">
            {stage.summary}
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                What you actually do
              </p>
              <ol className="mt-3 space-y-2.5">
                {stage.whatYouDo.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-[var(--ink-primary)]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sage-tint)] text-xs font-semibold text-[var(--accent-teal-dark)]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 md:col-span-5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/65 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Embedded Feedback Loop</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {stage.feedbackLoop}
                </p>
              </div>

              {/* In-Context Video Walkthroughs for This Stage */}
              {stageResources.length > 0 && (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                      Watch this stage in action
                    </span>
                    {!embeddedInCourse && (
                      <a
                        href="/learn"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
                      >
                        Open The Course →
                      </a>
                    )}
                  </div>
                  <ul className="mt-2.5 space-y-2.5">
                    {stageResources.map((res) => {
                      const watched = watchedResourceIds.includes(res.id);
                      return (
                        <li
                          key={res.id}
                          className="flex items-start justify-between gap-2 text-xs"
                        >
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start gap-2 text-[var(--ink-primary)] hover:text-[var(--accent-terracotta)]"
                          >
                            <ResourceRowMedia resource={res} />
                            <span>
                              <strong className="font-semibold group-hover:underline">
                                {res.title}
                              </strong>{" "}
                              <span className="text-[var(--ink-muted)]">
                                ({res.creator}
                                {res.duration ? ` · ${res.duration}` : ""})
                              </span>
                              <ExternalLink className="ml-1 inline h-3 w-3 text-[var(--ink-muted)]" />
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => onToggleWatched(res.id)}
                            aria-label={
                              watched
                                ? `Unmark ${res.title} as watched`
                                : `Mark ${res.title} as watched`
                            }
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
          </div>

          {/* Conditional Deep Dive (Only renders on stages with deepDiveTitle, e.g., Stage 4 Wharton study) */}
          {stage.deepDiveTitle && stage.deepDiveBody && (
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => setShowDeepDive((prev) => !prev)}
                aria-expanded={showDeepDive}
                className="flex w-full items-center justify-between gap-3 rounded-xl bg-[var(--bg-warm-tint)]/70 px-4 py-3 text-left text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--accent-ochre)]" />
                  <span>A closer look: {stage.deepDiveTitle}</span>
                </span>
                {showDeepDive ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                )}
              </button>

              {showDeepDive && (
                <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  <p>{stage.deepDiveBody}</p>
                </div>
              )}
            </div>
          )}

          {/* Dedicated Stage Footer Navigation */}
          <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs">
            <button
              type="button"
              disabled={activeStage === 0}
              onClick={() => {
                setActiveStage((s) => Math.max(0, s - 1));
                setShowDeepDive(false);
              }}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] disabled:opacity-35"
            >
              ← Previous stage
            </button>
            <span className="text-[var(--ink-muted)]">
              {stage.stage === 0
                ? "Pre-Flight · Setup"
                : `Stage ${stage.stage} of ${mainStages.length}`}
            </span>
            <button
              type="button"
              disabled={activeStage === PLAYBOOK_STAGES.length - 1}
              onClick={() => {
                setActiveStage((s) =>
                  Math.min(PLAYBOOK_STAGES.length - 1, s + 1)
                );
                setShowDeepDive(false);
              }}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] disabled:opacity-35"
            >
              Next stage →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
