"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  ExternalLink,
  Globe,
  GraduationCap,
} from "lucide-react";
import { ORG_PROFILE } from "@/lib/orgProfile";
import type { ProgressSummary } from "@/lib/progressSummary";
import type { LearningProgressState } from "@/lib/useLearningProgress";
import {
  APP_BUILDER_ROUTE,
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_LESSON_TOTAL,
  countAppBuilderDone,
  countCourseLessonsDone,
} from "@data/course-outline";
import { WORK_ROUTE, WORK_SCREEN_TOTAL, WORK_SECTION } from "@data/put-ai-to-work";
import {
  BRIDGE_ROUTE,
  BRIDGE_SCREEN_TOTAL,
  BRIDGE_SECTION,
} from "@data/build-bigger-projects";
import {
  GUIDE_ENTRIES,
  GUIDE_ENTRY_TOTAL,
  GUIDE_ROUTE,
  guideProgressKey,
} from "@data/field-guide";
import {
  LEAD_GOVERN_MODULES,
  LEAD_GOVERN_MODULE_TOTAL,
  leadProgressKey,
} from "@data/lead-and-govern";
import { HeaderNav } from "./HeaderNav";
import { BuzzwordDrawer } from "./BuzzwordDrawer";
import { ProgressModal } from "./ProgressModal";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SiteFrameProps {
  children: (controls: { openTranslator: (term?: string) => void }) => ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  progressState?: LearningProgressState;
  progressSummary?: ProgressSummary;
  hydrated?: boolean;
  totalLessons?: number;
  /** Players that render their own progress strip hide the returning-learner bar. */
  hideProgressBar?: boolean;
  printSummary?: {
    generatedOn: string;
    totalDone: number;
    totalLessons: number;
    bodyText: string;
  };
}

export function SiteFrame({
  children,
  breadcrumbs,
  progressState,
  progressSummary,
  hydrated = false,
  totalLessons = COURSE_LESSON_TOTAL,
  hideProgressBar = false,
  printSummary,
}: SiteFrameProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [progressModalOpen, setProgressModalOpen] = useState(false);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);
  const [modalPrintSummary, setModalPrintSummary] = useState<
    SiteFrameProps["printSummary"] | null
  >(null);

  function openTranslator(term?: string) {
    setHighlightedTerm(term ?? null);
    setDrawerOpen(true);
  }

  function handlePrintReadinessBrief(
    brief: NonNullable<SiteFrameProps["printSummary"]>
  ) {
    setModalPrintSummary(brief);
    setProgressModalOpen(false);

    const root = document.documentElement;
    root.classList.add("print-summary-mode");

    let cleanedUp = false;
    let fallbackTimer: number | null = null;

    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      root.classList.remove("print-summary-mode");
      setModalPrintSummary(null);
      window.removeEventListener("afterprint", cleanup);
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.addEventListener("afterprint", cleanup, { once: true });
        window.print();
        if (!cleanedUp) {
          fallbackTimer = window.setTimeout(cleanup, 2500);
        }
      });
    });
  }

  useEffect(() => {
    const handleBeforePrint = () => {
      document
        .querySelectorAll<HTMLDetailsElement>("details:not([open])")
        .forEach((el) => {
          el.setAttribute("data-print-opened", "1");
          el.open = true;
        });
    };

    const handleAfterPrint = () => {
      document
        .querySelectorAll<HTMLDetailsElement>('details[data-print-opened="1"]')
        .forEach((el) => {
          el.open = false;
          el.removeAttribute("data-print-opened");
        });
    };

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, []);

  const completedLessonIds = progressState?.completedLessonIds ?? [];
  const completedStages = progressState?.completedStages ?? [];
  const completedAppSteps = progressState?.completedAppSteps ?? [];
  const recipeStepChecks = progressState?.recipeStepChecks ?? {};

  const completedLessons = countCourseLessonsDone(
    completedLessonIds,
    completedAppSteps
  );
  const appBuilderDone = countAppBuilderDone(
    completedLessonIds,
    completedAppSteps
  );
  const workDone = WORK_SECTION.countDone(completedAppSteps);
  const bridgeDone = BRIDGE_SECTION.countDone(completedAppSteps);
  const leadDone = LEAD_GOVERN_MODULES.filter((mod) =>
    completedAppSteps.includes(leadProgressKey(mod.id))
  ).length;
  const guideDone = GUIDE_ENTRIES.filter((entry) =>
    completedAppSteps.includes(guideProgressKey(entry.id))
  ).length;
  const activeRecipesCount = new Set(
    Object.entries(recipeStepChecks)
      .filter(([, steps]) => steps.length > 0)
      .map(([key]) => key.split(":")[0])
  ).size;

  const hasSavedProgress =
    hydrated &&
    (completedLessons > 0 ||
      appBuilderDone > 0 ||
      completedStages.length > 0 ||
      completedAppSteps.length > 0 ||
      activeRecipesCount > 0);

  const resumeTarget = (() => {
    if (completedLessons > 0 && completedLessons < totalLessons) {
      return { href: "/learn", label: "Resume Core Course" };
    }
    if (workDone > 0 && workDone < WORK_SCREEN_TOTAL) {
      return { href: WORK_ROUTE, label: "Resume Advanced Workflows" };
    }
    if (appBuilderDone > 0 && appBuilderDone < APP_BUILDER_SCREEN_TOTAL) {
      return { href: APP_BUILDER_ROUTE, label: "Resume Build a Starter App" };
    }
    if (bridgeDone > 0 && bridgeDone < BRIDGE_SCREEN_TOTAL) {
      return { href: BRIDGE_ROUTE, label: "Resume Folder-Based AI Tools" };
    }
    if (activeRecipesCount > 0) {
      return { href: "/projects", label: "Continue Work Recipes" };
    }
    if (completedLessons >= totalLessons && workDone < WORK_SCREEN_TOTAL) {
      return { href: WORK_ROUTE, label: "Start Advanced Workflows" };
    }
    if (leadDone > 0 && leadDone < LEAD_GOVERN_MODULE_TOTAL) {
      return { href: GUIDE_ROUTE, label: "Continue Lead & Govern" };
    }
    if (guideDone > 0 && guideDone < GUIDE_ENTRY_TOTAL) {
      return { href: `${GUIDE_ROUTE}?view=concepts`, label: "Continue AI Concepts" };
    }
    return { href: "/learn", label: "Open Core Course" };
  })();

  const progressSummaryParts: string[] = [];
  if (completedLessons > 0) {
    progressSummaryParts.push(
      `${completedLessons}/${totalLessons} Core Course`
    );
  }
  if (activeRecipesCount > 0) {
    progressSummaryParts.push(`${activeRecipesCount} Work Recipes`);
  }
  if (workDone > 0) {
    progressSummaryParts.push(
      `${workDone}/${WORK_SCREEN_TOTAL} Advanced Workflows`
    );
  }
  if (appBuilderDone > 0) {
    progressSummaryParts.push(
      `${appBuilderDone}/${APP_BUILDER_SCREEN_TOTAL} Starter App`
    );
  }
  if (bridgeDone > 0) {
    progressSummaryParts.push(
      `${bridgeDone}/${BRIDGE_SCREEN_TOTAL} Folder Tools`
    );
  }
  if (leadDone > 0) {
    progressSummaryParts.push(
      `${leadDone}/${LEAD_GOVERN_MODULE_TOTAL} Lead & Govern`
    );
  }
  if (guideDone > 0) {
    progressSummaryParts.push(`${guideDone}/${GUIDE_ENTRY_TOTAL} AI Concepts`);
  }

  return (
    <>
      <div className="screen-root flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <HeaderNav
          onOpenTranslator={openTranslator}
          onOpenProgress={() => setProgressModalOpen(true)}
          completedLessonsCount={hydrated ? completedLessons : 0}
          totalLessonsCount={totalLessons}
        />

        {/* Optional Organization Banner (renders nothing when ORG_PROFILE.enabled is false) */}
        {ORG_PROFILE.enabled && (
          <div
            role="region"
            aria-label={`Organization details for ${ORG_PROFILE.organizationName}`}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-sage-tint)] print:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-xs text-[var(--ink-secondary)] sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/20 bg-[var(--bg-surface)] px-2.5 py-0.5 font-semibold text-[var(--accent-teal-dark)]">
                  <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Configured for {ORG_PROFILE.organizationName}</span>
                </span>
                {ORG_PROFILE.approvedTools.length > 0 && (
                  <span>
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      Approved tools:
                    </strong>{" "}
                    {ORG_PROFILE.approvedTools.join(", ")}
                  </span>
                )}
              </div>

              {(ORG_PROFILE.itContactUrl || ORG_PROFILE.policyUrl) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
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
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                    >
                      <span>{ORG_PROFILE.itContactLabel || "IT Contact"}</span>
                      {ORG_PROFILE.itContactUrl.startsWith("https://") && (
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                    </a>
                  )}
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
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                    >
                      <span>Internal AI Policy</span>
                      {ORG_PROFILE.policyUrl.startsWith("https://") && (
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                    </a>
                  )}
                </div>
              )}

              {ORG_PROFILE.note && (
                <p className="w-full text-[11px] leading-snug text-[var(--ink-muted)]">
                  {ORG_PROFILE.note}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Breadcrumb Context Strip */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/35 print:hidden">
            <nav
              aria-label="Breadcrumb"
              className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 px-4 py-2 text-xs text-[var(--ink-muted)] sm:px-6"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span
                    key={`${crumb.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && (
                      <ChevronRight className="h-3 w-3 text-[var(--ink-muted)]" />
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-terracotta)] hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        className={
                          isLast
                            ? "font-semibold text-[var(--ink-primary)]"
                            : "text-[var(--ink-secondary)]"
                        }
                        aria-current={isLast ? "page" : undefined}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        )}

        {/* Returning-Learner Progress Bar */}
        {hasSavedProgress && !hideProgressBar && (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-sage-tint)] print:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-teal-dark)]">
                <GraduationCap className="h-4 w-4 shrink-0" />
                <span>
                  {progressSummaryParts.length > 0 ? (
                    <>Saved progress: {progressSummaryParts.join(" · ")}</>
                  ) : (
                    <>Welcome back · Your saved progress is loaded</>
                  )}
                </span>
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setProgressModalOpen(true)}
                  className="font-medium text-[var(--ink-secondary)] underline underline-offset-2 hover:text-[var(--ink-primary)]"
                >
                  Export / Backup
                </button>
                <Link
                  href={resumeTarget.href}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
                >
                  <span>{resumeTarget.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1">{children({ openTranslator })}</main>

        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10 print:hidden">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                Getting Started with AI at Work
              </p>
              <p className="mt-1">
                A free, plain-language playbook · Reusable checklists &amp;
                office workshops · Works at the office or home
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/learn"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Core Course
              </Link>
              <Link
                href="/projects"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Work Recipes
              </Link>
              <Link
                href="/skills"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Reusable Checklists
              </Link>
              <Link
                href="/put-ai-to-work"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Advanced Workflows
              </Link>
              <Link
                href="/build-an-app"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Starter Apps
              </Link>
              <Link
                href="/build-bigger-projects"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Folder Tools
              </Link>
              <Link
                href="/field-guide"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Lead &amp; Govern
              </Link>
              <Link
                href="/resources"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Learning Hub
              </Link>
              <Link
                href="/videos"
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                Video Directory
              </Link>
              <button
                type="button"
                onClick={() => openTranslator()}
                className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
              >
                Buzzwords
              </button>
            </div>
          </div>

          {ORG_PROFILE.enabled && (
            <div className="mx-auto mt-5 flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[var(--border-subtle)]/70 px-4 pt-4 text-[11px] text-[var(--ink-secondary)] sm:px-6 print:hidden">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)]">
                <Building2
                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                  aria-hidden="true"
                />
                <span>Configured for {ORG_PROFILE.organizationName}</span>
              </span>
              {(ORG_PROFILE.itContactUrl || ORG_PROFILE.policyUrl) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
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
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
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
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-80"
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
                </div>
              )}
            </div>
          )}

          <div className="mx-auto mt-5 max-w-6xl border-t border-[var(--border-subtle)]/70 px-4 pt-4 sm:px-6">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[var(--ink-muted)] sm:items-center">
              <Globe
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)] sm:mt-0"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[var(--ink-secondary)]">
                  Reading in another language?
                </strong>{" "}
                Use your browser&apos;s built-in Translate button (Chrome, Edge,
                or Safari). Core pages and framework diagrams are written in
                plain language for clean translation, and Spanish 1-page team
                handouts are available under{" "}
                <Link
                  href="/field-guide?view=spanish"
                  className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-2 hover:decoration-[var(--accent-teal)]"
                >
                  Spanish Handouts (Español)
                </Link>
                .
              </span>
            </p>
          </div>
        </footer>

        <BuzzwordDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          highlightedTerm={highlightedTerm}
        />
        {progressModalOpen && (
          <ProgressModal
            open={progressModalOpen}
            onClose={() => setProgressModalOpen(false)}
            summary={progressSummary}
            onPrintReadinessBrief={handlePrintReadinessBrief}
          />
        )}
      </div>

      {(() => {
        const activePrintSummary = modalPrintSummary ?? printSummary;
        if (!activePrintSummary) return null;
        const printableBody = activePrintSummary.bodyText
          .replace(
            /^Self-Attested AI Readiness & Impact Brief\r?\nGetting Started with AI at Work\r?\n+/,
            ""
          )
          .trim();
        return (
          <div className="print-summary">
            <h1 style={{ fontSize: "18pt", fontWeight: 700 }}>
              Self-Attested AI Readiness &amp; Impact Brief
            </h1>
            <p style={{ marginTop: "0.25rem", fontSize: "10.5pt" }}>
              {`Getting Started with AI at Work · Generated on ${activePrintSummary.generatedOn} · ${activePrintSummary.totalDone} of ${activePrintSummary.totalLessons} Core Course screens completed`}
            </p>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
                fontSize: "10.5pt",
                lineHeight: 1.45,
                marginTop: "0.85rem",
              }}
            >
              {printableBody}
            </pre>
          </div>
        );
      })()}
    </>
  );
}
