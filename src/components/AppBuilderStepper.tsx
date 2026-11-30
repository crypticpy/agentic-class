"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cloud,
  Copy,
  Download,
  FileCode2,
  FolderOpen,
  GitBranch,
  GraduationCap,
  Laptop,
  Layers,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Wrench,
} from "lucide-react";
import {
  APP_DEV_VIDEO_IDS,
  ARTIFACT_VS_APP_ROWS,
  ENVIRONMENT_OPTIONS,
  EXAMPLE_APPS,
  SAFETY_GEAR_ITEMS,
} from "@data/app-dev-guide";
import type { PortalData } from "@/lib/portalData";
import type { LearningLesson, ResourceItem } from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { ChatVsCodingProject } from "./Explainers";
import { LessonVideo } from "./video";
import { getYouTubeId } from "@/lib/youtube";

interface AppBuilderStepperProps {
  data: PortalData;
}

const STEPS = [
  {
    id: "artifact-vs-app",
    short: "1. Artifact vs. App",
    title: "From AI Artifact to Real App",
  },
  {
    id: "local-vs-cloud",
    short: "2. Where You Build",
    title: "Your Web Browser or Your Own Computer?",
  },
  {
    id: "safety-gear",
    short: "3. Safety Gear",
    title: "Save Points, Separate Toolboxes & Safe Practice Spaces",
  },
  {
    id: "example-apps",
    short: "4. Example App Lab",
    title: "Walk Through 2 Starter Apps",
  },
  {
    id: "videos",
    short: "5. Guided Videos",
    title: "Self-Paced App-Builder Videos",
  },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const INITIAL_EQUIPMENT = [
  { id: "EQ-01", name: "Projector Kit A", status: "Available" as "Available" | "Checked Out", holder: "" },
  { id: "EQ-02", name: "Wireless Mic Set", status: "Checked Out" as "Available" | "Checked Out", holder: "Alex M." },
  { id: "EQ-03", name: "Folding Canopy #2", status: "Available" as "Available" | "Checked Out", holder: "" },
];

const INITIAL_IDEAS = [
  { id: "L-1", topic: "Excel Copilot in 15 Minutes", tag: "Data", votes: 14 },
  { id: "L-2", topic: "Accessible Flyers Fast", tag: "Design", votes: 9 },
  { id: "L-3", topic: "Turning SOPs into Job Aids", tag: "Training", votes: 11 },
];

export function AppBuilderStepper({ data }: AppBuilderStepperProps) {
  const [stepId, setStepId] = useState<StepId>("artifact-vs-app");
  // Quick-picker state on Screen 2
  const [canInstall, setCanInstall] = useState<"yes" | "no">("no");
  const [usedGit, setUsedGit] = useState<"yes" | "no">("no");
  // Example App Lab state on Screen 4
  const [activeExampleId, setActiveExampleId] = useState<
    "equipment-signout" | "lunch-and-learn"
  >("equipment-signout");
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [activeBuildStep, setActiveBuildStep] = useState<number>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  // Live interactive mini-preview state
  const [demoEquipment, setDemoEquipment] = useState(INITIAL_EQUIPMENT);
  const [demoIdeas, setDemoIdeas] = useState(INITIAL_IDEAS);

  const { state, hydrated, toggleWatchedResource, toggleAppStep } =
    useLearningProgress();

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  // Pull matching lesson guidance (watchFor / skipNote) from Guided Paths
  const lessonByResourceId = useMemo(() => {
    const map = new Map<string, LearningLesson>();
    for (const p of data.paths) {
      for (const m of p.modules) {
        for (const l of m.lessons) {
          map.set(l.resourceId, l);
        }
      }
    }
    return map;
  }, [data.paths]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("step");
    if (requested && STEPS.some((s) => s.id === requested)) {
      setStepId(requested as StepId);
    }
  }, []);

  function goToStep(next: StepId) {
    setStepId(next);
    const url = new URL(window.location.href);
    url.searchParams.set("step", next);
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleCopy(key: string, text: string) {
    await copyText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  }

  const activeIndex = STEPS.findIndex((s) => s.id === stepId);
  const currentStep = STEPS[activeIndex] ?? STEPS[0];
  const prevStep = activeIndex > 0 ? STEPS[activeIndex - 1] : null;
  const nextStep =
    activeIndex < STEPS.length - 1 ? STEPS[activeIndex + 1] : null;
  const pct = Math.round(((activeIndex + 1) / STEPS.length) * 100);
  const isCurrentScreenDone = state.completedAppSteps.includes(stepId);

  const recommendedEnv: "cloud" | "local" =
    canInstall === "no" || usedGit === "no" ? "cloud" : "local";

  const activeExample =
    EXAMPLE_APPS.find((e) => e.id === activeExampleId) ?? EXAMPLE_APPS[0];
  const activeFile =
    activeExample.files[selectedFileIndex] ?? activeExample.files[0];
  const currentLoopStep =
    activeExample.buildSteps.find((s) => s.step === activeBuildStep) ??
    activeExample.buildSteps[0];

  const resourceMap = new Map(data.resources.map((r) => [r.id, r]));
  const appDevVideos = APP_DEV_VIDEO_IDS.map((id) => resourceMap.get(id)).filter(
    (r): r is ResourceItem => Boolean(r)
  );
  const coachSkill = data.skills.find((s) => s.slug === "first-app-coach");

  return (
    <SiteFrame
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Build an App", href: "/build-an-app" },
        { label: currentStep.short },
      ]}
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <div>
          {/* Focused Top Stepper Rail with Progress Bar */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Track 2 · Build Your First Real App
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Screen {activeIndex + 1} of {STEPS.length} ·{" "}
                    {state.completedAppSteps.length} of {STEPS.length} checked
                    off
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleAppStep(stepId)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isCurrentScreenDone
                        ? "bg-[var(--safety-green-ink)] text-white"
                        : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>
                      {isCurrentScreenDone
                        ? "Screen checked off"
                        : "Mark screen done"}
                    </span>
                  </button>

                  <Link
                    href="/skills?skill=first-app-coach"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                  >
                    <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                    <span>first-app-coach SKILL.md</span>
                  </Link>
                </div>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-warm-tint)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-teal)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div
                role="tablist"
                onKeyDown={onTabListKeyDown}
                aria-label="Build an App screens"
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
              >
                {STEPS.map((step) => {
                  const active = step.id === stepId;
                  const done = state.completedAppSteps.includes(step.id);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={active ? 0 : -1}
                      onClick={() => goToStep(step.id)}
                      className={`flex items-center justify-between gap-1 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)] ring-1 ring-[var(--accent-teal)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span>{step.short}</span>
                      {done && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[var(--safety-green-ink)]"
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SCREEN 1: Artifact vs. Real App */}
          {stepId === "artifact-vs-app" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Screen 1 of 5 · What Changes
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Going from an AI Artifact to a real app
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    If you have ever built a quick tool inside a{" "}
                    <strong>Claude Artifact</strong> or{" "}
                    <strong>Gemini Canvas</strong>, you already know how it
                    feels to direct AI. Moving from a single preview inside a chat to a
                    real app adds four straightforward pieces so teammates can
                    bookmark it, save real updates, and rely on it next week.
                  </p>
                </div>

                {/* 4 Concrete Layers */}
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      num: "01",
                      title: "A Project Folder",
                      body: "Instead of one long chat reply, your app splits into separate files for screens, sample data, and settings.",
                    },
                    {
                      num: "02",
                      title: "Save Points (Git)",
                      body: "Save a snapshot every time the app works. If a later AI edit breaks a button, you rewind in seconds.",
                    },
                    {
                      num: "03",
                      title: "A Place for Data",
                      body: "Pick where entries live: in this browser for solo testing, a Microsoft List or Google Sheet, or a database (a shared table of records).",
                    },
                    {
                      num: "04",
                      title: "A Shareable Link",
                      body: "Publish to a normal web link that the people you share it with can open on a laptop or phone.",
                    },
                  ].map((card) => (
                    <div key={card.num} className="editorial-card p-5">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-terracotta)]">
                        Piece {card.num}
                      </span>
                      <h2 className="mt-1.5 text-lg font-semibold text-[var(--ink-primary)]">
                        {card.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Side-by-Side Comparison */}
                <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <div className="hidden md:block">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 text-xs uppercase tracking-wide text-[var(--ink-secondary)]">
                          <th className="px-5 py-3.5 font-semibold">
                            What to Notice
                          </th>
                          <th className="px-5 py-3.5 font-semibold">
                            Claude Artifact / Chat Canvas
                          </th>
                          <th className="px-5 py-3.5 font-semibold">
                            Real Web App (Project Folder)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {ARTIFACT_VS_APP_ROWS.map((row) => (
                          <tr key={row.dimension} className="align-top">
                            <td className="px-5 py-4 font-semibold text-[var(--ink-primary)]">
                              {row.dimension}
                            </td>
                            <td className="px-5 py-4 text-[var(--ink-secondary)]">
                              {row.artifact}
                            </td>
                            <td className="px-5 py-4 text-[var(--ink-primary)]">
                              {row.realApp}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stack */}
                  <div className="divide-y divide-[var(--border-subtle)] md:hidden">
                    {ARTIFACT_VS_APP_ROWS.map((row) => (
                      <div key={row.dimension} className="p-4 text-xs">
                        <p className="font-semibold text-[var(--ink-primary)]">
                          {row.dimension}
                        </p>
                        <p className="mt-1.5 text-[var(--ink-muted)]">
                          <strong>Artifact:</strong> {row.artifact}
                        </p>
                        <p className="mt-1 text-[var(--ink-primary)]">
                          <strong>Real App:</strong> {row.realApp}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/70 p-5 text-sm text-[var(--ink-primary)]">
                  <strong className="font-semibold text-[var(--accent-teal-dark)]">
                    You still don&apos;t have to write code by hand.
                  </strong>{" "}
                  The same habits from Track 1 (a short{" "}
                  <code className="font-mono text-xs">Project_Brief.md</code>,
                  made-up sample rows, and checking the plan before building) are
                  what keep AI coding tools on track.
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 2: Local Machine vs. Cloud Sessions + Interactive 2-Click Picker */}
          {stepId === "local-vs-cloud" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Screen 2 of 5 · Where You Build
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Your Web Browser or Your Own Computer?
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    Before creating files, decide where your project will live.
                    Answer two quick questions below and we&apos;ll highlight
                    the easiest place for you to start.
                  </p>
                </div>

                {/* 2-Question Quick Picker */}
                <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                    Quick Picker (2 clicks)
                  </p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-[var(--ink-primary)]">
                        1. Can you install software on this computer?
                      </p>
                      <div className="mt-2 flex gap-2">
                        {[
                          { val: "no" as const, label: "No (work laptop / unsure)" },
                          { val: "yes" as const, label: "Yes (personal / admin)" },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setCanInstall(opt.val)}
                            className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              canInstall === opt.val
                                ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--ink-primary)]">
                        2. Have you used developer tools (like Git or a command window) before?
                      </p>
                      <div className="mt-2 flex gap-2">
                        {[
                          { val: "no" as const, label: "Not yet" },
                          { val: "yes" as const, label: "Yes, a little" },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setUsedGit(opt.val)}
                            className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              usedGit === opt.val
                                ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl bg-[var(--bg-warm-tint)]/70 px-4 py-3 text-xs text-[var(--ink-primary)]">
                    <strong className="font-semibold text-[var(--accent-teal-dark)]">
                      Best place for you to start:
                    </strong>{" "}
                    {recommendedEnv === "cloud"
                      ? "Start in your web browser with Lovable or Replit. There is nothing to install, so you can focus on building your first prototype."
                      : "You're ready to build on your own computer (Cursor, Claude Code, or Antigravity) inside one dedicated AI-Projects folder. You'll own the files directly, back them up to GitHub, and publish from there."}
                  </p>
                </div>

                <ChatVsCodingProject defaultOpen className="mt-6" />

                {/* Comparison Cards */}
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {ENVIRONMENT_OPTIONS.map((env) => {
                    const isRecommended = env.id === recommendedEnv;
                    const Icon = env.id === "cloud" ? Cloud : Laptop;
                    return (
                      <div
                        key={env.id}
                        className={`editorial-card flex flex-col justify-between p-6 transition-all ${
                          isRecommended
                            ? "border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]"
                            : ""
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                              <Icon className="h-5 w-5" />
                            </span>
                            {isRecommended && (
                              <span className="rounded-full bg-[var(--accent-teal)] px-3 py-1 text-xs font-semibold text-white">
                                Best Fit For You
                              </span>
                            )}
                          </div>

                          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                            {env.plainTag}
                          </p>
                          <h2 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
                            {env.label}
                          </h2>
                          <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
                            Examples: {env.tools}
                          </p>
                          <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                            {env.bestWhen}
                          </p>

                          <div className="mt-4 space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--safety-green-ink)]">
                              Why people like it
                            </p>
                            <ul className="space-y-1.5 text-xs text-[var(--ink-primary)]">
                              {env.pros.map((pro) => (
                                <li key={pro} className="flex items-start gap-2">
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safety-green-ink)]" />
                                  <span>{pro}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-4 space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                              Things to keep in mind
                            </p>
                            <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                              {env.tradeoffs.map((t) => (
                                <li key={t}>• {t}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/70 p-3.5 text-xs text-[var(--ink-primary)]">
                          <strong className="font-semibold">
                            Work-laptop note:
                          </strong>{" "}
                          {env.workLaptopNote}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 3: Safety Gear (Git, Virtual Environments & Sandboxes) */}
          {stepId === "safety-gear" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      Screen 3 of 5 · Safety Gear
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                      Save Points, Separate Toolboxes &amp; Safe Practice Spaces
                    </h1>
                    <p className="mt-3 text-base text-[var(--ink-secondary)]">
                      The names sound technical, but each one solves an ordinary
                      problem: undoing mistakes, keeping projects from breaking
                      each other, and testing in a safe space.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openTranslator("Virtual Environment")}
                    className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4"
                  >
                    Open in Buzzword Translator →
                  </button>
                </div>

                {/* Warm Editorial Illustration */}
                <figure className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                  <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                    <Image
                      src="/images/app-safety-gear.webp"
                      alt="Warm editorial illustration of a bookmarked notebook and pocket watch for Git save points, two separate craft toolboxes for virtual environments, and a bordered craft cutting mat for a safe sandbox."
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="grid grid-cols-1 gap-1.5 px-3 py-2.5 text-center text-xs font-medium text-[var(--ink-secondary)] sm:grid-cols-3">
                    <span>Git = Save Points &amp; Undo</span>
                    <span>Virtual Env = Separate Toolboxes</span>
                    <span>Sandbox = Safe Practice Space</span>
                  </figcaption>
                </figure>

                <div className="mt-7 grid gap-5 lg:grid-cols-3">
                  {SAFETY_GEAR_ITEMS.map((item, idx) => {
                    const Icon =
                      idx === 0 ? GitBranch : idx === 1 ? Layers : ShieldCheck;
                    return (
                      <article
                        key={item.id}
                        className="editorial-card flex flex-col justify-between p-6"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                              = {item.plainName}
                            </span>
                          </div>

                          <h2 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                            {item.term}
                          </h2>

                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {item.everydayAnalogy}
                          </p>

                          <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                            <strong className="font-semibold text-[var(--ink-primary)]">
                              Why it matters:
                            </strong>{" "}
                            {item.whyItMatters}
                          </p>
                        </div>

                        <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-primary)]">
                          <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                            Habit to keep:
                          </strong>{" "}
                          {item.starterHabit}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 4: Interactive Example App Lab (BOTH Starter Apps + Live Mini-Preview!) */}
          {stepId === "example-apps" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Screen 4 of 5 · Interactive Example App Lab
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Look inside two real starter apps
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    Pick either example below. Try the live mini-preview, click
                    through the files inside the project folder to see what each
                    one does, and copy the starter coach prompt when you want to
                    build your own version.
                  </p>
                </div>

                {/* App Switcher */}
                <div
                  role="tablist"
                  onKeyDown={onTabListKeyDown}
                  aria-label="Choose an example starter app"
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {EXAMPLE_APPS.map((app) => {
                    const active = app.id === activeExample.id;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        tabIndex={active ? 0 : -1}
                        onClick={() => {
                          setActiveExampleId(app.id);
                          setSelectedFileIndex(0);
                          setActiveBuildStep(1);
                        }}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? "border-[var(--accent-terracotta)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-terracotta)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                            {app.title}
                          </span>
                          <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                            {app.timeEstimate}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                          {app.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="editorial-card mt-5 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <p className="text-xs font-semibold text-[var(--ink-muted)]">
                        Replaces: {activeExample.replaces}
                      </p>
                      <h2 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
                        {activeExample.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={activeExample.practiceFileUrl}
                        download
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                        <span>{activeExample.practiceFileLabel}</span>
                      </a>
                      {activeExample.workedExampleUrl && (
                        <a
                          href={activeExample.workedExampleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                        >
                          <FileCode2 className="h-3.5 w-3.5" />
                          <span>See a sample plan</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* LIVE CLICKABLE MINI-PREVIEW */}
                  <div className="mt-5 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-canvas)] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                          Try the finished preview (what the main screen file draws)
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          Click the buttons below to see how a small
                          first-version app feels to use.
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--safety-green-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--safety-green-ink)]">
                        Made-up sample data
                      </span>
                    </div>

                    {activeExample.id === "equipment-signout" ? (
                      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                        {demoEquipment.map((eq) => {
                          const available = eq.status === "Available";
                          return (
                            <div
                              key={eq.id}
                              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1">
                                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                                    {eq.id}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                      available
                                        ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                        : "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]"
                                    }`}
                                  >
                                    {eq.status}
                                  </span>
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                                  {eq.name}
                                </p>
                                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                                  {available
                                    ? "Ready in storage closet"
                                    : `Held by ${eq.holder}`}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setDemoEquipment((prev) =>
                                    prev.map((item) =>
                                      item.id === eq.id
                                        ? available
                                          ? {
                                              ...item,
                                              status: "Checked Out",
                                              holder: "You (Demo)",
                                            }
                                          : {
                                              ...item,
                                              status: "Available",
                                              holder: "",
                                            }
                                        : item
                                    )
                                  )
                                }
                                className={`mt-3 w-full rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                                  available
                                    ? "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                                    : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                                }`}
                              >
                                {available ? "Check Out" : "Mark Returned"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                        {[...demoIdeas]
                          .sort((a, b) => b.votes - a.votes)
                          .map((idea) => (
                            <div
                              key={idea.id}
                              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                            >
                              <div>
                                <span className="rounded-full bg-[var(--bg-warm-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                                  {idea.tag}
                                </span>
                                <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                                  {idea.topic}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setDemoIdeas((prev) =>
                                    prev.map((item) =>
                                      item.id === idea.id
                                        ? { ...item, votes: item.votes + 1 }
                                        : item
                                    )
                                  )
                                }
                                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                              >
                                <ThumbsUp className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                                <span>Upvote ({idea.votes})</span>
                              </button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Interactive Clickable File Tree Explorer */}
                  <div className="mt-6">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
                      <FolderOpen className="h-4 w-4 text-[var(--accent-terracotta)]" />
                      <span>
                        1. Click around the Project Folder (what does each file
                        do?)
                      </span>
                    </h3>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      File names vary by builder, so yours may differ a little.
                    </p>

                    <div className="mt-3 grid gap-4 lg:grid-cols-12">
                      <div className="space-y-1.5 lg:col-span-5">
                        {activeExample.files.map((node, index) => {
                          const selected = index === selectedFileIndex;
                          return (
                            <button
                              key={node.path}
                              type="button"
                              onClick={() => setSelectedFileIndex(index)}
                              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                                selected
                                  ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] font-semibold text-[var(--accent-teal-dark)]"
                                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                              }`}
                            >
                              <span className="font-mono">{node.path}</span>
                              <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                                {node.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 lg:col-span-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <code className="font-mono text-sm font-semibold text-[var(--ink-primary)]">
                            {activeFile.path}
                          </code>
                          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                            Touched by: {activeFile.owner}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {activeFile.plainEnglish}
                        </p>
                        <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono text-xs leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
                          {activeFile.previewSnippet}
                        </pre>
                      </div>
                    </div>
                  </div>

                  {/* Interactive 5-Step Build Loop */}
                  <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
                      <Sparkles className="h-4 w-4 text-[var(--accent-ochre)]" />
                      <span>
                        2. Walk through the 5-Step Build Loop (Plan → Practice Space →
                        Save Point → Publish)
                      </span>
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeExample.buildSteps.map((s) => {
                        const active = s.step === activeBuildStep;
                        return (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setActiveBuildStep(s.step)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "bg-[var(--accent-terracotta)] text-white"
                                : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            }`}
                          >
                            Step {s.step}: {s.title.split(" (")[0]}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                          Step {currentLoopStep.step}: {currentLoopStep.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `step-${activeExample.id}-${currentLoopStep.step}`,
                              currentLoopStep.promptExample
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          {copiedKey ===
                          `step-${activeExample.id}-${currentLoopStep.step}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                              <span>Copied step prompt!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy this step&apos;s prompt</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                        {currentLoopStep.whatHappens}
                      </p>

                      <blockquote className="mt-3 rounded-lg border-l-4 border-[var(--accent-teal)] bg-[var(--bg-surface)] p-3 text-xs italic text-[var(--ink-primary)]">
                        &ldquo;{currentLoopStep.promptExample}&rdquo;
                      </blockquote>

                      <p className="mt-3 text-xs font-medium text-[var(--safety-yellow-ink)]">
                        Safety check: {currentLoopStep.safetyNote}
                      </p>
                    </div>
                  </div>

                  {/* Storage Guidance + 1-Click Starter Prompt */}
                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 p-5 sm:flex-row sm:items-center">
                    <div className="max-w-xl">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        Ready to build {activeExample.title} yourself?
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                        Paste this starter prompt into Cursor, Claude Code,
                        Antigravity, Lovable, or Replit. It pauses after each
                        checkpoint so you stay in control.{" "}
                        <span className="text-[var(--ink-secondary)]">
                          ({activeExample.storageRecommendation})
                        </span>
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `starter-${activeExample.id}`,
                            activeExample.starterPrompt
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                      >
                        {copiedKey === `starter-${activeExample.id}` ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied Coach Prompt!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Starter Prompt</span>
                          </>
                        )}
                      </button>

                      {coachSkill && (
                        <a
                          href={coachSkill.downloadUrl}
                          download="SKILL.md"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                          <span>first-app-coach SKILL.md</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 5: Watchable Next-Level App-Builder Videos (With Path D watchFor & skipNote!) */}
          {stepId === "videos" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      Screen 5 of 5 · Learn On Your Own
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                      App-Builder Walkthrough Videos
                    </h1>
                    <p className="mt-3 text-base text-[var(--ink-secondary)]">
                      Watch right here on the page or open on YouTube. Each pick
                      covers one real building block: AI workspaces, building in your
                      browser, Save Points, separate toolboxes, where data lives,
                      safety checks, fixing errors, publishing, and automating
                      instead.
                    </p>
                  </div>

                  <Link
                    href="/learn?path=path-next-level-app"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <GraduationCap className="h-4 w-4" />
                    <span>Open Path D (Quizzes &amp; Notes)</span>
                  </Link>
                </div>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {appDevVideos.map((vid) => {
                    const ytId = getYouTubeId(vid.url);
                    const watched = state.watchedResourceIds.includes(vid.id);
                    const isPlaying = playingVideoId === vid.id;
                    const lessonMeta = lessonByResourceId.get(vid.id);

                    return (
                      <article
                        key={vid.id}
                        className="editorial-card flex flex-col justify-between p-4"
                      >
                        <div>
                          {ytId && (
                            <LessonVideo
                              videoId={ytId}
                              title={vid.title}
                              url={vid.url}
                              badge={vid.duration ?? "Video"}
                              playing={isPlaying}
                              startSeconds={0}
                              onPlay={() => setPlayingVideoId(vid.id)}
                              onClose={() => setPlayingVideoId(null)}
                            />
                          )}

                          <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                            <span>
                              {vid.creator}
                              {vid.duration ? ` · ${vid.duration}` : ""}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleWatchedResource(vid.id)}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                watched
                                  ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                  : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                              }`}
                            >
                              {watched && <Check className="h-3 w-3" />}
                              <span>{watched ? "Watched" : "Mark watched"}</span>
                            </button>
                          </div>

                          <h2 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                            {vid.title}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {vid.why}
                          </p>

                          {/* Surface Path D curated "Watch for" & "Skip" notes */}
                          {lessonMeta?.watchFor &&
                            lessonMeta.watchFor.length > 0 && (
                              <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
                                <p className="font-semibold text-[var(--ink-primary)]">
                                  Watch for:
                                </p>
                                <ul className="mt-1 space-y-1 text-[var(--ink-secondary)]">
                                  {lessonMeta.watchFor.slice(0, 2).map((w) => (
                                    <li key={w}>• {w}</li>
                                  ))}
                                </ul>
                                {lessonMeta.skipNote && (
                                  <p className="mt-1.5 text-[11px] text-[var(--ink-muted)]">
                                    <strong>Okay to skip:</strong>{" "}
                                    {lessonMeta.skipNote}
                                  </p>
                                )}
                              </div>
                            )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Click-Forward Screen Navigation Footer */}
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => goToStep(prevStep.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back: {prevStep.title}</span>
                </button>
              ) : (
                <Link
                  href="/projects?step=recipes"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Track 1: AI Projects</span>
                </Link>
              )}

              {nextStep ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCurrentScreenDone) toggleAppStep(stepId);
                    goToStep(nextStep.id);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                >
                  <span>Next: {nextStep.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <Link
                  href="/learn?path=path-next-level-app"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
                >
                  <span>Continue in Path D (with Self-Checks)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
