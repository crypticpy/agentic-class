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
  Menu,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";
import { COURSE_SCREEN_TOTAL } from "@data/course-outline";
import recipesJson from "@data/recipes.json";
import { STATIC_SKILL_REFS } from "@data/skill-titles";
import { LEAD_GOVERN_MODULE_TOTAL } from "@data/lead-and-govern";
import { GUIDE_ENTRY_TOTAL } from "@data/field-guide";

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
  description?: string;
  Icon: LucideIcon;
  matchPrefixes: string[];
  align?: "left" | "right";
  children?: DropdownItem[];
}

const NAV_PILLARS: NavPillar[] = [
  {
    id: "learn",
    label: "Learn",
    href: "/learn",
    description: `3-Part Core Course (${COURSE_SCREEN_TOTAL} short screens)`,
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
        description: `${recipesJson.recipes.length} step-by-step office tasks`,
      },
      {
        href: "/skills",
        label: "Reusable Checklists",
        description: `${STATIC_SKILL_REFS.length} copy-and-paste SKILL.md guides`,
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
        description: `${LEAD_GOVERN_MODULE_TOTAL} modules on teams, budgets & risk`,
      },
      {
        href: "/field-guide?view=cohort",
        label: "Cohort Kit & Templates",
        description: "30-day rollout & worksheets",
      },
      {
        href: "/field-guide?view=concepts",
        label: "AI Concepts Field Guide",
        description: `${GUIDE_ENTRY_TOTAL} plain-language mental models`,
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
        description: "49 vetted programs & 6 role-based career plans",
      },
      {
        href: "/videos",
        label: "Video Directory",
        description: "69 vetted channels, official academies & open courses",
      },
      {
        href: "/resources?tab=playbooks",
        label: "Playbooks & Voices",
        description: "Public-sector guides, books & shows",
      },
    ],
  },
];

function canHover(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover)").matches
  );
}

function normalizePath(path: string): string {
  return path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;
}

function extractSearch(href: string): string {
  const qIdx = href.indexOf("?");
  return qIdx === -1 ? "" : href.slice(qIdx);
}

function parseHref(href: string): { path: string; params: URLSearchParams } {
  const qIdx = href.indexOf("?");
  if (qIdx === -1) {
    return { path: normalizePath(href), params: new URLSearchParams() };
  }
  return {
    path: normalizePath(href.slice(0, qIdx)),
    params: new URLSearchParams(href.slice(qIdx + 1)),
  };
}

function matchesQueryItem(
  href: string,
  currentPath: string,
  currentParams: URLSearchParams
): boolean {
  const { path, params } = parseHref(href);
  if (currentPath !== path) return false;
  const entries = Array.from(params.entries());
  if (entries.length === 0) return false;
  return entries.every(([key, value]) => currentParams.get(key) === value);
}

function isDropdownItemActive(
  item: DropdownItem,
  siblings: DropdownItem[],
  currentPath: string,
  currentSearch: string
): boolean {
  const currentParams = new URLSearchParams(currentSearch);
  const { path, params } = parseHref(item.href);
  const hasQueryParams = Array.from(params.keys()).length > 0;

  if (hasQueryParams) {
    return matchesQueryItem(item.href, currentPath, currentParams);
  }

  const pathMatches =
    currentPath === path || currentPath.startsWith(`${path}/`);
  if (!pathMatches) return false;

  const siblingQueryMatches = siblings.some(
    (sib) =>
      sib.href !== item.href &&
      sib.href.includes("?") &&
      matchesQueryItem(sib.href, currentPath, currentParams)
  );
  return !siblingQueryMatches;
}

export function HeaderNav({
  onOpenTranslator,
  onOpenProgress,
  completedLessonsCount = 0,
  totalLessonsCount = 0,
}: HeaderNavProps) {
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname);
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOpenMenuId(null);
    setMobileMenuOpen(false);
    setSearch(typeof window !== "undefined" ? window.location.search : "");
  }, [pathname]);

  useEffect(() => {
    function handlePopState() {
      setSearch(window.location.search);
      setOpenMenuId(null);
      setMobileMenuOpen(false);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (openMenuId || mobileMenuOpen) {
      setSearch(typeof window !== "undefined" ? window.location.search : "");
    }
  }, [openMenuId, mobileMenuOpen]);

  useEffect(() => {
    if (!openMenuId && !mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (mobileMenuOpen) mobileToggleRef.current?.focus();
        setOpenMenuId(null);
        setMobileMenuOpen(false);
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target as Node;
      if (
        openMenuId &&
        desktopNavRef.current &&
        !desktopNavRef.current.contains(target)
      ) {
        setOpenMenuId(null);
      }
      if (
        mobileMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(target)
      ) {
        setMobileMenuOpen(false);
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
  }, [openMenuId, mobileMenuOpen]);

  // While the phone menu is open, keep the page behind it from scrolling, and
  // close the menu if the window grows wide enough to show the desktop nav.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    function handleDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMobileMenuOpen(false);
    }
    desktopQuery.addEventListener("change", handleDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", handleDesktop);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm print:hidden"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-5 xl:px-6">
        <Link
          href="/"
          aria-label="Home: Getting Started with AI at Work"
          onClick={() => {
            setOpenMenuId(null);
            setMobileMenuOpen(false);
            setSearch("");
          }}
          className="flex min-w-0 items-center gap-2.5 text-[var(--ink-primary)] hover:opacity-85"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-terracotta)] text-white shadow-xs">
            <Compass className="h-4 w-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-editorial text-sm font-semibold sm:whitespace-nowrap sm:text-base">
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
          {NAV_PILLARS.map((pillar) => {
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
                  onClick={() => {
                    setOpenMenuId(null);
                    setSearch(extractSearch(pillar.href ?? ""));
                  }}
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
                onMouseEnter={() => {
                  if (canHover()) setOpenMenuId(pillar.id);
                }}
                onMouseLeave={() => {
                  if (canHover()) {
                    setOpenMenuId((curr) => (curr === pillar.id ? null : curr));
                  }
                }}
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
                        const isItemActive = isDropdownItemActive(
                          item,
                          pillar.children ?? [],
                          pathname,
                          search
                        );
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isItemActive ? "page" : undefined}
                            onClick={() => {
                              setOpenMenuId(null);
                              setSearch(extractSearch(item.href));
                            }}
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
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenProgress();
            }}
            aria-label="View saved progress"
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
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTranslator();
            }}
            aria-label="Open Buzzword Translator"
            title="Plain-Language Buzzword Translator"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span className="hidden sm:inline">Buzzwords</span>
          </button>
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors lg:hidden ${
              mobileMenuOpen
                ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-white shadow-xs"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta-dark)]"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer (< lg): lists all 5 pillars and every child route */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile and tablet navigation"
          className="max-h-[calc(100vh-3.75rem)] overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 shadow-lg sm:px-6 lg:hidden print:hidden"
        >
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
            {NAV_PILLARS.map((pillar) => {
              const Icon = pillar.Icon;
              const pillarActive = pillar.matchPrefixes.some((p) =>
                pathname.startsWith(p)
              );
              const showProgressPill =
                pillar.id === "learn" &&
                completedLessonsCount > 0 &&
                totalLessonsCount > 0;

              if (pillar.href && !pillar.children) {
                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3 sm:col-span-2"
                  >
                    <Link
                      href={pillar.href}
                      aria-current={pillarActive ? "page" : undefined}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setSearch(extractSearch(pillar.href ?? ""));
                      }}
                      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        pillarActive
                          ? "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]"
                          : "text-[var(--ink-primary)] hover:bg-[var(--bg-warm-tint)]/75"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            pillarActive
                              ? "bg-[var(--accent-terracotta)] text-white"
                              : "bg-[var(--bg-surface)] text-[var(--accent-terracotta)]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-sm font-semibold leading-snug">
                            {pillar.label}
                          </span>
                          {pillar.description && (
                            <span className="block text-xs text-[var(--ink-muted)]">
                              {pillar.description}
                            </span>
                          )}
                        </div>
                      </div>
                      {showProgressPill && (
                        <span className="shrink-0 rounded-full bg-[var(--bg-sage-tint)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-teal-dark)]">
                          {completedLessonsCount}/{totalLessonsCount}
                        </span>
                      )}
                    </Link>
                  </div>
                );
              }

              return (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3"
                >
                  <p className="mb-1.5 flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    <Icon
                      className="h-3.5 w-3.5 text-[var(--accent-teal)]"
                      aria-hidden="true"
                    />
                    <span>{pillar.label}</span>
                  </p>
                  <div className="space-y-1">
                    {(pillar.children ?? []).map((item) => {
                      const isItemActive = isDropdownItemActive(
                        item,
                        pillar.children ?? [],
                        pathname,
                        search
                      );
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={isItemActive ? "page" : undefined}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setSearch(extractSearch(item.href));
                          }}
                          className={`block rounded-xl px-3 py-2 transition-colors ${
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
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
