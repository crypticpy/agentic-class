"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderDown,
  Globe,
  Hammer,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { EXTERNAL_SKILL_REPOS } from "@data/connectors-and-ecosystems";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { COURSE_LESSON_TOTAL } from "@data/course-outline";
import { SiteFrame } from "./SiteFrame";
import { SkillsInventory } from "./SkillsInventory";
import { PracticeFileLinks } from "./learning-extras";

interface SkillsPageClientProps {
  data: PortalData;
}

export function SkillsPageClient({ data }: SkillsPageClientProps) {
  const { state, hydrated } = useLearningProgress();
  const searchParams = useSearchParams();
  const skillParam = searchParams.get("skill");
  const [focusedSkillSlug, setFocusedSkillSlug] = useState<string | null>(null);
  const [showPracticePack, setShowPracticePack] = useState(false);
  const [showAnswerKeys, setShowAnswerKeys] = useState(false);
  const [showExternalRepos, setShowExternalRepos] = useState(false);

  const samplePracticeFiles = data.practiceFiles.filter(
    (f) => !f.id.endsWith("-answer-key")
  );
  const answerKeyFiles = data.practiceFiles.filter((f) =>
    f.id.endsWith("-answer-key")
  );

  const totalLessons = COURSE_LESSON_TOTAL;

  useEffect(() => {
    setFocusedSkillSlug(skillParam);
    if (skillParam) {
      setTimeout(() => {
        document
          .getElementById(`skill-${skillParam}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }, [skillParam]);

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Practical Toolkit", href: "/projects" },
        { label: "Reusable Checklists" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <div>
          {/* Sibling Switcher: Work Recipes <-> Reusable Checklists */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] print:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
              <nav
                aria-label="Practical Toolkit sections"
                className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold"
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  <Hammer className="h-3.5 w-3.5" />
                  <span>Work Recipes ({data.recipes.length})</span>
                </Link>
                <Link
                  href="/skills"
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-white"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Reusable Checklists ({data.skills.length})</span>
                </Link>
              </nav>
              <span className="text-xs text-[var(--ink-muted)]">
                Copy-paste checklists paired with Work Recipes
              </span>
            </div>
          </div>

          {/* Beginner-Friendly Onboarding Callout */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/55">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
              <div className="flex items-start gap-2.5 text-[var(--ink-primary)]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safety-green-ink)]" />
                <p className="leading-relaxed">
                  <strong className="font-semibold">New here?</strong> Just click{" "}
                  <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                    Copy as Prompt
                  </strong>
                  , paste into any AI chat, and press Send. All downloads are
                  Green data (safe, made-up instructions with zero private
                  info).
                </p>
              </div>
              <button
                type="button"
                onClick={() => openTranslator("Skill")}
                className="shrink-0 rounded-full border border-[var(--accent-teal)]/40 bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:bg-[var(--bg-sage-tint)]"
              >
                What is a Skill?
              </button>
            </div>
          </div>

          {/* Collapsible Practice Pack Strip right above skills */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => setShowPracticePack((prev) => !prev)}
                aria-expanded={showPracticePack}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <span className="inline-flex items-center gap-2">
                  <FolderDown className="h-4 w-4 text-[var(--accent-teal)]" />
                  <span>
                    Need safe sample files to test these prompts? (
                    {samplePracticeFiles.length} free Green-data downloads)
                  </span>
                </span>
                {showPracticePack ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                )}
              </button>

              {showPracticePack && (
                <div className="mt-3 space-y-3">
                  <PracticeFileLinks files={samplePracticeFiles} />
                  {answerKeyFiles.length > 0 && (
                    <div className="border-t border-[var(--border-subtle)] pt-2.5">
                      <button
                        type="button"
                        onClick={() => setShowAnswerKeys((prev) => !prev)}
                        aria-expanded={showAnswerKeys}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
                      >
                        <span>
                          {showAnswerKeys
                            ? "Hide Answer Keys"
                            : `Show Answer Keys (${answerKeyFiles.length}, try the exercise first!)`}
                        </span>
                        {showAnswerKeys ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                      {showAnswerKeys && (
                        <PracticeFileLinks
                          className="mt-2"
                          files={answerKeyFiles}
                          label="Verified Answer Keys (check your own audit first):"
                        />
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <SkillsInventory
            skills={data.skills}
            recipes={data.recipes}
            categories={data.workshopCategories}
            selectedTierId={state.selectedTierId}
            platform={state.platform}
            focusedSkillSlug={focusedSkillSlug}
            onOpenTranslator={openTranslator}
          />

          {/* Curated Third-Party Open-Source SKILL.md Directory (Progressive Disclosure) */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <button
                type="button"
                onClick={() => setShowExternalRepos((prev) => !prev)}
                aria-expanded={showExternalRepos}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-4 text-left shadow-xs transition-colors hover:border-[var(--accent-teal)]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                    <Globe className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      Browse More Ready-Made SKILL.md Checklists
                    </span>
                    <span className="block text-xs text-[var(--ink-muted)]">
                      Want more ready-made skills? Browse official libraries
                      from Anthropic, AgentSkills.io, GitHub Copilot, and OpenAI
                    </span>
                  </span>
                </span>
                {showExternalRepos ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
                )}
              </button>

              {showExternalRepos && (
                <div className="mt-4 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                  <div className="flex items-start gap-2.5 rounded-xl bg-[var(--safety-green-bg)] p-3.5 text-xs text-[var(--safety-green-ink)]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong className="font-semibold">
                        3-step rule for third-party skills:
                      </strong>{" "}
                      1) Open and read every line first (it&apos;s plain text).
                      2) Skip any file telling AI to send data to an unfamiliar
                      URL or run unknown terminal commands. 3) Test with Green
                      sample data before using it on work files.
                    </span>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {EXTERNAL_SKILL_REPOS.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-teal)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
                              {repo.badge}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                          </div>
                          <p className="mt-2 font-mono text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-teal-dark)] group-hover:underline">
                            {repo.name}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)]">
                            {repo.maintainer}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {repo.summary}
                          </p>
                        </div>
                        <p className="mt-3 border-t border-[var(--border-subtle)] pt-2 text-[11px] text-[var(--ink-muted)]">
                          <strong className="text-[var(--ink-secondary)]">
                            Best for:
                          </strong>{" "}
                          {repo.bestFor}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Work Recipes</span>
              </Link>
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
              >
                <span>Continue The Course</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
