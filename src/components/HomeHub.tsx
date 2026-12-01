"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Code2,
  FileSpreadsheet,
  FolderCog,
  GraduationCap,
  Hammer,
  Layers,
  Telescope,
  Wrench,
} from "lucide-react";
import { COURSE_LESSON_TOTAL, isCourseScreenDone, COURSE_PARTS } from "@data/course-outline";
import { WORK_ROUTE, WORK_SCREEN_TOTAL } from "@data/put-ai-to-work";
import { BRIDGE_ROUTE, BRIDGE_SCREEN_TOTAL } from "@data/build-bigger-projects";
import { GUIDE_ENTRY_TOTAL, GUIDE_ROUTE } from "@data/field-guide";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";

interface HomeHubProps {
  data: PortalData;
}

const PART_ICONS = [BookOpenCheck, FileSpreadsheet, Layers, Code2];

export function HomeHub({ data }: HomeHubProps) {
  const { state, hydrated } = useLearningProgress();
  const totalLessons = COURSE_LESSON_TOTAL;

  return (
    <SiteFrame
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <>
          {/* Calm Editorial Hero */}
          <section className="animate-editorial-in pt-10 pb-12 sm:pt-14 sm:pb-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    At Work or Home · 4-Part Self-Paced Course
                  </p>

                  <h1 className="mt-5 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
                    A practical, page-by-page course for everyday office use,
                    moving step by step from data safety and grounded policies
                    to dashboards, reusable checklists, and your first real team
                    app.
                  </p>

                  {/* Primary Entry Actions */}
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link
                      href="/learn?part=1"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent-terracotta)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <GraduationCap className="h-4 w-4" />
                      <span>Start the Course (Part 1)</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                      href="/projects"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <Hammer className="h-4 w-4 text-[var(--accent-teal)]" />
                      <span>I need a quick Work Recipe</span>
                    </Link>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                    <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
                    <button
                      type="button"
                      onClick={() => openTranslator("Skill")}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>
                        New to terms like Skills, Connectors, or Save Points?
                      </span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                      <Image
                        src="/images/hero-playbook.webp"
                        alt="Warm editorial illustration of scattered desk notes organizing smoothly into a project folder, checklist, dashboard chart, and event flyer."
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-3 py-2.5 text-xs text-[var(--ink-muted)]">
                      Move through Parts 1–4 one short, open screen at a time.
                      No login required, and your progress stays saved in your
                      browser.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* Conversational AI Rhythm Strip: Set the Scene -> Brainstorm -> Plan -> Build -> Polish -> Repeat */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 sm:py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  The Big Shift · Have the Conversation with AI
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  Better results come from a conversation, not a single prompt
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Instead of typing one wish into a blank chat, walk AI through
                  the same everyday rhythm you use with a colleague, and repeat
                  the loop on a finished draft to keep sharpening it. Every
                  part of the course follows one fictional department (
                  <strong>Cedar Hollow Parks &amp; Recreation</strong>) so every
                  practice file and lesson connects.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  {
                    step: "01",
                    name: "Set the scene",
                    desc: "Share who is in the room, what files you have, and what you need.",
                  },
                  {
                    step: "02",
                    name: "Brainstorm",
                    desc: "Talk through 2–3 angles with AI before committing to one.",
                  },
                  {
                    step: "03",
                    name: "Plan",
                    desc: "Use a Saved Checklist to approve a short blueprint first.",
                  },
                  {
                    step: "04",
                    name: "Build",
                    desc: "Generate the doc, dashboard, handout, or small prototype.",
                  },
                  {
                    step: "05",
                    name: "Polish",
                    desc: "Use review lenses to catch blind spots from another perspective.",
                  },
                  {
                    step: "↻",
                    name: "Repeat",
                    desc: "Run another quick round on a finished draft to sharpen it.",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <span className="font-mono text-xs font-bold text-[var(--accent-teal)]">
                      {item.step}
                    </span>
                    <p className="mt-1 font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Unified 4-Part Course Map */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    One Clear Course · 4 Parts in Order
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Start at Part 1 and go at your own pace
                  </h2>
                  <p className="mt-2.5 text-sm text-[var(--ink-secondary)]">
                    Every screen is short, open, and focused on one hands-on
                    habit, with supporting videos right at the bottom when you
                    want to see it in action.
                  </p>
                </div>

                <Link
                  href="/learn?part=1"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                >
                  <span>Open The Course</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {COURSE_PARTS.map((part, index) => {
                  const Icon = PART_ICONS[index] ?? GraduationCap;
                  const doneCount = hydrated
                    ? part.screens.filter((s) =>
                        isCourseScreenDone(
                          s,
                          state.completedLessonIds,
                          state.completedAppSteps
                        )
                      ).length
                    : 0;
                  const isComplete =
                    hydrated && doneCount === part.screens.length;

                  return (
                    <article
                      key={part.id}
                      className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isComplete
                                ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                                : "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]"
                            }`}
                          >
                            {isComplete && <Check className="h-3 w-3" />}
                            <span>
                              Part {part.number} ·{" "}
                              {doneCount > 0
                                ? `${doneCount}/${part.screens.length} done`
                                : `${part.screens.length} screens`}
                            </span>
                          </span>
                        </div>

                        <h3 className="mt-4 font-editorial text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                          {part.title.replace(/^Part \d+:\s*/, "")}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {part.summary}
                        </p>
                      </div>

                      <Link
                        href={`/learn?part=${part.number}`}
                        className={`mt-5 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                          part.number === 1
                            ? "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                            : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                        }`}
                      >
                        <span>
                          {part.number === 1
                            ? "Start Part 1"
                            : `Open Part ${part.number}`}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </article>
                  );
                })}
              </div>

              {/* Four-stage journey map above the post-course cards */}
              <figure className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                <Image
                  src="/images/four-stage-journey.webp"
                  alt="A path through four stages: The Course, Put AI to Work, Build Bigger Projects, and The Field Guide."
                  width={1376}
                  height={768}
                  className="h-auto w-full rounded-xl"
                />
              </figure>

              {/* What comes after the course */}
              <div className="editorial-card mt-6 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="w-full shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] sm:w-44">
                    <Image
                      src="/images/work-hero.webp"
                      alt="An illustrated desk where one folder of papers flows along arrows into a row of finished reports."
                      width={1376}
                      height={768}
                      className="h-auto w-full"
                    />
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      <BriefcaseBusiness className="h-3.5 w-3.5" />
                      <span>After the Course · {WORK_SCREEN_TOTAL} Screens</span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Put AI to Work
                    </h3>
                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Finished the course? Take the next step and put AI to work
                      like a real teammate, growing across five levels from
                      Client to Director with orchestrators, agent teams, and
                      multi-model workflows.
                    </p>
                  </div>
                </div>
                <Link
                  href={WORK_ROUTE}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <span>Open Put AI to Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="editorial-card mt-4 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="w-full shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] sm:w-44">
                    <Image
                      src="/images/bridge-hero.webp"
                      alt="An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page."
                      width={1376}
                      height={768}
                      className="h-auto w-full"
                    />
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      <FolderCog className="h-3.5 w-3.5" />
                      <span>On Your Own Computer · {BRIDGE_SCREEN_TOTAL} Screens</span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Build Bigger Projects
                    </h3>
                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Ready to step out of the chat window? Carry your
                      Orchestrator and Director habits into folder-based tools
                      like Claude Code, Codex, and Antigravity (and multi-model
                      builders) using made-up data.
                    </p>
                  </div>
                </div>
                <Link
                  href={BRIDGE_ROUTE}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <span>Open Build Bigger Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="editorial-card mt-4 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="w-full shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] sm:w-44">
                    <Image
                      src="/images/guide-hero.webp"
                      alt="An illustrated open field notebook with small sketches of connected shapes, beside binoculars and a pencil."
                      width={1376}
                      height={768}
                      className="h-auto w-full"
                    />
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      <Telescope className="h-3.5 w-3.5" />
                      <span>Ideas, Not Instructions · {GUIDE_ENTRY_TOTAL} Pages</span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      The Field Guide
                    </h3>
                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Plain-English translations of orchestrators, fleets,
                      swarms, and multi-model tools, with honest guidance on
                      what is worth using and a Teach-Me prompt on every page.
                    </p>
                  </div>
                </div>
                <Link
                  href={GUIDE_ROUTE}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <span>Open the Field Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Clean 2-Card Desk Tools Strip */}
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="editorial-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      <Hammer className="h-3.5 w-3.5" />
                      <span>Use Case Catalog · {data.recipes.length} Workshops</span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Everyday Work Recipes
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Need a deliverable right now? Browse step-by-step office
                      workshops for dashboards, budgets, surveys, trackers,
                      training packs, and flyers, with safe practice files
                      included.
                    </p>
                  </div>
                  <Link
                    href="/projects"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                  >
                    <span>Open Work Recipes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="editorial-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      <Wrench className="h-3.5 w-3.5" />
                      <span>Reusable Checklists · {data.skills.length} Skills</span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Starter Skills (<code className="font-mono text-base">SKILL.md</code>)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      One-click Copy as Prompt for any free or basic chat, or
                      one-click Download{" "}
                      <code className="font-mono text-xs">SKILL.md</code> for
                      Claude, Copilot, Gemini, and coding tools.
                    </p>
                  </div>
                  <Link
                    href="/skills"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Browse {data.skills.length} Skills</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteFrame>
  );
}
