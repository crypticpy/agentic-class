"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ClipboardCheck,
  Code2,
  Copy,
  Download,
  Eye,
  FolderCog,
  Hammer,
  Lightbulb,
  MessagesSquare,
  PencilRuler,
  PlayCircle,
  Printer,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";
import type {
  GuidedSection,
  SectionScreen,
  SectionUnit,
} from "@/lib/guidedSection";
import type { PortalData } from "@/lib/portalData";
import type { PracticeFile } from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { assetUrl } from "@/lib/assetUrl";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { PlatformHelp } from "./PlatformHelp";
import { AgentToolCompare, AgentToolHelp } from "./AgentToolHelp";
import { EditorialFigure } from "./EditorialDiagrams";
import { ExamplePanel, PracticeFileLinks } from "./learning-extras";

interface GuidedSectionPlayerProps {
  section: GuidedSection;
  data: PortalData;
}

const PROJECT_LOOP_STEPS = [
  { id: "house-rules", label: "1. Rules (1.1)" },
  { id: "plan-first", label: "2. Plan (1.2)" },
  { id: "build-small", label: "3. Build (1.3)" },
  { id: "undo-save", label: "4. Save (1.4)" },
  { id: "check-the-build", label: "5. Check (2.3)" },
] as const;

/** Shared page for Put AI to Work and Build Bigger Projects. */
export function GuidedSectionPlayer({ section, data }: GuidedSectionPlayerProps) {
  const { state, hydrated, setPlatform, setAgentTool, toggleAppStep } =
    useLearningProgress();
  const searchParams = useSearchParams();
  const screenParam = searchParams.get("screen");
  const ALL_SCREENS = section.screens;
  const [activeScreenId, setActiveScreenId] = useState(ALL_SCREENS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  /** Polite note shown when a ?screen= link names a screen that no longer exists. */
  const [movedNote, setMovedNote] = useState<string | null>(null);
  const didMountRef = useRef(false);
  /** The screen shown when the address has no ?screen= in it. */
  const landingIdRef = useRef(ALL_SCREENS[0].id);
  const didResumeRef = useRef(false);

  // Open the screen named in the link, or resume at the first unfinished screen on first load.
  // Also syncs whenever Next.js searchParams change (e.g., clicking section breadcrumb or top nav).
  useEffect(() => {
    if (!hydrated) return;
    if (screenParam && ALL_SCREENS.some((s) => s.id === screenParam)) {
      didResumeRef.current = true;
      setActiveScreenId(screenParam);
      setCopiedKey(null);
      setMovedNote(null);
      return;
    }
    let targetId = ALL_SCREENS[0].id;
    if (!didResumeRef.current) {
      didResumeRef.current = true;
      const firstUnfinished = ALL_SCREENS.find(
        (s) => !state.completedAppSteps.includes(section.progressKey(s.id))
      );
      if (firstUnfinished && section.countDone(state.completedAppSteps) > 0) {
        landingIdRef.current = firstUnfinished.id;
        targetId = firstUnfinished.id;
      }
    }
    setActiveScreenId(targetId);
    setCopiedKey(null);
    setMovedNote(screenParam ? movedNoteFor(targetId) : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, screenParam]);

  // The browser's Back and Forward buttons move between screens.
  useEffect(() => {
    function onPopState() {
      const wanted = new URLSearchParams(window.location.search).get("screen");
      const known = Boolean(wanted && ALL_SCREENS.some((s) => s.id === wanted));
      const targetId = known && wanted ? wanted : landingIdRef.current;
      setActiveScreenId(targetId);
      setMovedNote(wanted && !known ? movedNoteFor(targetId) : null);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [ALL_SCREENS]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [activeScreenId]);

  const skillMap = useMemo(
    () => new Map(data.skills.map((s) => [s.slug, s])),
    [data.skills]
  );
  const practiceMap = useMemo(
    () => new Map(data.practiceFiles.map((f) => [f.id, f])),
    [data.practiceFiles]
  );
  const exampleMap = useMemo(
    () => new Map(data.examples.map((e) => [e.id, e])),
    [data.examples]
  );

  const activeIndex = Math.max(
    0,
    ALL_SCREENS.findIndex((s) => s.id === activeScreenId)
  );
  const screen = ALL_SCREENS[activeIndex];
  const unit = section.unitForScreen(screen.id);
  const prevScreen = activeIndex > 0 ? ALL_SCREENS[activeIndex - 1] : null;
  const nextScreen =
    activeIndex < ALL_SCREENS.length - 1
      ? ALL_SCREENS[activeIndex + 1]
      : null;

  const isDone = (s: SectionScreen) =>
    state.completedAppSteps.includes(section.progressKey(s.id));
  const doneCount = section.countDone(state.completedAppSteps);
  const screenDone = isDone(screen);

  function unitTabLabel(u: SectionUnit) {
    return `${
      u.shiftNumber && section.unitWord
        ? `${section.unitWord} ${u.shiftNumber} · `
        : ""
    }${u.shortLabel}`;
  }

  function movedNoteFor(id: string) {
    const target = ALL_SCREENS.find((s) => s.id === id) ?? ALL_SCREENS[0];
    const name =
      target.kind === "capstone"
        ? target.shortLabel
        : `Screen ${target.shortLabel}`;
    return `That link has moved. Showing ${name} instead.`;
  }

  function selectScreen(id: string) {
    if (id === activeScreenId) return;
    setActiveScreenId(id);
    setCopiedKey(null);
    setMovedNote(null);
    const url = new URL(window.location.href);
    url.searchParams.set("screen", id);
    window.history.pushState(null, "", url.toString());
  }

  async function copy(key: string, text: string) {
    if (await copyText(text)) {
      setCopiedKey(key);
      window.setTimeout(
        () => setCopiedKey((current) => (current === key ? null : current)),
        2000
      );
    }
  }

  const skill = screen.skillSlug ? skillMap.get(screen.skillSlug) : undefined;
  const example = screen.worked?.exampleId
    ? exampleMap.get(screen.worked.exampleId)
    : undefined;
  const allPracticeFiles = (screen.worked?.practiceFileIds ?? [])
    .map((id) => practiceMap.get(id))
    .filter((f): f is PracticeFile => Boolean(f));
  const practiceFiles = allPracticeFiles.filter(
    (f) => !f.id.endsWith("-answer-key")
  );
  const answerKeyFiles = allPracticeFiles.filter((f) =>
    f.id.endsWith("-answer-key")
  );
  const coachPrompt = section.buildCoachPrompt(screen);
  const isFirstScreen = activeIndex === 0;
  const isFolderToolsSection = section.route === "/build-bigger-projects";
  const isProjectLoopScreen =
    isFolderToolsSection &&
    PROJECT_LOOP_STEPS.some((step) => step.id === screen.id);
  const workedPromptLabel =
    section.route === "/put-ai-to-work"
      ? practiceFiles.length > 0
        ? "Example prompt (run with the Cedar Hollow practice files)"
        : "Example prompt"
      : isFolderToolsSection
        ? screen.id === "empirical-feedback-loops" ||
          (screen.kind !== "capstone" &&
            (screen.toolTopics ?? []).length === 0 &&
            practiceFiles.length === 0)
          ? "Example prompt"
          : "Example prompt (for the practice folder)"
        : section.workedPromptLabel;
  // "Build" is the HeaderNav pillar for both routes; it has no page of its own.
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Build" },
    { label: section.title, href: section.route },
    { label: unit.shortLabel },
    { label: screen.shortLabel },
  ];

  return (
    <SiteFrame
      breadcrumbs={breadcrumbs}
      progressState={state}
      hydrated={hydrated}
      hideProgressBar
    >
      {({ openTranslator }) => (
        <div>
          {/* Top rail: title, progress, sibling stage switcher, units, screens */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    {section.eyebrow}
                  </p>
                  <h1 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                    {section.title}
                  </h1>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end print:hidden">
                  <nav
                    aria-label="Build tracks"
                    className="hidden flex-wrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1 text-xs font-semibold lg:inline-flex print:hidden"
                  >
                    {section.route === "/put-ai-to-work" ? (
                      <span
                        aria-current="page"
                        className="inline-flex cursor-default items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-white"
                      >
                        <BriefcaseBusiness className="h-3.5 w-3.5" />
                        <span>Advanced Workflows</span>
                      </span>
                    ) : (
                      <Link
                        href="/put-ai-to-work"
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                      >
                        <BriefcaseBusiness className="h-3.5 w-3.5" />
                        <span>Advanced Workflows</span>
                      </Link>
                    )}
                    <Link
                      href="/build-an-app"
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Build a Starter App</span>
                    </Link>
                    {isFolderToolsSection ? (
                      <span
                        aria-current="page"
                        className="inline-flex cursor-default items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-white"
                      >
                        <FolderCog className="h-3.5 w-3.5" />
                        <span>Folder-Based AI Tools</span>
                      </span>
                    ) : (
                      <Link
                        href="/build-bigger-projects"
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                      >
                        <FolderCog className="h-3.5 w-3.5" />
                        <span>Folder-Based AI Tools</span>
                      </Link>
                    )}
                  </nav>
                  <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                    {hydrated ? doneCount : 0} of {section.screenTotal} screens
                    marked done
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label={section.unitWord ? `${section.unitWord}s` : "Units"}
                onKeyDown={onTabListKeyDown}
                className="mt-3 hidden flex-wrap gap-1.5 lg:flex print:hidden"
              >
                {section.liveUnits.map((u) => {
                  const selected = u.id === unit.id;
                  const screens = u.screens ?? [];
                  const done = screens.filter(isDone).length;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectScreen(screens[0].id)}
                      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
                          : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {unitTabLabel(u)}
                      {hydrated && screens.length > 1 && (
                        <span className="ml-1.5 opacity-80">
                          {done}/{screens.length}
                        </span>
                      )}
                      {hydrated && screens.length === 1 && done === 1 && (
                        <Check
                          className={`ml-1.5 h-3 w-3 ${
                            selected ? "text-white" : "text-[var(--safety-green-ink)]"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {(unit.screens ?? []).length > 1 && (
                <nav
                  aria-label={`Screens in ${unit.title}`}
                  className="mt-2.5 hidden flex-wrap gap-1.5 lg:flex print:hidden"
                >
                  {(unit.screens ?? []).map((s) => {
                    const selected = s.id === screen.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-current={selected ? "page" : undefined}
                        onClick={() => selectScreen(s.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          selected
                            ? "border-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {hydrated && isDone(s) && (
                          <Check className="h-3 w-3 text-[var(--safety-green-ink)]" />
                        )}
                        <span>{s.shortLabel}</span>
                      </button>
                    );
                  })}
                </nav>
              )}

              {/* Below lg: one compact control instead of unit tabs and screen chips */}
              <div className="mt-3 lg:hidden print:hidden">
                <label
                  htmlFor="guided-screen-jump"
                  className="text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Jump to a screen
                </label>
                <select
                  id="guided-screen-jump"
                  value={screen.id}
                  onChange={(e) => selectScreen(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                >
                  {section.liveUnits.map((u) => (
                    <optgroup key={u.id} label={unitTabLabel(u)}>
                      {(u.screens ?? []).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.shortLabel}
                          {hydrated && isDone(s) ? " (done)" : ""}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
            {movedNote && (
              <p
                role="status"
                className="mb-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)]"
              >
                {movedNote}
              </p>
            )}
            {isFolderToolsSection && (
              <p
                role="note"
                className="mb-5 flex items-center gap-2 rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75 px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)]"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
                <span>
                  Personal computer + Green (made-up) data only · Never install
                  folder tools on a work laptop without IT approval.
                </span>
              </p>
            )}
            {isFirstScreen && (
              <Welcome section={section} onOpenTranslator={openTranslator} />
            )}

            {/* Screen header */}
            <header>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  {screen.kind === "capstone"
                    ? "Final project"
                    : `Screen ${screen.label}`}{" "}
                  · about {screen.minutes} minutes
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)] print:hidden"
                >
                  <Printer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Print / Save Screen PDF</span>
                </button>
              </div>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                {screen.title}
              </h2>
              {unit.summary && (unit.screens?.[0]?.id === screen.id) && (
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {unit.summary}
                </p>
              )}
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-[var(--bg-sage-tint)] px-4 py-3 text-sm text-[var(--ink-primary)]">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                <span>
                  <strong className="font-semibold">You leave with:</strong>{" "}
                  {screen.leaveWith}
                </span>
              </p>
            </header>

            {/* 1. The idea */}
            <Section icon={<Lightbulb className="h-4 w-4" />} title="The idea">
              <div className="space-y-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {screen.idea.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              {isProjectLoopScreen && screen.id === "house-rules" && (
                <ProjectLoopBar
                  activeScreenId={screen.id}
                  onSelect={selectScreen}
                />
              )}
              {screen.images && screen.images.length > 0 && (
                <div className="mt-5 space-y-4">
                  {screen.images.map((img) => (
                    <EditorialFigure
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                    />
                  ))}
                </div>
              )}
              {screen.visual === "translations" && (
                <TranslationsTable section={section} />
              )}
              {isFolderToolsSection && screen.id === "pick-and-setup" && (
                <AgentToolCompare className="mt-5" />
              )}
              {isProjectLoopScreen && screen.id === "check-the-build" && (
                <ProjectLoopBar
                  activeScreenId={screen.id}
                  onSelect={selectScreen}
                />
              )}
            </Section>

            {/* 2. Worked example */}
            {screen.worked && (
              <Section icon={<Eye className="h-4 w-4" />} title={section.workedTitle}>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {screen.worked.intro}
                </p>
                {practiceFiles.length > 0 && (
                  <PracticeFileLinks
                    files={practiceFiles}
                    className="mt-3"
                    label="Practice files for this example (Green data: made up, safe to use anywhere):"
                  />
                )}
                {answerKeyFiles.length > 0 && (
                  <div className="mt-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-amber-tint)]/45 px-3.5 py-2.5">
                    <PracticeFileLinks
                      files={answerKeyFiles}
                      label="For you only (do not upload to AI or put inside your agent folder):"
                    />
                  </div>
                )}
                <PromptBox
                  className="mt-4"
                  label={workedPromptLabel}
                  text={screen.worked.prompt}
                  copied={copiedKey === "worked"}
                  onCopy={() => copy("worked", screen.worked!.prompt)}
                />
                {example && (
                  <details
                    key={`example-${screen.id}`}
                    className="group mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <summary className="cursor-pointer text-sm font-semibold text-[var(--accent-teal-dark)]">
                      See the finished example
                    </summary>
                    <div className="mt-3">
                      <ExamplePanel example={example} />
                    </div>
                  </details>
                )}
              </Section>
            )}

            {/* 3. Try it on your own work */}
            <Section
              icon={<PencilRuler className="h-4 w-4" />}
              title="Now try it on your own work"
            >
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {section.briefIntro}
              </p>
              <p className="mt-3 text-[15px] font-semibold text-[var(--ink-primary)]">
                {screen.brief.goal}
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    Done looks like
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                    {screen.brief.done.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safety-green-ink)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    Checkpoints along the way
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
                    {screen.brief.checkpoints.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <details
                key={`hints-${screen.id}`}
                className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[var(--accent-teal-dark)]">
                  Need a hint?
                </summary>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
                  {screen.brief.hints.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </Section>

            {/* 4. Coach prompt */}
            <Section
              icon={<MessagesSquare className="h-4 w-4" />}
              title="Let your AI coach you"
            >
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {section.coachIntro ??
                  "Paste this into your AI tool and it will walk you through the job one step at a time, asking what you already know and handing each step back to you."}
              </p>
              <PromptBox
                className="mt-3"
                label={
                  isFolderToolsSection
                    ? "Coach prompt (paste in ordinary chat, NOT your folder tool)"
                    : "Coach prompt"
                }
                variant={isFolderToolsSection ? "coach-separate" : "default"}
                text={coachPrompt}
                copied={copiedKey === "coach"}
                onCopy={() => copy("coach", coachPrompt)}
              />
              {skill && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm">
                  <p className="text-xs text-[var(--ink-muted)]">
                    Want to reuse this pattern next month without step-by-step
                    coaching? Use this Saved Checklist:
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)]">
                      <Wrench className="h-3.5 w-3.5" />
                      <strong className="font-semibold text-[var(--ink-primary)]">
                        {skill.plainTitle}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => copy("skill", skill.copyPromptText)}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] print:hidden"
                    >
                      {copiedKey === "skill" ? (
                        <Check className="h-3 w-3 text-[var(--safety-green-ink)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span aria-live="polite">
                        {copiedKey === "skill" ? "Copied" : "Copy as Prompt"}
                      </span>
                    </button>
                    <a
                      href={skill.downloadUrl}
                      download={`${skill.slug}-SKILL.md`}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] print:hidden"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download SKILL.md</span>
                    </a>
                    <a
                      href={skill.zipUrl}
                      download={`${skill.slug}.zip`}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] print:hidden"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download .zip (Claude)</span>
                    </a>
                    <Link
                      href="/skills"
                      className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 print:hidden"
                    >
                      Browse all skills
                    </Link>
                  </div>
                </div>
              )}
            </Section>

            {/* 5. Check the work */}
            <Section
              icon={<ClipboardCheck className="h-4 w-4" />}
              title={`Check the work: ${screen.check.title}`}
              tone="amber"
            >
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {screen.check.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Section>

            {/* 6. On your tool */}
            {(screen.capabilities.length > 0 ||
              (screen.toolTopics ?? []).length > 0 ||
              screen.fallback) && (
              <div className="mt-8">
                {(screen.toolTopics ?? []).length > 0 && (
                  <AgentToolHelp
                    tool={state.agentTool}
                    onSelectTool={setAgentTool}
                    topics={screen.toolTopics ?? []}
                    hideChooserHint={screen.id === "pick-and-setup"}
                  />
                )}
                {screen.capabilities.length > 0 && (
                  <PlatformHelp
                    platform={state.platform}
                    onSelectPlatform={setPlatform}
                    capabilities={screen.capabilities}
                  />
                )}
                {screen.fallback && (
                  <p className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      Plan B:
                    </strong>{" "}
                    {screen.fallback}
                  </p>
                )}
              </div>
            )}

            {/* 7. In your department */}
            <details
              key={`dept-${screen.id}`}
              className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                <Building2 className="h-4 w-4 text-[var(--accent-teal)]" />
                <span>{section.departmentsTitle}</span>
              </summary>
              <dl className="mt-3 space-y-3 text-sm">
                {section.departments.filter((d) => screen.departments[d.id]).map(
                  (d) => (
                    <div key={d.id}>
                      <dt className="font-semibold text-[var(--ink-primary)]">
                        {d.label}
                      </dt>
                      <dd className="text-[var(--ink-secondary)]">
                        {screen.departments[d.id]}
                      </dd>
                    </div>
                  )
                )}
              </dl>
            </details>

            {screen.buildsOn.length > 0 && (
              <p className="mt-4 text-xs text-[var(--ink-muted)]">
                Builds on:{" "}
                {screen.buildsOn.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && " · "}
                    <Link
                      href={link.href}
                      className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}

            {!nextScreen && <ComingNext section={section} />}

            {/* Back / Mark done / Next */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 print:hidden">
              {prevScreen ? (
                <button
                  type="button"
                  onClick={() => selectScreen(prevScreen.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back: {prevScreen.shortLabel}</span>
                </button>
              ) : (
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleAppStep(section.progressKey(screen.id))}
                  aria-pressed={screenDone}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                    screenDone
                      ? "bg-[var(--safety-green-ink)] text-white"
                      : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{screenDone ? "Done" : "Mark this screen done"}</span>
                </button>
                {nextScreen && (
                  <button
                    type="button"
                    onClick={() => selectScreen(nextScreen.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-terracotta-dark)]"
                  >
                    <span>Next: {nextScreen.shortLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}

function Section({
  icon,
  title,
  tone = "plain",
  children,
}: {
  icon: ReactNode;
  title: string;
  tone?: "plain" | "amber";
  children: ReactNode;
}) {
  return (
    <section
      className={`mt-8 rounded-2xl border p-5 sm:p-6 ${
        tone === "amber"
          ? "border-[var(--border-strong)] bg-[var(--bg-amber-tint)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      }`}
    >
      <h3 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
        <span className="text-[var(--accent-teal)]">{icon}</span>
        <span>{title}</span>
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function PromptBox({
  label,
  text,
  copied,
  onCopy,
  variant = "default",
  className = "",
}: {
  label: string;
  text: string;
  copied: boolean;
  onCopy: () => void;
  variant?: "default" | "coach-separate";
  className?: string;
}) {
  const isSeparateCoach = variant === "coach-separate";
  return (
    <div
      className={`rounded-xl border ${
        isSeparateCoach
          ? "border-[var(--accent-ochre)]/60 bg-[var(--bg-sage-tint)]/55"
          : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-2 border-b px-3.5 py-2 ${
          isSeparateCoach
            ? "rounded-t-xl border-[var(--accent-ochre)]/35 bg-[var(--bg-amber-tint)]/75"
            : "border-[var(--border-subtle)]"
        }`}
      >
        <p
          className={`text-xs font-semibold uppercase tracking-wide ${
            isSeparateCoach
              ? "text-[var(--ink-primary)]"
              : "text-[var(--ink-muted)]"
          }`}
        >
          {label}
        </p>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)] print:hidden"
        >
          {copied ? (
            <Check className="h-3 w-3" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap px-3.5 py-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)] print:max-h-none print:overflow-visible">
        {text}
      </pre>
    </div>
  );
}

/** Shown once, above the first screen. */
function Welcome({
  section,
  onOpenTranslator,
}: {
  section: GuidedSection;
  onOpenTranslator: (term?: string) => void;
}) {
  const hero = section.welcome.hero;
  return (
    <div className="mb-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/60 p-5 sm:p-6">
      <div
        className={
          hero ? "grid items-center gap-6 md:grid-cols-12" : undefined
        }
      >
        <div className={hero ? "md:col-span-7" : undefined}>
          <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
            {section.welcome.heading}
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {section.welcome.points.map((point) => (
              <li key={point.lead}>
                <strong className="font-semibold text-[var(--ink-primary)]">
                  {point.lead}
                </strong>{" "}
                {point.text}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onOpenTranslator()}
            className="mt-3 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80 print:hidden"
          >
            Unfamiliar term? Open the Buzzwords glossary →
          </button>
        </div>
        {hero && (
          <figure className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-sm md:col-span-5">
            <Image
              src={assetUrl(hero.src)}
              alt={hero.alt}
              width={1376}
              height={768}
              priority
              className="h-auto w-full rounded-lg"
            />
          </figure>
        )}
      </div>
    </div>
  );
}

/** Compact 1-row orientation bar for the five Project Loop screens. */
function ProjectLoopBar({
  activeScreenId,
  onSelect,
}: {
  activeScreenId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      aria-label="Project Loop steps"
      className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
    >
      <span className="mr-1 font-semibold text-[var(--ink-muted)]">
        Project Loop:
      </span>
      {PROJECT_LOOP_STEPS.map((step, index) => {
        const active = step.id === activeScreenId;
        return (
          <span key={step.id} className="inline-flex items-center gap-1.5">
            {index > 0 && (
              <span aria-hidden="true" className="text-[var(--ink-muted)]/70">
                →
              </span>
            )}
            <button
              type="button"
              aria-current={active ? "step" : undefined}
              onClick={() => onSelect(step.id)}
              className={`rounded-full px-2.5 py-0.5 font-semibold transition-colors ${
                active
                  ? "bg-[var(--accent-teal)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {step.label}
            </button>
          </span>
        );
      })}
    </nav>
  );
}

/** "You already know this" table: a familiar idea and its new name. */
function TranslationsTable({ section }: { section: GuidedSection }) {
  return (
    <figure className="mt-5">
      <ul className="space-y-2">
        {section.translations.map((row) => (
          <li
            key={row.known}
            className="grid gap-x-4 gap-y-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 sm:grid-cols-[11rem_12rem_1fr] sm:items-center"
          >
            <p className="text-sm text-[var(--ink-secondary)]">{row.known}</p>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              <span className="mr-1.5 text-[var(--accent-terracotta)]">→</span>
              {row.becomes}
            </p>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {row.note}
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 text-xs text-[var(--ink-muted)]">
        On the left, what you already do. On the right, what it is called
        here.
      </figcaption>
    </figure>
  );
}

/** Closing panel: units still to come, and where to go next. */
function ComingNext({ section }: { section: GuidedSection }) {
  const next = section.whatNext;
  if (section.comingUnits.length === 0 && !next) return null;
  return (
    <div className="mt-8 space-y-4">
      {section.comingUnits.length > 0 && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)] p-5 sm:p-6">
          <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
            Coming next
          </p>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {section.comingIntro}
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            {section.comingUnits.map((u) => (
              <li key={u.id}>
                <p className="font-semibold text-[var(--ink-primary)]">
                  {u.title}
                </p>
                <p className="text-[var(--ink-secondary)]">{u.summary}</p>
                {u.comingScreens && (
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {u.comingScreens.join(" · ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {next && (
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/60 p-5 sm:p-6">
          <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
            {next.heading}
          </p>
          <p className="mt-1 max-w-2xl text-sm text-[var(--ink-secondary)]">
            {next.text}
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {next.href && next.linkLabel && (
              <Link
                href={next.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
              >
                <span>{next.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {section.route === "/put-ai-to-work" && (
              <>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Hammer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Open Toolkit</span>
                </Link>
                <Link
                  href="/field-guide"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Lead &amp; Govern AI</span>
                </Link>
                <Link
                  href="/build-bigger-projects"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <FolderCog className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  <span>Folder-Based AI Tools</span>
                </Link>
                <Link
                  href="/videos?domain=agentic-automation"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                >
                  <PlayCircle className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Watch Agentic Workflow &amp; Automation Videos →</span>
                </Link>
              </>
            )}
            {section.route === "/build-bigger-projects" && (
              <Link
                href="/videos?domain=app-building"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
              >
                <PlayCircle className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Watch App &amp; Agent Builder Videos →</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
