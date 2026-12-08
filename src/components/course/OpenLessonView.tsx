"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Check,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
  Link2,
  PencilLine,
  PlayCircle,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import type {
  LearningLesson,
  PlatformId,
  PracticeFile,
  ResourceItem,
  SkillAsset,
  WorkedExample,
} from "@/lib/types";
import { BASE_PATH } from "@/lib/assetUrl";
import { copyText } from "@/lib/clipboard";
import { getYouTubeId, timestampToSeconds } from "@/lib/youtube";
import {
  ExamplePanel,
  PracticeFileLinks,
  RenameLabels,
  SelfCheck,
} from "../learning-extras";
import { LessonVideo } from "../video";
import { LessonGuide } from "../library/LessonGuide";

interface OpenLessonViewProps {
  /** e.g., "Part 1 · Screen 1.2" */
  screenLabel: string;
  lesson: LearningLesson;
  resource: ResourceItem;
  linkedSkill?: SkillAsset;
  practiceFiles: PracticeFile[];
  example?: WorkedExample;
  completed: boolean;
  note: string;
  selfCheckAnswers: Record<number, number>;
  platform: PlatformId | null;
  prerequisiteTitle?: string;
  onSelectPlatform: (platform: PlatformId) => void;
  onToggleLesson?: (lessonId: string, resourceId?: string) => void;
  onJumpToSkill?: (slug: string) => void;
  onNoteChange: (lessonId: string, note: string) => void;
  onSelfCheckAnswer: (
    lessonId: string,
    questionIndex: number,
    optionIndex: number
  ) => void;
}

/**
 * Single-screen, fully open lesson layout (zero collapsed steps, zero hidden checks).
 * Teaching flow: Story Hook -> Hands-On Guide (with diagrams & why per step) -> Quick Check
 * -> Supporting Video / Guide openly at the bottom -> My Notes.
 */
export function OpenLessonView({
  screenLabel,
  lesson,
  resource,
  linkedSkill,
  practiceFiles,
  example,
  completed,
  note,
  selfCheckAnswers,
  platform,
  prerequisiteTitle,
  onSelectPlatform,
  onNoteChange,
  onSelfCheckAnswer,
}: OpenLessonViewProps) {
  const pathname = usePathname();
  const [playing, setPlaying] = useState(false);
  const [startSeconds, setStartSeconds] = useState(0);
  const [copied, setCopied] = useState<"prompt" | "link" | null>(null);

  const isVideo = resource.mediaType === "video";
  const videoId = isVideo ? getYouTubeId(resource.url) : null;
  const watchFor = lesson.watchFor ?? [];
  const timestamps = lesson.timestamps ?? [];
  const selfCheck = lesson.selfCheck ?? [];
  const isReadingFirst =
    !isVideo &&
    /read|skim|not optional/i.test(
      `${lesson.guide?.steps[0]?.title ?? ""} ${lesson.guide?.steps[0]?.detail ?? ""}`
    );
  const isLongClippedVideo = Boolean(
    videoId &&
      timestamps.length > 0 &&
      resource.duration &&
      /\d+\s*h/i.test(resource.duration)
  );
  const defaultPlayStartSeconds = isLongClippedVideo
    ? timestampToSeconds(timestamps[0].start)
    : 0;
  const videoBadge = isLongClippedVideo
    ? lesson.id === "d-3-cursor-noncoders"
      ? "Watch 23:59 to 34:00 (10m clip)"
      : `Starts at ${timestamps[0].start} (~${lesson.watchMinutes}m clip)`
    : resource.duration ?? `~${lesson.watchMinutes} min`;

  const guideHasInlinePracticeFiles = Boolean(
    lesson.guide?.steps.some((s) => s.show === "practiceFiles")
  );
  const guideHasInlineExample = Boolean(
    lesson.guide?.steps.some((s) => s.show === "example")
  );

  function playFrom(seconds: number) {
    setStartSeconds(seconds);
    setPlaying(true);
  }

  async function handleCopy(kind: "prompt" | "link") {
    const baseRoute = pathname?.includes("/build-an-app")
      ? "/build-an-app"
      : "/learn";
    const trailingSlash = window.location.pathname.endsWith("/") ? "/" : "";
    const text =
      kind === "prompt"
        ? linkedSkill?.copyPromptText
        : `${window.location.origin}${BASE_PATH}${baseRoute}${trailingSlash}?screen=${encodeURIComponent(lesson.id)}`;
    if (!text) return;
    if (await copyText(text)) {
      setCopied(kind);
      setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 2200);
    }
  }

  return (
    <article className="space-y-6">
      {/* 1. Lesson Header & Cedar Hollow Context */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 ${
          completed
            ? "border-[#b9d6be] bg-[var(--safety-green-bg)]/45"
            : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
              <span className="uppercase tracking-widest text-[var(--accent-terracotta)]">
                {screenLabel}
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-teal-dark)]">
                <Clock className="h-3.5 w-3.5" />~{lesson.practiceMinutes}m
                hands-on
                {lesson.watchMinutes > 0
                  ? isVideo
                    ? ` (+ ~${lesson.watchMinutes}m optional video below)`
                    : isReadingFirst
                      ? ` (+ ~${lesson.watchMinutes}m required reading)`
                      : ` (+ ~${lesson.watchMinutes}m reading below)`
                  : ""}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  lesson.safetyLevel === "green"
                    ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                    : "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
                }`}
              >
                {lesson.safetyLevel === "green"
                  ? "Green data practice"
                  : "Yellow work tool"}
              </span>
            </div>

            <h2 className="mt-2 font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              {lesson.lessonTitle ?? resource.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {lesson.scenarioHook ?? resource.why}
            </p>

            {lesson.whyBetterThanPlainChat && (
              <p className="mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                <strong className="font-semibold text-[var(--accent-teal-dark)]">
                  Why this beats plain chat:
                </strong>{" "}
                {lesson.whyBetterThanPlainChat}
              </p>
            )}

            <RenameLabels
              texts={[resource.title, lesson.tryExercise, lesson.bridgingLine]}
              className="mt-2"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy("link")}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span aria-live="polite">
                {copied === "link" ? "Link copied" : "Copy link"}
              </span>
            </button>
          </div>
        </div>

        {lesson.safetyNote && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--safety-yellow-bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--safety-yellow-ink)]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <strong className="font-semibold">Safety note:</strong>{" "}
              {lesson.safetyNote}
            </span>
          </p>
        )}
      </div>

      {/* 2. Hands-On Step-by-Step Guide (ALWAYS OPEN) */}
      <div className="editorial-card p-5 sm:p-7">
        {lesson.bridgingLine && (
          <p className="mb-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            <strong className="font-semibold text-[var(--ink-primary)]">
              How this connects:
            </strong>{" "}
            {lesson.bridgingLine}
          </p>
        )}

        {isReadingFirst && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-warm-tint)]/75 px-4 py-3">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Required Short Reading (Used in Step 1)</span>
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                {resource.title}{" "}
                <span className="font-normal text-[var(--ink-muted)]">
                  ({resource.creator}
                  {lesson.watchMinutes > 0 ? ` · ~${lesson.watchMinutes}m` : ""})
                </span>
              </p>
            </div>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Open Official Guide</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        {lesson.guide ? (
          <LessonGuide
            lessonId={lesson.id}
            guide={lesson.guide}
            nextBridge={lesson.nextBridge}
            prerequisiteTitle={prerequisiteTitle}
            linkedSkill={linkedSkill}
            practiceFiles={practiceFiles}
            example={example}
            platform={platform}
            onSelectPlatform={onSelectPlatform}
            defaultOpenExample={false}
          />
        ) : (
          <div className="space-y-3 text-sm leading-relaxed">
            <p className="text-[var(--ink-primary)]">
              <strong className="font-semibold text-[var(--accent-teal-dark)]">
                Try it ({lesson.practiceMinutes} min):
              </strong>{" "}
              {lesson.tryExercise}
            </p>
            <p className="text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Done when:
              </strong>{" "}
              {lesson.takeawayCheck}
            </p>
            {linkedSkill && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy("prompt")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    copied === "prompt"
                      ? "bg-[var(--safety-green-ink)] text-white"
                      : "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                  }`}
                >
                  {copied === "prompt" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span aria-live="polite">
                    {copied === "prompt"
                      ? "Copied! Paste it into your chat"
                      : `Copy prompt: ${linkedSkill.plainTitle}`}
                  </span>
                </button>
                <Link
                  href={`/skills?skill=${encodeURIComponent(linkedSkill.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Wrench className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>View checklist</span>
                  <ExternalLink className="h-3 w-3 text-[var(--ink-muted)]" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Practice files & worked example shown openly if not already inline inside a step */}
        {!guideHasInlinePracticeFiles && practiceFiles.length > 0 && (
          <PracticeFileLinks files={practiceFiles} className="mt-5" />
        )}

        {example && !guideHasInlineExample && (
          <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
            <ExamplePanel example={example} />
          </div>
        )}

        {linkedSkill && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs">
            <span className="text-[var(--ink-secondary)]">
              Paired Reusable Checklist:{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {linkedSkill.plainTitle}
              </strong>{" "}
              (<code className="font-mono">{linkedSkill.slug}/SKILL.md</code>)
            </span>
            <Link
              href={`/skills?skill=${encodeURIComponent(linkedSkill.slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-teal-dark)] hover:underline"
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>Open in Reusable Checklists</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* 3. Quick Check (always open, zero hidden clicks) */}
      {selfCheck.length > 0 && (
        <div className="editorial-card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-[var(--accent-teal)]" />
            <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              Quick Check ({selfCheck.length} short questions)
            </h3>
          </div>
          <SelfCheck
            idPrefix={lesson.id}
            questions={selfCheck}
            answers={selfCheckAnswers}
            onAnswer={(q, o) => onSelfCheckAnswer(lesson.id, q, o)}
          />
        </div>
      )}

      {/* 4. Supporting Video or Official Guide */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/45 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              {isVideo ? (
                <PlayCircle className="h-4 w-4" />
              ) : (
                <BookOpen className="h-4 w-4" />
              )}
              <span>
                {isVideo
                  ? "Want to see this in action? Supporting Video"
                  : isReadingFirst
                    ? "Required Short Reading (Used in Step 1)"
                    : "Want to dig deeper? Supporting Guide"}
              </span>
            </p>
            <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              {resource.title}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {isReadingFirst ? (
                <>
                  Read this short guide from{" "}
                  <strong className="font-semibold text-[var(--ink-secondary)]">
                    {resource.creator}
                  </strong>
                  {resource.duration ? ` (${resource.duration})` : ""} for Step
                  1 above before finishing the exercise.
                </>
              ) : (
                <>
                  Now that you&apos;ve walked through the steps above,{" "}
                  {isVideo ? "watch" : "skim"}{" "}
                  <strong className="font-semibold text-[var(--ink-secondary)]">
                    {resource.creator}
                  </strong>
                  {resource.duration ? ` (${resource.duration})` : ""} for a
                  real walkthrough and extra tips.
                </>
              )}
            </p>
          </div>
        </div>

        <div
          className={`mt-4 grid gap-4 ${
            videoId && !playing ? "md:grid-cols-[20rem_1fr]" : ""
          }`}
        >
          {videoId ? (
            <LessonVideo
              videoId={videoId}
              title={resource.title}
              url={resource.url}
              badge={videoBadge}
              playing={playing}
              startSeconds={startSeconds}
              onPlay={() => playFrom(defaultPlayStartSeconds)}
              onClose={() => setPlaying(false)}
            />
          ) : (
            <div>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isVideo ? "Open Video" : "Open Official Guide"}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}

          <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            {watchFor.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  {isVideo ? "What to watch for" : "What to look for"}
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  {watchFor.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[var(--accent-teal)]"
                      >
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {timestamps.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  {videoId ? "Jump straight to the key moments" : "Key moments"}
                </p>
                <ul className="mt-1.5 flex flex-wrap gap-2">
                  {timestamps.map((stamp) => (
                    <li key={`${stamp.start}-${stamp.label}`}>
                      {videoId ? (
                        <button
                          type="button"
                          onClick={() =>
                            playFrom(timestampToSeconds(stamp.start))
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-left text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                        >
                          <span className="font-mono font-semibold text-[var(--accent-terracotta-dark)]">
                            {stamp.start}
                          </span>
                          <span>{stamp.label}</span>
                        </button>
                      ) : (
                        <span className="text-xs text-[var(--ink-secondary)]">
                          <span className="font-mono font-semibold">
                            {stamp.start}
                          </span>{" "}
                          {stamp.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lesson.skipNote && (
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Short on time?
                </strong>{" "}
                {lesson.skipNote}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 5. My Notes (always open, compact) */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <label
          htmlFor={`lesson-${lesson.id}-note`}
          className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]"
        >
          <PencilLine className="h-4 w-4 text-[var(--accent-teal)]" />
          <span>My notes for this lesson (optional)</span>
        </label>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          Saved in this browser only and included in your printable progress
          summary. Keep Yellow and Red work details out.
        </p>
        <textarea
          id={`lesson-${lesson.id}-note`}
          rows={3}
          value={note}
          onChange={(e) => onNoteChange(lesson.id, e.target.value)}
          placeholder="What you tried, what worked, or what you want to bring back to your team..."
          className="mt-2.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
        />
      </div>
    </article>
  );
}
