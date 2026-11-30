"use client";

import { BookOpen, Compass } from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
}

const NAV_LINKS = [
  { href: "#start-here", label: "Start Here" },
  { href: "#playbook", label: "6-Stage Playbook" },
  { href: "#building-blocks", label: "Building Blocks" },
  { href: "#skills", label: "Starter Skills" },
  { href: "#recipes", label: "4 Recipes" },
  { href: "#library", label: "Guided Paths" },
];

export function HeaderNav({ onOpenTranslator }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block font-editorial text-base font-semibold">
              AI at Work Playbook
            </span>
            <span className="hidden text-[11px] text-[var(--ink-muted)] sm:block">
              Plain-English Field Guide
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary section navigation"
          className="hidden items-center gap-5 text-sm font-medium text-[var(--ink-secondary)] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--accent-terracotta)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onOpenTranslator()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] sm:text-sm"
        >
          <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          <span>Buzzword Translator</span>
        </button>
      </div>

      {/* Compact mobile jump strip */}
      <nav
        aria-label="Mobile section navigation"
        className="flex gap-2 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] lg:hidden"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="shrink-0 rounded-full bg-[var(--bg-surface)] px-3 py-1 border border-[var(--border-subtle)] hover:border-[var(--accent-terracotta)]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
