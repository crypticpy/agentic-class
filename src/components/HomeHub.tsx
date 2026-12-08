"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Hammer,
  Library,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import {
  APP_BUILDER_ROUTE,
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_LESSON_TOTAL,
  countAppBuilderDone,
  countCourseLessonsDone,
} from "@data/course-outline";
import {
  WORK_ROUTE,
  WORK_SCREEN_TOTAL,
  WORK_SECTION,
} from "@data/put-ai-to-work";
import {
  BRIDGE_ROUTE,
  BRIDGE_SCREEN_TOTAL,
  BRIDGE_SECTION,
} from "@data/build-bigger-projects";
import { GUIDE_ROUTE } from "@data/field-guide";
import {
  LEAD_GOVERN_MODULE_TOTAL,
  LEAD_GOVERN_TEMPLATE_TOTAL,
} from "@data/lead-and-govern";
import {
  LEARNING_HUB_PLAYBOOK_TOTAL,
  LEARNING_HUB_PROGRAM_TOTAL,
  LEARNING_HUB_ROUTE,
} from "@data/learning-hub";
import { PLAYBOOK_STAGES } from "@data/portal-content";
import type { PortalData } from "@/lib/portalData";
import { buildProgressSummary } from "@/lib/progressSummary";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame, getResumeTarget } from "./SiteFrame";
import { assetUrl } from "@/lib/assetUrl";

interface HomeHubProps {
  data: PortalData;
}

export function HomeHub({ data }: HomeHubProps) {
  const { state, hydrated } = useLearningProgress();
  const totalLessons = COURSE_LESSON_TOTAL;
  const doneLessons = hydrated
    ? countCourseLessonsDone(state.completedLessonIds, state.completedAppSteps)
    : 0;
  const doneWork = hydrated
    ? WORK_SECTION.countDone(state.completedAppSteps)
    : 0;
  const doneApp = hydrated
    ? countAppBuilderDone(state.completedLessonIds, state.completedAppSteps)
    : 0;
  const doneBridge = hydrated
    ? BRIDGE_SECTION.countDone(state.completedAppSteps)
    : 0;

  // Same resume rule as the saved-progress bar, so the two never disagree
  const primaryResume = hydrated
    ? getResumeTarget(state, totalLessons)
    : { href: "/learn", label: "Start Core Course (Part 1)" };
  const hasSavedProgress = hydrated && state.lastUpdatedAt !== null;
  const starterRecipe = data.recipes.find((r) => r.id === "event-flyer");
  const starterMinutes = starterRecipe?.timeEstimate
    ? starterRecipe.timeEstimate.replace(/^(\d+)-(\d+) min$/, "$1 to $2 minutes")
    : "30 minutes";

  const courseButtonLabel =
    doneLessons > 0 && doneLessons < totalLessons
      ? "Resume Core Course"
      : doneLessons >= totalLessons
        ? "Review Core Course"
        : "Start Core Course (Part 1)";
  // When the hero button already sends the learner into the course, the card
  // button steps down to an outline so there is one obvious first click.
  const courseDuplicatesHero = primaryResume.href === "/learn";

  const builderResume =
    doneWork > 0 && doneWork < WORK_SCREEN_TOTAL
      ? { href: WORK_ROUTE, label: "Resume Advanced Workflows" }
      : doneApp > 0 && doneApp < APP_BUILDER_SCREEN_TOTAL
        ? { href: APP_BUILDER_ROUTE, label: "Resume Build a Starter App" }
        : doneBridge > 0 && doneBridge < BRIDGE_SCREEN_TOTAL
          ? { href: BRIDGE_ROUTE, label: "Resume Folder-Based AI Tools" }
          : { href: WORK_ROUTE, label: "Open Advanced Workflows" };

  const builderSecondaryLinks =
    builderResume.href === APP_BUILDER_ROUTE
      ? [
          { href: WORK_ROUTE, label: "Advanced Workflows →" },
          { href: BRIDGE_ROUTE, label: "Folder-Based AI Tools →" },
        ]
      : builderResume.href === BRIDGE_ROUTE
        ? [
            { href: WORK_ROUTE, label: "Advanced Workflows →" },
            { href: APP_BUILDER_ROUTE, label: "Build a Starter App →" },
          ]
        : [
            { href: APP_BUILDER_ROUTE, label: "Build a Starter App →" },
            { href: BRIDGE_ROUTE, label: "Folder-Based AI Tools →" },
          ];

  const progressSummary = useMemo(
    () =>
      buildProgressSummary({
        progress: state,
        paths: data.paths,
        resources: data.resources,
        skills: data.skills,
        recipes: data.recipes,
        stageTitles: PLAYBOOK_STAGES.map((s) => ({
          stage: s.stage,
          title: s.title,
        })),
      }),
    [state, data]
  );

  return (
    <SiteFrame
      progressState={state}
      progressSummary={progressSummary}
      hydrated={hydrated}
      totalLessons={totalLessons}
      hideProgressBar
    >
      {({ openTranslator, openProgress }) => (
        <>
          {/* Calm Editorial Portal Hero */}
          <section className="animate-editorial-in pt-8 pb-10 sm:pt-12 sm:pb-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    Free Playbook · Work or Home · No Account Needed
                  </p>

                  <h1 className="mt-4 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                    Practical guides for using AI on real office work, without
                    coding or jargon. Start with the basics or jump straight to
                    a task on your desk.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={primaryResume.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <span>{primaryResume.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/projects?recipe=event-flyer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <span>Have {starterMinutes}? Try a Starter Task</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                    <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
                    <button
                      type="button"
                      onClick={() => openTranslator()}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>Plain-Language Buzzword Translator</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                    {hasSavedProgress && (
                      <button
                        type="button"
                        onClick={openProgress}
                        className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                      >
                        View or back up your saved progress
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                      <Image
                        src={assetUrl("/images/hero-playbook.webp")}
                        alt="Warm editorial illustration of scattered desk notes organizing smoothly into a project folder, checklist, dashboard chart, and event flyer."
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-3 py-2 text-xs text-[var(--ink-muted)]">
                      No login required. Progress stays private in your browser,
                      and every practice file uses safe, made-up Cedar Hollow
                      data.
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* 4 Intent-Based Front Doors */}
              <div id="choose-your-path" className="mt-10 scroll-mt-24">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                      Choose Your Path
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                      What brings you here today?
                    </h2>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Start with one door and switch paths anytime.
                  </p>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {/* Door 1: Learn AI Basics Safely */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-terracotta)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          <span>3-Part Core Course · No Coding</span>
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            doneLessons > 0
                              ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                              : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {doneLessons > 0
                            ? `${doneLessons}/${totalLessons} screens done`
                            : `${totalLessons} short screens`}
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Learn AI Basics Safely
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Start here if AI at work still feels new. You&apos;ll
                        practice Green/Yellow/Red data safety and build everyday
                        docs, dashboards, flyers, and checklists step by step.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href="/learn"
                        className={
                          courseDuplicatesHero
                            ? "inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta-dark)]"
                            : "inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                        }
                      >
                        <span>{courseButtonLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/learn?part=2"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-teal)]"
                      >
                        Already set up and safe with AI chat? Skip to Part 2 →
                      </Link>
                    </div>
                  </article>

                  {/* Door 2: Practical AI Applications */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <Hammer className="h-3.5 w-3.5" />
                          <span>Toolkit · Real Deliverables</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          {data.recipes.length} workshops · {data.skills.length}{" "}
                          checklists
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Practical AI Applications
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Need to finish a real task today? Follow a 4-step Work
                        Recipe with sample files, or grab a Reusable Checklist
                        you can paste straight into chat.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-teal-dark)]"
                      >
                        <span>Browse Work Recipes</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/skills"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-teal)]"
                      >
                        {data.skills.length} Reusable Checklists →
                      </Link>
                    </div>
                  </article>

                  {/* Door 3: Build Workflows & Projects */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal-dark)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <BriefcaseBusiness className="h-3.5 w-3.5" />
                          <span>Build · 3 Tracks</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          Workflows · Starter App · Folder Tools
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Build Workflows &amp; Projects
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Move past one-off chat prompts. Build repeatable team
                        workflows, try prototyping a small browser app, or work
                        across whole folders of files.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href={builderResume.href}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <span>{builderResume.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {builderSecondaryLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-teal)]"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </article>

                  {/* Door 4: Lead & Govern AI */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-ochre)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-amber-tint)] px-3 py-1 text-xs font-semibold text-[var(--safety-yellow-ink)]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Managers, Sponsors &amp; IT Leaders</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          {LEAD_GOVERN_MODULE_TOTAL} modules ·{" "}
                          {LEAD_GOVERN_TEMPLATE_TOTAL} templates
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Lead &amp; Govern AI
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        For managers, sponsors, and IT leads. Help your team
                        adopt AI without fear, pick safe early pilots, estimate
                        license costs, and download governance templates.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href={GUIDE_ROUTE}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <span>Open Leadership Playbook</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/field-guide?view=cohort"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-teal)]"
                      >
                        Cohort Kit &amp; {LEAD_GOVERN_TEMPLATE_TOTAL} Leader
                        Templates →
                      </Link>
                    </div>
                  </article>
                </div>

                {/* Calm Supporting Learning Hub Strip */}
                <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-sage-tint)]/65 p-5 sm:flex-row sm:items-center">
                  <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal-dark)]">
                      <Library className="h-3.5 w-3.5" />
                      <span>
                        Library · {LEARNING_HUB_PROGRAM_TOTAL} Programs ·{" "}
                        {LEARNING_HUB_PLAYBOOK_TOTAL} Playbooks &amp; Voices ·{" "}
                        {data.resources.length} Walkthroughs
                      </span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Vetted courses, certifications, books, and reading lists
                      by role
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                    <Link
                      href={LEARNING_HUB_ROUTE}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[var(--accent-teal-dark)]"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>Explore Courses &amp; Career Plans</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/videos"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <PlayCircle className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                      <span>Browse Video Directory →</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Conversational AI Rhythm Strip */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 sm:py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  Our Core Habit · Have the Conversation with AI
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  Better results come from a conversation, not a single prompt
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Treat AI like a new teammate: share context, talk through
                  options, agree on a plan, then review the draft. Every
                  practice file comes from one fictional department (
                  <strong>Cedar Hollow Parks &amp; Recreation</strong>), so you
                  can try everything safely with made-up data.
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
                    desc: "Talk through 2 to 3 angles with AI before committing to one.",
                  },
                  {
                    step: "03",
                    name: "Plan",
                    desc: "Use a Reusable Checklist to approve a short blueprint first.",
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
        </>
      )}
    </SiteFrame>
  );
}
