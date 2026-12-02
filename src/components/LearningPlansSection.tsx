"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Map,
  Sparkles,
  Target,
} from "lucide-react";
import type {
  LearningHubCostTier,
  LearningHubPlan,
} from "@data/learning-hub";
import { copyText } from "@/lib/clipboard";

interface LearningPlansSectionProps {
  plans: LearningHubPlan[];
  freeOnly: boolean;
}

function tierChip(tier: LearningHubCostTier) {
  if (tier === "free") {
    return (
      <span className="rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]">
        Free
      </span>
    );
  }
  if (tier === "freemium") {
    return (
      <span className="rounded-full bg-[var(--bg-sage-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-teal-dark)]">
        Free Preview / Audit
      </span>
    );
  }
  return (
    <span className="rounded-full bg-[var(--bg-warm-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-terracotta-dark)]">
      Paid
    </span>
  );
}

function buildPlanClipboardText(plan: LearningHubPlan): string {
  const lines = [
    `AI Learning Plan: ${plan.roleTitle} (${plan.emergingTag})`,
    `Who it is for: ${plan.whoItsFor}`,
    `Estimated pace: ${plan.estimatedTime}`,
    `Outcome: ${plan.outcomeSummary}`,
    "",
  ];
  for (const stage of plan.stages) {
    lines.push(`Stage ${stage.stageNumber}: ${stage.stageLabel}`);
    lines.push(`Goal: ${stage.goal}`);
    for (const c of stage.courses) {
      const link = c.internal
        ? `https://agentic-class-coral.vercel.app${c.href}`
        : c.href;
      lines.push(
        `  - [ ] ${c.title} (${c.provider}, ${c.effort}, ${c.costTier}) -> ${link}`
      );
      lines.push(`        Why: ${c.whyHere}`);
    }
    lines.push("");
  }
  lines.push(`Zero-Budget Path: ${plan.zeroBudgetOption}`);
  lines.push(`Employer-Funded Upgrade: ${plan.employerFundedUpgrade}`);
  lines.push(`Portfolio Proof to Show Leadership: ${plan.portfolioProof}`);
  return lines.join("\n");
}

export function LearningPlansSection({
  plans,
  freeOnly,
}: LearningPlansSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(plans[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!plans.length) return null;

  const activePlan = plans.find((p) => p.id === selectedId) ?? plans[0];

  async function handleCopyPlan(plan: LearningHubPlan) {
    if (await copyText(buildPlanClipboardText(plan))) {
      setCopiedId(plan.id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === plan.id ? null : curr));
      }, 2200);
    }
  }

  return (
    <section
      id="chained-learning-plans"
      className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            <Map className="h-3.5 w-3.5" />
            <span>Build Your Own Learning Path</span>
          </p>
          <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
            How to spot a good course and chain courses into a progression
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
            Before picking a ready-made plan, use these two quick checks to
            separate real university and lab courses from resold bootcamps, and
            to decide what order to take courses in.
          </p>
        </div>
      </div>

      {/* Course Vetting + Progression Builder Guide */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4">
          <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
            1. How to spot a quality course
          </h3>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Look for direct faculty or first-party labs:
              </strong>{" "}
              Favor classes taught by named university professors (on campus
              sites, open courseware, or Coursera/edX university catalogs) or by
              the teams building the tools (Anthropic, OpenAI, Google, Hugging
              Face, AWS, Microsoft).
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Run the &ldquo;footer test&rdquo; on university certificates:
              </strong>{" "}
              Many expensive &ldquo;University AI Certificates&rdquo; are
              actually run by third-party resellers or outsourced bootcamp
              operators who license the school&rsquo;s logo. Scroll to the page
              footer and verify who teaches, grades, and bills before you pay.
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Prefer hands-on projects over passive reading:
              </strong>{" "}
              Strong courses include graded exercises, real files, or projects
              you can show a supervisor. Pure reading guides are fine when you
              specifically want a reference standard, but reading alone rarely
              builds workplace judgment.
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Check the date and peer feedback:
              </strong>{" "}
              Look for 2025 or 2026 updates and independent practitioner
              reviews, not just marketing testimonials.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/55 p-4">
          <h3 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
            2. How to string courses into a progression
          </h3>
          <ol className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Start with safety and the underlying work:
              </strong>{" "}
              Learn your organization&rsquo;s data rules and how the process
              actually runs before automating it. Skipping this step only speeds
              up bad habits.
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Pick one core skill tied to your role:
              </strong>{" "}
              Choose a single structured course that closes a real gap in your
              week, such as process mapping, basic statistics, product
              requirements, team leadership, or introductory Python.
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Pause to build proof before taking another class:
              </strong>{" "}
              Avoid stacking four courses back-to-back. Stop after one or two
              courses and complete a small, safe (Green-data) project or work
              recipe you can test and share.
            </li>
            <li>
              <strong className="font-semibold text-[var(--ink-primary)]">
                Save paid credentials for last:
              </strong>{" "}
              Wait to spend training budget on a university executive program or
              formal exam until you already use the skill and know which
              credential your workplace values.
            </li>
          </ol>
        </div>
      </div>

      {/* Transition Into Suggested Starter Patterns */}
      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
        <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
          Six suggested starter patterns (built with this approach)
        </h3>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Use one of these sample 4-stage sequences as a starting point, or swap
          courses in and out from the 5-track catalog below to match your role
          and budget.
        </p>
      </div>

      {/* Emerging Role Selector Pills */}
      <div
        role="tablist"
        aria-label="Emerging AI role learning plans"
        className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
      >
        {plans.map((plan) => {
          const isSelected = plan.id === activePlan.id;
          return (
            <button
              key={plan.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(plan.id)}
              className={`rounded-xl border px-3.5 py-3 text-left transition-colors ${
                isSelected
                  ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)]/80 shadow-xs"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-teal)]"
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                {plan.emergingTag}
              </p>
              <p className="mt-0.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                {plan.roleTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Plan Header & Copy Button */}
      <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                {activePlan.emergingTag}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>{activePlan.estimatedTime}</span>
              </span>
            </div>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {activePlan.roleTitle}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Who it is for:
              </strong>{" "}
              {activePlan.whoItsFor}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                When you finish:
              </strong>{" "}
              {activePlan.outcomeSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleCopyPlan(activePlan)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-teal-dark)] print:hidden"
          >
            {copiedId === activePlan.id ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span aria-live="polite">
              {copiedId === activePlan.id
                ? "Plan copied as checklist"
                : "Copy plan as checklist"}
            </span>
          </button>
        </div>

        {/* 4 Connected Stages */}
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {activePlan.stages.map((stage) => {
            const visibleCourses = freeOnly
              ? stage.courses.filter((c) => c.costTier !== "paid")
              : stage.courses;

            return (
              <li
                key={stage.stageNumber}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                      {stage.stageNumber}
                    </span>
                    <h4 className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                      {stage.stageLabel}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {stage.goal}
                  </p>

                  {visibleCourses.length === 0 ? (
                    <p className="mt-3 rounded-lg bg-[var(--bg-warm-tint)]/55 px-3 py-2 text-xs text-[var(--ink-muted)]">
                      Optional paid credential stage (hidden while Free-Only
                      filter is on; see the Zero-Budget option below).
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2.5">
                      {visibleCourses.map((course) => (
                        <li
                          key={course.title}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                              {course.provider} · {course.effort}
                            </span>
                            {tierChip(course.costTier)}
                          </div>
                          {course.internal ? (
                            <Link
                              href={course.href}
                              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                            >
                              <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                              <span>{course.title}</span>
                              <ArrowRight className="h-3 w-3 shrink-0" />
                            </Link>
                          ) : (
                            <a
                              href={course.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                            >
                              <span>{course.title}</span>
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            </a>
                          )}
                          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {course.whyHere}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Zero-Budget, Employer Upgrade & Portfolio Proof Strip */}
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/55 p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--safety-green-ink)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>$0 / Zero-Budget Path</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {activePlan.zeroBudgetOption}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              <Award className="h-3.5 w-3.5" />
              <span>If Employer-Funded</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {activePlan.employerFundedUpgrade}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
            <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
              <Target className="h-3.5 w-3.5" />
              <span>Portfolio Proof</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {activePlan.portfolioProof}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
