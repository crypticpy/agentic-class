"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Code2,
  FileSpreadsheet,
  FolderCog,
  GraduationCap,
  Hammer,
  Layers,
  Library,
  ShieldCheck,
  Telescope,
  Wrench,
} from "lucide-react";
import {
  COURSE_LESSON_TOTAL,
  COURSE_PARTS,
  countCourseLessonsDone,
  isCourseScreenDone,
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
import {
  GUIDE_ENTRIES,
  GUIDE_ENTRY_TOTAL,
  GUIDE_ROUTE,
  guideProgressKey,
} from "@data/field-guide";
import {
  LEARNING_HUB_PROGRAM_TOTAL,
  LEARNING_HUB_ROUTE,
} from "@data/learning-hub";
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
  const doneLessons = hydrated
    ? countCourseLessonsDone(state.completedLessonIds)
    : 0;
  const doneWork = hydrated
    ? WORK_SECTION.countDone(state.completedAppSteps)
    : 0;
  const doneBridge = hydrated
    ? BRIDGE_SECTION.countDone(state.completedAppSteps)
    : 0;
  const doneGuide = hydrated
    ? GUIDE_ENTRIES.filter((entry) =>
        state.completedAppSteps.includes(guideProgressKey(entry.id))
      ).length
    : 0;

  // Smart resume target across all four learning stages
  const primaryResume = (() => {
    if (!hydrated) {
      return { href: "/learn", label: "Start The Course (Part 1)" };
    }
    if (doneLessons > 0 && doneLessons < totalLessons) {
      return { href: "/learn", label: "Resume The Course" };
    }
    if (doneLessons >= totalLessons && doneWork < WORK_SCREEN_TOTAL) {
      return {
        href: WORK_ROUTE,
        label: doneWork > 0 ? "Resume Put AI to Work" : "Start Put AI to Work",
      };
    }
    if (doneWork > 0 && doneWork < WORK_SCREEN_TOTAL) {
      return { href: WORK_ROUTE, label: "Resume Put AI to Work" };
    }
    if (doneWork >= WORK_SCREEN_TOTAL && doneBridge < BRIDGE_SCREEN_TOTAL) {
      return {
        href: BRIDGE_ROUTE,
        label:
          doneBridge > 0
            ? "Resume Build Bigger Projects"
            : "Start Build Bigger Projects",
      };
    }
    if (doneBridge > 0 && doneBridge < BRIDGE_SCREEN_TOTAL) {
      return { href: BRIDGE_ROUTE, label: "Resume Build Bigger Projects" };
    }
    if (doneBridge >= BRIDGE_SCREEN_TOTAL && doneGuide < GUIDE_ENTRY_TOTAL) {
      return {
        href: GUIDE_ROUTE,
        label: doneGuide > 0 ? "Resume The Field Guide" : "Open The Field Guide",
      };
    }
    if (doneGuide > 0) {
      return { href: GUIDE_ROUTE, label: "Resume The Field Guide" };
    }
    return { href: "/learn", label: "Start The Course (Part 1)" };
  })();

  const door1Resume =
    doneLessons >= totalLessons && doneWork < WORK_SCREEN_TOTAL
      ? {
          href: WORK_ROUTE,
          label: doneWork > 0 ? "Resume Put AI to Work" : "Start Put AI to Work",
        }
      : doneLessons >= totalLessons &&
          doneWork >= WORK_SCREEN_TOTAL &&
          doneBridge < BRIDGE_SCREEN_TOTAL
        ? {
            href: BRIDGE_ROUTE,
            label:
              doneBridge > 0
                ? "Resume Build Bigger Projects"
                : "Start Build Bigger Projects",
          }
        : doneLessons > 0
          ? { href: "/learn", label: "Resume The Course" }
          : { href: "/learn", label: "Start The Course (Part 1)" };

  return (
    <SiteFrame
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <>
          {/* Calm Editorial Portal Hero */}
          <section className="animate-editorial-in pt-8 pb-10 sm:pt-12 sm:pb-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    At Work or Home · Zero-Login AI Learning Portal
                  </p>

                  <h1 className="mt-4 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                    Pick the path that fits what you need today: level up your
                    hands-on AI skills step by step, grab a proven office work
                    recipe, explore governance and concepts, or browse curated
                    certifications and external courses.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={primaryResume.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <span>{primaryResume.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href="#choose-your-path"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <span>Or choose a path below</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                    <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
                    <button
                      type="button"
                      onClick={() => openTranslator("Skill")}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>
                        New to terms like Skills, Orchestrators, or Connectors?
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
                    <figcaption className="px-3 py-2 text-xs text-[var(--ink-muted)]">
                      No login required. Your progress stays saved in this
                      browser, and every practice file uses safe, made-up
                      (Green) data.
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* 4-Door Portal Front Entry ("What brings you here today?") */}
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
                  {/* Door 1: Level Up Your AI Skills */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-terracotta)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          <span>Guided Skill Path · 3 Stages</span>
                        </span>
                        {doneLessons > 0 && (
                          <span className="rounded-full bg-[var(--safety-green-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
                            {doneLessons}/{totalLessons} course lessons
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Level Up Your AI Skills
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Want a structured, hands-on journey? Start with data
                        safety and everyday deliverables, grow across five
                        levels from Client to Director, and build projects in
                        your own folder.
                      </p>

                      {/* Inline 3-Stage Jump Strip */}
                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        <Link
                          href="/learn"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                        >
                          <GraduationCap className="h-3 w-3 text-[var(--accent-terracotta)]" />
                          <span>1. The Course (4 Parts)</span>
                        </Link>
                        <Link
                          href={WORK_ROUTE}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <BriefcaseBusiness className="h-3 w-3 text-[var(--accent-teal)]" />
                          <span>
                            2. Put AI to Work
                            {doneWork > 0 ? ` (${doneWork}/${WORK_SCREEN_TOTAL})` : ""}
                          </span>
                        </Link>
                        <Link
                          href={BRIDGE_ROUTE}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <FolderCog className="h-3 w-3 text-[var(--accent-terracotta)]" />
                          <span>
                            3. Bigger Projects
                            {doneBridge > 0 ? ` (${doneBridge}/${BRIDGE_SCREEN_TOTAL})` : ""}
                          </span>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={door1Resume.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                      >
                        <span>{door1Resume.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>

                  {/* Door 2: Try a Real Work Project */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <Hammer className="h-3.5 w-3.5" />
                          <span>Use Cases &amp; Checklists</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          {data.recipes.length} workshops · {data.skills.length} skills
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Try a Real Work Project
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Have a concrete task on your desk right now? Pick a
                        proven 4-step office recipe (budgets, dashboards,
                        surveys, flyers, trackers, or policy cards) or grab a
                        copy-paste{" "}
                        <code className="font-mono text-xs">SKILL.md</code>{" "}
                        checklist.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] text-[var(--ink-muted)]">
                        {[
                          "KPI Dashboards",
                          "Budget Variance",
                          "Vendor Quotes",
                          "Training Packs",
                          "Event Flyers",
                          "Starter Apps",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-teal-dark)]"
                      >
                        <span>Browse {data.recipes.length} Work Recipes</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/skills"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                      >
                        <Wrench className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                        <span>{data.skills.length} Starter Skills</span>
                      </Link>
                    </div>
                  </article>

                  {/* Door 3: Lead, Govern & Understand AI */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-ochre)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-amber-tint)] px-3 py-1 text-xs font-semibold text-[var(--safety-yellow-ink)]">
                          <Telescope className="h-3.5 w-3.5" />
                          <span>Leadership &amp; Mental Models</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          {GUIDE_ENTRY_TOTAL} plain-English pages
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Lead, Govern &amp; Understand AI
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Sponsoring AI initiatives, advising IT, or decoding
                        terms like orchestrators, fleets, swarms, and prompt
                        injection? Read concise field briefings with zero coding
                        steps and a Teach-Me prompt on every page.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={GUIDE_ROUTE}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <span>Open The Field Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/field-guide?topic=leading-and-governing-ai"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Leading &amp; Governing AI →</span>
                      </Link>
                    </div>
                  </article>

                  {/* Door 4: External Learning Hub */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal-dark)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <Library className="h-3.5 w-3.5" />
                          <span>External Learning Hub</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          {LEARNING_HUB_PROGRAM_TOTAL} programs ·{" "}
                          {data.resources.length} links
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Certifications, Courses &amp; Voices
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Looking for current certifications (AI-901, AB-731,
                        AIGP, PMI-CPMAI, AI-103), NIST and public-sector
                        governance paths, practical books, trusted voices, and
                        our full verified video and guide directory? Start here.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href={LEARNING_HUB_ROUTE}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <Award className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                        <span>Open External Learning Hub</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/resources?track=strategy-governance"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                      >
                        Governance Track →
                      </Link>
                      <Link
                        href="/resources?track=it-leadership"
                        className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                      >
                        IT Delivery Track →
                      </Link>
                    </div>
                  </article>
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
                  Across every course lesson and work recipe, you walk AI
                  through the same everyday rhythm you use with a colleague.
                  Practice files follow one fictional department (
                  <strong>Cedar Hollow Parks &amp; Recreation</strong>) so
                  everything connects cleanly with safe, made-up (Green) data.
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

          {/* Full 4-Stage Learning Roadmap (For Explorers Scrolling Down) */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-12 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                    Full Portal Map · All 4 Stages
                  </p>
                  <h2 className="mt-1 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    How the four learning stages fit together
                  </h2>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    Start at Part 1 if you are newer to AI at work, or jump
                    straight into any stage that matches where you are today.
                  </p>
                </div>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                >
                  <span>Open The Course</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <figure className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                <Image
                  src="/images/four-stage-journey.webp"
                  alt="A path through four stages: The Course, Put AI to Work, Build Bigger Projects, and The Field Guide."
                  width={1376}
                  height={768}
                  className="h-auto w-full rounded-xl"
                />
              </figure>

              {/* Compact 4-Part Course Cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                            <Icon className="h-4 w-4" />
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
                        <h3 className="mt-3 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                          {part.title.replace(/^Part \d+:\s*/, "")}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {part.summary}
                        </p>
                      </div>

                      <Link
                        href={`/learn?part=${part.number}`}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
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

              {/* Post-Course Stage Strip (Stages 2, 3 & 4) */}
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                <div className="editorial-card flex flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="mb-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      <Image
                        src="/images/work-hero.webp"
                        alt="An illustrated desk where one folder of papers flows along arrows into a row of finished reports."
                        width={1376}
                        height={768}
                        className="h-auto w-full"
                      />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                      Stage 2 · {WORK_SCREEN_TOTAL} Screens
                    </p>
                    <h3 className="mt-0.5 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      Put AI to Work (Client to Director)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Five levels of delegating real work: research briefs,
                      chained checklists, orchestrators, standing teams, and
                      multi-model fleets.
                    </p>
                  </div>
                  <Link
                    href={WORK_ROUTE}
                    className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Open Stage 2</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="editorial-card flex flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="mb-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      <Image
                        src="/images/bridge-hero.webp"
                        alt="An illustrated home desk with a laptop, an open folder of files beside it, and a finished report page."
                        width={1376}
                        height={768}
                        className="h-auto w-full"
                      />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      Stage 3 · {BRIDGE_SCREEN_TOTAL} Screens
                    </p>
                    <h3 className="mt-0.5 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      Build Bigger Projects
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Take your Orchestrator and Director habits into folder
                      tools like Claude Code, Codex, and Antigravity using safe
                      made-up data.
                    </p>
                  </div>
                  <Link
                    href={BRIDGE_ROUTE}
                    className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Open Stage 3</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="editorial-card flex flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="mb-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      <Image
                        src="/images/guide-leading-governance.webp"
                        alt="Editorial illustration of an AI governance compass showing safe boundaries, vendor review, and clear sponsorship."
                        width={1376}
                        height={768}
                        className="h-auto w-full"
                      />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--safety-yellow-ink)]">
                      Stage 4 · {GUIDE_ENTRY_TOTAL} Briefings
                    </p>
                    <h3 className="mt-0.5 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      The Field Guide
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Plain-English mental models for governance, risk,
                      connectors, agents, fleets, and swarms, each with a
                      Teach-Me prompt.
                    </p>
                  </div>
                  <Link
                    href={GUIDE_ROUTE}
                    className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Open Stage 4</span>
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
