"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Sparkles,
  Wrench,
} from "lucide-react";
import { PLAYBOOK_STAGES } from "@data/portal-content";

interface PlaybookSectionProps {
  onOpenTranslator: (term?: string) => void;
}

export function PlaybookSection({ onOpenTranslator }: PlaybookSectionProps) {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [showWhartonDeepDive, setShowWhartonDeepDive] = useState(false);

  const stage =
    PLAYBOOK_STAGES.find((s) => s.stage === activeStage) ?? PLAYBOOK_STAGES[0];

  return (
    <section
      id="playbook"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Section 2 · The Method
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            The 6-Stage AI Project Playbook
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            Great AI work isn&apos;t magic wording—it&apos;s a calm, repeatable
            sequence with built-in checkpoints. Start at Stage 0 to set up your{" "}
            <button
              type="button"
              onClick={() => onOpenTranslator("Context Packet")}
              className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
            >
              Context Packet (Project Folder)
            </button>{" "}
            and verify before you build.
          </p>
        </div>

        {/* Warm Editorial Visual Journey Map */}
        <figure className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 shadow-sm">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
            <Image
              src="/images/playbook-journey.jpg"
              alt="Warm editorial pathway connecting six illustrated project stages from folder setup and brainstorming to grounded research, AI Council critique, blueprint sign-off, and finished deliverables."
              fill
              className="object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-[var(--ink-muted)]">
            <span>
              Select any stage below to see exact steps, feedback loops, and
              ready-to-use skills.
            </span>
            <span className="font-medium text-[var(--accent-teal-dark)]">
              Human stays in the review chair at every gate
            </span>
          </figcaption>
        </figure>

        {/* Stage Selector Strip */}
        <div
          role="tablist"
          aria-label="Playbook stages 0 through 6"
          className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
        >
          {PLAYBOOK_STAGES.map((item) => {
            const isSelected = item.stage === activeStage;
            return (
              <button
                key={item.stage}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStage(item.stage)}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                  isSelected
                    ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                }`}
              >
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-wide ${
                    isSelected
                      ? "text-[var(--accent-terracotta)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  Stage {item.stage}
                </span>
                <span className="mt-0.5 block text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                  {item.title.replace(" (The AI Council)", "")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <div className="editorial-card mt-4 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                Stage {stage.stage} · {stage.plainTag}
              </span>
              <h3 className="mt-2.5 text-2xl font-semibold text-[var(--ink-primary)]">
                {stage.title}
              </h3>
            </div>

            {stage.relatedSkillSlug && (
              <a
                href={`#skill-${stage.relatedSkillSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta-dark)]"
              >
                <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                <span>Use skill: {stage.relatedSkillSlug}</span>
              </a>
            )}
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

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/65 p-5 md:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Embedded Feedback Loop</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                {stage.feedbackLoop}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                <button
                  type="button"
                  disabled={activeStage === 0}
                  onClick={() => setActiveStage((s) => Math.max(0, s - 1))}
                  className="font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] disabled:opacity-35"
                >
                  ← Previous stage
                </button>
                <button
                  type="button"
                  disabled={activeStage === PLAYBOOK_STAGES.length - 1}
                  onClick={() =>
                    setActiveStage((s) =>
                      Math.min(PLAYBOOK_STAGES.length - 1, s + 1)
                    )
                  }
                  className="font-semibold text-[var(--accent-terracotta-dark)] hover:underline disabled:opacity-35"
                >
                  Next stage →
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Wharton Research Deep Dive on Stage 4 (also accessible directly) */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => setShowWhartonDeepDive((prev) => !prev)}
              aria-expanded={showWhartonDeepDive}
              className="flex w-full items-center justify-between gap-3 rounded-xl bg-[var(--bg-warm-tint)]/70 px-4 py-3 text-left text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-ochre)]" />
                <span>
                  Deep dive: Why expert personas need explicit critique rubrics
                  (Wharton study)
                </span>
              </span>
              {showWhartonDeepDive ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              )}
            </button>

            {showWhartonDeepDive && (
              <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <p>
                  Wharton Generative AI Labs (&ldquo;Playing Pretend&rdquo;) found
                  that telling AI to &ldquo;act as a world-class expert&rdquo; does
                  not reliably improve factual accuracy by itself. Where expert
                  lenses <em>do</em> shine is framing, tone, and structured
                  critique—especially when paired with concrete rubrics (like
                  MECE logic checks, one-idea-per-slide checks, and our{" "}
                  <strong className="text-[var(--ink-primary)]">AI Council</strong>{" "}
                  rule requiring at least two concrete objections per reviewer).
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
