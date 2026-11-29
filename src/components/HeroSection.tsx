"use client";

import Image from "next/image";
import { ArrowDownRight, BookOpenCheck, Hammer } from "lucide-react";

interface HeroSectionProps {
  onOpenTranslator: (term?: string) => void;
}

export function HeroSection({ onOpenTranslator }: HeroSectionProps) {
  return (
    <section id="top" className="animate-editorial-in pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-warm-tint)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
              Anywhere-Access Workplace Guide · Zero Login Required
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] text-[var(--ink-primary)] sm:text-5xl">
              Getting Started with AI at Work
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
              A calm, plain-English playbook for moving from one-off chat prompts to
              structured everyday projects—like small internal apps, working
              dashboards, training packs, and event flyers.
            </p>

            {/* Dual-Intent Hero Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#recipes"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
              >
                <Hammer className="h-4 w-4" />
                <span>I want to build something today</span>
              </a>

              <a
                href="#start-here"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
              >
                <BookOpenCheck className="h-4 w-4 text-[var(--accent-teal)]" />
                <span>Teach me the process first</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
              <span>Works in Copilot, ChatGPT, Claude &amp; Gemini</span>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onOpenTranslator("Skill")}
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
              >
                <span>New to terms like Skills or MCP?</span>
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
                From messy notes to repeatable projects: organize your{" "}
                <strong className="font-medium text-[var(--ink-secondary)]">
                  Project Folder
                </strong>
                , apply a{" "}
                <strong className="font-medium text-[var(--ink-secondary)]">
                  Saved Checklist
                </strong>
                , and stay in the reviewer&apos;s chair.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
