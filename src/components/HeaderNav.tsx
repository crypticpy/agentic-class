"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Code2,
  Compass,
  FolderKanban,
  GraduationCap,
  Home,
  Wrench,
} from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
  completedLessonsCount?: number;
  totalLessonsCount?: number;
}

const NAV_LINKS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/projects", label: "AI Projects", Icon: FolderKanban },
  { href: "/build-an-app", label: "Build an App", Icon: Code2, badge: "New" },
  { href: "/skills", label: "Starter Skills", Icon: Wrench },
  { href: "/learn", label: "Guided Paths", Icon: GraduationCap },
];

export function HeaderNav({
  onOpenTranslator,
  completedLessonsCount = 0,
  totalLessonsCount = 0,
}: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white shadow-xs">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-editorial text-base font-semibold">
              AI at Work Playbook
            </span>
            <span className="hidden whitespace-nowrap text-xs text-[var(--ink-muted)] sm:block lg:hidden xl:block">
              Practical Staff Guide
            </span>
          </div>
        </Link>

        {/* Desktop Primary Nav with Unmistakable Active Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 text-sm font-medium lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            const Icon = link.Icon;
            const showProgressPill =
              link.href === "/learn" &&
              completedLessonsCount > 0 &&
              totalLessonsCount > 0;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 transition-colors ${
                  active
                    ? "bg-[var(--accent-terracotta)] text-white font-semibold shadow-xs"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? "text-white" : "text-[var(--ink-muted)]"
                  }`}
                />
                <span>{link.label}</span>
                {link.badge && !active && (
                  <span className="hidden rounded-full bg-[var(--accent-teal)] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white xl:inline">
                    {link.badge}
                  </span>
                )}
                {showProgressPill && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]"
                    }`}
                  >
                    {completedLessonsCount}/{totalLessonsCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onOpenTranslator()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] sm:text-sm"
        >
          <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          <span>Buzzwords</span>
        </button>
      </div>

      {/* Compact mobile route strip with strong active contrast */}
      <nav
        aria-label="Mobile navigation"
        className="flex gap-1.5 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 px-4 py-2 text-xs font-medium lg:hidden"
      >
        {NAV_LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          const Icon = link.Icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
                active
                  ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] font-semibold text-white shadow-xs"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
