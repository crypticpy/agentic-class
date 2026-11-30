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
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    At Work or Home · Step-by-Step Guide
                  </p>

                  <h1 className="mt-5 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
                    Getting Started with AI at Work
                  </h1>

                  <p className="mt-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
                    A practical guide to using AI for everyday office and city
                    work, from reports, dashboards, and staff handouts to your
                    first small team app.
                  </p>

                  {/* Primary Entry Actions */}
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link
                      href="/projects?step=recipes"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent-terracotta)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
                    >
                      <Hammer className="h-4 w-4" />
                      <span>I want to build something today</span>
                    </Link>

                    <Link
                      href="/projects?step=start"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                    >
                      <BookOpenCheck className="h-4 w-4 text-[var(--accent-teal)]" />
                      <span>Teach me the process first</span>
                    </Link>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
                    <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
                    <button
                      type="button"
                      onClick={() => openTranslator("Skill")}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                    >
                      <span>New to terms like Skills, Connectors, or Save Points?</span>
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
                      Pick a chapter below and move forward one clear step at a
                      time, whether you are at your desk or learning from home.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* Conversational AI Rhythm Strip: Set the Scene -> Brainstorm -> Plan -> Build -> Polish -> Repeat */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 sm:py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    The Big Shift · Have the Conversation with AI
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                    Better results come from a conversation, not a single prompt
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Instead of typing one wish into a new chat, walk AI through
                    the same everyday rhythm you use with a colleague, and
                    repeat the loop even on a finished draft to keep
                    strengthening it. Both Track 1&apos;s Project Playbook and
                    Track 2&apos;s App Build Loop follow this exact habit using
                    one fictional city department (
                    <strong>Cedar Hollow Parks &amp; Recreation</strong>) so
                    every file and lesson connects smoothly.
                  </p>
                </div>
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

          {/* Clean 3-Door Chapter Hub */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                  Choose Your Chapter
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                  Where would you like to start?
                </h2>
                <p className="mt-2.5 text-sm text-[var(--ink-secondary)]">
                  Every chapter has its own bookmarkable link and walks you
                  forward one screen at a time, with no login required.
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
                      Start here for a simple, repeatable routine for everyday
                      deliverables: dashboards, training handouts, event flyers,
                      and scoped app plans.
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
                    <span>Start AI Projects</span>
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
                      Made a Claude Artifact or Gemini Canvas and ready to go
                      further? Learn what it really takes to build, save,
                      check, and publish a small team app.
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-muted)]">
                      <li>1. Artifact vs. Real App (What Changes?)</li>
                      <li>2. Primary AI Tools First &amp; City IT Reality</li>
                      <li>3. Version Control, GitHub, Azure DevOps &amp; Safety Gear</li>
                      <li>
                        4. Interactive Lab: Equipment Sign-Out &amp; Idea Board
                      </li>
                      <li>5. Setup Videos by Path (Gemini, Claude, ChatGPT, Replit &amp; Lovable)</li>
                    </ul>
                  </div>

                  <Link
                    href="/build-an-app"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-teal-dark)]"
                  >
                    <span>Explore Building an App</span>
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
                      Copy ready-to-use prompts, download reusable{" "}
                      <code className="font-mono text-xs">SKILL.md</code>{" "}
                      checklists, grab safe sample files, and follow self-paced
                      video lessons at your own speed.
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
