"use client";

import { useEffect, useState } from "react";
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
import type { ResourceItem } from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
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
    short: "2. Local vs. Cloud",
    title: "Local Machine vs. Cloud Sessions",
  },
  {
    id: "safety-gear",
    short: "3. Safety Gear",
    title: "Git, Virtual Environments & Sandboxes",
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

export function AppBuilderStepper({ data }: AppBuilderStepperProps) {
  const [stepId, setStepId] = useState<StepId>("artifact-vs-app");
  const [selectedEnv, setSelectedEnv] = useState<"cloud" | "local">("cloud");
  const [activeExampleId, setActiveExampleId] = useState<
    "equipment-signout" | "lunch-and-learn"
  >("equipment-signout");
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [activeBuildStep, setActiveBuildStep] = useState<number>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const { state, hydrated, toggleWatchedResource } = useLearningProgress();

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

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
  const prevStep = activeIndex > 0 ? STEPS[activeIndex - 1] : null;
  const nextStep =
    activeIndex < STEPS.length - 1 ? STEPS[activeIndex + 1] : null;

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
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <div>
          {/* Focused Top Stepper Rail */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Track 2 · Beyond Artifacts: Build Your First Real App
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Screen {activeIndex + 1} of {STEPS.length} · Plain-English
                    guide for non-engineers stepping up from chat &amp;
                    artifacts
                  </p>
                </div>
                <Link
                  href="/skills?skill=first-app-coach"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                >
                  <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  <span>Get first-app-coach SKILL.md</span>
                </Link>
              </div>

              <div
                role="tablist"
                aria-label="Build an App screens"
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
              >
                {STEPS.map((step, idx) => {
                  const active = step.id === stepId;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => goToStep(step.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)] ring-1 ring-[var(--accent-teal)]"
                          : idx < activeIndex
                            ? "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {step.short}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SCREEN 1: Artifact vs. Real App */}
          {stepId === "artifact-vs-app" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Screen 1 of 5 · The Mental Leap
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    What changes when you go from an AI Artifact to a real app?
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    If you&apos;ve ever generated an interactive tool inside a{" "}
                    <strong>Claude Artifact</strong> or{" "}
                    <strong>ChatGPT Canvas</strong>, you&apos;ve already built a
                    prototype. Moving to a real app simply adds four everyday
                    foundations so people can bookmark it, save real updates,
                    and never lose progress.
                  </p>
                </div>

                {/* 4 Concrete Layers */}
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      num: "01",
                      title: "A Real Project Folder",
                      body: "Instead of one giant chat reply, your app splits cleanly into readable files (screens, sample data, settings).",
                    },
                    {
                      num: "02",
                      title: "Save Points (Git)",
                      body: "Snapshot your app every time it works so you can rewind in 10 seconds if a later AI edit breaks a button.",
                    },
                    {
                      num: "03",
                      title: "A Place for Data",
                      body: "Decide intentionally between browser storage (solo practice), Microsoft Lists/Sheets, or a real database.",
                    },
                    {
                      num: "04",
                      title: "A Shareable Address",
                      body: "Publish to a clean HTTPS link (like Vercel) that teammates can open on a laptop or phone—no chat account needed.",
                    },
                  ].map((card) => (
                    <div key={card.num} className="editorial-card p-5">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-terracotta)]">
                        Layer {card.num}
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
                            Real Multi-File Web App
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
                    Good news:
                  </strong>{" "}
                  You still don&apos;t need to write code by hand. Everything
                  you practiced in Track 1—writing a clear{" "}
                  <code className="font-mono text-xs">Project_Brief.md</code>,
                  using Green dummy data, and approving a Plan-Before-Build—is
                  the exact superpower that makes AI coding tools succeed.
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 2: Local Machine vs. Cloud Sessions */}
          {stepId === "local-vs-cloud" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Screen 2 of 5 · Choosing Your Workspace
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Local Machine vs. Cloud Sessions
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    Before building an app, pick <em>where</em> the code will
                    live and run. Both options work with AI—your best starting
                    point mostly depends on whether you&apos;re on a locked-down
                    work laptop or your own computer.
                  </p>
                </div>

                {/* Interactive Recommendation Selector */}
                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {ENVIRONMENT_OPTIONS.map((env) => {
                    const selected = env.id === selectedEnv;
                    const Icon = env.id === "cloud" ? Cloud : Laptop;
                    return (
                      <div
                        key={env.id}
                        className={`editorial-card flex flex-col justify-between p-6 transition-all ${
                          selected
                            ? "border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]"
                            : ""
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                              <Icon className="h-5 w-5" />
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedEnv(env.id)}
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                selected
                                  ? "bg-[var(--accent-teal)] text-white"
                                  : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                              }`}
                            >
                              {selected ? "Selected Path" : "Compare"}
                            </button>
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
                              What feels great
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
                              Trade-offs to know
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
                            Work-laptop tip:
                          </strong>{" "}
                          {env.workLaptopNote}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--ink-secondary)]">
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Recommended progression for beginners:
                  </strong>{" "}
                  Try your first tiny app in a{" "}
                  <strong>Cloud Sandbox</strong> (like Lovable, Replit, or
                  GitHub Codespaces) using Green dummy data so you feel the flow
                  in 15 minutes with zero installs. Once you want total
                  ownership and custom{" "}
                  <code className="font-mono text-xs">SKILL.md</code> workflows,
                  move to a <strong>Local Sandbox Folder</strong> in Cursor,
                  Claude Code, or Antigravity.
                </div>
              </div>
            </section>
          )}

          {/* SCREEN 3: Safety Gear (Git, Virtual Environments & Sandboxes) */}
          {stepId === "safety-gear" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      Screen 3 of 5 · Plain-English Safety Gear
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                      Git, Virtual Environments &amp; Sandboxes
                    </h1>
                    <p className="mt-3 text-base text-[var(--ink-secondary)]">
                      Developers throw these three words around constantly.
                      Underneath the jargon, they are simply your{" "}
                      <strong>Undo Button</strong>, your{" "}
                      <strong>Separate Toolboxes</strong>, and your{" "}
                      <strong>Safe Practice Room</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openTranslator("Virtual Environment")}
                    className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4"
                  >
                    See these in Buzzword Translator →
                  </button>
                </div>

                {/* Warm Editorial Illustration */}
                <figure className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                  <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                    <Image
                      src="/images/app-safety-gear.jpg"
                      alt="Warm editorial illustration of a bookmarked notebook and pocket watch for Git save points, two separate craft toolboxes for virtual environments, and a bordered craft cutting mat for a safe sandbox."
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="grid grid-cols-1 gap-1.5 px-3 py-2.5 text-center text-xs font-medium text-[var(--ink-secondary)] sm:grid-cols-3">
                    <span>Git = Save Points &amp; Undo</span>
                    <span>Virtual Env = Separate Toolboxes</span>
                    <span>Sandbox = Safe Practice Room</span>
                  </figcaption>
                </figure>

                {/* 3 Plain-English Deep Cards */}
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
                              Why it protects you:
                            </strong>{" "}
                            {item.whyItMatters}
                          </p>
                        </div>

                        <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-primary)]">
                          <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                            1-line starter habit:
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

          {/* SCREEN 4: Interactive Example App Lab (BOTH Starter Apps!) */}
          {stepId === "example-apps" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Screen 4 of 5 · Interactive Example App Lab
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Look Inside Two Real Starter Apps
                  </h1>
                  <p className="mt-3 text-base text-[var(--ink-secondary)]">
                    Switch between both everyday workplace examples below. Click
                    the files inside the project folder to see what each one
                    does, step through the 5-part build loop, and copy a
                    ready-made coach prompt to build it yourself.
                  </p>
                </div>

                {/* App Switcher: Team Equipment Sign-Out vs. Lunch-and-Learn Idea Board */}
                <div
                  role="tablist"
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
                          <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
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

                {/* Active Example Header & Practice Downloads */}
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
                          <span>Sample Spec (.md)</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive Clickable File Tree Explorer */}
                  <div className="mt-5">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
                      <FolderOpen className="h-4 w-4 text-[var(--accent-terracotta)]" />
                      <span>
                        1. Click around the Project Folder (What does each file
                        do?)
                      </span>
                    </h3>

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
                          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                            Touched by: {activeFile.owner}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {activeFile.plainEnglish}
                        </p>
                        <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono text-[11px] leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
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
                        2. Walk through the 5-Step Build Loop (Spec → Sandbox →
                        Save Point → Ship)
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

                  {/* Storage Guidance + 1-Click Build-With-Me Starter Prompt */}
                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 p-5 sm:flex-row sm:items-center">
                    <div className="max-w-xl">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                        Ready to try {activeExample.title} yourself?
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                        Paste this starter prompt into Cursor, Claude Code,
                        Antigravity, Lovable, or Replit—it coaches you one
                        checkpoint at a time.{" "}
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

          {/* SCREEN 5: Watchable Next-Level App-Builder Videos */}
          {stepId === "videos" && (
            <section className="animate-editorial-in py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                      Screen 5 of 5 · Learn On Your Own
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                      Vetted App-Builder Walkthroughs
                    </h1>
                    <p className="mt-3 text-base text-[var(--ink-secondary)]">
                      Watch right here on the page or on YouTube—covering AI
                      coding workspaces, GitHub Codespaces, Git in 12 minutes,
                      Virtual Environments, Supabase, Security, Debugging,
                      Vercel, and Power Automate.
                    </p>
                  </div>

                  <Link
                    href="/learn?path=path-next-level-app"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <GraduationCap className="h-4 w-4" />
                    <span>Open Path D (with Quizzes &amp; Notes)</span>
                  </Link>
                </div>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {appDevVideos.map((vid) => {
                    const ytId = getYouTubeId(vid.url);
                    const watched = state.watchedResourceIds.includes(vid.id);
                    const isPlaying = playingVideoId === vid.id;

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
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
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
                  onClick={() => goToStep(nextStep.id)}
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
                  <span>Track Your Progress in Path D</span>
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
