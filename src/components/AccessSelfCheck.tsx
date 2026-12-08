"use client";

import { ORG_PROFILE } from "@/lib/orgProfile";
import { onTabListKeyDown } from "@/lib/tabKeys";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from "lucide-react";
import { ResourceIcon, ResourceThumbnail } from "./video";
import { SelfCheck } from "./learning-extras";
import { ACCESS_TIERS, SAFETY_ZONES } from "@data/portal-content";
import type { AccessTierId, ResourceItem, SelfCheckQuestion } from "@/lib/types";

const SAFETY_TRIAGE_QUESTIONS: SelfCheckQuestion[] = [
  {
    question:
      "You export an internal department budget table and remove all employee names. Which data tier is it?",
    options: [
      "Green: safe to paste into any free personal AI account",
      "Yellow: still internal organizational numbers; keep it inside your approved work AI workspace",
      "Red: never allowed in any AI tool under any circumstance",
    ],
    correctIndex: 1,
    explanation:
      "Removing names helps with privacy, but real internal budgets, drafts, and non-public metrics are still Yellow data and belong only in an IT-approved work AI workspace (never a free personal account).",
  },
  {
    question:
      "You turn off 'Improve the model for everyone' on your personal ChatGPT or Claude account. Can you now paste resident or HR records for a quick summary?",
    options: [
      "Yes, because training is turned off",
      "Only if you delete the chat afterward",
      "No: personal accounts are still outside workplace governance; Red data stays out of unapproved tools",
    ],
    correctIndex: 2,
    explanation:
      "Opting out of training on a consumer account does not grant workplace security, retention, or compliance approval. Real personal, HR, or resident records (Red data) never go into personal AI tools.",
  },
];

interface AccessSelfCheckProps {
  selectedTierId: AccessTierId;
  onSelectTier: (tierId: AccessTierId) => void;
  resources: ResourceItem[];
  watchedResourceIds: string[];
  onToggleWatched: (resourceId: string) => void;
  onJumpToPath?: (pathId: string) => void;
  embeddedInCourse?: boolean;
  /** Saved quiz answers, keyed by `${quizId}:${questionIndex}`. */
  selfCheckAnswers: Record<string, number>;
  onSelfCheckAnswer: (
    quizId: string,
    questionIndex: number,
    optionIndex: number
  ) => void;
}

const TRIAGE_QUIZ_ID = "safety-triage";

export function AccessSelfCheck({
  selectedTierId,
  onSelectTier,
  resources,
  watchedResourceIds,
  onToggleWatched,
  onJumpToPath,
  embeddedInCourse = false,
  selfCheckAnswers,
  onSelfCheckAnswer,
}: AccessSelfCheckProps) {
  const triageAnswers: Record<number, number> = Object.fromEntries(
    SAFETY_TRIAGE_QUESTIONS.map((_, q) => [
      q,
      selfCheckAnswers[`${TRIAGE_QUIZ_ID}:${q}`],
    ]).filter(([, v]) => v !== undefined)
  );
  const activeTier =
    ACCESS_TIERS.find((t) => t.id === selectedTierId) ?? ACCESS_TIERS[0];
  const watchFirst = resources.find(
    (r) => r.id === activeTier.watchFirstResourceId
  );
  const isWatched = watchFirst
    ? watchedResourceIds.includes(watchFirst.id)
    : false;

  return (
    <section
      id="start-here"
      className={
        embeddedInCourse
          ? "py-2"
          : "border-t border-[var(--border-subtle)] py-14 sm:py-18"
      }
    >
      <div className={embeddedInCourse ? "" : "mx-auto max-w-6xl px-4 sm:px-6"}>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
            Part 1 · Screen 1.1 · Setup &amp; Data Safety
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            Pick your current AI setup &amp; check data safety
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Choose whichever setup matches your work or personal account today.
            These are <strong>not skill levels or tracks to skip</strong>.
            Everyone starts right here and moves through Parts 1, 2, and 3 in
            order, with an optional Starter App lab waiting when you finish.
            Picking your setup simply tunes whether Reusable Checklists highlight{" "}
            <strong>Copy as Prompt</strong> or{" "}
            <strong>Download SKILL.md</strong> first.
          </p>
        </div>

        {/* 4-Option Interactive Selector */}
        <div
          role="tablist"
          onKeyDown={onTabListKeyDown}
          aria-label="AI access tier self-check"
          className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACCESS_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                id={`tier-tab-${tier.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                aria-controls="tier-detail-panel"
                onClick={() => onSelectTier(tier.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                    isSelected
                      ? "bg-[var(--accent-terracotta)] text-white"
                      : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                  }`}
                >
                  {tier.tierLabel}
                </span>
                <p className="mt-2.5 font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)]">
                  {tier.title}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {tier.examples}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Tier Detail Card + Tier-Matched "Watch First" Video */}
        <div
          id="tier-detail-panel"
          role="tabpanel"
          aria-labelledby={`tier-tab-${activeTier.id}`}
          className="editorial-card mt-5 p-6 sm:p-7"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
                Your tool setup · {activeTier.tierLabel}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
                {activeTier.title}
              </h3>
              <p className="mt-2 text-base text-[var(--ink-secondary)]">
                {activeTier.plainEnglish}
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeTier.whatWorksHere.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {/* Watch First Video Card right near the top (hidden when embedded on Screen 1.1 because Screen 1.2 teaches this video) */}
              {watchFirst && !embeddedInCourse && (
                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                      <ResourceIcon resource={watchFirst} />
                      <span>
                        Watch First
                        {watchFirst.duration ? ` · ${watchFirst.duration}` : ""}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleWatched(watchFirst.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                        isWatched
                          ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                          : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {isWatched && <Check className="h-3 w-3" />}
                      <span>{isWatched ? "Watched" : "Mark watched"}</span>
                    </button>
                  </div>

                  <a
                    href={watchFirst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-2 block"
                  >
                    <ResourceThumbnail resource={watchFirst} className="mb-2.5" />
                    <p className="font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-terracotta)] group-hover:underline">
                      {watchFirst.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[var(--ink-muted)]">
                      <span>{watchFirst.creator}</span>
                      <ExternalLink className="h-3 w-3" />
                    </p>
                  </a>
                </div>
              )}

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/70 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    How this course works with your setup
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--ink-primary)]">
                    {activeTier.recommendedStart}
                  </p>
                </div>
                {!embeddedInCourse && onJumpToPath && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToPath("path-foundations")}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)]"
                    >
                      <span>Start Part 1: Foundations</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={activeTier.ctaHref}
                      className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                    >
                      {activeTier.ctaLabel}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Nov 2026 Fair-Use Callout */}
        <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-[#e3cca1] bg-[var(--bg-amber-tint)] p-4 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-ochre)]" />
          <div className="text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong className="font-semibold">
              Heads up on unlicensed Copilot Chat limits (verified Nov 2026):
            </strong>{" "}
            Unlicensed Microsoft 365 Copilot Chat applies fair-use limits to some
            features (such as image generation), and Microsoft is extending
            them to more. If Copilot tells you a feature is paused,{" "}
            <span className="underline decoration-[#b57c2a] underline-offset-2">
              it&apos;s a normal usage limit, not an outage
            </span>
            . The message shows when it will be available again. Keep your
            Project Brief saved locally (and use the Mark this screen done button at the
            bottom of each screen) so you can pick right back up.{" "}
            <a
              href="https://support.microsoft.com/en-us/microsoft-365-copilot/standard-versus-priority-access-to-features-in-microsoft-365-copilot-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
            >
              Microsoft&apos;s limits page ↗
            </a>
          </div>
        </div>

        {/* Compact Green / Yellow / Red Data Safety Card */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
              Work vs. Home Data Safety (Green / Yellow / Red)
            </h3>
            <span className="text-xs text-[var(--ink-muted)]">
              When in doubt, scrub names and IDs before pasting
            </span>
          </div>

          {ORG_PROFILE.enabled && (
            <div className="mb-4 rounded-2xl border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                    <Building2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Approved at {ORG_PROFILE.organizationName}</span>
                  </p>
                  {ORG_PROFILE.approvedTools.length > 0 && (
                    <p className="text-sm text-[var(--ink-primary)]">
                      <strong className="font-semibold">
                        Approved work AI tools:
                      </strong>{" "}
                      {ORG_PROFILE.approvedTools.join(", ")}
                    </p>
                  )}
                  {ORG_PROFILE.note && (
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {ORG_PROFILE.note}
                    </p>
                  )}
                </div>

                {(ORG_PROFILE.policyUrl || ORG_PROFILE.itContactUrl) && (
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    {ORG_PROFILE.policyUrl && (
                      <a
                        href={ORG_PROFILE.policyUrl}
                        target={
                          ORG_PROFILE.policyUrl.startsWith("https://")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          ORG_PROFILE.policyUrl.startsWith("https://")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                      >
                        <span>Internal AI Policy</span>
                        {ORG_PROFILE.policyUrl.startsWith("https://") && (
                          <ExternalLink
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    )}
                    {ORG_PROFILE.itContactUrl && (
                      <a
                        href={ORG_PROFILE.itContactUrl}
                        target={
                          ORG_PROFILE.itContactUrl.startsWith("https://")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          ORG_PROFILE.itContactUrl.startsWith("https://")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                      >
                        <span>{ORG_PROFILE.itContactLabel || "IT Contact"}</span>
                        {ORG_PROFILE.itContactUrl.startsWith("https://") && (
                          <ExternalLink
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-3">
            {SAFETY_ZONES.map((zone) => {
              const styles =
                zone.level === "green"
                  ? {
                      bg: "bg-[var(--safety-green-bg)]",
                      ink: "text-[var(--safety-green-ink)]",
                      border: "border-[#c7dfc9]",
                      Icon: ShieldCheck,
                    }
                  : zone.level === "yellow"
                    ? {
                        bg: "bg-[var(--safety-yellow-bg)]",
                        ink: "text-[var(--safety-yellow-ink)]",
                        border: "border-[#ead4a6]",
                        Icon: ShieldQuestion,
                      }
                    : {
                        bg: "bg-[var(--safety-red-bg)]",
                        ink: "text-[var(--safety-red-ink)]",
                        border: "border-[#e8c3be]",
                        Icon: ShieldAlert,
                      };
              const Icon = styles.Icon;

              return (
                <div
                  key={zone.level}
                  className={`rounded-2xl border p-5 ${styles.bg} ${styles.border}`}
                >
                  <div className={`flex items-center gap-2 ${styles.ink}`}>
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-sm font-semibold">{zone.label}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
                    {zone.subtitle}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-primary)]">
                    {zone.examples.map((ex) => (
                      <li key={ex} className="leading-relaxed">
                        • {ex}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-black/10 pt-2.5 text-xs font-medium text-[var(--ink-primary)]">
                    {zone.rule}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
              Quick Check · Practice Green / Yellow / Red
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Two quick everyday scenarios before you move to Screen 1.2.
            </p>
            <div className="mt-3">
              <SelfCheck
                idPrefix={TRIAGE_QUIZ_ID}
                questions={SAFETY_TRIAGE_QUESTIONS}
                answers={triageAnswers}
                onAnswer={(q, o) => onSelfCheckAnswer(TRIAGE_QUIZ_ID, q, o)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
