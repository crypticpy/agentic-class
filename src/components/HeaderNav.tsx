"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BriefcaseBusiness,
  FolderCog,
  Compass,
  GraduationCap,
  Hammer,
  Home,
  Telescope,
  Wrench,
} from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
  completedLessonsCount?: number;
  totalLessonsCount?: number;
}

const NAV_LINKS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/learn", label: "The Course", Icon: GraduationCap },
  { href: "/put-ai-to-work", label: "Put AI to Work", Icon: BriefcaseBusiness },
  { href: "/build-bigger-projects", label: "Bigger Projects", Icon: FolderCog },
  { href: "/field-guide", label: "Field Guide", Icon: Telescope },
  { href: "/projects", label: "Work Recipes", Icon: Hammer },
  { href: "/skills", label: "Starter Skills", Icon: Wrench },
];

export function HeaderNav({
  onOpenTranslator,
  completedLessonsCount = 0,
  totalLessonsCount = 0,
}: HeaderNavProps) {
  const pathname = usePathname();
  const mobileNavRef = useRef<HTMLElement>(null);

  // On a phone the route strip scrolls sideways, so bring the current page into view.
  useEffect(() => {
    const nav = mobileNavRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current) return;
    nav.scrollLeft =
      current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm print:static">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white shadow-xs">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-editorial text-base font-semibold">
              AI at Work Playbook
            </span>
            <span className="hidden whitespace-nowrap text-xs text-[var(--ink-muted)] sm:block">
              Practical Staff Guide
            </span>
          </div>
        </Link>

        {/* Desktop primary nav. Seven destinations fit the header only without icons. */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 text-[13px] font-medium xl:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            const showProgressPill =
              link.href === "/learn" &&
              completedLessonsCount > 0 &&
              totalLessonsCount > 0;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2 py-2 transition-colors ${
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

        <button
          type="button"
          onClick={() => onOpenTranslator()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] sm:text-sm"
        >
          <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          <span>Buzzwords</span>
        </button>
      </div>

      {/* Compact mobile route strip with strong active contrast */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile navigation"
        className="relative flex gap-1.5 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 px-4 py-2 text-xs font-medium xl:hidden"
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
