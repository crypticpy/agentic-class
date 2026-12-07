"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Hammer,
  Library,
  PlayCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

interface HeaderNavProps {
  onOpenTranslator: (term?: string) => void;
  onOpenProgress: () => void;
  completedLessonsCount?: number;
  totalLessonsCount?: number;
}

interface DropdownItem {
  href: string;
  label: string;
  description: string;
}

interface NavPillar {
  id: string;
  label: string;
  href?: string;
  Icon: LucideIcon;
  matchPrefixes: string[];
  align?: "left" | "right";
  children?: DropdownItem[];
}

const DESKTOP_PILLARS: NavPillar[] = [
  {
    id: "learn",
    label: "Learn",
    href: "/learn",
    Icon: GraduationCap,
    matchPrefixes: ["/learn"],
  },
  {
    id: "toolkit",
    label: "Toolkit",
    Icon: Hammer,
    matchPrefixes: ["/projects", "/skills"],
    align: "left",
    children: [
      {
        href: "/projects",
        label: "Work Recipes",
        description: "19 step-by-step office tasks",
      },
      {
        href: "/skills",
        label: "Reusable Checklists",
        description: "52 copy-and-paste SKILL.md guides",
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    Icon: BriefcaseBusiness,
    matchPrefixes: [
      "/put-ai-to-work",
      "/build-an-app",
      "/build-bigger-projects",
    ],
    align: "left",
    children: [
      {
        href: "/put-ai-to-work",
        label: "Advanced Workflows",
        description: "The 5 levels from chat to fleets",
      },
      {
        href: "/build-an-app",
        label: "Build a Starter App",
        description: "Prototype a safe browser tool",
      },
      {
        href: "/build-bigger-projects",
        label: "Folder-Based AI Tools",
        description: "Work with agents inside local folders",
      },
    ],
  },
  {
    id: "lead-govern",
    label: "Lead & Govern",
    Icon: ShieldCheck,
    matchPrefixes: ["/field-guide"],
    align: "right",
    children: [
      {
        href: "/field-guide",
        label: "Leadership Playbook",
        description: "10 modules on teams, budgets & risk",
      },
      {
        href: "/field-guide?view=cohort",
        label: "Cohort Kit & Templates",
        description: "30-day rollout & worksheets",
      },
      {
        href: "/field-guide?view=concepts",
        label: "AI Concepts Field Guide",
        description: "16 plain-language mental models",
      },
    ],
  },
  {
    id: "library",
    label: "Library",
    Icon: Library,
    matchPrefixes: ["/resources", "/videos"],
    align: "right",
    children: [
      {
        href: "/resources",
        label: "Courses & Career Plans",
        description: "49 vetted programs & 6 career tracks",
      },
      {
        href: "/videos",
        label: "Video Directory",
        description: "69 vetted YouTube channels & university lectures",
      },
      {
        href: "/resources?tab=playbooks",
        label: "Playbooks & Voices",
        description: "Public-sector guides, books & shows",
      },
    ],
  },
];

const MOBILE_NAV_LINKS = [
  {
    href: "/learn",
    label: "Learn",
    Icon: GraduationCap,
    matchPrefixes: ["/learn"],
  },
  {
    href: "/projects",
    label: "Toolkit",
    Icon: Hammer,
    matchPrefixes: ["/projects", "/skills"],
  },
  {
    href: "/put-ai-to-work",
    label: "Build",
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
    label: "Courses",
    Icon: Library,
    matchPrefixes: ["/resources"],
  },
  {
    href: "/videos",
    label: "Videos",
    Icon: PlayCircle,
    matchPrefixes: ["/videos"],
  },
];

export function HeaderNav({
  onOpenTranslator,
  onOpenProgress,
  completedLessonsCount = 0,
  totalLessonsCount = 0,
}: HeaderNavProps) {
  const pathname = usePathname();
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  useEffect(() => {
    setOpenMenuId(null);
  }, [pathname]);

  useEffect(() => {
    if (!openMenuId) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuId(null);
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [openMenuId]);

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
          aria-label="Home: Getting Started with AI at Work"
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

        {/* Desktop primary nav: 5 crisp hierarchical pillars */}
        <nav
          ref={desktopNavRef}
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-[13px] font-medium lg:flex"
        >
          {DESKTOP_PILLARS.map((pillar) => {
            const active = pillar.matchPrefixes.some((p) =>
              pathname.startsWith(p)
            );
            const showProgressPill =
              pillar.id === "learn" &&
              completedLessonsCount > 0 &&
              totalLessonsCount > 0;

            if (pillar.href && !pillar.children) {
              return (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 transition-colors ${
                    active
                      ? "bg-[var(--accent-terracotta)] font-semibold text-white shadow-xs"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{pillar.label}</span>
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
            }

            const isOpen = openMenuId === pillar.id;
            const menuId = `header-nav-menu-${pillar.id}`;

            return (
              <div
                key={pillar.id}
                className="relative"
                onMouseEnter={() => setOpenMenuId(pillar.id)}
                onMouseLeave={() =>
                  setOpenMenuId((curr) => (curr === pillar.id ? null : curr))
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={menuId}
                  onClick={() =>
                    setOpenMenuId((curr) =>
                      curr === pillar.id ? null : pillar.id
                    )
                  }
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 transition-colors ${
                    active
                      ? "bg-[var(--accent-terracotta)] font-semibold text-white shadow-xs"
                      : isOpen
                        ? "bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{pillar.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && pillar.children && (
                  <div
                    id={menuId}
                    className={`absolute top-full z-50 pt-1.5 ${
                      pillar.align === "right" ? "right-0" : "left-0"
                    }`}
                  >
                    <div className="w-72 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-lg">
                      {pillar.children.map((item) => {
                        const isItemActive =
                          !item.href.includes("?") &&
                          (pathname === item.href ||
                            pathname.startsWith(`${item.href}/`));
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isItemActive ? "page" : undefined}
                            onClick={() => setOpenMenuId(null)}
                            className={`block rounded-xl px-3 py-2.5 transition-colors ${
                              isItemActive
                                ? "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]"
                                : "text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]/75"
                            }`}
                          >
                            <span className="block text-xs font-semibold leading-snug">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-[var(--ink-muted)]">
                              {item.description}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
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
        {MOBILE_NAV_LINKS.map((link) => {
          const active = link.matchPrefixes.some((p) => pathname.startsWith(p));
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
