"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  FolderCog,
  GraduationCap,
  Hammer,
  Library,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import {
  APP_BUILDER_ROUTE,
  APP_BUILDER_SCREEN_TOTAL,
  COURSE_LESSON_TOTAL,
  COURSE_PARTS,
  countAppBuilderDone,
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
  LEAD_GOVERN_MODULES,
  LEAD_GOVERN_MODULE_TOTAL,
  LEAD_GOVERN_TEMPLATE_TOTAL,
  leadProgressKey,
} from "@data/lead-and-govern";
import {
  LEARNING_HUB,
  LEARNING_HUB_PLAYBOOK_TOTAL,
  LEARNING_HUB_PROGRAM_TOTAL,
  LEARNING_HUB_ROUTE,
} from "@data/learning-hub";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";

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
  const doneLead = hydrated
    ? LEAD_GOVERN_MODULES.filter((mod) =>
        state.completedAppSteps.includes(leadProgressKey(mod.id))
      ).length
    : 0;
  const doneGuide = hydrated
    ? GUIDE_ENTRIES.filter((entry) =>
        state.completedAppSteps.includes(guideProgressKey(entry.id))
      ).length
    : 0;

  // Unified smart resume across all portal tracks
  const primaryResume = (() => {
    if (!hydrated) {
      return { href: "/learn", label: "Start Core Course (Part 1)" };
    }
    if (doneLessons > 0 && doneLessons < totalLessons) {
      return { href: "/learn", label: "Resume Core Course" };
    }
    if (doneWork > 0 && doneWork < WORK_SCREEN_TOTAL) {
      return { href: WORK_ROUTE, label: "Resume Advanced Workflows" };
    }
    if (doneApp > 0 && doneApp < APP_BUILDER_SCREEN_TOTAL) {
      return { href: APP_BUILDER_ROUTE, label: "Resume Build a Starter App" };
    }
    if (doneBridge > 0 && doneBridge < BRIDGE_SCREEN_TOTAL) {
      return { href: BRIDGE_ROUTE, label: "Resume Folder-Based AI Tools" };
    }
    if (doneLessons >= totalLessons && doneWork < WORK_SCREEN_TOTAL) {
      return { href: WORK_ROUTE, label: "Start Advanced Workflows" };
    }
    if (doneLead > 0 && doneLead < LEAD_GOVERN_MODULE_TOTAL) {
      return { href: GUIDE_ROUTE, label: "Continue Lead & Govern" };
    }
    if (doneGuide > 0 && doneGuide < GUIDE_ENTRY_TOTAL) {
      return { href: `${GUIDE_ROUTE}?view=concepts`, label: "Continue AI Concepts" };
    }
    return { href: "/learn", label: "Start Core Course (Part 1)" };
  })();

  const courseButtonLabel =
    doneLessons > 0 && doneLessons < totalLessons
      ? "Resume Core Course"
      : doneLessons >= totalLessons
        ? "Review Core Course"
        : "Start Core Course (Part 1)";

  const builderResume =
    doneWork > 0 && doneWork < WORK_SCREEN_TOTAL
      ? { href: WORK_ROUTE, label: "Resume Advanced Workflows" }
      : doneApp > 0 && doneApp < APP_BUILDER_SCREEN_TOTAL
        ? { href: APP_BUILDER_ROUTE, label: "Resume Starter App" }
        : doneBridge > 0 && doneBridge < BRIDGE_SCREEN_TOTAL
          ? { href: BRIDGE_ROUTE, label: "Resume Folder Tools" }
          : { href: WORK_ROUTE, label: "Open Advanced Workflows" };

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
                    At Work or Home · Zero-Login Practical AI Portal
                  </p>

                  <h1 className="mt-4 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                    Pick the path that matches what you need today: learn safe
                    everyday basics, run a guided workshop on a real office
                    task, build repeatable workflows and prototypes, or lead and
                    govern AI across your team.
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
                      onClick={() => openTranslator()}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>Plain-English Buzzword Translator</span>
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
                      No login required. Progress stays private in your browser,
                      and every practice file uses safe, made-up (Green) data.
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
                        New to AI at work or building a solid foundation? Walk
                        step by step through Green/Yellow/Red data safety,
                        everyday documents, KPI dashboards, flyers, and reusable
                        checklists.
                      </p>

                      {/* Inline 3-Part Course Jump Strip */}
                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        {COURSE_PARTS.map((part) => {
                          const partDone = hydrated
                            ? part.screens.filter((s) =>
                                isCourseScreenDone(
                                  s,
                                  state.completedLessonIds,
                                  state.completedAppSteps
                                )
                              ).length
                            : 0;
                          const complete =
                            hydrated && partDone === part.screens.length;
                          return (
                            <Link
                              key={part.id}
                              href={`/learn?part=${part.number}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                            >
                              {complete && (
                                <Check className="h-3 w-3 text-[var(--safety-green-ink)]" />
                              )}
                              <span>
                                {part.shortLabel}
                                {partDone > 0
                                  ? ` (${partDone}/${part.screens.length})`
                                  : ""}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href="/learn"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                      >
                        <span>{courseButtonLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>

                  {/* Door 2: Practical AI Applications */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <Hammer className="h-3.5 w-3.5" />
                          <span>Practical Toolkit · Real Deliverables</span>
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
                        Have a concrete job on your desk today? Follow a 4-step
                        Work Recipe (meeting logs, budgets, dashboards, surveys,
                        vendor quotes, training guides, or flyers) or copy a
                        ready-to-use Reusable Checklist.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] text-[var(--ink-muted)]">
                        {[
                          "Meeting Action Logs",
                          "KPI Dashboards",
                          "Budget Trade-Offs",
                          "Vendor Quotes",
                          "Policy Job Aids",
                          "Event Flyers",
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
                        <span>Browse Work Recipes</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/skills"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                      >
                        <Wrench className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                        <span>{data.skills.length} Reusable Checklists</span>
                      </Link>
                    </div>
                  </article>

                  {/* Door 3: Build Workflows & Projects */}
                  <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-t-4 border-t-[var(--accent-teal-dark)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)]">
                          <BriefcaseBusiness className="h-3.5 w-3.5" />
                          <span>Build &amp; Automate · 3 Tracks</span>
                        </span>
                        <span className="text-xs font-medium text-[var(--ink-muted)]">
                          Workflows · Apps · Folder Tools
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        Build Workflows &amp; Projects
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        Ready to move beyond single prompts? Grow across five
                        outcome-based workflow levels, prototype a browser
                        starter app, or build multi-file projects with
                        folder-based AI tools.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        <Link
                          href={WORK_ROUTE}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <BriefcaseBusiness className="h-3 w-3 text-[var(--accent-teal)]" />
                          <span>
                            Advanced Workflows
                            {doneWork > 0 ? ` (${doneWork}/${WORK_SCREEN_TOTAL})` : ""}
                          </span>
                        </Link>
                        <Link
                          href={APP_BUILDER_ROUTE}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <Code2 className="h-3 w-3 text-[var(--accent-teal-dark)]" />
                          <span>
                            Build a Starter App
                            {doneApp > 0
                              ? ` (${doneApp}/${APP_BUILDER_SCREEN_TOTAL})`
                              : ""}
                          </span>
                        </Link>
                        <Link
                          href={BRIDGE_ROUTE}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <FolderCog className="h-3 w-3 text-[var(--accent-terracotta)]" />
                          <span>
                            Folder-Based AI Tools
                            {doneBridge > 0
                              ? ` (${doneBridge}/${BRIDGE_SCREEN_TOTAL})`
                              : ""}
                          </span>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={builderResume.href}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <span>{builderResume.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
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
                        Managing a team, sponsoring pilots, or working with IT?
                        Build a human-first learning culture, prioritize
                        low-risk high-value wins, forecast license and token
                        costs, and download approval-ready governance templates.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        <Link
                          href="/field-guide?module=risk-value-quadrant"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <ShieldCheck className="h-3 w-3 text-[var(--accent-teal)]" />
                          <span>Risk × Value Matrix</span>
                        </Link>
                        <Link
                          href="/field-guide?module=learning-culture-and-partners"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <Users className="h-3 w-3 text-[var(--accent-terracotta)]" />
                          <span>Workshops &amp; Vendor Training</span>
                        </Link>
                        <Link
                          href="/field-guide?view=templates"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                        >
                          <span>{LEAD_GOVERN_TEMPLATE_TOTAL} Leader Templates →</span>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={GUIDE_ROUTE}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <span>Open Lead &amp; Govern Playbook</span>
                        <ArrowRight className="h-3.5 w-3.5" />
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
                        Learning Hub · {LEARNING_HUB_PROGRAM_TOTAL} Programs ·{" "}
                        {LEARNING_HUB_PLAYBOOK_TOTAL} Playbooks &amp; Voices ·{" "}
                        {data.resources.length} Walkthroughs
                      </span>
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      Looking for role-based playlists, certifications, books,
                      or external courses?
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                      {LEARNING_HUB.roles.map((r) => (
                        <Link
                          key={r.id}
                          href={`/resources?role=${r.id}`}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-medium text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                        >
                          {r.label} Playlist →
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={LEARNING_HUB_ROUTE}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[var(--accent-teal-dark)]"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Open Learning Hub</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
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
                  Across every lesson and workshop, you walk AI through the same
                  everyday rhythm you use with a colleague. Practice files
                  follow one fictional department (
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
