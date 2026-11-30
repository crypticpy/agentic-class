"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderDown,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { EXTERNAL_SKILL_REPOS } from "@data/connectors-and-ecosystems";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { SkillsInventory } from "./SkillsInventory";
import { PracticeFileLinks } from "./learning-extras";

interface SkillsPageClientProps {
  data: PortalData;
}

export function SkillsPageClient({ data }: SkillsPageClientProps) {
  const { state, hydrated } = useLearningProgress();
  const [focusedSkillSlug, setFocusedSkillSlug] = useState<string | null>(null);
  const [showPracticePack, setShowPracticePack] = useState(false);
  const [showExternalRepos, setShowExternalRepos] = useState(false);

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const skill = params.get("skill");
    if (skill) {
      setFocusedSkillSlug(skill);
      setTimeout(() => {
        document
          .getElementById(`skill-${skill}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }, []);

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Starter Skills" },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {() => (
        <div>
          {/* Collapsible Practice Pack Strip right above skills */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-5xl px-4 py-3.5 sm:px-6">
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
                    {data.practiceFiles.length} free Green-data downloads)
                  </span>
                </span>
                {showPracticePack ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                )}
              </button>

              {showPracticePack && (
                <div className="mt-3">
                  <PracticeFileLinks files={data.practiceFiles} />
                </div>
              )}
            </div>
          </div>

          <SkillsInventory
            skills={data.skills}
            selectedTierId={state.selectedTierId}
            focusedSkillSlug={focusedSkillSlug}
          />

          {/* Curated Third-Party Open-Source SKILL.md Directory (Progressive Disclosure) */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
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
                      Explore Vetted Open-Source SKILL.md Repositories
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
                      dummy data before using it on work files.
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
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/projects?step=recipes"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Work Recipes</span>
              </Link>
              <Link
                href="/build-an-app"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
              >
                <span>Next: Build Your First Real App</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
