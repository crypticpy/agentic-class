"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Map,
  Sparkles,
  Target,
} from "lucide-react";
import {
  costLabelFor,
  formatHoursRange,
  formatWeeksAtPace,
  isZeroBudget,
  sumCourseHours,
  type LearningHubCostTier,
  type LearningHubPlan,
  type LearningHubPlanCourse,
  type LearningHubPlaylist,
  type LearningHubRoleDef,
  type LearningHubRoleId,
} from "@data/learning-hub";
import { copyText } from "@/lib/clipboard";
import { BASE_PATH } from "@/lib/assetUrl";
import { onTabListKeyDown } from "@/lib/tabKeys";

type PathMode = "quick" | "career";

interface LearningPlansSectionProps {
  selectedRole: "all" | LearningHubRoleId;
  onSelectRole: (role: "all" | LearningHubRoleId) => void;
  roles: LearningHubRoleDef[];
  playlists: LearningHubPlaylist[];
  plans: LearningHubPlan[];
  freeOnly: boolean;
}

const TIER_CHIP_CLASS: Record<LearningHubCostTier, string> = {
  free: "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]",
  freemium: "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]",
  "preview-paywall": "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]",
  paid: "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]",
};

function tierChip(item: { costTier: LearningHubCostTier; costLabel?: string }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${TIER_CHIP_CLASS[item.costTier]}`}
    >
      {costLabelFor(item)}
    </span>
  );
}

function startHereChip() {
  return (
    <span className="rounded-full border border-[var(--accent-teal)]/40 bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-teal-dark)]">
      Start here
    </span>
  );
}

function planCourses(plan: LearningHubPlan): LearningHubPlanCourse[] {
  return plan.stages.flatMap((stage) => stage.courses);
}

function buildPlanClipboardText(plan: LearningHubPlan): string {
  const allHours = sumCourseHours(planCourses(plan));
  const coreHours = sumCourseHours(planCourses(plan).filter((c) => c.core));
  const lines = [
    `AI Learning Plan: ${plan.roleTitle} (${plan.emergingTag})`,
    `Who it is for: ${plan.whoItsFor}`,
    `Whole plan: ${formatHoursRange(allHours)} (${formatWeeksAtPace(allHours, plan.hoursPerWeek)})`,
    `Start here (free core): ${formatHoursRange(coreHours)} (${formatWeeksAtPace(coreHours, plan.hoursPerWeek)})`,
    `Outcome: ${plan.outcomeSummary}`,
    "",
  ];
  for (const stage of plan.stages) {
    lines.push(`Stage ${stage.stageNumber}: ${stage.stageLabel}`);
    lines.push(`Goal: ${stage.goal}`);
    for (const c of stage.courses) {
      const link = c.internal
        ? typeof window !== "undefined"
          ? `${window.location.origin}${BASE_PATH}${c.href}`
          : c.href
        : c.href;
      lines.push(
        `  - [ ] ${c.core ? "START HERE: " : ""}${c.title} (${c.provider}, ${c.effort}, ${costLabelFor(c)}) -> ${link}`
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
  selectedRole,
  onSelectRole,
  roles,
  playlists,
  plans,
  freeOnly,
}: LearningPlansSectionProps) {
  const [mode, setMode] = useState<PathMode>("quick");
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    plans[0]?.id ?? ""
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeRoleDef = useMemo(
    () =>
      selectedRole === "all"
        ? null
        : roles.find((r) => r.id === selectedRole) ?? null,
    [roles, selectedRole]
  );

  const activePlaylist = useMemo(
    () =>
      selectedRole === "all"
        ? null
        : playlists.find((p) => p.roleId === selectedRole) ?? null,
    [playlists, selectedRole]
  );

  const matchingPlans = useMemo(
    () =>
      selectedRole === "all"
        ? plans
        : plans.filter((p) => p.parentRole === selectedRole),
    [plans, selectedRole]
  );

  useEffect(() => {
    if (selectedRole !== "all") {
      const rolePlans = plans.filter((p) => p.parentRole === selectedRole);
      if (
        rolePlans.length > 0 &&
        !rolePlans.some((p) => p.id === selectedPlanId)
      ) {
        setSelectedPlanId(rolePlans[0].id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRole, plans]);

  if (!plans.length && !playlists.length) return null;

  const displayedPlans =
    selectedRole === "all" || matchingPlans.length === 0
      ? plans
      : matchingPlans;

  const activePlan =
    displayedPlans.find((p) => p.id === selectedPlanId) ??
    displayedPlans[0] ??
    plans[0];

  const visiblePlaylistSteps = activePlaylist
    ? activePlaylist.steps.filter((s) => !freeOnly || isZeroBudget(s.costTier))
    : [];

  const activePlanCourses = activePlan
    ? planCourses(activePlan).filter((c) => !freeOnly || isZeroBudget(c.costTier))
    : [];
  const activePlanHours = sumCourseHours(activePlanCourses);
  const activeCoreHours = sumCourseHours(
    activePlanCourses.filter((c) => c.core)
  );
  const hiddenPaidSteps = activePlaylist
    ? activePlaylist.steps.length - visiblePlaylistSteps.length
    : 0;

  async function handleCopyPlan(plan: LearningHubPlan) {
    if (await copyText(buildPlanClipboardText(plan))) {
      setCopiedId(plan.id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === plan.id ? null : curr));
      }, 2200);
    }
  }

  function handleOpenCareerPlansForRole() {
    if (matchingPlans.length > 0) {
      setSelectedPlanId(matchingPlans[0].id);
    }
    setMode("career");
  }

  return (
    <section
      id="chained-learning-plans"
      className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6"
    >
      {/* Unified Header + 2-Pill Mode Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
            <Map className="h-3.5 w-3.5" />
            <span>Guided Role Path Finder</span>
          </p>
          <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
            Pick your role, then choose Quick Start or a Full 4-Stage Plan
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Start with a focused 6-step playlist for your role, or switch to a
            full 4-stage career plan with zero-budget options and portfolio
            proof.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Learning path depth"
          onKeyDown={onTabListKeyDown}
          className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 print:hidden"
        >
          <button
            id="path-mode-quick"
            type="button"
            role="tab"
            aria-selected={mode === "quick"}
            aria-controls="path-panel-quick"
            tabIndex={mode === "quick" ? 0 : -1}
            onClick={() => setMode("quick")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "quick"
                ? "bg-[var(--accent-teal)] text-white shadow-xs"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            Quick Start (6 Steps)
          </button>
          <button
            id="path-mode-career"
            type="button"
            role="tab"
            aria-selected={mode === "career"}
            aria-controls="path-panel-career"
            tabIndex={mode === "career" ? 0 : -1}
            onClick={() => setMode("career")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "career"
                ? "bg-[var(--accent-teal)] text-white shadow-xs"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            Full 4-Stage Career Plan
          </button>
        </div>
      </div>

      {/* Collapsible Course Vetting & Progression Guide (closed by default) */}
      <details className="group mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[var(--accent-teal-dark)] sm:text-sm [&::-webkit-details-marker]:hidden">
          <span>
            How to spot a quality course &amp; string courses into a progression
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-open:rotate-180" />
        </summary>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          Before picking a ready-made plan, use these two quick checks to
          separate real university and lab courses from resold bootcamps, and to
          decide what order to take courses in.
        </p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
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
                sites, open courseware, or Coursera/edX university catalogs) or
                by the teams building the tools (Anthropic, OpenAI, Google,
                Hugging Face, AWS, Microsoft).
              </li>
              <li>
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Run the &ldquo;footer test&rdquo; on university certificates:
                </strong>{" "}
                Many expensive &ldquo;University AI Certificates&rdquo; are
                actually run by third-party resellers or outsourced bootcamp
                operators who license the school&rsquo;s logo. Scroll to the
                page footer and verify who teaches, grades, and bills before you
                pay.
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
                actually runs before automating it. Skipping this step only
                speeds up bad habits.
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
                Wait to spend training budget on a university executive program
                or formal exam until you already use the skill and know which
                credential your workplace values.
              </li>
            </ol>
          </div>
        </div>
      </details>

      {/* MODE 1: QUICK START (6 STEPS) */}
      {mode === "quick" && (
        <div
          id="path-panel-quick"
          role="tabpanel"
          aria-labelledby="path-mode-quick"
          className="mt-5"
        >
          {!activePlaylist ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                  Pick your role to see a 6-step starter playlist
                </h3>
                <a
                  href="#learning-role-filter"
                  className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80 print:hidden"
                >
                  Go to the role picker
                </a>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Use the &ldquo;Your role&rdquo; buttons above. Each playlist
                blends our hands-on guides with vetted outside courses.
              </p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map((r) => (
                  <li
                    key={r.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <p className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                      {r.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {r.shortDesc}
                    </p>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    6-Step Sequenced Onboarding
                  </p>
                  <h3 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                    {activePlaylist.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {activePlaylist.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectRole("all")}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] print:hidden"
                >
                  Show all {roles.length} roles
                </button>
              </div>

              <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {visiblePlaylistSteps.map((step) => (
                  <li
                    key={step.step}
                    className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--accent-teal)]">
                          STEP 0{step.step}
                        </span>
                        {tierChip(step)}
                      </div>
                      <p className="mt-1.5 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                        {step.title}
                      </p>
                      <p className="text-xs font-medium text-[var(--ink-muted)]">
                        {step.provider}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {step.why}
                      </p>
                      {step.costTier === "preview-paywall" && (
                        <p className="mt-2 rounded-lg bg-[var(--safety-yellow-bg)]/75 px-2.5 py-1.5 text-[11px] leading-snug text-[var(--safety-yellow-ink)]">
                          Module 1 preview is free on Coursera; full course
                          requires Coursera Plus (~$59/mo) or Financial Aid.
                        </p>
                      )}
                    </div>
                    <div className="mt-3">
                      {step.internal ? (
                        <Link
                          href={step.href}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                        >
                          <span>Open in this portal</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={step.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                        >
                          <span>Start resource</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              {hiddenPaidSteps > 0 && (
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  {hiddenPaidSteps} optional paid or Module-1-preview{" "}
                  {hiddenPaidSteps === 1 ? "step" : "steps"} hidden while
                  Free-Only filter is on.
                </p>
              )}

              {matchingPlans.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/55 px-4 py-3">
                  <div className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      Ready to go deeper?
                    </strong>{" "}
                    Mapped to {matchingPlans.map((p) => p.roleTitle).join(" & ")}
                    .
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenCareerPlansForRole}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-teal-dark)] print:hidden"
                  >
                    <span>
                      {matchingPlans.length === 1
                        ? "See full 4-stage career plan for this role"
                        : "See full 4-stage career plans for this role"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FULL 4-STAGE CAREER PLAN */}
      {mode === "career" && activePlan && (
        <div
          id="path-panel-career"
          role="tabpanel"
          aria-labelledby="path-mode-career"
          className="mt-5"
        >
          {/* Role Filter Context Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {selectedRole !== "all" && activeRoleDef ? (
              <>
                <p className="text-xs font-medium text-[var(--ink-secondary)]">
                  Showing {matchingPlans.length}{" "}
                  {matchingPlans.length === 1 ? "career plan" : "career plans"}{" "}
                  for{" "}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {activeRoleDef.label}
                  </strong>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => onSelectRole("all")}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)] print:hidden"
                >
                  {`Show all ${plans.length} career plans`}
                </button>
              </>
            ) : (
              <p className="text-xs text-[var(--ink-secondary)]">
                Choose one of the {plans.length} 4-stage career plans below, or
                pick a role in the role picker above to focus on your track.
              </p>
            )}
          </div>

          {/* Emerging Role Selector Pills */}
          <div
            role="tablist"
            aria-label="Emerging AI role learning plans"
            onKeyDown={onTabListKeyDown}
            className={`mt-3 grid gap-2 ${
              displayedPlans.length === 1
                ? "sm:grid-cols-1 md:max-w-md"
                : displayedPlans.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {displayedPlans.map((plan) => {
              const isSelected = plan.id === activePlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedPlanId(plan.id)}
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
                <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                  {activePlan.emergingTag}
                </span>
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
                <div className="mt-3 space-y-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <p className="flex items-start gap-1.5">
                    <Clock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--ink-primary)]">
                        Start here:
                      </strong>{" "}
                      the free courses marked &ldquo;Start here&rdquo; take{" "}
                      {formatHoursRange(activeCoreHours)}, or{" "}
                      {formatWeeksAtPace(activeCoreHours, activePlan.hoursPerWeek)}.
                    </span>
                  </p>
                  <p className="pl-5">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      {freeOnly ? "Every free course shown:" : "Whole plan:"}
                    </strong>{" "}
                    {formatHoursRange(activePlanHours)}, or{" "}
                    {formatWeeksAtPace(activePlanHours, activePlan.hoursPerWeek)}
                    . Totals add up each course&rsquo;s listed effort
                    {activePlanHours.openEnded
                      ? "; some courses list no upper limit, so plan for more"
                      : ""}
                    .
                  </p>
                </div>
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
                  ? stage.courses.filter((c) => isZeroBudget(c.costTier))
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
                          Optional paid or Module-1-preview stage (hidden while
                          Free-Only filter is on; see the $0 / Zero-Budget Path
                          below).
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
                                <span className="flex flex-wrap items-center gap-1">
                                  {course.core && startHereChip()}
                                  {tierChip(course)}
                                </span>
                              </div>
                              {course.internal ? (
                                <Link
                                  href={course.href}
                                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                                >
                                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{course.title}</span>
                                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                                </Link>
                              ) : (
                                <a
                                  href={course.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                                >
                                  <span>{course.title}</span>
                                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                              )}
                              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                {course.whyHere}
                              </p>
                              {course.costTier === "preview-paywall" && (
                                <p className="mt-1.5 rounded-md bg-[var(--safety-yellow-bg)]/75 px-2 py-1 text-[11px] leading-snug text-[var(--safety-yellow-ink)]">
                                  Module 1 preview is free on Coursera; full
                                  course requires Coursera Plus (~$59/mo) or
                                  Financial Aid.
                                </p>
                              )}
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
        </div>
      )}
    </section>
  );
}
