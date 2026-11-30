"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpenCheck,
  Code2,
  GraduationCap,
  Hammer,
  Wrench,
} from "lucide-react";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";

interface HomeHubProps {
  data: PortalData;
}

export function HomeHub({ data }: HomeHubProps) {
  const { state, hydrated } = useLearningProgress();
  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  return (
    <SiteFrame
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {({ openTranslator }) => (
        <>
          {/* Calm Dual-Intent Editorial Hero */}
          <section className="animate-editorial-in pt-10 pb-12 sm:pt-14 sm:pb-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    Anywhere-Access Field Guide · Screen-by-Screen
                  </p>

                  <h1 className="mt-5 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
                    A calm, plain-English playbook for moving from one-off chat
                    prompts to structured workplace projects—and then taking the
                    next step into building your first real app.
                  </p>

                  {/* Primary Entry Actions */}
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Link
                      href="/projects?step=recipes"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <Hammer className="h-4 w-4" />
                      <span>I want to build something today</span>
                    </Link>

                    <Link
                      href="/projects?step=start"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <BookOpenCheck className="h-4 w-4 text-[var(--accent-teal)]" />
                      <span>Teach me the process first</span>
                    </Link>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                    <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
                    <span aria-hidden="true">•</span>
                    <button
                      type="button"
                      onClick={() => openTranslator("Skill")}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>New to terms like Skills, Git, or Sandboxes?</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
                      <Image
                        src="/images/hero-playbook.jpg"
                        alt="Warm editorial illustration of scattered desk notes organizing smoothly into a project folder, checklist, dashboard chart, and event flyer."
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-3 py-2.5 text-xs text-[var(--ink-muted)]">
                      No endless scrolling: pick a bookmarkable chapter below
                      and click forward one focused screen at a time.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* Clean 3-Door Chapter Hub */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                  Choose Your Chapter
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                  Where would you like to start?
                </h2>
                <p className="mt-2.5 text-sm text-[var(--ink-secondary)]">
                  Every chapter is bookmarkable and walks you forward screen by
                  screen—with zero login required.
                </p>
              </div>

              <div className="mt-7 grid gap-5 lg:grid-cols-3">
                {/* Door 1: Track 1 — Master AI Projects */}
                <article className="editorial-card editorial-card-interactive flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
                        <BookOpenCheck className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                        Track 1 · 4 Screens
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[var(--ink-primary)]">
                      Master AI Projects
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Start here if you want a calm, reliable method for
                      everyday office deliverables—dashboards, training packs,
                      flyers, and scoped internal specs.
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-muted)]">
                      <li>1. Access Self-Check &amp; Data Safety</li>
                      <li>2. The 6-Stage AI Project Playbook</li>
                      <li>3. Modern Building Blocks &amp; Trust Ladder</li>
                      <li>4. Four Everyday Work Recipes + Practice Files</li>
                    </ul>
                  </div>

                  <Link
                    href="/projects"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                  >
                    <span>Open Track 1</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>

                {/* Door 2: Track 2 — Beyond Artifacts: Build Your First Real App */}
                <article className="editorial-card editorial-card-interactive flex flex-col justify-between border-[var(--accent-teal)]/50 p-6 ring-1 ring-[var(--accent-teal)]/20">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
                        <Code2 className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[var(--accent-teal)] px-2.5 py-0.5 text-xs font-semibold text-white">
                        New · Track 2 · 5 Screens
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[var(--ink-primary)]">
                      Build Your First Real App
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Made a Claude Artifact or ChatGPT Canvas and ready to go
                      further? Learn what it really takes to build, save,
                      secure, and publish a multi-file app.
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-muted)]">
                      <li>1. Artifact vs. Real App (What Changes?)</li>
                      <li>2. Local Machine vs. Cloud Sessions</li>
                      <li>3. Git, Virtual Environments &amp; Sandboxes</li>
                      <li>
                        4. Interactive Lab: Equipment Sign-Out &amp; Idea Board
                      </li>
                      <li>5. Watchable Next-Level Builder Videos</li>
                    </ul>
                  </div>

                  <Link
                    href="/build-an-app"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)]"
                  >
                    <span>Explore Build an App</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>

                {/* Door 3: Toolkit — Starter Skills & Self-Paced Video Paths */}
                <article className="editorial-card editorial-card-interactive flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-amber-tint)] text-[var(--accent-ochre)]">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                        Toolkit &amp; Videos
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[var(--ink-primary)]">
                      Skills &amp; Guided Paths
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Grab ready-to-paste prompts, downloadable open-standard{" "}
                      <code className="font-mono text-xs">SKILL.md</code>{" "}
                      checklists, Green-data practice packs, and progress-tracked
                      YouTube courses.
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5">
                        <span className="block font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                          {data.skills.length}
                        </span>
                        <span className="text-[var(--ink-muted)]">
                          Starter Skills
                        </span>
                      </div>
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5">
                        <span className="block font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                          {totalLessons}
                        </span>
                        <span className="text-[var(--ink-muted)]">
                          Guided Lessons
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link
                      href="/skills"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                    >
                      <Wrench className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                      <span>Skills ({data.skills.length})</span>
                    </Link>
                    <Link
                      href="/learn"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    >
                      <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                      <span>Paths (4)</span>
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteFrame>
  );
}
