"use client";

import { useState } from "react";
import { assetUrl } from "@/lib/assetUrl";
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
import { EditorialFigure } from "../EditorialDiagrams";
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
          Build a Starter App · Screen 1 · What Changes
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
  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
          Build a Starter App · Screen 2 · Where You Build
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          Start in the AI tool you already use
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          You do not need to jump straight into a developer platform like Replit
          or Lovable. Start by building your first small prototype right inside{" "}
          <strong>Gemini</strong> (Canvas builds in its main panel),{" "}
          <strong>Claude</strong> (Artifacts), or <strong>ChatGPT</strong>{" "}
          (writing blocks or a downloadable HTML file). Explore hosted browser builders later when you want to
          practice hosting a live link on your own, and save local coding tools
          like Claude Code or Codex for a personal computer.
        </p>
      </div>

      {/* Plain-Language progression banner */}
      <div className="rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 px-5 py-3.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
        <strong className="font-semibold text-[var(--accent-teal-dark)]">
          Everyone follows the same screens next:
        </strong>{" "}
        Start with <strong>Stage 1</strong> below (the AI chat you already use).
        Stages 2 and 3 are optional add-ons, and you&apos;ll see where they fit
        around Screen 8 if you ever want to publish a personal practice link.
      </div>

      {/* 3 Progressive Path Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {ENVIRONMENT_OPTIONS.map((env) => {
          const isStartHere = env.id === "primary-ai";
          const Icon =
            env.id === "primary-ai"
              ? MessageSquare
              : env.id === "hosted-builder"
                ? Cloud
                : Laptop;
          return (
            <div
              key={env.id}
              className={`editorial-card flex flex-col justify-between p-5 sm:p-6 ${
                isStartHere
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
                      isStartHere
                        ? "bg-[var(--accent-teal)] text-white"
                        : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {env.stageLabel}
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

      {/* Working with Centralized IT Callout */}
      <div className="rounded-2xl border border-[#e3cca1] bg-[var(--bg-amber-tint)]/75 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-terracotta)] shadow-xs">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              Workplace IT Reality Check
            </p>
            <h3 className="mt-0.5 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              Working with Centralized IT: What to Expect
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Building small apps on your own is a great way to learn and
              sharpen your ideas, as long as you set realistic expectations
              about what can become an official workplace tool.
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
            Build a Starter App · Screen 4 · Key Terms &amp; Safety Gear
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            Version Control, GitHub, Azure DevOps &amp; Safety Gear
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            As soon as you move past a single chat preview, a handful of terms
            will come up in every tutorial and IT conversation. Here is what
            they mean in plain language before you explore an app folder on{" "}
            <strong>Screen 5</strong>.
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

      {/* Plain-Language Primer: Version Control, GitHub & Azure DevOps */}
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
                    For office teams:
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
      <EditorialFigure
        src="/images/app-safety-gear.webp"
        alt="Warm editorial illustration of a bookmarked notebook and pocket watch for Git save points, two separate craft toolboxes for virtual environments, and a bordered craft cutting mat for a safe sandbox."
        className="bg-[var(--bg-surface)] shadow-sm"
        caption={
          <span className="grid grid-cols-1 gap-1.5 py-0.5 text-center text-xs font-medium text-[var(--ink-secondary)] sm:grid-cols-3">
            <span>Git = Save Points &amp; Undo</span>
            <span>Virtual Env = Separate Toolboxes</span>
            <span>Sandbox = Safe Practice Space</span>
          </span>
        }
      />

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

  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
          Build a Starter App · Screen 3 · See What You&apos;re Building
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          Preview two starter apps &amp; the files behind them
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Before you plan and build your own prototype in Screens 6 to 11, try
          a finished Cedar Hollow mini-app below and skim the plain-language list
          of the files that make it work.
        </p>
      </div>

      {/* Compact Example Toggle */}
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
              onClick={() => setActiveExampleId(app.id)}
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
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[var(--ink-muted)]">
              Replaces: {activeExample.replaces}
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
              {activeExample.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {activeExample.workplaceScenario}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={assetUrl(activeExample.practiceFileUrl)}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>{activeExample.practiceFileLabel}</span>
            </a>
            {activeExample.workedExampleUrl && (
              <a
                href={assetUrl(activeExample.workedExampleUrl)}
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

        {/* 1. LIVE CLICKABLE PREVIEW */}
        <div className="mt-5 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-canvas)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                Live preview: click a button to see how a small first version
                feels
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Everything here runs on made-up sample data right in your
                browser.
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

        {/* 2. FLAT, SCANNABLE LIST OF FILES INSIDE THE PROJECT FOLDER */}
        <div className="mt-6">
          <h4 className="flex items-center gap-2 text-base font-semibold text-[var(--ink-primary)]">
            <FolderOpen className="h-4 w-4 text-[var(--accent-terracotta)]" />
            <span>What sits inside this app&apos;s project folder</span>
          </h4>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            You never have to write code by hand. You write the plain-language
            brief and supply sample data, and AI maintains the rest. (Exact file
            names vary by builder.)
          </p>

          <ul className="mt-3 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            {activeExample.files.map((node) => (
              <li
                key={node.path}
                className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <code className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                      {node.path}
                    </code>
                    <span className="text-xs font-medium text-[var(--accent-teal-dark)]">
                      ({node.label})
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {node.plainEnglish}
                  </p>
                </div>
                <span className="w-fit shrink-0 rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                  Touched by: {node.owner}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. CLEAN HANDOFF TO THE NORMAL COURSE NEXT BUTTON */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/75 p-5 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
              How you&apos;ll build your own version next
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
              Click <strong>Next</strong> below to keep moving in order. Screens{" "}
              <strong>4.4 through 4.10</strong> walk you step by step through
              folders, your 1-page app plan, building your first prototype, save
              points, data storage, and the safety check.{" "}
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
              <>
                <a
                  href={coachSkill.downloadUrl}
                  download={`${coachSkill.slug}-SKILL.md`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>{coachSkill.slug} SKILL.md</span>
                </a>
                <a
                  href={coachSkill.zipUrl}
                  download={`${coachSkill.slug}.zip`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Download .zip (Claude)</span>
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
