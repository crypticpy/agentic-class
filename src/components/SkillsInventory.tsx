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
  Globe,
  FolderOpen,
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
import { SkillInstallGuide } from "./SkillInstallGuide";

interface SkillsInventoryProps {
  skills: SkillAsset[];
  recipes?: RecipeItem[];
  categories?: WorkshopCategory[];
  selectedTierId: AccessTierId;
  platform?: PlatformId | null;
  focusedSkillSlug: string | null;
  onOpenTranslator?: (term?: string) => void;
  /** Optional extra helper (for example the practice files toggle) shown with the other helpers. */
  practicePack?: ReactNode;
}

type FilterKey = "all" | SkillCategory;
type PreviewMode = "plain" | "prompt" | "file";

// Checklists that will not work in a plain chat with no extra tools.
const WEB_SEARCH_NEED = {
  kind: "web",
  badge: "Needs web search",
  note: "Use a chat with web search or Research turned on, because this checklist checks live websites.",
} as const;
const SKILL_TOOL_NEEDS: Record<
  string,
  { kind: "web" | "folder"; badge: string; note: string }
> = {
  "peer-city-benchmarker": WEB_SEARCH_NEED,
  "trend-briefing-builder": WEB_SEARCH_NEED,
  "vendor-market-scanner": WEB_SEARCH_NEED,
  "agent-build-reviewer": {
    kind: "folder",
    badge: "Needs a folder tool",
    note: "Run it inside the agent tool that built the work (such as Claude Cowork, Copilot Cowork, or Codex), because it reviews the files in that folder.",
  },
  "plan-before-build": {
    kind: "folder",
    badge: "Best in a folder tool",
    note: "Works best in an agent tool that can open your project folder. In a regular chat, paste or attach your notes instead.",
  },
};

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
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--ink-primary)]">
          {renderInlineBold(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--bg-warm-tint)] px-1 font-mono text-[11px] text-[var(--ink-primary)]"
        >
          {part.slice(1, -1)}
        </code>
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

    // Fenced code block: show the contents as a sample box, without the ``` fences
    if (line.startsWith("```")) {
      const startIdx = i;
      i += 1;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip the closing fence
      blocks.push(
        <pre
          key={`code-${startIdx}`}
          className="my-1.5 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 font-mono text-[11px] leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap"
        >
          {codeLines.join("\n")}
        </pre>
      );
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
  practicePack,
}: SkillsInventoryProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [copyToast, setCopyToast] = useState<{
    status: "ok" | "error";
    message: string;
  } | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("plain");
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [showPersonalizer, setShowPersonalizer] = useState(false);
  const [customGoal, setCustomGoal] = useState("");
  const [customAudience, setCustomAudience] = useState("");
  const [customNotes, setCustomNotes] = useState("");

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

    // Every prompt ends with one bracketed paste line (see src/lib/skills.ts).
    // Swap only that line, so the interview or paste footer above it stays.
    const slot = /\n\[[^\n]*\]\s*$/;
    if (slot.test(skill.copyPromptText)) {
      return skill.copyPromptText.replace(slot, () => `\n${contextLines}`);
    }
    return `${skill.copyPromptText}\n${contextLines}`;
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
          "Your browser blocked automatic copying. The full prompt is now open in a text box on this card: click inside it, press Ctrl+A (Cmd+A on a Mac), then Ctrl+C (Cmd+C).",
      });
      setPreviewSlug(skill.slug);
      setPreviewMode("prompt");
      setTimeout(() => {
        const box = document.getElementById(`skill-prompt-${skill.slug}`);
        if (box instanceof HTMLTextAreaElement) {
          box.scrollIntoView({ behavior: "smooth", block: "center" });
          box.focus();
          box.select();
        }
      }, 80);
    }
  }

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 pt-6 pb-14 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="hidden text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)] sm:block">
              Toolkit · Reusable Checklists
            </p>
            <h1 className="text-3xl font-semibold text-[var(--ink-primary)] sm:mt-2 sm:text-4xl">
              {skills.length} Reusable Checklists &amp; Copy-Paste Prompts
            </h1>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Click <strong>Copy as Prompt</strong>, paste it into the AI chat
              your organization approves (Copilot, ChatGPT, Claude, or Gemini),
              and press Send. Most checklists work in any chat; a few need web
              search or a folder tool, and their cards say so. The checklists
              hold no private information, but what you paste in after them
              might: use made-up practice data, or only what your approved tool
              allows.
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

          {practicePack}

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
                    placeholder. Nothing you type here is saved or sent
                    anywhere; it only goes into the text you copy, and it clears
                    when you leave this page.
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
                  Paste rough notes, sample rows, or draft text (made-up or
                  public data only, or a sample with names and IDs removed)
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

          {showInstallHelp && <SkillInstallGuide platform={platform} />}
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
            const toolNeed = SKILL_TOOL_NEEDS[skill.slug];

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

                  <h2 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                    {skill.plainTitle}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {formatCardBlurb(skill.description)}
                  </p>

                  {toolNeed && (
                    <p className="mt-3 rounded-lg bg-[var(--bg-amber-tint)] px-3 py-2 text-xs leading-relaxed text-[var(--ink-primary)]">
                      <span className="mr-1.5 inline-flex items-center gap-1 font-semibold">
                        {toolNeed.kind === "web" ? (
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {toolNeed.badge}:
                      </span>
                      {toolNeed.note}
                    </p>
                  )}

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
                  <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
                    SKILL.md is the checklist as one text file. The ZIP holds
                    that same file inside a folder, which Claude uploads need.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setPreviewSlug(isPreviewOpen ? null : skill.slug);
                      setPreviewMode("plain");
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
                        <div
                          role="group"
                          aria-label="How to show this checklist"
                          className="flex flex-wrap items-center gap-1.5"
                        >
                          {(
                            [
                              ["plain", "Checklist view"],
                              ["prompt", "Exact text to copy"],
                              ["file", "File format (for uploads)"],
                            ] as const
                          ).map(([mode, label]) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setPreviewMode(mode)}
                              aria-pressed={previewMode === mode}
                              className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                                previewMode === mode
                                  ? "bg-[var(--accent-teal)] text-white"
                                  : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {skill.lineCount} lines
                        </span>
                      </div>

                      {previewMode === "prompt" ? (
                        <>
                          <label
                            htmlFor={`skill-prompt-${skill.slug}`}
                            className="mb-1.5 block text-xs text-[var(--ink-secondary)]"
                          >
                            This is exactly what Copy as Prompt copies. Click
                            inside, select all, and copy it by hand if the
                            button does not work.
                          </label>
                          <textarea
                            id={`skill-prompt-${skill.slug}`}
                            readOnly
                            value={buildPromptText(skill)}
                            rows={12}
                            className="w-full resize-y rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)] focus:border-[var(--accent-teal)] focus:outline-none"
                          />
                        </>
                      ) : previewMode === "file" ? (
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
