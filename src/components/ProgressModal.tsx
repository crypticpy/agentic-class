"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import {
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_SCREEN_TOTAL,
  countAppBuilderDone,
  countCourseLessonsDone,
} from "@data/course-outline";
import recipesJson from "@data/recipes.json";
import { WORK_SCREEN_TOTAL, WORK_SECTION } from "@data/put-ai-to-work";
import { BRIDGE_SCREEN_TOTAL, BRIDGE_SECTION } from "@data/build-bigger-projects";
import { GUIDE_ENTRIES, GUIDE_ENTRY_TOTAL, guideProgressKey } from "@data/field-guide";
import {
  LEAD_GOVERN_MODULES,
  LEAD_GOVERN_MODULE_TOTAL,
  leadProgressKey,
} from "@data/lead-and-govern";
import { copyText } from "@/lib/clipboard";
import { useLearningProgress } from "@/lib/useLearningProgress";

const BRIEF_NOTES_STORAGE_KEY = "ai-at-work-brief-notes-v1";
const SAFETY_GATE_STEP_KEY = "course-setup-safety";

export interface ReadinessBriefPayload {
  generatedOn: string;
  totalDone: number;
  totalLessons: number;
  bodyText: string;
}

interface ProgressModalProps {
  open: boolean;
  onClose: () => void;
  onPrintReadinessBrief?: (brief: ReadinessBriefPayload) => void;
}

export function ProgressModal({
  open,
  onClose,
  onPrintReadinessBrief,
}: ProgressModalProps) {
  const { state, hydrated, replaceProgress, resetProgress } =
    useLearningProgress();
  const [copied, setCopied] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [topWorkflow, setTopWorkflow] = useState("");
  const [weeklyTimeReclaimed, setWeeklyTimeReclaimed] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BRIEF_NOTES_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        topWorkflow?: unknown;
        weeklyTimeReclaimed?: unknown;
      };
      if (typeof parsed.topWorkflow === "string") {
        setTopWorkflow(parsed.topWorkflow);
      }
      if (typeof parsed.weeklyTimeReclaimed === "string") {
        setWeeklyTimeReclaimed(parsed.weeklyTimeReclaimed);
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    setConfirmingReset(false);
    setStatusMsg("");
    closeBtnRef.current?.focus();
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function persistBriefNotes(nextWorkflow: string, nextTime: string) {
    try {
      window.localStorage.setItem(
        BRIEF_NOTES_STORAGE_KEY,
        JSON.stringify({
          topWorkflow: nextWorkflow,
          weeklyTimeReclaimed: nextTime,
        })
      );
    } catch {
      // Ignore storage write errors in restricted browsers
    }
  }

  function handleTopWorkflowChange(value: string) {
    setTopWorkflow(value);
    persistBriefNotes(value, weeklyTimeReclaimed);
  }

  function handleWeeklyTimeChange(value: string) {
    setWeeklyTimeReclaimed(value);
    persistBriefNotes(topWorkflow, value);
  }

  const safetyGateDone =
    hydrated && state.completedAppSteps.includes(SAFETY_GATE_STEP_KEY);

  const courseDone = hydrated
    ? countCourseLessonsDone(state.completedLessonIds, state.completedAppSteps)
    : 0;
  const workDone = hydrated
    ? WORK_SECTION.countDone(state.completedAppSteps)
    : 0;
  const appDone = hydrated
    ? countAppBuilderDone(state.completedLessonIds, state.completedAppSteps)
    : 0;
  const bridgeDone = hydrated
    ? BRIDGE_SECTION.countDone(state.completedAppSteps)
    : 0;
  const leadDone = hydrated
    ? LEAD_GOVERN_MODULES.filter((m) =>
        state.completedAppSteps.includes(leadProgressKey(m.id))
      ).length
    : 0;
  const guideDone = hydrated
    ? GUIDE_ENTRIES.filter((e) =>
        state.completedAppSteps.includes(guideProgressKey(e.id))
      ).length
    : 0;

  const totalRecipes = recipesJson.recipes.length;
  const recipeMetrics = hydrated
    ? recipesJson.recipes.reduce(
        (acc, recipe) => {
          const walkthrough =
            state.recipeStepChecks[`${recipe.id}:walkthrough`] ?? [];
          const base = state.recipeStepChecks[`${recipe.id}:base`] ?? [];
          const cowork = state.recipeStepChecks[`${recipe.id}:cowork`] ?? [];
          const walkthroughTotal = recipe.walkthroughSteps?.length ?? 0;
          const baseTotal = recipe.startInBaseChat?.length ?? 0;
          const coworkTotal = recipe.upgradeToCowork?.length ?? 0;

          const isCompleted =
            (walkthroughTotal > 0 && walkthrough.length >= walkthroughTotal) ||
            (baseTotal > 0 && base.length >= baseTotal) ||
            (coworkTotal > 0 && cowork.length >= coworkTotal);
          const isStarted =
            walkthrough.length > 0 || base.length > 0 || cowork.length > 0;

          if (isCompleted) acc.completed += 1;
          if (isStarted) acc.started += 1;
          return acc;
        },
        { completed: 0, started: 0 }
      )
    : { completed: 0, started: 0 };

  const completedRecipesCount = recipeMetrics.completed;
  const startedRecipesCount = recipeMetrics.started;

  const hasAny =
    courseDone > 0 ||
    workDone > 0 ||
    appDone > 0 ||
    bridgeDone > 0 ||
    leadDone > 0 ||
    guideDone > 0 ||
    startedRecipesCount > 0 ||
    Object.keys(state.lessonNotes).length > 0 ||
    topWorkflow.trim().length > 0 ||
    weeklyTimeReclaimed.trim().length > 0;

  function formatTodayDate(): string {
    return new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function buildReadinessBriefBody(today: string): string {
    const safetyStatus = safetyGateDone
      ? "Completed (1.1 Setup & Safety checked off)"
      : "Not yet completed (review 1.1 Setup & Safety before using workplace data)";

    const lines = [
      `Date: ${today}`,
      "Attestation: Self-attested from local browser progress. No login or server verification.",
      "",
      "DATA SAFETY GATE",
      `- Core Data Safety Gate (1.1 Setup & Safety): ${safetyStatus}`,
      "",
      "PROGRESS SUMMARY",
      `- Core Course (3 Parts): ${courseDone} of ${COURSE_SCREEN_TOTAL} screens completed`,
      `- Practical Toolkit (Work Recipes): ${completedRecipesCount} of ${totalRecipes} completed (${startedRecipesCount} started)`,
      `- Advanced Workflows: ${workDone} of ${WORK_SCREEN_TOTAL} screens completed`,
      `- Build a Starter App: ${appDone} of ${APP_BUILDER_SCREEN_TOTAL} screens completed`,
      `- Folder-Based AI Tools: ${bridgeDone} of ${BRIDGE_SCREEN_TOTAL} screens completed`,
      `- Lead & Govern Playbook: ${leadDone} of ${LEAD_GOVERN_MODULE_TOTAL} modules completed`,
      `- AI Concepts Field Guide: ${guideDone} of ${GUIDE_ENTRY_TOTAL} briefings read`,
    ];

    const trimmedWorkflow = topWorkflow.trim();
    const trimmedTime = weeklyTimeReclaimed.trim();
    if (trimmedWorkflow || trimmedTime) {
      lines.push("", "WORKFLOW & IMPACT REFLECTION");
      if (trimmedWorkflow) {
        lines.push(`- Top workflow improved: ${trimmedWorkflow}`);
      }
      if (trimmedTime) {
        lines.push(`- Estimated weekly time reclaimed: ${trimmedTime}`);
      }
    }

    const noteEntries = Object.entries(state.lessonNotes).filter(
      ([, v]) => v.trim().length > 0
    );
    if (noteEntries.length > 0) {
      lines.push("", "PERSONAL NOTES");
      for (const [id, text] of noteEntries) {
        lines.push(`- [${id}]: ${text.trim()}`);
      }
    }

    return lines.join("\n");
  }

  function buildPlainTextReport(): string {
    const today = formatTodayDate();
    return [
      "Self-Attested AI Readiness & Impact Brief",
      "Getting Started with AI at Work",
      "",
      buildReadinessBriefBody(today),
    ].join("\n");
  }

  function handlePrintReadinessBrief() {
    const today = formatTodayDate();
    const brief: ReadinessBriefPayload = {
      generatedOn: today,
      totalDone: courseDone,
      totalLessons: COURSE_SCREEN_TOTAL,
      bodyText: buildReadinessBriefBody(today),
    };
    if (onPrintReadinessBrief) {
      onPrintReadinessBrief(brief);
      return;
    }
    handleDownloadTextSummary();
    setStatusMsg("Downloaded a plain-text copy of your Readiness Brief.");
  }

  async function handleCopy() {
    if (await copyText(buildPlainTextReport())) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-at-work-progress.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleDownloadTextSummary() {
    const blob = new Blob([buildPlainTextReport()], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-at-work-readiness-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleImportFile(file: File | undefined) {
    if (!file) return;
    try {
      const ok = replaceProgress(JSON.parse(await file.text()));
      setStatusMsg(
        ok
          ? "Progress restored from your backup file."
          : "That file does not look like a valid progress backup."
      );
    } catch {
      setStatusMsg("Could not read that JSON file.");
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const rows = [
    {
      label: "Core Course (3 Parts)",
      detail: `${courseDone} of ${COURSE_SCREEN_TOTAL} screens`,
      href: "/learn",
    },
    {
      label: "Practical Toolkit",
      detail: `${completedRecipesCount} of ${totalRecipes} completed (${startedRecipesCount} started)`,
      href: "/projects",
    },
    {
      label: "Advanced Workflows",
      detail: `${workDone} of ${WORK_SCREEN_TOTAL} screens`,
      href: "/put-ai-to-work",
    },
    {
      label: "Build a Starter App",
      detail: `${appDone} of ${APP_BUILDER_SCREEN_TOTAL} screens`,
      href: "/build-an-app",
    },
    {
      label: "Folder-Based AI Tools",
      detail: `${bridgeDone} of ${BRIDGE_SCREEN_TOTAL} screens`,
      href: "/build-bigger-projects",
    },
    {
      label: "Lead & Govern Playbook",
      detail: `${leadDone} of ${LEAD_GOVERN_MODULE_TOTAL} modules`,
      href: "/field-guide",
    },
    {
      label: "AI Concepts Field Guide",
      detail: `${guideDone} of ${GUIDE_ENTRY_TOTAL} briefings`,
      href: "/field-guide?view=concepts",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="progress-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
              Zero-Login Browser Storage
            </p>
            <h2
              id="progress-modal-title"
              className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]"
            >
              My Saved Progress
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Progress stays private in this browser. Print a 1-page readiness
              brief for your manager, copy a plain-language summary, or export a
              backup file to move between home and work.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close progress dialog"
            className="rounded-full p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            safetyGateDone
              ? "border-[var(--safety-green-ink)]/20 bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
              : "border-[var(--safety-yellow-ink)]/20 bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {safetyGateDone ? (
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">
                Core Data Safety Gate (1.1 Setup &amp; Safety):{" "}
                {safetyGateDone ? "Completed" : "Not yet completed"}
              </p>
              <p className="mt-0.5 opacity-90">
                {safetyGateDone
                  ? "Safe data habits checked off for this browser."
                  : "Complete Screen 1.1 before working with workplace files."}
              </p>
            </div>
          </div>
          {!safetyGateDone && (
            <Link
              href="/learn?part=1&screen=setup-safety"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1 font-semibold underline underline-offset-2 hover:opacity-80"
            >
              <span>Open 1.1</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <ul className="mt-3 space-y-2">
          {rows.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-[var(--ink-primary)]">
                  {row.label}
                </p>
                <p className="text-[var(--ink-muted)]">{row.detail}</p>
              </div>
              <Link
                href={row.href}
                onClick={onClose}
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] hover:underline"
              >
                <span>Open</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 p-3.5 text-xs">
          <p className="font-semibold text-[var(--ink-primary)]">
            Optional Readiness Brief Reflection
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
            Stored only in this browser and included when you print, copy, or
            download your brief.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-top-workflow"
                className="block font-medium text-[var(--ink-primary)]"
              >
                Top workflow improved
              </label>
              <input
                id="brief-top-workflow"
                type="text"
                value={topWorkflow}
                onChange={(e) => handleTopWorkflowChange(e.target.value)}
                placeholder="e.g., Monthly program summary & action log"
                maxLength={140}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75"
              />
            </div>
            <div>
              <label
                htmlFor="brief-weekly-time"
                className="block font-medium text-[var(--ink-primary)]"
              >
                Estimated weekly time reclaimed
              </label>
              <input
                id="brief-weekly-time"
                type="text"
                value={weeklyTimeReclaimed}
                onChange={(e) => handleWeeklyTimeChange(e.target.value)}
                placeholder="e.g., 1.5 hours/week"
                maxLength={80}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrintReadinessBrief}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save 1-Page Readiness Brief</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied Summary!" : "Copy Summary"}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadTextSummary}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Download Summary (.txt)</span>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
              <span>Backup (.json)</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Upload className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Restore (.json)</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              aria-label="Restore progress backup JSON"
              onChange={(e) => void handleImportFile(e.target.files?.[0])}
            />

            {hasAny && !confirmingReset && (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-1 px-2 py-1 font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {confirmingReset && (
          <div
            role="alertdialog"
            aria-label="Confirm clearing saved progress"
            className="mt-3 rounded-xl bg-[var(--safety-yellow-bg)] p-3 text-xs text-[var(--safety-yellow-ink)]"
          >
            <p>
              Clear all saved checkmarks, notes, and quiz answers in this
              browser? This cannot be undone.
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setTopWorkflow("");
                  setWeeklyTimeReclaimed("");
                  try {
                    window.localStorage.removeItem(BRIEF_NOTES_STORAGE_KEY);
                  } catch {
                    // Ignore
                  }
                  setConfirmingReset(false);
                  setStatusMsg("Progress cleared.");
                }}
                className="rounded-full bg-[var(--safety-yellow-ink)] px-3.5 py-1 font-semibold text-white"
              >
                Yes, clear progress
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1 font-semibold text-[var(--ink-primary)]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {statusMsg && (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 text-xs font-medium text-[var(--accent-teal-dark)]"
          >
            {statusMsg}
          </p>
        )}
      </div>
    </div>
  );
}
