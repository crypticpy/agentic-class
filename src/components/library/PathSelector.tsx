"use client";

import { onTabListKeyDown } from "@/lib/tabKeys";
import { Check } from "lucide-react";
import type { LearningPath } from "@/lib/types";
import { formatMinutes, pathMinutes } from "@/lib/learningTime";

interface PathSelectorProps {
  paths: LearningPath[];
  activePathId: string;
  completedLessonIds: string[];
  onSelectPath: (pathId: string) => void;
}

export function PathSelector({
  paths,
  activePathId,
  completedLessonIds,
  onSelectPath,
}: PathSelectorProps) {
  return (
    <div
      role="tablist"
          onKeyDown={onTabListKeyDown}
      aria-label="Self-paced learning paths"
      className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {paths.map((path) => {
        const selected = path.id === activePathId;
        const lessons = path.modules.flatMap((m) => m.lessons);
        const doneCount = lessons.filter((l) =>
          completedLessonIds.includes(l.id)
        ).length;
        const allDone =
          lessons.length > 0 && doneCount === lessons.length;

        return (
          <button
            key={path.id}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelectPath(path.id)}
            className={`rounded-2xl border p-3.5 text-left transition-all ${
              selected
                ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                {path.shortLabel}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
                  allDone
                    ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                    : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                }`}
              >
                {allDone && <Check className="h-3 w-3" />}
                {doneCount}/{lessons.length}
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
              {path.levelLabel} ·{" "}
                {formatMinutes(pathMinutes(path))} self-paced
            </p>
          </button>
        );
      })}
    </div>
  );
}
