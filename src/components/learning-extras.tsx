"use client";

import { Check, Download, FileSpreadsheet, FileText, RefreshCw, X } from "lucide-react";
import { TOOL_RENAMES } from "@data/portal-content";
import type {
  PracticeFile,
  SelfCheckQuestion,
  TroubleshootingNote,
  WorkedExample,
} from "@/lib/types";
import { SimpleMarkdown } from "./SimpleMarkdown";
import { assetUrl } from "@/lib/assetUrl";

/** Returns the renamed tools mentioned anywhere in the given pieces of copy. */
export function findRenames(...texts: (string | undefined)[]) {
  const haystack = texts.filter(Boolean).join(" ").toLowerCase();
  return TOOL_RENAMES.filter((rename) =>
    haystack.includes(rename.oldName.toLowerCase())
  );
}

/** Small "new name" labels for tools that were renamed after a video or guide was made. */
export function RenameLabels({
  texts,
  className = "",
}: {
  texts: (string | undefined)[];
  className?: string;
}) {
  const renames = findRenames(...texts);
  if (renames.length === 0) return null;
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-secondary)] ${className}`}
    >
      {renames.map((rename) => (
        <span
          key={rename.oldName}
          title={rename.note}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-amber-tint)] px-2 py-0.5 font-medium"
        >
          <RefreshCw className="h-3 w-3 text-[var(--accent-ochre)]" />
          <span>
            {rename.oldName === "Copilot Notebook"
              ? "Copilot Notebooks"
              : rename.oldName}{" "}
            is now called{" "}
            <strong className="font-semibold text-[var(--ink-primary)]">
              {rename.newName}
            </strong>
          </span>
        </span>
      ))}
    </p>
  );
}

/** Download links for the fictional practice files an exercise can use. */
export function PracticeFileLinks({
  files,
  className = "",
  label = "No file handy? Use our practice files (fictional, Green data):",
}: {
  files: PracticeFile[];
  className?: string;
  label?: string;
}) {
  if (files.length === 0) return null;
  return (
    <div className={`text-xs ${className}`}>
      <p className="font-semibold text-[var(--ink-secondary)]">
        {label}
      </p>
      <ul className="mt-1.5 flex flex-wrap gap-2">
        {files.map((file) => {
          const Icon = file.kind === "CSV" ? FileSpreadsheet : FileText;
          return (
            <li key={file.id}>
              <a
                href={assetUrl(file.file)}
                download
                title={file.description}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
              >
                <Icon className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>{file.label}</span>
                <span className="font-medium text-[var(--ink-muted)]">
                  {file.kind}
                </span>
                <Download className="h-3 w-3 text-[var(--ink-muted)]" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** A finished sample output, so learners can see what "good" looks like. */
export function ExamplePanel({ example }: { example: WorkedExample }) {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-[var(--ink-primary)]">
            {example.title}
          </p>
          {example.intro && (
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {example.intro}
            </p>
          )}
        </div>
        <a
          href={example.downloadUrl}
          download
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
        >
          <Download className="h-3 w-3" />
          <span>Download</span>
        </a>
      </div>
      <div className="mt-2.5 max-h-96 overflow-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 print:max-h-none print:overflow-visible">
        <SimpleMarkdown markdown={example.bodyMarkdown} />
      </div>
    </div>
  );
}

interface SelfCheckProps {
  /** Unique prefix for input names, e.g. the lesson id. */
  idPrefix: string;
  questions: SelfCheckQuestion[];
  /** Chosen option index per question index. */
  answers: Record<number, number>;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
}

/** Two quick scenario questions with instant, friendly feedback. Never blocks progress. */
export function SelfCheck({ idPrefix, questions, answers, onAnswer }: SelfCheckProps) {
  return (
    <div className="space-y-4">
      {questions.map((q, qIndex) => {
        const chosen = answers[qIndex];
        const answered = chosen !== undefined;
        const correct = answered && chosen === q.correctIndex;
        return (
          <fieldset key={qIndex}>
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              {qIndex + 1}. {q.question}
            </legend>
            <div className="mt-2 space-y-1.5">
              {q.options.map((option, oIndex) => {
                const isChosen = chosen === oIndex;
                const isRight = answered && oIndex === q.correctIndex;
                return (
                  <label
                    key={oIndex}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors ${
                      isRight
                        ? "border-[#b9d6be] bg-[var(--safety-green-bg)]"
                        : isChosen
                          ? "border-[#ead4a6] bg-[var(--safety-yellow-bg)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${idPrefix}-q${qIndex}`}
                      checked={isChosen}
                      onChange={() => onAnswer(qIndex, oIndex)}
                      className="mt-1 accent-[var(--accent-teal)]"
                    />
                    <span className="flex-1 text-[var(--ink-primary)]">{option}</span>
                    {isRight && (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safety-green-ink)]"
                        aria-label="Best answer"
                      />
                    )}
                    {isChosen && !isRight && (
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
                        aria-label="Not the best answer"
                      />
                    )}
                  </label>
                );
              })}
            </div>
            <p
              aria-live="polite"
              className="mt-2 min-h-[1.25rem] text-sm leading-relaxed text-[var(--ink-secondary)]"
            >
              {answered && (
                <>
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {correct ? "That's it." : "Not quite."}
                  </strong>{" "}
                  {q.explanation}
                </>
              )}
            </p>
          </fieldset>
        );
      })}
    </div>
  );
}

/** "When it goes wrong" notes: what you see, why, and what to do. */
export function TroubleshootingList({ notes }: { notes: TroubleshootingNote[] }) {
  return (
    <ul className="space-y-3">
      {notes.map((note) => (
        <li key={note.problem} className="text-sm leading-relaxed">
          <p className="font-semibold text-[var(--ink-primary)]">{note.problem}</p>
          <p className="mt-0.5 text-[var(--ink-secondary)]">
            <strong className="font-semibold text-[var(--ink-primary)]">Why:</strong>{" "}
            {note.likelyCause}
          </p>
          <p className="mt-0.5 text-[var(--ink-secondary)]">
            <strong className="font-semibold text-[var(--accent-teal-dark)]">
              Try this:
            </strong>{" "}
            {note.fix}
          </p>
        </li>
      ))}
    </ul>
  );
}
