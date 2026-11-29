"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
} from "lucide-react";
import type { SkillAsset } from "@/lib/types";

interface SkillsInventoryProps {
  skills: SkillAsset[];
}

type FilterKey = "all" | "process" | "deliverable";

export function SkillsInventory({ skills }: SkillsInventoryProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  const visibleSkills =
    filter === "all" ? skills : skills.filter((s) => s.category === filter);

  const processCount = skills.filter((s) => s.category === "process").length;
  const deliverableCount = skills.filter(
    (s) => s.category === "deliverable"
  ).length;

  async function handleCopy(skill: SkillAsset) {
    try {
      await navigator.clipboard.writeText(skill.copyPromptText);
      setCopiedSlug(skill.slug);
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === skill.slug ? null : prev));
      }, 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = skill.copyPromptText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedSlug(skill.slug);
      setTimeout(() => setCopiedSlug(null), 2200);
    }
  }

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Section 4 · Starter Skills
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              10 Copy-Paste Prompts &amp; Downloadable{" "}
              <span className="font-mono text-2xl sm:text-3xl">SKILL.md</span>{" "}
              Bundles
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Using base chat? Click <strong>Copy as Prompt</strong> and paste.
              Using Claude Cowork, Microsoft Copilot, Codex, or Antigravity?
              Click <strong>Download SKILL.md</strong>—every file follows the
              open{" "}
              <a
                href="https://agentskills.io/specification"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
              >
                agentskills.io
              </a>{" "}
              standard.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter starter skills"
            className="flex flex-wrap gap-2"
          >
            {[
              { key: "all" as const, label: `All (${skills.length})` },
              {
                key: "process" as const,
                label: `Process & Critique (${processCount})`,
              },
              {
                key: "deliverable" as const,
                label: `Deliverables (${deliverableCount})`,
              },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--ink-primary)] text-white"
                      : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Skill Cards Grid */}
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {visibleSkills.map((skill) => {
            const isCopied = copiedSlug === skill.slug;
            const isPreviewOpen = previewSlug === skill.slug;

            return (
              <article
                key={skill.slug}
                id={`skill-${skill.slug}`}
                className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                        skill.category === "process"
                          ? "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                          : "bg-[var(--bg-amber-tint)] text-[var(--accent-terracotta-dark)]"
                      }`}
                    >
                      {skill.category === "process"
                        ? "Process & Critique"
                        : "Deliverable"}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {skill.slug}/SKILL.md
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                    {skill.plainTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(skill)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        isCopied
                          ? "bg-[var(--safety-green-ink)] text-white"
                          : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied Prompt!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy as Prompt</span>
                        </>
                      )}
                    </button>

                    <a
                      href={skill.downloadUrl}
                      download={`${skill.slug}-SKILL.md`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                      <span>Download SKILL.md</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPreviewSlug(isPreviewOpen ? null : skill.slug)
                    }
                    aria-expanded={isPreviewOpen}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--bg-warm-tint)]/70 hover:text-[var(--ink-primary)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      <span>
                        {isPreviewOpen
                          ? "Hide SKILL.md preview"
                          : `Preview SKILL.md (${skill.lineCount} lines)`}
                      </span>
                    </span>
                    {isPreviewOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {isPreviewOpen && (
                    <pre className="max-h-72 overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
                      {skill.rawMarkdown}
                    </pre>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
