"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, Lightbulb, LifeBuoy, ListChecks, Target } from "lucide-react";
import type {
  LessonGuide as LessonGuideData,
  PlatformId,
  PracticeFile,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { assetUrl } from "@/lib/assetUrl";
import { ExamplePanel, PracticeFileLinks } from "../learning-extras";
import { PlatformHelp } from "../PlatformHelp";

interface LessonGuideProps {
  lessonId: string;
  guide: LessonGuideData;
  /** Short handoff showing what you have now and how it sets up the next lesson. */
  nextBridge?: string;
  /** Suppresses the top goal line when LessonCard already displays Done when right above. */
  hideGoal?: boolean;
  /** Short name of the lesson that must be done first, e.g. "Lesson 2". */
  prerequisiteTitle?: string;
  linkedSkill?: SkillAsset;
  practiceFiles: PracticeFile[];
  example?: WorkedExample;
  platform: PlatformId | null;
  onSelectPlatform: (platform: PlatformId) => void;
  /** When true (single-lesson screen mode), show worked examples open by default. */
  defaultOpenExample?: boolean;
}

/** The full walk-through for one exercise: goal, setup, steps, and why it matters. */
export function LessonGuide({
  lessonId,
  guide,
  nextBridge,
  hideGoal = false,
  prerequisiteTitle,
  linkedSkill,
  practiceFiles,
  example,
  platform,
  onSelectPlatform,
  defaultOpenExample = false,
}: LessonGuideProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [exampleOpen, setExampleOpen] = useState(defaultOpenExample);

  async function copy(key: string, text?: string) {
    if (!text) return;
    if (await copyText(text)) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    }
  }

  return (
    <div className="max-w-3xl space-y-4 text-sm leading-relaxed">
      {!hideGoal && (
        <p className="flex items-start gap-2 text-[var(--ink-primary)]">
          <Target className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
          <span>
            <strong className="font-semibold">Your goal:</strong> {guide.goal}
          </span>
        </p>
      )}

      {prerequisiteTitle && (
        <p className="rounded-lg bg-[var(--bg-amber-tint)] px-3 py-2 text-[var(--ink-primary)]">
          <strong className="font-semibold">
            This builds on {prerequisiteTitle}.
          </strong>{" "}
          It&apos;s easiest done in order, because it uses what you made
          there.
        </p>
      )}

      <div>
        <p className="font-semibold text-[var(--ink-primary)]">
          Before you start, you&apos;ll need:
        </p>
        <ul className="mt-1 space-y-1">
          {guide.youNeed.map((item) => (
            <li key={item} className="flex gap-2 text-[var(--ink-secondary)]">
              <span aria-hidden="true">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <PlatformHelp
        platform={platform}
        onSelectPlatform={onSelectPlatform}
        capabilities={guide.capabilities}
        notes={guide.platformNotes}
      />

      <div>
        <p className="flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
          <ListChecks className="h-4 w-4 text-[var(--accent-teal)]" />
          The steps
        </p>
        <ol className="mt-2 space-y-3">
          {guide.steps.map((step, index) => {
            const key = `${lessonId}-step-${index}`;
            return (
              <li key={key} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--ink-primary)]">
                    {step.title}
                  </p>
                  {step.why && (
                    <p className="mt-1 rounded-lg bg-[var(--bg-warm-tint)]/65 px-3 py-1.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                      <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                        Why this step:
                      </strong>{" "}
                      {step.why}
                    </p>
                  )}
                  <p className="mt-1.5 text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>

                  {step.visual && (
                    <figure className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-xs">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[var(--bg-canvas)]">
                        <Image
                          src={assetUrl(step.visual.src)}
                          alt={step.visual.alt}
                          fill
                          className="object-contain"
                        />
                      </div>
                      {step.visual.caption && (
                        <figcaption className="px-2 pt-2 text-xs text-[var(--ink-muted)]">
                          {step.visual.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {step.show === "skillPrompt" && linkedSkill && (
                    <button
                      type="button"
                      onClick={() => copy(`${key}-skill`, linkedSkill.copyPromptText)}
                      className={`mt-2 mb-1 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        copiedKey === `${key}-skill`
                          ? "bg-[var(--safety-green-ink)] text-white"
                          : "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                      }`}
                    >
                      {copiedKey === `${key}-skill` ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span aria-live="polite">
                        {copiedKey === `${key}-skill`
                          ? "Copied! Paste it into your chat"
                          : `Copy prompt: ${linkedSkill.plainTitle}`}
                      </span>
                    </button>
                  )}

                  {step.prompt && (
                    <div className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                          {step.show === "skillPrompt" && linkedSkill
                            ? "Then add this"
                            : "Type or paste this"}
                        </span>
                        <button
                          type="button"
                          onClick={() => copy(key, step.prompt)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
                        >
                          {copiedKey === key ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span aria-live="polite">
                            {copiedKey === key ? "Copied" : "Copy"}
                          </span>
                        </button>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-[var(--ink-primary)]">
                        {step.prompt}
                      </p>
                    </div>
                  )}

                  {step.show === "practiceFiles" && (
                    <PracticeFileLinks
                      files={practiceFiles}
                      className="mt-2"
                      label="Practice files (fictional, Green data):"
                    />
                  )}

                  {step.show === "example" && example && (
                    <div className="mt-2">
                      <button
                        type="button"
                        aria-expanded={exampleOpen}
                        onClick={() => setExampleOpen((open) => !open)}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                      >
                        {exampleOpen ? "Hide the example" : "Compare with our example"}
                      </button>
                      {exampleOpen && (
                        <div className="mt-2">
                          <ExamplePanel example={example} />
                        </div>
                      )}
                    </div>
                  )}

                  {step.expect && (
                    <p className="mt-1.5 text-[var(--ink-secondary)]">
                      <strong className="font-semibold text-[var(--safety-green-ink)]">
                        You should see:
                      </strong>{" "}
                      {step.expect}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="space-y-2 rounded-lg bg-[var(--bg-sage-tint)] px-3.5 py-3 text-[var(--ink-primary)]">
        <p className="flex items-start gap-2">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
          <span>
            <strong className="font-semibold">Why this worked:</strong>{" "}
            {guide.whyItMatters}
          </span>
        </p>
        {nextBridge && (
          <p className="border-t border-[var(--accent-teal)]/20 pt-2 pl-6 text-xs font-medium text-[var(--accent-teal-dark)]">
            <strong className="font-semibold">Up next:</strong> {nextBridge}
          </p>
        )}
      </div>

      {guide.stuck.length > 0 && (
        <div>
          <p className="flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
            <LifeBuoy className="h-4 w-4 text-[var(--accent-ochre)]" />
            If you get stuck
          </p>
          <ul className="mt-1 space-y-1.5">
            {guide.stuck.map((item) => (
              <li key={item.problem} className="text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  {item.problem}
                </strong>{" "}
                {item.fix}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
