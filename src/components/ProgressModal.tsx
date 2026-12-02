"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import {
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_SCREEN_TOTAL,
  countAppBuilderDone,
  countCourseLessonsDone,
} from "@data/course-outline";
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

interface ProgressModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProgressModal({ open, onClose }: ProgressModalProps) {
  const { state, hydrated, replaceProgress, resetProgress } =
    useLearningProgress();
  const [copied, setCopied] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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
  const activeRecipesCount = hydrated
    ? new Set(
        Object.entries(state.recipeStepChecks)
          .filter(([, steps]) => steps.length > 0)
          .map(([key]) => key.split(":")[0])
      ).size
    : 0;

  const hasAny =
    courseDone > 0 ||
    workDone > 0 ||
    appDone > 0 ||
    bridgeDone > 0 ||
    leadDone > 0 ||
    guideDone > 0 ||
    activeRecipesCount > 0 ||
    Object.keys(state.lessonNotes).length > 0;

  function buildPlainTextReport(): string {
    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const lines = [
      "Getting Started with AI at Work: My Progress Summary",
      `Generated on ${today}`,
      "",
      `- Core Course (3 Parts): ${courseDone} of ${COURSE_SCREEN_TOTAL} screens completed`,
      `- Practical Toolkit (Work Recipes started/completed): ${activeRecipesCount} workshops`,
      `- Advanced Workflows: ${workDone} of ${WORK_SCREEN_TOTAL} screens completed`,
      `- Build a Starter App: ${appDone} of ${APP_BUILDER_SCREEN_TOTAL} screens completed`,
      `- Folder-Based AI Tools: ${bridgeDone} of ${BRIDGE_SCREEN_TOTAL} screens completed`,
      `- Lead & Govern Playbook: ${leadDone} of ${LEAD_GOVERN_MODULE_TOTAL} modules completed`,
      `- AI Concepts Field Guide: ${guideDone} of ${GUIDE_ENTRY_TOTAL} briefings read`,
    ];
    const noteEntries = Object.entries(state.lessonNotes).filter(
      ([, v]) => v.trim().length > 0
    );
    if (noteEntries.length > 0) {
      lines.push("", "Personal Notes:");
      for (const [id, text] of noteEntries) {
        lines.push(`  - [${id}]: ${text.trim()}`);
      }
    }
    return lines.join("\n");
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
    link.download = "ai-at-work-summary.txt";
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
      done: courseDone,
      total: COURSE_SCREEN_TOTAL,
      unit: "screens",
      href: "/learn",
    },
    {
      label: "Practical Toolkit",
      done: activeRecipesCount,
      total: 19,
      unit: "workshops active",
      href: "/projects",
    },
    {
      label: "Advanced Workflows",
      done: workDone,
      total: WORK_SCREEN_TOTAL,
      unit: "screens",
      href: "/put-ai-to-work",
    },
    {
      label: "Build a Starter App",
      done: appDone,
      total: APP_BUILDER_SCREEN_TOTAL,
      unit: "screens",
      href: "/build-an-app",
    },
    {
      label: "Folder-Based AI Tools",
      done: bridgeDone,
      total: BRIDGE_SCREEN_TOTAL,
      unit: "screens",
      href: "/build-bigger-projects",
    },
    {
      label: "Lead & Govern Playbook",
      done: leadDone,
      total: LEAD_GOVERN_MODULE_TOTAL,
      unit: "modules",
      href: "/field-guide",
    },
    {
      label: "AI Concepts Field Guide",
      done: guideDone,
      total: GUIDE_ENTRY_TOTAL,
      unit: "briefings",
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
              Progress stays private in this browser. Copy a summary for your
              supervisor or export a backup file to move between home and work.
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

        <ul className="mt-4 space-y-2">
          {rows.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-[var(--ink-primary)]">
                  {row.label}
                </p>
                <p className="text-[var(--ink-muted)]">
                  {row.done} of {row.total} {row.unit}
                </p>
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

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4 text-xs">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied Summary!" : "Copy Summary"}</span>
          </button>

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
