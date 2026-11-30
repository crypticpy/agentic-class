"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass } from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "AI Projects" },
  { href: "/build-an-app", label: "Build an App", badge: "New" },
  { href: "/skills", label: "Starter Skills" },
  { href: "/learn", label: "Guided Paths" },
];

export function HeaderNav({ onOpenTranslator }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block font-editorial text-base font-semibold">
              AI at Work Playbook
            </span>
            <span className="hidden text-xs text-[var(--ink-muted)] sm:block">
              Plain-English Field Guide
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 text-sm font-medium lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                  active
                    ? "bg-[var(--bg-warm-tint)] font-semibold text-[var(--accent-terracotta-dark)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)]/60 hover:text-[var(--ink-primary)]"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="rounded-full bg-[var(--accent-teal)] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    {link.badge}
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
          <span>Buzzword Translator</span>
        </button>
      </div>

      {/* Compact mobile route strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex gap-2 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 px-4 py-2 text-xs font-medium lg:hidden"
      >
        {NAV_LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
                active
                  ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] font-semibold text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-terracotta)]"
              }`}
            >
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
