"use client";

import { useRef, useState } from "react";
import { Copy, Download, Printer, RotateCcw, Upload } from "lucide-react";

interface ProgressWidgetProps {
  percent: number;
  doneInPath: number;
  totalInPath: number;
  hasAnyProgress: boolean;
  onCopySummary: () => Promise<boolean>;
  onPrintSummary: () => void;
  onExport: () => void;
  /** Returns false when the chosen file isn't a progress file. */
  onImport: (fileText: string) => boolean;
  onReset: () => void;
}

const linkButton =
  "inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] hover:underline";

export function ProgressWidget({
  percent,
  doneInPath,
  totalInPath,
  hasAnyProgress,
  onCopySummary,
  onPrintSummary,
  onExport,
  onImport,
  onReset,
}: ProgressWidgetProps) {
  const [copied, setCopied] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement | null>(null);

  async function handleCopy() {
    if (await onCopySummary()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    const ok = onImport(await file.text());
    setMessage(
      ok
        ? "Progress restored from your file."
        : "That file doesn't look like a saved progress file."
    );
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <div className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:w-72">
      <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
        <span>Your progress (saved locally)</span>
        <span className="text-[var(--accent-teal-dark)]">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress in this learning path"
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-warm-tint)]"
      >
        <div
          className="h-full rounded-full bg-[var(--accent-teal)] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-[var(--ink-muted)]">
        {doneInPath} of {totalInPath} lessons done
      </p>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-xs">
        <button type="button" onClick={handleCopy} className={linkButton}>
          <Copy className="h-3 w-3" />
          <span aria-live="polite">{copied ? "Copied!" : "Copy summary"}</span>
        </button>
        <button type="button" onClick={onPrintSummary} className={linkButton}>
          <Printer className="h-3 w-3" />
          <span>Print</span>
        </button>
        <button
          type="button"
          onClick={onExport}
          className={linkButton}
          title="Download your progress as a file, to keep or move to another device"
        >
          <Download className="h-3 w-3" />
          <span>Save to file</span>
        </button>
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          className={linkButton}
          title="Restore progress from a file you saved earlier"
        >
          <Upload className="h-3 w-3" />
          <span>Restore</span>
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          className="hidden"
          aria-label="Restore progress from a saved file"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {hasAnyProgress && !confirmingReset && (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-1 font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {confirmingReset && (
        <div
          role="alertdialog"
          aria-label="Confirm reset"
          className="mt-2.5 rounded-lg bg-[var(--safety-yellow-bg)] p-2.5 text-xs text-[var(--safety-yellow-ink)]"
        >
          <p>
            Clear all saved progress, notes and quick-check answers on this
            device? This can&apos;t be undone.
          </p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmingReset(false);
                setMessage("Progress cleared.");
              }}
              className="rounded-full bg-[var(--safety-yellow-ink)] px-3 py-1 font-semibold text-white"
            >
              Yes, clear it
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-semibold text-[var(--ink-primary)]"
            >
              Keep my progress
            </button>
          </div>
        </div>
      )}

      <p aria-live="polite" className="mt-1.5 text-xs text-[var(--ink-secondary)]">
        {message}
      </p>
    </div>
  );
}
