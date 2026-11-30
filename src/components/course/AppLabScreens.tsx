"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FolderOpen,
  GitBranch,
  Laptop,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import {
  ARTIFACT_VS_APP_ROWS,
  CITY_IT_EXPECTATIONS,
  ENVIRONMENT_OPTIONS,
  EXAMPLE_APPS,
  SAFETY_GEAR_ITEMS,
  VERSION_CONTROL_PRIMER,
} from "@data/app-dev-guide";
import type { SkillAsset } from "@/lib/types";
import { copyText } from "@/lib/clipboard";
import { onTabListKeyDown } from "@/lib/tabKeys";
import { ChatVsCodingProject } from "../Explainers";

const INITIAL_EQUIPMENT = [
  {
    id: "EQ-01",
    name: "Projector Kit A",
    status: "Available" as "Available" | "Checked Out",
    holder: "",
  },
  {
    id: "EQ-02",
    name: "Wireless Mic Set",
    status: "Checked Out" as "Available" | "Checked Out",
    holder: "Alex M.",
  },
  {
    id: "EQ-03",
    name: "Folding Canopy #2",
    status: "Available" as "Available" | "Checked Out",
    holder: "",
  },
];

const INITIAL_IDEAS = [
  { id: "L-1", topic: "Excel Copilot in 15 Minutes", tag: "Data", votes: 14 },
  { id: "L-2", topic: "Accessible Flyers Fast", tag: "Design", votes: 9 },
  { id: "L-3", topic: "Turning SOPs into Job Aids", tag: "Training", votes: 11 },
];

export function ArtifactVsAppScreen() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Part 4 · Screen 4.1 · What Changes
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          Going from an AI Artifact to a real app
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          If you have ever built a quick tool inside a{" "}
          <strong>Claude Artifact</strong> or <strong>Gemini Canvas</strong>,
          you already know how it feels to direct AI. Moving from a single
          preview inside a chat to a real app adds four straightforward pieces
          so teammates can bookmark it, save real updates, and rely on it next
          week.
        </p>
      </div>

      {/* 4 Concrete Layers */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <h3 className="mt-1.5 text-lg font-semibold text-[var(--ink-primary)]">
              {card.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {card.body}
            </p>
          </div>
        ))}
      </div>

      {/* Side-by-Side Comparison */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="hidden md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 text-xs uppercase tracking-wide text-[var(--ink-secondary)]">
                <th className="px-5 py-3.5 font-semibold">What to Notice</th>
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

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/70 p-5 text-sm text-[var(--ink-primary)]">
        <strong className="font-semibold text-[var(--accent-teal-dark)]">
          You still don&apos;t have to write code by hand.
        </strong>{" "}
        The same habits from Parts 1–3 (a short{" "}
        <code className="font-mono text-xs">Project_Brief.md</code>, made-up
        sample rows, and checking the plan before building) are what keep AI
        coding tools on track.
      </div>
    </div>
  );
}

export function WhereYouBuildScreen() {
  const [buildGoal, setBuildGoal] = useState<"first-prototype" | "host-bigger">(
    "first-prototype"
  );
  const [deviceType, setDeviceType] = useState<"work-laptop" | "personal">(
    "work-laptop"
  );

  const recommendedEnv: "primary-ai" | "hosted-builder" | "local" =
    buildGoal === "first-prototype"
      ? "primary-ai"
      : deviceType === "work-laptop"
        ? "hosted-builder"
        : "local";

  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
          Part 4 · Screen 4.2 · Where You Build
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          Start in the AI tool you already use
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          You do not need to jump straight into a developer platform like Replit
          or Lovable. Start by building your first small prototype right inside{" "}
          <strong>Gemini</strong> (Canvas builds in its main panel),{" "}
          <strong>Claude</strong> (Artifacts), or <strong>ChatGPT</strong>{" "}
          (previews or Sites). Explore hosted browser builders later when you
          want to practice hosting a live link on your own, and save local
          coding tools like Claude Code or Codex for a personal computer.
        </p>
      </div>

      {/* 2-Question Quick Picker */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
          Quick Picker (2 clicks)
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-[var(--ink-primary)]">
              1. What are you trying to do right now?
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              {[
                {
                  val: "first-prototype" as const,
                  label: "Build my first small prototype",
                },
                {
                  val: "host-bigger" as const,
                  label: "Host a live practice link / build bigger",
                },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setBuildGoal(opt.val)}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    buildGoal === opt.val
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
              2. What computer are you using?
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              {[
                {
                  val: "work-laptop" as const,
                  label: "City work laptop (installs blocked)",
                },
                {
                  val: "personal" as const,
                  label: "Personal laptop (okay installing)",
                },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setDeviceType(opt.val)}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    deviceType === opt.val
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

        <p className="mt-4 rounded-xl bg-[var(--bg-warm-tint)]/70 px-4 py-3 text-xs leading-relaxed text-[var(--ink-primary)]">
          <strong className="font-semibold text-[var(--accent-teal-dark)]">
            Best place for you to start:
          </strong>{" "}
          {recommendedEnv === "primary-ai"
            ? "Start inside a browser chat tool you already know with zero installs: Gemini Canvas (builds right in its main panel), Claude Artifacts, or ChatGPT previews (or Copilot Studio if IT provides it). Stick to made-up sample data."
            : recommendedEnv === "hosted-builder"
              ? "Because managed work laptops block local coding installs, explore Replit or Lovable on your own (personal account, made-up sample data only, from a personal computer at home if your city firewall blocks them). Screen 4.7 walks through setup for both."
              : "You can build directly on your personal computer with Claude Code, OpenAI Codex, Cursor, or Antigravity inside one dedicated AI-Projects folder, or use Replit or Lovable if you want a browser workspace with zero local setup."}
        </p>
      </div>

      {/* 3 Progressive Path Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {ENVIRONMENT_OPTIONS.map((env) => {
          const isRecommended = env.id === recommendedEnv;
          const Icon =
            env.id === "primary-ai"
              ? MessageSquare
              : env.id === "hosted-builder"
                ? Cloud
                : Laptop;
          return (
            <div
              key={env.id}
              className={`editorial-card flex flex-col justify-between p-5 sm:p-6 transition-all ${
                isRecommended
                  ? "border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isRecommended
                        ? "bg-[var(--accent-teal)] text-white"
                        : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {isRecommended ? "Best Fit Now" : env.stageLabel}
                  </span>
                </div>

                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
                  {env.plainTag}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[var(--ink-primary)]">
                  {env.label}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
                  Tools: {env.tools}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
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
                <strong className="font-semibold">Work-laptop note:</strong>{" "}
                {env.workLaptopNote}
              </div>
            </div>
          );
        })}
      </div>

      {/* Working with Centralized City IT Callout */}
      <div className="rounded-2xl border border-[#e3cca1] bg-[var(--bg-amber-tint)]/75 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-terracotta)] shadow-xs">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              City Government Reality Check
            </p>
            <h3 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              Working with Centralized City IT: What to Expect
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Building small apps on your own is a great way to learn and
              sharpen your ideas—just set realistic expectations about what can
              become an official city tool.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3.5 md:grid-cols-3">
          {CITY_IT_EXPECTATIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ChatVsCodingProject />
    </div>
  );
}

export function VersionControlGearScreen({
  onOpenTranslator,
}: {
  onOpenTranslator: (term?: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Part 4 · Screen 4.3 · Key Terms &amp; Safety Gear
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            Version Control, GitHub, Azure DevOps &amp; Safety Gear
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            As soon as you move past a single chat preview, a handful of terms
            will come up in every tutorial and IT conversation. Here is what
            they mean in plain English—followed right below by your hands-on
            folder setup practice.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenTranslator("Version Control")}
          className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4"
        >
          Open in Buzzword Translator →
        </button>
      </div>

      {/* Plain-English Primer: Version Control, GitHub & Azure DevOps */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal)]">
          Start Here · Three Terms You Will Hear Right Away
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {VERSION_CONTROL_PRIMER.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                    {concept.term}
                  </h3>
                  <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-teal-dark)]">
                    = {concept.plainName}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {concept.summary}
                </p>
              </div>

              <div className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-primary)]">
                <p className="leading-relaxed">
                  <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                    For city staff:
                  </strong>{" "}
                  {concept.cityContext}
                </p>
                {concept.learnMoreUrl && concept.learnMoreLabel && (
                  <a
                    href={concept.learnMoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                  >
                    <span>{concept.learnMoreLabel}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Warm Editorial Illustration */}
      <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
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

      <div className="grid gap-5 lg:grid-cols-3">
        {SAFETY_GEAR_ITEMS.map((item, idx) => {
          const Icon =
            idx === 0 ? GitBranch : idx === 1 ? Layers : ShieldCheck;
          return (
            <article
              key={item.id}
              className="editorial-card flex flex-col justify-between p-5"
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

                <h3 className="mt-3 text-lg font-semibold text-[var(--ink-primary)]">
                  {item.term}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.everydayAnalogy}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Why it matters:
                  </strong>{" "}
                  {item.whyItMatters}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-primary)]">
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
  );
}

export function StarterAppLabScreen({
  coachSkill,
}: {
  coachSkill?: SkillAsset;
}) {
  const [activeExampleId, setActiveExampleId] = useState<
    "equipment-signout" | "lunch-and-learn"
  >("equipment-signout");
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [activeBuildStep, setActiveBuildStep] = useState<number>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [demoEquipment, setDemoEquipment] = useState(INITIAL_EQUIPMENT);
  const [demoIdeas, setDemoIdeas] = useState(INITIAL_IDEAS);

  async function handleCopy(key: string, text: string) {
    await copyText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  }

  const activeExample =
    EXAMPLE_APPS.find((e) => e.id === activeExampleId) ?? EXAMPLE_APPS[0];
  const activeFile =
    activeExample.files[selectedFileIndex] ?? activeExample.files[0];
  const currentLoopStep =
    activeExample.buildSteps.find((s) => s.step === activeBuildStep) ??
    activeExample.buildSteps[0];

  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
          Part 4 · Screen 4.4 · Interactive Starter App Lab
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          Look inside two real starter apps
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Pick either Cedar Hollow example below. Click around the live
          mini-preview, inspect the files inside the project folder to see what
          each one does, and walk through the 5-step conversational build loop.
        </p>
      </div>

      {/* App Switcher */}
      <div
        role="tablist"
        onKeyDown={onTabListKeyDown}
        aria-label="Choose an example starter app"
        className="grid gap-3 sm:grid-cols-2"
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

      <div className="editorial-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="text-xs font-semibold text-[var(--ink-muted)]">
              Replaces: {activeExample.replaces}
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
              {activeExample.title}
            </h3>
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

        {/* Workplace Story + Why Conversation Beats One-Shot Prompting */}
        <div className="mt-5 grid gap-3.5 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 p-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              The Cedar Hollow Scenario
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)]">
              {activeExample.workplaceScenario}
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
              <p className="font-semibold text-[var(--ink-muted)]">
                If you just type one prompt in chat
              </p>
              <p className="mt-1 leading-relaxed text-[var(--ink-secondary)]">
                {activeExample.whyConversationBeatsOneShot.oneShot}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 p-3.5 text-xs">
              <p className="font-semibold text-[var(--accent-teal-dark)]">
                The conversational loop (Set scene → Plan → Polish)
              </p>
              <p className="mt-1 leading-relaxed text-[var(--ink-primary)]">
                {activeExample.whyConversationBeatsOneShot.conversationWay}
              </p>
            </div>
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
                Click the buttons below to see how a small first-version app
                feels to use.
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
          <h4 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
            <FolderOpen className="h-4 w-4 text-[var(--accent-terracotta)]" />
            <span>
              1. Click around the Project Folder (what does each file do?)
            </span>
          </h4>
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
          <h4 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-ochre)]" />
            <span>
              2. Walk through the 5-Step Build Loop (Set Scene &amp; Plan →
              Build → Save Point → Iterate → Polish &amp; Safety Check)
            </span>
          </h4>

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
              <h5 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                Step {currentLoopStep.step}: {currentLoopStep.title}
              </h5>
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

            <p className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 px-3 py-2 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong className="font-semibold text-[var(--accent-terracotta-dark)]">
                Why we do this step:
              </strong>{" "}
              {currentLoopStep.whyThisStepMatters}
            </p>

            <p className="mt-2.5 text-sm text-[var(--ink-secondary)]">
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
              Start by pasting this prompt into Claude (Artifacts or Claude
              Code), ChatGPT (Codex), or Gemini Canvas—or into Replit or Lovable
              if you are exploring hosted practice builders on your own. It
              pauses after each checkpoint so you stay in control.{" "}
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
  );
}
