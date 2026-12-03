"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BriefcaseBusiness,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Hammer,
  Home,
  Library,
  ShieldCheck,
} from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
  onOpenProgress: () => void;
  completedLessonsCount?: number;
  totalLessonsCount?: number;
}

const NAV_LINKS = [
  { href: "/", label: "Home", Icon: Home, matchPrefixes: [] as string[] },
  {
    href: "/learn",
    label: "Core Course",
    Icon: GraduationCap,
    matchPrefixes: ["/learn"],
  },
  {
    href: "/projects",
    label: "Practical Toolkit",
    Icon: Hammer,
    matchPrefixes: ["/projects", "/skills"],
  },
  {
    href: "/put-ai-to-work",
    label: "Build & Automate",
    Icon: BriefcaseBusiness,
    matchPrefixes: [
      "/put-ai-to-work",
      "/build-an-app",
      "/build-bigger-projects",
    ],
  },
  {
    href: "/field-guide",
    label: "Lead & Govern",
    Icon: ShieldCheck,
    matchPrefixes: ["/field-guide"],
  },
  {
    href: "/resources",
    label: "Learning Hub",
    Icon: Library,
    matchPrefixes: ["/resources"],
  },
];

export function HeaderNav({
  onOpenTranslator,
  onOpenProgress,
  completedLessonsCount = 0,
  totalLessonsCount = 0,
}: HeaderNavProps) {
  const pathname = usePathname();
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = mobileNavRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current) return;
    nav.scrollLeft =
      current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-5 xl:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white shadow-xs">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-editorial text-sm font-semibold sm:text-base">
              Getting Started with AI at Work
            </span>
            <span className="hidden whitespace-nowrap text-[11px] text-[var(--ink-muted)] xl:block">
              Plain-Language Playbook · No Login
            </span>
          </div>
        </Link>

        {/* Desktop primary nav: 6 coherent pillars */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 text-[12.5px] font-medium lg:flex xl:text-[13px]"
        >
          {NAV_LINKS.map((link) => {
            const isExactSection =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            const active =
              link.href === "/"
                ? pathname === "/"
                : link.matchPrefixes.some((p) => pathname.startsWith(p));
            const showProgressPill =
              link.href === "/learn" &&
              completedLessonsCount > 0 &&
              totalLessonsCount > 0;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isExactSection ? "page" : undefined}
                className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2 py-2 transition-colors xl:px-2.5 ${
                  active
                    ? "bg-[var(--accent-terracotta)] font-semibold text-white shadow-xs"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <span>{link.label}</span>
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

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenProgress}
            title="View, copy, export, or restore your saved progress"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span className="hidden sm:inline lg:hidden xl:inline">
              Progress
            </span>
          </button>
          <button
            type="button"
            onClick={() => onOpenTranslator()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Buzzwords</span>
          </button>
        </div>
      </div>

      {/* Mobile route strip */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile navigation"
        className="relative flex gap-1.5 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 px-4 py-2 text-xs font-medium lg:hidden print:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isExactSection =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          const active =
            link.href === "/"
              ? pathname === "/"
              : link.matchPrefixes.some((p) => pathname.startsWith(p));
          const Icon = link.Icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isExactSection ? "page" : undefined}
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
