"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
  HelpCircle,
  Search,
  SlidersHorizontal,
  Square,
  CheckSquare,
  X,
} from "lucide-react";
import { copyText } from "@/lib/clipboard";
import type {
  AccessTierId,
  PlatformId,
  RecipeItem,
  SkillAsset,
  SkillCategory,
  WorkshopCategory,
} from "@/lib/types";

interface SkillsInventoryProps {
  skills: SkillAsset[];
  recipes?: RecipeItem[];
  categories?: WorkshopCategory[];
  selectedTierId: AccessTierId;
  platform?: PlatformId | null;
  focusedSkillSlug: string | null;
  onOpenTranslator?: (term?: string) => void;
}

type FilterKey = "all" | SkillCategory;
type InstallTool =
  | "claude"
  | "copilot"
  | "chatgpt"
  | "gemini"
  | "antigravity";

const CATEGORY_META: Record<
  SkillCategory,
  { label: string; badgeClass: string }
> = {
  deliverable: {
    label: "Deliverables",
    badgeClass:
      "border border-[var(--accent-terracotta)]/25 bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)]",
  },
  process: {
    label: "Process & Critique",
    badgeClass:
      "border border-[var(--accent-teal)]/25 bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]",
  },
  governance: {
    label: "Governance & Risk",
    badgeClass:
      "border border-[var(--accent-ochre)]/35 bg-[var(--bg-amber-tint)] text-[var(--safety-yellow-ink)]",
  },
  "app-dev": {
    label: "Apps & Builders",
    badgeClass:
      "border border-[#b9d6be] bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]",
  },
};

function formatCardBlurb(description: string): string {
  const stripped = description
    .replace(/^Use this skill (?:when |to )/i, "")
    .trim();
  if (!stripped) return description;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

function renderInlineBold(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--ink-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function isPipeTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function parsePipeRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderPlainPreview(bodyMarkdown: string): ReactNode[] {
  const lines = bodyMarkdown.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (/^(?:---+|\*\*\*+)$/.test(line)) {
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-2 border-t border-[var(--border-subtle)]"
        />
      );
      i += 1;
      continue;
    }

    // Markdown pipe table
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      isPipeTableSeparator(lines[i + 1])
    ) {
      const headers = parsePipeRow(line);
      const startIdx = i;
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(parsePipeRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`tbl-${startIdx}`}
          className="my-2 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <table className="w-full border-collapse text-left text-[11px]">
            <thead className="bg-[var(--bg-warm-tint)]/70">
              <tr>
                {headers.map((cell, colIdx) => (
                  <th
                    key={colIdx}
                    className="border-b border-[var(--border-subtle)] px-2.5 py-1.5 font-semibold text-[var(--ink-primary)]"
                  >
                    {renderInlineBold(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-[var(--border-subtle)]/60 last:border-b-0"
                >
                  {headers.map((_, colIdx) => (
                    <td
                      key={colIdx}
                      className="px-2.5 py-1.5 align-top text-[var(--ink-secondary)]"
                    >
                      {renderInlineBold(row[colIdx] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <p
          key={`h1-${i}`}
          className="font-editorial text-sm font-semibold text-[var(--ink-primary)]"
        >
          {line.replace(/^#\s+/, "")}
        </p>
      );
      i += 1;
      continue;
    }

    if (/^#{2,4}\s+/.test(line)) {
      blocks.push(
        <p
          key={`h2-${i}`}
          className="mt-2.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]"
        >
          {line.replace(/^#{2,4}\s+/, "")}
        </p>
      );
      i += 1;
      continue;
    }

    // Checkbox items: - [ ] or - [x]
    const checkboxMatch = line.match(/^[-*]\s+\[([ xX])\]\s+(.+)$/);
    if (checkboxMatch) {
      const checked = checkboxMatch[1].toLowerCase() === "x";
      blocks.push(
        <div
          key={`chk-${i}`}
          className="flex items-start gap-2 pl-1 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          {checked ? (
            <CheckSquare
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safety-green-ink)]"
              aria-hidden="true"
            />
          ) : (
            <Square
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
              aria-hidden="true"
            />
          )}
          <span>{renderInlineBold(checkboxMatch[2])}</span>
        </div>
      );
      i += 1;
      continue;
    }

    // Standard bullet items
    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      blocks.push(
        <div
          key={`bul-${i}`}
          className="flex items-start gap-2 pl-1 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-terracotta)]/70"
          />
          <span>{renderInlineBold(bulletMatch[1])}</span>
        </div>
      );
      i += 1;
      continue;
    }

    // Numbered items
    const numMatch = line.match(/^(\d+\.)\s+(.+)$/);
    if (numMatch) {
      blocks.push(
        <div
          key={`num-${i}`}
          className="flex items-start gap-2 pl-1 text-xs leading-relaxed text-[var(--ink-secondary)]"
        >
          <span className="shrink-0 font-semibold text-[var(--accent-teal-dark)]">
            {numMatch[1]}
          </span>
          <span>{renderInlineBold(numMatch[2])}</span>
        </div>
      );
      i += 1;
      continue;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="text-xs leading-relaxed text-[var(--ink-secondary)]"
      >
        {renderInlineBold(line)}
      </p>
    );
    i += 1;
  }

  return blocks;
}

export function SkillsInventory({
  skills,
  recipes = [],
  categories = [],
  platform = null,
  focusedSkillSlug,
  onOpenTranslator,
}: SkillsInventoryProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [copyToast, setCopyToast] = useState<{
    status: "ok" | "error";
    message: string;
  } | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [showRawYaml, setShowRawYaml] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [installTool, setInstallTool] = useState<InstallTool>("claude");
  const [showPersonalizer, setShowPersonalizer] = useState(false);
  const [customGoal, setCustomGoal] = useState("");
  const [customAudience, setCustomAudience] = useState("");
  const [customNotes, setCustomNotes] = useState("");

  useEffect(() => {
    if (
      platform === "copilot" ||
      platform === "claude" ||
      platform === "chatgpt" ||
      platform === "gemini"
    ) {
      setInstallTool(platform);
    }
  }, [platform]);

  useEffect(() => {
    if (!focusedSkillSlug) return;
    const target = skills.find((s) => s.slug === focusedSkillSlug);
    if (target) {
      setFilter(target.category);
      setSearchQuery("");
    }
  }, [focusedSkillSlug, skills]);

  const categoryLabelMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c.label])),
    [categories]
  );

  const recipeBySkillSlug = useMemo(() => {
    const map = new Map<string, RecipeItem>();
    for (const r of recipes) {
      if (r.matchingSkillSlug && !map.has(r.matchingSkillSlug)) {
        map.set(r.matchingSkillSlug, r);
      }
    }
    return map;
  }, [recipes]);

  const visibleSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skills.filter((s) => {
      // When searching, search across all skills so nothing is silently hidden by an active tab
      if (!q && filter !== "all" && s.category !== filter) return false;
      if (!q) return true;
      const pairedRecipe = recipeBySkillSlug.get(s.slug);
      const pairedCategory = pairedRecipe
        ? categoryLabelMap.get(pairedRecipe.category) ?? ""
        : "";
      const haystack = [
        s.plainTitle,
        s.description,
        s.slug,
        pairedRecipe?.title ?? "",
        pairedCategory,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [skills, filter, searchQuery, recipeBySkillSlug, categoryLabelMap]);

  const deliverableCount = skills.filter(
    (s) => s.category === "deliverable"
  ).length;
  const processCount = skills.filter((s) => s.category === "process").length;
  const governanceCount = skills.filter(
    (s) => s.category === "governance"
  ).length;
  const appDevCount = skills.filter((s) => s.category === "app-dev").length;

  const hasCustomContext = Boolean(
    customGoal.trim() || customAudience.trim() || customNotes.trim()
  );

  function buildPromptText(skill: SkillAsset) {
    if (!hasCustomContext) return skill.copyPromptText;
    const contextLines = [
      customGoal.trim() ? `Goal: ${customGoal.trim()}` : null,
      customAudience.trim() ? `Audience: ${customAudience.trim()}` : null,
      customNotes.trim() ? `Notes / Draft / Sample:\n${customNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n\n");

    return [
      "Follow the instructions below carefully. Keep your response clear, practical, and in plain language.",
      "",
      skill.bodyMarkdown,
      "",
      "---",
      "My project context:",
      contextLines,
    ].join("\n");
  }

  async function handleCopy(skill: SkillAsset) {
    const payload = buildPromptText(skill);
    const ok = await copyText(payload);
    if (ok) {
      setCopiedSlug(skill.slug);
      setCopyToast({
        status: "ok",
        message: "Copied! Paste into your AI chat and press Send.",
      });
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === skill.slug ? null : prev));
      }, 2400);
      setTimeout(() => {
        setCopyToast((prev) => (prev?.status === "ok" ? null : prev));
      }, 3600);
    } else {
      setCopyToast({
        status: "error",
        message:
          "Clipboard access was blocked by your browser. Click Preview checklist below to select and copy the text manually.",
      });
      setPreviewSlug(skill.slug);
    }
  }

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Practical Toolkit · Reusable Checklists
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              {skills.length} Reusable Checklists &amp; Copy-Paste Prompts
            </h1>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Click <strong>Copy as Prompt</strong> to use any checklist right
              away in Copilot, ChatGPT, Claude, or Gemini. Want to save a
              checklist for repeated use? Each card also downloads as a portable{" "}
              <a
                href="https://agentskills.io/specification"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4"
              >
                agentskills.io
              </a>{" "}
              file or ZIP bundle.
              {onOpenTranslator && (
                <>
                  {" "}
                  <button
                    type="button"
                    onClick={() => onOpenTranslator("Skill")}
                    className="font-semibold text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-teal)]"
                  >
                    What is a Skill?
                  </button>
                </>
              )}
            </p>
          </div>

          {/* Filter Pills + Search */}
          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:flex-col lg:items-end">
            <div
              role="group"
              aria-label="Filter starter skills"
              className={`flex flex-wrap gap-2 transition-opacity ${
                searchQuery.trim() ? "opacity-55" : ""
              }`}
            >
              {[
                { key: "all" as const, label: `All (${skills.length})` },
                {
                  key: "deliverable" as const,
                  label: `Deliverables (${deliverableCount})`,
                },
                {
                  key: "process" as const,
                  label: `Process & Critique (${processCount})`,
                },
                {
                  key: "governance" as const,
                  label: `Governance & Risk (${governanceCount})`,
                },
                {
                  key: "app-dev" as const,
                  label: `Apps & Builders (${appDevCount})`,
                },
              ].map((tab) => {
                const active = !searchQuery.trim() && filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setFilter(tab.key);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[var(--ink-primary)] text-white"
                        : "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search checklists..."
                aria-label="Search starter checklists"
                className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-1.5 pr-8 pl-9 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {searchQuery.trim() && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
            <span>
              Showing <strong className="text-[var(--ink-primary)]">{visibleSkills.length}</strong>{" "}
              {visibleSkills.length === 1 ? "match" : "matches"} across all{" "}
              {skills.length} checklists (category filter paused)
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Collapsible Helpers: Install Guide + Optional Prompt Personalizer */}
        <div className="mt-5">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowInstallHelp((prev) => !prev)}
              aria-expanded={showInstallHelp}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <HelpCircle className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Where do I put a downloaded SKILL.md file?</span>
              {showInstallHelp ? (
                <ChevronUp className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowPersonalizer((prev) => !prev)}
              aria-expanded={showPersonalizer}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                hasCustomContext
                  ? "border-[var(--accent-terracotta)] bg-[var(--bg-amber-tint)] text-[var(--accent-terracotta-dark)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
              <span>
                {hasCustomContext
                  ? "Prompt details filled (auto-included on Copy)"
                  : "Fill in your project details before copying (optional)"}
              </span>
              {showPersonalizer ? (
                <ChevronUp className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              )}
            </button>
          </div>

          {showPersonalizer && (
            <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                    Optional Prompt Personalizer
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    Fill in any field below and every &ldquo;Copy as Prompt&rdquo;
                    button automatically includes your details instead of a blank
                    placeholder. Stays in your browser only.
                  </p>
                </div>
                {hasCustomContext && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomGoal("");
                      setCustomAudience("");
                      setCustomNotes("");
                    }}
                    className="text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    Clear fields
                  </button>
                )}
              </div>

              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="skill-goal"
                    className="block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    What are you working on?
                  </label>
                  <input
                    id="skill-goal"
                    type="text"
                    value={customGoal}
                    onChange={(e) => setCustomGoal(e.target.value)}
                    placeholder="e.g., Monthly team metrics summary for Monday's standup"
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="skill-audience"
                    className="block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    Who is reading or using it?
                  </label>
                  <input
                    id="skill-audience"
                    type="text"
                    value={customAudience}
                    onChange={(e) => setCustomAudience(e.target.value)}
                    placeholder="e.g., Operations director and 4 team leads"
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="skill-notes"
                  className="block text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Paste rough notes, sample rows, or draft text (Green data or
                  scrubbed sample only)
                </label>
                <textarea
                  id="skill-notes"
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Optional: paste 5 made-up rows, a rough outline, or key facts..."
                  className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
                />
              </div>
            </div>
          )}

          {showInstallHelp && (
            <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    id: "claude" as const,
                    label: "Claude / Claude Cowork",
                    tier: "Free & Paid",
                  },
                  {
                    id: "copilot" as const,
                    label: "Microsoft Copilot",
                    tier: "Free Chat / Paid Cowork",
                  },
                  {
                    id: "chatgpt" as const,
                    label: "ChatGPT",
                    tier: "Free Projects / Paid & Work",
                  },
                  {
                    id: "gemini" as const,
                    label: "Google Gemini",
                    tier: "Free & Workspace",
                  },
                  {
                    id: "antigravity" as const,
                    label: "Folder / Builder Tools (Advanced)",
                    tier: "Antigravity / Codex / Cursor",
                  },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setInstallTool(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      installTool === t.id
                        ? "bg-[var(--accent-teal)] text-white"
                        : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span>{t.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        installTool === t.id
                          ? "bg-white/20 text-white"
                          : "bg-[var(--bg-surface)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {t.tier}
                    </span>
                  </button>
                ))}
              </div>

              <ol className="mt-3.5 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {installTool === "claude" && (
                  <>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]">
                        Free &amp; Paid Plans
                      </span>
                      First turn on{" "}
                      <strong>
                        Settings → Capabilities → Create and edit files
                      </strong>{" "}
                      (required for Skills to run; on a work plan, your
                      organization admin must also leave user-made skills
                      enabled).
                    </li>
                    <li>
                      1. Click <strong>ZIP Bundle</strong> under &ldquo;Save for
                      reuse&rdquo; on any card to download{" "}
                      <code className="font-mono text-xs">&lt;slug&gt;.zip</code>{" "}
                      (already packaged with{" "}
                      <code className="font-mono text-xs">
                        &lt;slug&gt;/SKILL.md
                      </code>{" "}
                      inside).
                    </li>
                    <li>
                      2. Open <strong>Customize → Skills → + → Create skill → Upload a skill</strong>{" "}
                      and upload that ZIP file directly (Claude expects a ZIP
                      folder, not a lone{" "}
                      <code className="font-mono text-xs">.md</code> file).
                    </li>
                    <li>
                      3. Chat normally. Claude loads the checklist automatically
                      whenever your request matches its description.
                    </li>
                  </>
                )}
                {installTool === "copilot" && (
                  <>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]">
                        Free Copilot Chat
                      </span>
                      Click <strong>Copy as Prompt</strong> and paste straight
                      into chat, or open{" "}
                      <strong>Agents → Create agent</strong> (simple agents are
                      free with work Copilot Chat) and paste the checklist into
                      the instructions box.
                    </li>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-yellow-ink)]">
                        Paid M365 Copilot Cowork
                      </span>
                      Requires a paid Microsoft 365 Copilot license plus IT
                      activation of Cowork. Open{" "}
                      <strong>
                        Cowork → Plugins → Skills → Add → Upload skill
                      </strong>{" "}
                      and upload either the downloaded{" "}
                      <strong>ZIP Bundle</strong> (
                      <code className="font-mono text-xs">.zip</code>) or{" "}
                      <code className="font-mono text-xs">SKILL.md</code> file.
                    </li>
                  </>
                )}
                {installTool === "chatgpt" && (
                  <>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]">
                        Free &amp; Personal Plans
                      </span>
                      Best option: open{" "}
                      <strong>
                        Sidebar → Projects → + New project → Project
                        instructions
                      </strong>{" "}
                      and paste the checklist there (do{" "}
                      <em>not</em> paste single-task checklists into global{" "}
                      <strong>Settings → Personalization</strong>, because
                      that affects every unrelated chat). You can also click{" "}
                      <strong>Copy as Prompt</strong> in any normal chat.
                    </li>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-yellow-ink)]">
                        Paid &amp; Work Plans
                      </span>
                      On paid personal plans where available, you can also save
                      instructions inside a <strong>Custom GPT</strong> (note:
                      OpenAI is transitioning Custom GPTs to Projects and
                      Skills). On Business, Enterprise, Healthcare, or Edu work
                      plans, open{" "}
                      <strong>Sidebar → Plugins → Skills → Add → Upload</strong>{" "}
                      and upload the downloaded checklist file.
                    </li>
                  </>
                )}
                {installTool === "gemini" && (
                  <>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--safety-green-ink)]">
                        Free &amp; Google Workspace
                      </span>
                      Click <strong>SKILL.md</strong> under &ldquo;Save for
                      reuse&rdquo; on any card. Your browser saves the file as{" "}
                      <code className="font-mono text-xs">
                        &lt;slug&gt;-SKILL.md
                      </code>{" "}
                      so multiple downloads do not overwrite each other.
                    </li>
                    <li>
                      1. At{" "}
                      <code className="font-mono text-xs">gemini.google.com</code>{" "}
                      (web or Mac app), open{" "}
                      <strong>Customize → Skills → Create → Upload</strong> and
                      pick that file directly (no ZIP needed).
                    </li>
                    <li>
                      2. Call your saved skill inside any chat by typing{" "}
                      <code className="font-mono text-xs">/</code> or{" "}
                      <code className="font-mono text-xs">@</code> followed by
                      its name. (Note: if you ever move that file into a local
                      folder tool like{" "}
                      <code className="font-mono text-xs">
                        .claude/skills/&lt;name&gt;/
                      </code>{" "}
                      or{" "}
                      <code className="font-mono text-xs">
                        .agents/skills/&lt;name&gt;/
                      </code>
                      , rename it back to{" "}
                      <code className="font-mono text-xs">SKILL.md</code>.)
                    </li>
                    <li>
                      3. On a phone, or if Skills is not visible yet on your
                      account, click <strong>Copy as Prompt</strong> and paste
                      into chat instead.
                    </li>
                  </>
                )}
                {installTool === "antigravity" && (
                  <>
                    <li>
                      <span className="mr-1.5 inline-block rounded-full bg-[var(--bg-sage-tint)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-teal-dark)]">
                        Advanced · Local Folder Tools
                      </span>
                      For Antigravity, OpenAI Codex, Claude Code, or Cursor,
                      unzip the <strong>ZIP Bundle</strong> (or download{" "}
                      <code className="font-mono text-xs">
                        &lt;slug&gt;-SKILL.md
                      </code>{" "}
                      and rename it to{" "}
                      <code className="font-mono text-xs">SKILL.md</code>) so it
                      lives at{" "}
                      <code className="font-mono text-xs">
                        .agents/skills/&lt;slug&gt;/SKILL.md
                      </code>{" "}
                      or{" "}
                      <code className="font-mono text-xs">
                        .claude/skills/&lt;slug&gt;/SKILL.md
                      </code>
                      .
                    </li>
                    <li>
                      1. Keep the folder name identical to the{" "}
                      <code className="font-mono text-xs">name:</code> field at
                      the top of the file.
                    </li>
                    <li>
                      2. Your coding or folder agent automatically discovers and
                      triggers the skill when relevant.
                    </li>
                  </>
                )}
              </ol>
            </div>
          )}
        </div>

        {/* Skill Cards Grid */}
        {visibleSkills.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              No checklists match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilter("all");
              }}
              className="mt-3 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white"
            >
              Show all {skills.length} checklists
            </button>
          </div>
        ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visibleSkills.map((skill) => {
            const isCopied = copiedSlug === skill.slug;
            const isPreviewOpen = previewSlug === skill.slug;
            const isFocused = focusedSkillSlug === skill.slug;
            const pairedRecipe = recipeBySkillSlug.get(skill.slug);

            return (
              <article
                key={skill.slug}
                id={`skill-${skill.slug}`}
                className={`editorial-card editorial-card-interactive flex scroll-mt-28 flex-col justify-between p-5 ${
                  isFocused
                    ? "border-[var(--accent-terracotta)] ring-2 ring-[var(--accent-terracotta)]/35"
                    : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${CATEGORY_META[skill.category].badgeClass}`}
                    >
                      {CATEGORY_META[skill.category].label}
                    </span>
                    {pairedRecipe && categoryLabelMap.get(pairedRecipe.category) && (
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                        {categoryLabelMap.get(pairedRecipe.category)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                    {skill.plainTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {formatCardBlurb(skill.description)}
                  </p>

                  {pairedRecipe && (
                    <Link
                      href={`/projects?recipe=${pairedRecipe.id}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
                    >
                      <span>Used in workshop: {pairedRecipe.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleCopy(skill)}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                      isCopied
                        ? "bg-[var(--safety-green-ink)] text-white"
                        : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied! Paste into chat and press Send</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy as Prompt</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                      Save for reuse:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={skill.downloadUrl}
                        download={`${skill.slug}-SKILL.md`}
                        title="Download reusable checklist instructions (.md)"
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <Download className="h-3 w-3 text-[var(--accent-teal)]" />
                        <span>SKILL.md</span>
                      </a>

                      <a
                        href={skill.zipUrl}
                        download={`${skill.slug}.zip`}
                        title="Download ready-to-upload ZIP bundle for Claude or Copilot Cowork"
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      >
                        <Download className="h-3 w-3 text-[var(--accent-teal)]" />
                        <span>ZIP Bundle</span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPreviewSlug(isPreviewOpen ? null : skill.slug);
                      setShowRawYaml(false);
                    }}
                    aria-expanded={isPreviewOpen}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--bg-warm-tint)]/70 hover:text-[var(--ink-primary)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      <span>
                        {isPreviewOpen
                          ? "Hide checklist preview"
                          : "Preview full checklist"}
                      </span>
                    </span>
                    {isPreviewOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {isPreviewOpen && (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-[var(--ink-secondary)]">
                            {showRawYaml
                              ? "Technical SKILL.md File Format"
                              : "Plain-Language Checklist View"}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {skill.slug} · {skill.lineCount} lines
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowRawYaml((prev) => !prev)}
                          className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
                        >
                          {showRawYaml
                            ? "Plain view"
                            : "View technical file format (for uploads)"}
                        </button>
                      </div>

                      {showRawYaml ? (
                        <pre className="max-h-72 overflow-auto font-mono text-xs leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
                          {skill.rawMarkdown}
                        </pre>
                      ) : (
                        <div className="max-h-72 space-y-1.5 overflow-auto pr-1">
                          {renderPlainPreview(skill.bodyMarkdown)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>

      {copyToast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-lg ${
            copyToast.status === "ok"
              ? "border-[#b9d6be] bg-[var(--safety-green-ink)] text-white"
              : "border-[var(--safety-red-ink)]/40 bg-[var(--safety-red-bg)] text-[var(--safety-red-ink)]"
          }`}
        >
          {copyToast.status === "ok" ? (
            <Check className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{copyToast.message}</span>
          <button
            type="button"
            onClick={() => setCopyToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 rounded-full p-0.5 opacity-80 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
