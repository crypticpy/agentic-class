"use client";

import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  Link2,
  ListChecks,
  PencilLine,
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
import { copyText } from "@/lib/clipboard";
import { getYouTubeId, timestampToSeconds } from "@/lib/youtube";
import {
  ExamplePanel,
  PracticeFileLinks,
  RenameLabels,
  SelfCheck,
} from "../learning-extras";
import { LessonVideo } from "../video";
import { LessonGuide } from "./LessonGuide";

type PanelKey = "watch" | "example" | "check" | "notes";

interface LessonCardProps {
  lesson: LearningLesson;
  resource: ResourceItem;
  linkedSkill?: SkillAsset;
  practiceFiles: PracticeFile[];
  example?: WorkedExample;
  completed: boolean;
  /** True when this is the lesson a "Resume" or shared link points at. */
  focused: boolean;
  /** True for the first unfinished lesson in the path. */
  upNext: boolean;
  note: string;
  selfCheckAnswers: Record<number, number>;
  platform: PlatformId | null;
  /** Title of the lesson whose output this one builds on. */
  prerequisiteTitle?: string;
  onSelectPlatform: (platform: PlatformId) => void;
  onToggleLesson: (lessonId: string, resourceId?: string) => void;
  onJumpToSkill: (slug: string) => void;
  onNoteChange: (lessonId: string, note: string) => void;
  onSelfCheckAnswer: (
    lessonId: string,
    questionIndex: number,
    optionIndex: number
  ) => void;
}

export function LessonCard({
  lesson,
  resource,
  linkedSkill,
  practiceFiles,
  example,
  completed,
  focused,
  upNext,
  note,
  selfCheckAnswers,
  platform,
  prerequisiteTitle,
  onSelectPlatform,
  onToggleLesson,
  onJumpToSkill,
  onNoteChange,
  onSelfCheckAnswer,
}: LessonCardProps) {
  const [playing, setPlaying] = useState(false);
  const [startSeconds, setStartSeconds] = useState(0);
  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null);
  const [copied, setCopied] = useState<"prompt" | "link" | null>(null);
  // The lesson you're on opens with its steps showing; the rest stay tidy
  const [guideToggled, setGuideToggled] = useState<boolean | null>(null);
  const guideOpen = guideToggled ?? ((upNext || focused) && !completed);

  const isVideo = resource.mediaType === "video";
  const videoId = isVideo ? getYouTubeId(resource.url) : null;
  const watchFor = lesson.watchFor ?? [];
  const timestamps = lesson.timestamps ?? [];
  const selfCheck = lesson.selfCheck ?? [];
  const hasWatchPanel =
    watchFor.length > 0 || timestamps.length > 0 || Boolean(lesson.skipNote);
  const answeredCount = selfCheck.filter(
    (_, index) => selfCheckAnswers[index] !== undefined
  ).length;

  function playFrom(seconds: number) {
    setStartSeconds(seconds);
    setPlaying(true);
  }

  async function handleCopy(kind: "prompt" | "link") {
    const text =
      kind === "prompt"
        ? linkedSkill?.copyPromptText
        : `${window.location.origin}${window.location.pathname}#lesson-${lesson.id}`;
    if (!text) return;
    if (await copyText(text)) {
      setCopied(kind);
      setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 2200);
    }
  }

  const guideHasInlinePracticeFiles = Boolean(
    lesson.guide?.steps.some((s) => s.show === "practiceFiles")
  );
  const guideHasInlineExample = Boolean(
    lesson.guide?.steps.some((s) => s.show === "example")
  );

  const panels: { key: PanelKey; label: string; Icon: typeof Eye }[] = [];
  if (hasWatchPanel) {
    panels.push({
      key: "watch",
      label: isVideo ? "What to watch for" : "What to look for",
      Icon: Eye,
    });
  }
  if (example && !(guideOpen && guideHasInlineExample)) {
    panels.push({ key: "example", label: "See an example", Icon: FileText });
  }
  if (selfCheck.length > 0) {
    panels.push({
      key: "check",
      label:
        answeredCount === selfCheck.length
          ? "Quick check ✓"
          : `Quick check (${selfCheck.length} questions)`,
      Icon: HelpCircle,
    });
  }
  panels.push({
    key: "notes",
    label: note.trim() ? "My notes ✓" : "My notes",
    Icon: PencilLine,
  });

  return (
    <div
      id={`lesson-${lesson.id}`}
      className={`scroll-mt-28 rounded-xl border p-4 transition-colors ${
        completed
          ? "border-[#b9d6be] bg-[var(--safety-green-bg)]/45"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      } ${focused ? "ring-2 ring-[var(--accent-terracotta)]/45" : ""}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
              completed
                ? "bg-[var(--safety-green-ink)] text-white"
                : "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]"
            }`}
          >
            {completed ? <Check className="h-3.5 w-3.5" /> : lesson.stepNumber}
          </span>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
              {upNext && (
                <span className="rounded-full bg-[var(--accent-terracotta)] px-2 py-0.5 text-white">
                  Up next
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[var(--accent-terracotta)]">
                <Clock className="h-3 w-3" />~{lesson.watchMinutes}m{" "}
                {isVideo ? "watch" : "read"} + {lesson.practiceMinutes}m practice
              </span>
              <span aria-hidden="true">•</span>
              <span>{resource.creator}</span>
              <span aria-hidden="true">•</span>
              <span
                className={`rounded-full px-2 py-0.5 ${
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

            <h5 className="mt-1 font-editorial text-base font-semibold text-[var(--ink-primary)]">
              {lesson.lessonTitle ?? resource.title}
            </h5>
            {lesson.lessonTitle && (
              <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                {isVideo ? "Video" : "Guide"}: {resource.title}
              </p>
            )}
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {lesson.scenarioHook ?? resource.why}
            </p>
            {lesson.whyBetterThanPlainChat && (
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <strong className="font-semibold text-[var(--accent-teal-dark)]">
                  Why this works better:
                </strong>{" "}
                {lesson.whyBetterThanPlainChat}
              </p>
            )}
            <RenameLabels
              texts={[resource.title, lesson.tryExercise, lesson.bridgingLine]}
              className="mt-1.5"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleLesson(lesson.id, resource.id)}
          aria-pressed={completed}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            completed
              ? "bg-[var(--safety-green-ink)] text-white"
              : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          }`}
        >
          <Check className="h-3.5 w-3.5" />
          <span>{completed ? "Completed" : "Mark Complete"}</span>
        </button>
      </div>

      {lesson.safetyNote && (
        <p className="mt-3 flex items-start gap-2 rounded-lg bg-[var(--safety-yellow-bg)] px-3 py-2 text-sm leading-relaxed text-[var(--safety-yellow-ink)]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong className="font-semibold">Safety note:</strong>{" "}
            {lesson.safetyNote}
          </span>
        </p>
      )}

      {/* Watch → Try it. The video sits beside the exercise, and opens above it while playing. */}
      <div
        className={`mt-3.5 grid gap-3.5 ${
          videoId && !playing ? "sm:grid-cols-[15rem_1fr]" : ""
        }`}
      >
        {videoId && (
          <LessonVideo
            videoId={videoId}
            title={resource.title}
            url={resource.url}
            badge={resource.duration ?? `~${lesson.watchMinutes} min`}
            playing={playing}
            startSeconds={startSeconds}
            onPlay={() => playFrom(0)}
            onClose={() => setPlaying(false)}
          />
        )}

        {/* Hands-On Try Exercise + Actions */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm leading-relaxed">
          {lesson.bridgingLine && (
            <p className="mb-2 text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                How this connects:
              </strong>{" "}
              {lesson.bridgingLine}
            </p>
          )}
          <p className="text-[var(--ink-primary)]">
            <strong className="font-semibold text-[var(--accent-teal-dark)]">
              Try it ({lesson.practiceMinutes} min):
            </strong>{" "}
            {lesson.tryExercise}
          </p>
          <p className="mt-1.5 text-[var(--ink-secondary)]">
            <strong className="font-semibold text-[var(--ink-primary)]">
              Done when:
            </strong>{" "}
            {lesson.takeawayCheck}
          </p>

          {(!videoId || (linkedSkill && !lesson.guide)) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {!videoId && (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{isVideo ? "Watch Video" : "Open Guide"}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {linkedSkill && !lesson.guide && (
                <>
                  <button
                    type="button"
                    onClick={() => handleCopy("prompt")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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
                  <button
                    type="button"
                    onClick={() => onJumpToSkill(linkedSkill.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Wrench className="h-3 w-3 text-[var(--accent-teal)]" />
                    <span>View skill</span>
                  </button>
                </>
              )}
            </div>
          )}

          {!(guideOpen && guideHasInlinePracticeFiles) && (
            <PracticeFileLinks files={practiceFiles} className="mt-3" />
          )}
        </div>
      </div>

      {lesson.guide && (
        <div className="mt-3 rounded-xl border border-[var(--accent-teal)]/30 bg-[var(--bg-canvas)]">
          <button
            type="button"
            onClick={() => setGuideToggled(!guideOpen)}
            aria-expanded={guideOpen}
            aria-controls={`lesson-${lesson.id}-guide`}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-teal-dark)]">
              <ListChecks className="h-4 w-4" />
              {guideOpen
                ? "Step-by-step guide"
                : `Show me how, step by step (${lesson.guide.steps.length} steps)`}
            </span>
            {guideOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
            )}
          </button>
          {guideOpen && (
            <div
              id={`lesson-${lesson.id}-guide`}
              className="border-t border-[var(--border-subtle)] px-4 py-4"
            >
              <LessonGuide
                lessonId={lesson.id}
                guide={lesson.guide}
                nextBridge={lesson.nextBridge}
                hideGoal
                prerequisiteTitle={prerequisiteTitle}
                linkedSkill={linkedSkill}
                practiceFiles={practiceFiles}
                example={example}
                platform={platform}
                onSelectPlatform={onSelectPlatform}
              />
            </div>
          )}
        </div>
      )}

      {/* Extras stay tucked away until asked for */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {panels.map(({ key, label, Icon }) => {
          const open = openPanel === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setOpenPanel(open ? null : key)}
              aria-expanded={open}
              aria-controls={`lesson-${lesson.id}-panel`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                open
                  ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
              {open ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => handleCopy("link")}
          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
        >
          <Link2 className="h-3.5 w-3.5" />
          <span aria-live="polite">
            {copied === "link" ? "Link copied" : "Copy link to this lesson"}
          </span>
        </button>
      </div>

      {openPanel && (
        <div
          id={`lesson-${lesson.id}-panel`}
          className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
        >
          {openPanel === "watch" && (
            <div className="space-y-3">
              {watchFor.length > 0 && (
                <ul className="space-y-1.5">
                  {watchFor.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-[var(--ink-primary)]"
                    >
                      <span aria-hidden="true" className="text-[var(--accent-teal)]">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {timestamps.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    {videoId ? "Jump to the parts that matter" : "Key moments"}
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-2">
                    {timestamps.map((stamp) => (
                      <li key={`${stamp.start}-${stamp.label}`}>
                        {videoId ? (
                          <button
                            type="button"
                            onClick={() => playFrom(timestampToSeconds(stamp.start))}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-left text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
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
                <p className="text-sm text-[var(--ink-secondary)]">
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Short on time?
                  </strong>{" "}
                  {lesson.skipNote}
                </p>
              )}
            </div>
          )}

          {openPanel === "example" && example && <ExamplePanel example={example} />}

          {openPanel === "check" && (
            <SelfCheck
              idPrefix={lesson.id}
              questions={selfCheck}
              answers={selfCheckAnswers}
              onAnswer={(q, o) => onSelfCheckAnswer(lesson.id, q, o)}
            />
          )}

          {openPanel === "notes" && (
            <div>
              <label
                htmlFor={`lesson-${lesson.id}-note`}
                className="block text-sm font-semibold text-[var(--ink-primary)]"
              >
                Your notes for this lesson
              </label>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                Saved in this browser only, and included in your progress
                summary. Keep Yellow and Red work details out.
              </p>
              <textarea
                id={`lesson-${lesson.id}-note`}
                rows={4}
                value={note}
                onChange={(e) => onNoteChange(lesson.id, e.target.value)}
                placeholder="What you tried, what worked, what you'd do differently next time..."
                className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
