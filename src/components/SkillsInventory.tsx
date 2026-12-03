"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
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
  X,
} from "lucide-react";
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

function renderPlainPreview(bodyMarkdown: string) {
  const lines = bodyMarkdown.split(/\r?\n/).filter((l) => l.trim().length > 0);
  return lines.slice(0, 18).map((line, idx) => {
    if (line.startsWith("# ")) {
      return (
        <p key={idx} className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
          {line.replace(/^#\s+/, "")}
        </p>
      );
    }
    if (line.startsWith("## ") || line.startsWith("### ")) {
      return (
        <p
          key={idx}
          className="mt-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]"
        >
          {line.replace(/^#{2,3}\s+/, "")}
        </p>
      );
    }
    return (
      <p key={idx} className="text-xs leading-relaxed text-[var(--ink-secondary)]">
        {line.replace(/\*\*/g, "")}
      </p>
    );
  });
}

export function SkillsInventory({
  skills,
  recipes = [],
  categories = [],
  selectedTierId,
  platform = null,
  focusedSkillSlug,
}: SkillsInventoryProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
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

  const prefersDownload =
    selectedTierId === "paid-suite" || selectedTierId === "cowork-agents";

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
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = payload;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedSlug(skill.slug);
    setTimeout(() => {
      setCopiedSlug((prev) => (prev === skill.slug ? null : prev));
    }, 2200);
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
              {prefersDownload ? (
                <>
                  Since your setup is <strong>Pro+ / Ultra</strong> or{" "}
                  <strong>Builder Tools</strong>,{" "}
                  <strong>Download Checklist</strong> is highlighted first, or
                  click <strong>Copy as Prompt</strong> anytime in plain chat.
                </>
              ) : (
                <>
                  Click <strong>Copy as Prompt</strong> to use any checklist
                  immediately in Copilot, ChatGPT, Claude, or Gemini. If your
                  workspace supports skill uploads, every card also downloads as
                  a portable{" "}
                  <a
                    href="https://agentskills.io/specification"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-teal-dark)] underline decoration-[var(--border-strong)] underline-offset-4"
                  >
                    agentskills.io
                  </a>{" "}
                  bundle.
                </>
              )}
            </p>
          </div>

          {/* Filter Pills + Search */}
          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:flex-col lg:items-end">
            <div
              role="group"
              aria-label="Filter starter skills"
              className="flex flex-wrap gap-2"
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
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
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
                  { id: "claude" as const, label: "Claude / Claude Cowork" },
                  { id: "copilot" as const, label: "Microsoft Copilot" },
                  { id: "chatgpt" as const, label: "ChatGPT" },
                  { id: "gemini" as const, label: "Google Gemini" },
                  {
                    id: "antigravity" as const,
                    label: "Antigravity / Codex / Cursor",
                  },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setInstallTool(t.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      installTool === t.id
                        ? "bg-[var(--accent-teal)] text-white"
                        : "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <ol className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {installTool === "claude" && (
                  <>
                    <li>
                      1. Click <strong>Claude ZIP</strong> on any card below to
                      download a ready-to-upload{" "}
                      <code className="font-mono text-xs">&lt;slug&gt;.zip</code>{" "}
                      bundle (already containing{" "}
                      <code className="font-mono text-xs">&lt;slug&gt;/SKILL.md</code>
                      ).
                    </li>
                    <li>
                      2. In Claude or Claude Cowork, open{" "}
                      <strong>Customize → Skills</strong>, click{" "}
                      <strong>+ → Create skill → Upload a skill</strong>, and
                      pick that ZIP file directly.
                    </li>
                    <li>
                      3. Start chatting normally. Claude loads the checklist
                      automatically whenever your request matches its description.
                    </li>
                  </>
                )}
                {installTool === "copilot" && (
                  <>
                    <li>
                      1. In Microsoft 365 Copilot Cowork, open{" "}
                      <strong>Plugins</strong>, select the arrow next to{" "}
                      <strong>Add</strong>, and choose <strong>Upload</strong>.
                    </li>
                    <li>
                      2. Pick the downloaded{" "}
                      <code className="font-mono text-xs">SKILL.md</code>, or in
                      regular licensed Copilot, paste its checklist steps into
                      Agent Builder&apos;s instructions box.
                    </li>
                    <li>
                      3. Using unlicensed Copilot Chat? Just click{" "}
                      <strong>Copy as Prompt</strong> instead, with no upload
                      needed.
                    </li>
                  </>
                )}
                {installTool === "chatgpt" && (
                  <>
                    <li>
                      1. On a personal plan (Free, Go, Plus or Pro) you
                      can&apos;t upload a skill file, so click{" "}
                      <strong>Copy as Prompt</strong> and paste it into your
                      chat. That works every time.
                    </li>
                    <li>
                      2. To reuse it without pasting, open{" "}
                      <strong>Projects → New project</strong> and paste the
                      checklist into the project&apos;s instructions. Every chat
                      in that project then follows it.
                    </li>
                    <li>
                      3. On a work plan (Business, Enterprise or Edu), open{" "}
                      <strong>Plugins → Skills → Add → Upload</strong> and pick
                      the downloaded{" "}
                      <code className="font-mono text-xs">SKILL.md</code>.
                    </li>
                  </>
                )}
                {installTool === "gemini" && (
                  <>
                    <li>
                      1. Download the file (it saves as{" "}
                      <code className="font-mono text-xs">SKILL.md</code>).
                    </li>
                    <li>
                      2. At gemini.google.com (on the web or the Mac app), open{" "}
                      <strong>Customize → Skills → Create → Upload</strong> and
                      pick the file. Gemini takes the single file as it is; no
                      folder or ZIP needed.
                    </li>
                    <li>
                      3. On a phone, or if you don&apos;t see Skills yet, click{" "}
                      <strong>Copy as Prompt</strong> and paste it into your
                      chat instead.
                    </li>
                  </>
                )}
                {installTool === "antigravity" && (
                  <>
                    <li>
                      1. Place the downloaded file at{" "}
                      <code className="font-mono text-xs">
                        .agents/skills/&lt;skill-name&gt;/SKILL.md
                      </code>{" "}
                      inside your workspace.
                    </li>
                    <li>
                      2. Keep the folder name identical to the{" "}
                      <code className="font-mono text-xs">name:</code> field
                      at the top of the file.
                    </li>
                    <li>
                      3. Your coding or cowork agent automatically discovers and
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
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
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      <code className="font-mono text-[11px] text-[var(--ink-secondary)]">
                        {skill.slug}
                      </code>{" "}
                      · {skill.lineCount} lines
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                    {skill.plainTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {skill.description}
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
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(skill)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        isCopied
                          ? "bg-[var(--safety-green-ink)] text-white"
                          : prefersDownload
                            ? "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                            : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied Prompt!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy as Prompt</span>
                        </>
                      )}
                    </button>

                    <a
                      href={skill.downloadUrl}
                      download={`${skill.slug}-SKILL.md`}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        prefersDownload && installTool !== "claude"
                          ? "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                          : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      }`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>SKILL.md</span>
                    </a>

                    <a
                      href={skill.zipUrl}
                      download={`${skill.slug}.zip`}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        prefersDownload && installTool === "claude"
                          ? "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                          : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
                      }`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Claude ZIP</span>
                    </a>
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
                          : `Preview checklist (${skill.lineCount} lines)`}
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
                      <div className="mb-2 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 text-xs">
                        <span className="font-semibold text-[var(--ink-secondary)]">
                          {showRawYaml
                            ? "Raw SKILL.md (with YAML frontmatter)"
                            : "Plain-Language Checklist View"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowRawYaml((prev) => !prev)}
                          className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
                        >
                          {showRawYaml ? "Plain view" : "View raw YAML"}
                        </button>
                      </div>

                      {showRawYaml ? (
                        <pre className="max-h-64 overflow-auto font-mono text-xs leading-relaxed text-[var(--ink-primary)] whitespace-pre-wrap">
                          {skill.rawMarkdown}
                        </pre>
                      ) : (
                        <div className="max-h-64 space-y-1.5 overflow-auto">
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
    </section>
  );
}
