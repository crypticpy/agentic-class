"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListTree,
  MessageSquareQuote,
  Package,
  Printer,
  Scale,
  ShieldCheck,
  Sparkles,
  Telescope,
  Users,
} from "lucide-react";
import {
  LEAD_GOVERN_CHECKED_ON,
  LEAD_GOVERN_MODULES,
  LEAD_GOVERN_MODULE_TOTAL,
  LEAD_GOVERN_PILLARS,
  LEAD_GOVERN_TEMPLATES,
  LEAD_GOVERN_TEMPLATE_TOTAL,
  buildLeadCoachPrompt,
  leadProgressKey,
  modulesInPillar,
  pillarForModule,
  templateForModule,
  type LeadModule,
} from "@data/lead-and-govern";
import type { SkillAsset } from "@/lib/types";
import { copyMarkdownForDocs, copyText } from "@/lib/clipboard";
import { assetUrl } from "@/lib/assetUrl";
import { ORG_PROFILE } from "@/lib/orgProfile";
import { EditorialFigure } from "./EditorialDiagrams";
import { ComplianceCrosswalk } from "./ComplianceCrosswalk";

interface ShelfTemplateItem {
  slug: string;
  title: string;
  summary: string;
  bestFor: string;
  downloadMdUrl: string;
  moduleId?: string;
  pillarId?: string;
  skillSlug?: string;
}

const COHORT_KIT_TEMPLATES: ShelfTemplateItem[] = [
  {
    slug: "cohort-in-a-box-30-day",
    title: "30-Day Team Cohort Syllabus",
    summary:
      "Week-by-week 30-day team pilot plan with kickoff agenda, weekly check-ins, and safe practice milestones.",
    bestFor:
      "Managers and project leads launching a 4-week team AI pilot starting Monday",
    downloadMdUrl: "/templates/cohort-in-a-box-30-day.md",
  },
  {
    slug: "manager-4-week-micro-habits",
    title: "Manager 4-Week Micro-Habits Guide",
    summary:
      "Four 10-minute weekly habits for modeling safe AI use, celebrating time saved, and surfacing mistakes early.",
    bestFor:
      "Busy supervisors reinforcing practical habits in existing weekly staff huddles",
    downloadMdUrl: "/templates/manager-4-week-micro-habits.md",
  },
  {
    slug: "team-confidence-pulse",
    title: "5-Question Team Confidence Pulse",
    summary:
      "Short Day 1 and Day 30 pulse survey to track staff clarity, comfort, and time reclaimed without surveillance.",
    bestFor:
      "Comparing baseline and Day 30 team confidence alongside your Pilot Value Tracker",
    downloadMdUrl: "/templates/team-confidence-pulse.md",
  },
];

/** One name for the all-templates bundle everywhere on this page. */
const ALL_TEMPLATES_ZIP_LABEL = "Download all templates (.zip)";

interface LeadGovernPlaybookProps {
  activeModuleId: string | null;
  templatesFocused: boolean;
  focusedSection?: "templates" | "cohort" | "spanish" | null;
  onSelectModule: (id: string | null) => void;
  onFocusTemplates: () => void;
  completedAppSteps: string[];
  hydrated: boolean;
  onToggleDone: (progressKey: string) => void;
  openTranslator: (term?: string) => void;
  templates: Record<string, string>;
  skills: SkillAsset[];
}

export function LeadGovernPlaybook({
  activeModuleId,
  templatesFocused,
  focusedSection = null,
  onSelectModule,
  onFocusTemplates,
  completedAppSteps,
  hydrated,
  onToggleDone,
  openTranslator,
  templates,
  skills,
}: LeadGovernPlaybookProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const [printingAll, setPrintingAll] = useState(false);

  const skillMap = new Map(skills.map((s) => [s.slug, s]));

  function handlePrintModule() {
    setPrintingAll(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        let cleaned = false;
        let fallbackTimer: number | undefined;
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          window.removeEventListener("afterprint", cleanup);
          if (fallbackTimer !== undefined) {
            window.clearTimeout(fallbackTimer);
          }
          setPrintingAll(false);
        };
        window.addEventListener("afterprint", cleanup, { once: true });
        try {
          window.print();
        } finally {
          if (!cleaned) {
            fallbackTimer = window.setTimeout(cleanup, 2000);
          }
        }
      });
    });
  }

  function flashCopy(key: string) {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 2000);
  }

  async function handleCopy(key: string, text: string) {
    if (!text) return;
    if (await copyText(text)) {
      flashCopy(key);
    }
  }

  async function handleCopyForDocs(key: string, markdown: string) {
    if (!markdown) return;
    if (await copyMarkdownForDocs(markdown)) {
      flashCopy(key);
    }
  }

  const isDone = (id: string) =>
    completedAppSteps.includes(leadProgressKey(id));
  const doneCount = LEAD_GOVERN_MODULES.filter((m) => isDone(m.id)).length;

  const moduleIndex = activeModuleId
    ? LEAD_GOVERN_MODULES.findIndex((m) => m.id === activeModuleId)
    : -1;
  const activeModule: LeadModule | null =
    moduleIndex >= 0 ? LEAD_GOVERN_MODULES[moduleIndex] : null;
  const activePillar = activeModule ? pillarForModule(activeModule.id) : null;
  const activeTemplate = activeModule
    ? templateForModule(activeModule.id)
    : undefined;
  const prevModule =
    moduleIndex > 0 ? LEAD_GOVERN_MODULES[moduleIndex - 1] : null;
  const nextModule =
    moduleIndex >= 0 && moduleIndex < LEAD_GOVERN_MODULES.length - 1
      ? LEAD_GOVERN_MODULES[moduleIndex + 1]
      : null;

  const checkedLabel = new Date(
    `${LEAD_GOVERN_CHECKED_ON}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const filteredTemplates: ShelfTemplateItem[] =
    pillarFilter === "all"
      ? LEAD_GOVERN_TEMPLATES
      : LEAD_GOVERN_TEMPLATES.filter((t) => t.pillarId === pillarFilter);

  if (activeModule && activePillar) {
    const pairedTemplateContent = activeTemplate
      ? templates[activeTemplate.slug] ?? ""
      : "";
    const pairedSkill = activeTemplate
      ? skillMap.get(activeTemplate.skillSlug)
      : undefined;

    return (
      <article className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectModule(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-teal-dark)] hover:underline print:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Lead &amp; Govern modules</span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] print:hidden">
              <span className="sr-only">Jump to module</span>
              <select
                aria-label="Jump to module"
                value={activeModule.id}
                onChange={(e) => onSelectModule(e.target.value)}
                className="max-w-[210px] truncate rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] focus:border-[var(--accent-teal)] focus:outline-none sm:max-w-[260px]"
              >
                {LEAD_GOVERN_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.order}. {m.title}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={handlePrintModule}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)] print:hidden"
            >
              <Printer className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Print / Save PDF</span>
            </button>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]">
              Module {activeModule.order} of {LEAD_GOVERN_MODULE_TOTAL}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Pillar {activePillar.order} · {activePillar.title} · About{" "}
          {activeModule.minutes} minutes
        </p>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
          {activeModule.title}
        </h1>
        <p className="mt-2 inline-block rounded-full bg-[var(--bg-warm-tint)] px-3.5 py-1 text-sm font-semibold text-[var(--ink-primary)]">
          {activeModule.plain}
        </p>

        {/* Key Takeaway Pull-Quote */}
        <div className="mt-4 rounded-r-xl border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-teal)] bg-[var(--bg-warm-tint)]/70 px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-teal-dark)]">
            Key takeaway
          </p>
          <p className="mt-1 text-base font-medium leading-relaxed text-[var(--ink-primary)] sm:text-lg">
            {activeModule.oneLine}
          </p>
        </div>

        {/* In-Page Jump Pills */}
        <nav
          aria-label="Jump to section"
          className="mt-4 flex flex-wrap items-center gap-1.5 print:hidden"
        >
          <span className="mr-1 text-xs font-medium text-[var(--ink-muted)]">
            Jump to:
          </span>
          {[
            { href: "#lg-framework", label: "Framework" },
            { href: "#lg-scenario", label: "Scenario" },
            { href: "#lg-qas", label: "Tough Q&As" },
            ...(activeTemplate
              ? [{ href: "#lg-template", label: "Template" }]
              : []),
            { href: "#lg-sources", label: "Sources" },
            { href: "#lg-coach", label: "AI Coach" },
          ].map((jump) => (
            <a
              key={jump.href}
              href={jump.href}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
            >
              {jump.label}
            </a>
          ))}
        </nav>

        {/* Core Explanation + Visual */}
        <Block icon={<Lightbulb className="h-4 w-4" />} title="The core idea">
          <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {activeModule.explain.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {activeModule.image && (
            <EditorialFigure
              src={activeModule.image.src}
              alt={activeModule.image.alt}
              diagramKey={
                activeModule.id === "accountability-and-mistakes"
                  ? "lead-signoff-tiers"
                  : undefined
              }
              className="mt-5"
            />
          )}
        </Block>

        {/* 4-Part Framework */}
        <Block
          id="lg-framework"
          icon={<ListTree className="h-4 w-4" />}
          title={activeModule.frameworkTitle}
        >
          <ol className="grid gap-3 sm:grid-cols-2">
            {activeModule.frameworkParts.map((part, i) => (
              <li
                key={part.name}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5"
              >
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  <span className="mr-1.5 text-[var(--accent-terracotta)]">
                    {i + 1}.
                  </span>
                  {part.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {part.text}
                </p>
              </li>
            ))}
          </ol>
        </Block>

        {activeModule.id === "governance-lanes-and-shadow-ai" && (
          <ComplianceCrosswalk className="mt-6" forceOpen={printingAll} />
        )}

        {/* Real-World Scenario */}
        <Block
          id="lg-scenario"
          icon={<Telescope className="h-4 w-4" />}
          title={activeModule.scenario.title}
        >
          <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {activeModule.scenario.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Block>

        {/* Do This / Avoid This */}
        <Block
          icon={<Scale className="h-4 w-4" />}
          title="What works in practice (and what backfires)"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/45 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--safety-green-ink)]">
                Do this
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeModule.doThis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                Avoid this
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeModule.avoidThis.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Block>

        {/* Tough Questions Leadership, IT & Staff Will Ask */}
        <Block
          id="lg-qas"
          icon={<MessageSquareQuote className="h-4 w-4" />}
          title="Tough questions leadership, IT, and staff will ask"
        >
          <p className="mb-3 text-sm text-[var(--ink-secondary)]">
            Use these plain-language talking points in staff meetings, budget
            reviews, or IT intake conversations.
          </p>
          <div className="space-y-2.5">
            {activeModule.leadershipQAs.map((qa, idx) => (
              <details
                key={qa.question}
                open={printingAll ? true : idx === 0}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[var(--ink-primary)]">
                  {qa.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {qa.answer}
                </p>
              </details>
            ))}
          </div>
        </Block>

        {/* Paired Ready-to-Use Template + AI Drafting Checklist */}
        {activeTemplate && (
          <Block
            id="lg-template"
            icon={<FileText className="h-4 w-4" />}
            title="Ready-to-use template & AI drafting checklist"
            tone="sage"
          >
            <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              {activeTemplate.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeTemplate.summary}
            </p>
            <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Best for:
              </strong>{" "}
              {activeTemplate.bestFor}
            </p>

            <div className="mt-4 space-y-2.5 print:hidden">
              <div className="flex flex-wrap items-center gap-2">
                {pairedTemplateContent ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyForDocs(
                        `tpl-docs:${activeTemplate.slug}`,
                        pairedTemplateContent
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    {copiedKey === `tpl-docs:${activeTemplate.slug}` ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <FileText className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {copiedKey === `tpl-docs:${activeTemplate.slug}`
                        ? "Copied for Word / Docs"
                        : "Copy for Word / Docs"}
                    </span>
                  </button>
                ) : (
                  <a
                    href={assetUrl(activeTemplate.downloadMdUrl)}
                    download={`${activeTemplate.slug}.md`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download .md</span>
                  </a>
                )}
              </div>

              <details className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <summary className="cursor-pointer text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
                  More formats
                </summary>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {pairedTemplateContent && (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `tpl:${activeTemplate.slug}`,
                          pairedTemplateContent
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    >
                      {copiedKey === `tpl:${activeTemplate.slug}` ? (
                        <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                      )}
                      <span>
                        {copiedKey === `tpl:${activeTemplate.slug}`
                          ? "Copied"
                          : "Copy .md"}
                      </span>
                    </button>
                  )}
                  {pairedTemplateContent && (
                    <a
                      href={assetUrl(activeTemplate.downloadMdUrl)}
                      download={`${activeTemplate.slug}.md`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                      <span>Download .md</span>
                    </a>
                  )}
                  {pairedSkill && (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `skill:${pairedSkill.slug}`,
                          pairedSkill.copyPromptText
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                    >
                      {copiedKey === `skill:${pairedSkill.slug}` ? (
                        <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                      )}
                      <span>
                        {copiedKey === `skill:${pairedSkill.slug}`
                          ? "AI drafting prompt copied"
                          : "Copy AI drafting prompt"}
                      </span>
                    </button>
                  )}
                  {pairedSkill && (
                    <a
                      href={assetUrl(`/skills/${pairedSkill.slug}/${pairedSkill.slug}.zip`)}
                      download={`${pairedSkill.slug}.zip`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                    >
                      <Package className="h-3.5 w-3.5 text-[var(--accent-teal-dark)]" />
                      <span>Claude Skill (.zip)</span>
                    </a>
                  )}
                  <a
                    href={assetUrl("/templates/leader-templates-bundle.zip")}
                    download="leader-templates-bundle.zip"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <Package className="h-3.5 w-3.5 text-[var(--accent-teal-dark)]" />
                    <span>{ALL_TEMPLATES_ZIP_LABEL}</span>
                  </a>
                </div>
              </details>
            </div>

            {pairedTemplateContent && (
              <TemplateOutlinePreview
                rawMd={pairedTemplateContent}
                open={printingAll || undefined}
                className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
              />
            )}
          </Block>
        )}

        {/* Evidence, Benchmarks & External Citations */}
        <Block
          id="lg-sources"
          icon={<BookOpenCheck className="h-4 w-4" />}
          title="Evidence, benchmarks & further reading"
        >
          <p className="mb-3 text-sm text-[var(--ink-secondary)]">
            Every framework, risk matrix, and cost benchmark on this page is
            backed by published research, government playbooks, or official
            vendor documentation.
          </p>
          <ul className="space-y-2.5">
            {activeModule.citations.map((cite) => (
              <li
                key={cite.url}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <a
                    href={cite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2 hover:opacity-85"
                  >
                    <span>{cite.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
                    {cite.publisher} · {cite.year}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {cite.why}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            Sources verified {checkedLabel}. Naming a vendor, study, or
            framework is for practical orientation, not an endorsement or legal
            advice. Always confirm legal, HR, security, and live vendor pricing
            details with your internal counsel, Finance, and IT teams.
          </p>
        </Block>

        {/* Coach Prompt */}
        <Block
          id="lg-coach"
          icon={<GraduationCap className="h-4 w-4" />}
          title="Work through this with your AI coach"
          tone="amber"
        >
          <p className="mb-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Paste this into your approved AI tool (Copilot, ChatGPT, Claude, or
            Gemini). It will ask three short questions about your team first and
            help you apply this module to your exact workplace situation.
          </p>
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)]">
                Leadership coach prompt
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `coach:${activeModule.id}`,
                    buildLeadCoachPrompt(activeModule)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)] print:hidden"
              >
                {copiedKey === `coach:${activeModule.id}` ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span aria-live="polite">
                  {copiedKey === `coach:${activeModule.id}`
                    ? "Copied"
                    : "Copy"}
                </span>
              </button>
            </div>
            <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap px-4 py-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)] print:max-h-none print:overflow-visible">
              {buildLeadCoachPrompt(activeModule)}
            </pre>
          </div>
        </Block>

        {/* Reflection Questions */}
        <Block
          icon={<HelpCircle className="h-4 w-4" />}
          title="Questions to ask yourself"
        >
          <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {activeModule.askYourself.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </Block>

        {/* Strictly Self-Contained Prev / Mark Done / Next Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 print:hidden">
          <button
            type="button"
            onClick={() => onSelectModule(prevModule ? prevModule.id : null)}
            aria-label={
              prevModule
                ? `Back: Module ${prevModule.order}, ${prevModule.title}`
                : undefined
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>
              {prevModule ? `Back: Module ${prevModule.order}` : "All modules"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleDone(leadProgressKey(activeModule.id))}
            aria-pressed={isDone(activeModule.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              isDone(activeModule.id)
                ? "border-[var(--safety-green-ink)]/35 bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            }`}
          >
            <Check className="h-4 w-4" />
            <span>
              {isDone(activeModule.id) ? "Module marked done" : "Mark module done"}
            </span>
          </button>

          {nextModule ? (
            <button
              type="button"
              onClick={() => onSelectModule(nextModule.id)}
              aria-label={`Next: Module ${nextModule.order}, ${nextModule.title}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
            >
              <span>Next: Module {nextModule.order}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onFocusTemplates}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-terracotta-dark)]"
            >
              <span>Next: Leader Templates</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="mt-6">
      {/* Playbook Hero */}
      <div className="grid items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Lead &amp; Govern Playbook · 3 Pillars · {LEAD_GOVERN_MODULE_TOTAL}{" "}
            Modules · {LEAD_GOVERN_TEMPLATE_TOTAL} Templates
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            Lead &amp; Govern AI Across Your Team
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            A practical playbook for managers, directors, and IT partners. Use
            it to build staff trust without hype, pick safe first projects,
            estimate seat and usage costs, and bring IT a request they can
            actually approve.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectModule(LEAD_GOVERN_MODULES[0].id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-teal-dark)]"
            >
              <span>Start Module 1</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="#leader-templates"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Jump to {LEAD_GOVERN_TEMPLATE_TOTAL} Leader Templates</span>
            </a>
            <button
              type="button"
              onClick={() => openTranslator()}
              className="text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
            >
              Buzzwords →
            </button>
          </div>
        </div>
        <EditorialFigure
          src="/images/guide-leading-governance.webp"
          alt="3 Pillars of Safe AI Leadership: People & Safe Wins, Quality & Budgets, and Lanes & IT Gates."
          className="md:col-span-5"
        />
      </div>

      {/* Human-First Anchor Strip */}
      <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-sage-tint)]/75 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
            <ShieldCheck className="h-5 w-5 text-[var(--accent-teal)]" />
            <span>Built for managers, directors, and IT partners</span>
          </p>
          <span className="text-xs font-medium text-[var(--ink-muted)]">
            {hydrated ? doneCount : 0} of {LEAD_GOVERN_MODULE_TOTAL} modules
            marked done · Sources verified {checkedLabel}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Every module skips technical setup and goes straight to decisions you
          actually own: a workplace scenario, straight answers to tough staff
          and budget questions, an editable template with a matching AI drafting
          prompt, and cited sources you can share with leadership.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onSelectModule("risk-value-quadrant")}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>Risk × Value Matrix</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectModule("learning-culture-and-partners")}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>Workshops &amp; Vendor Training</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectModule("costs-licenses-and-tokens")}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>Seat &amp; Token Cost Planning</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectModule("working-with-it-connectors")}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>IT Connector Requests</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onSelectModule("ongoing-maintenance-and-federated-governance")
            }
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>Ongoing Maintenance &amp; Sprawl</span>
          </button>
          <Link
            href="/field-guide?module=governance-lanes-and-shadow-ai#compliance-crosswalk"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <span>Compliance Crosswalk (ISO 42001, EU AI Act, HIPAA, FERPA, SOC 2)</span>
          </Link>
          <Link
            href="/resources?tab=playbooks&role=executive"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
          >
            <span>External Municipal Playbooks →</span>
          </Link>
          <Link
            href="/videos?domain=strategy-leadership"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
          >
            <span>Strategy &amp; Leadership Videos →</span>
          </Link>
        </div>
      </div>

      {/* 3 Pillars & 10 Modules */}
      {LEAD_GOVERN_PILLARS.map((pillar) => {
        const mods = modulesInPillar(pillar.id);
        return (
          <section key={pillar.id} className="mt-9">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
                  Pillar {pillar.order}
                </p>
                <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  {pillar.title}
                </h2>
              </div>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {mods.length} modules · {mods.length} templates
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {pillar.summary}
            </p>

            <ul
              className={`mt-4 grid gap-4 ${
                mods.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
              }`}
            >
              {mods.map((mod) => {
                const done = hydrated && isDone(mod.id);
                const tpl = templateForModule(mod.id);
                return (
                  <li key={mod.id}>
                    <button
                      type="button"
                      onClick={() => onSelectModule(mod.id)}
                      className="editorial-card editorial-card-interactive flex h-full w-full flex-col justify-between p-4 text-left transition-colors hover:border-[var(--accent-teal)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                            Module {mod.order}
                          </span>
                          {done ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
                              <Check className="h-3 w-3" />
                              Done
                            </span>
                          ) : (
                            <span className="text-[11px] text-[var(--ink-muted)]">
                              ~{mod.minutes} min
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2.5 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {mod.oneLine}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[var(--ink-muted)]">
                          <span>{mod.citations.length} verified sources</span>
                          {tpl && (
                            <span className="font-semibold text-[var(--accent-teal-dark)]">
                              Includes template
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {/* Run a 30-Day Team Cohort Launch Kit */}
      <section
        id="cohort-launch-kit"
        aria-label="Run a 30-Day Team Cohort Launch Kit"
        className={`mt-10 scroll-mt-24 rounded-2xl border p-5 ${
          focusedSection === "cohort"
            ? "border-[var(--accent-teal)] bg-[var(--bg-warm-tint)]/80 ring-2 ring-[var(--accent-teal)]/20"
            : "border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/60"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              <Users className="h-5 w-5 text-[var(--accent-terracotta)]" />
              <span>Run a 30-Day Team Cohort (Launch Kit)</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Short weekly check-ins with a manager help most teams keep a new
              habit going. Copy any guide below straight into Word or Google
              Docs, check what&apos;s inside, or download the complete offline
              bundle (which includes printable HTML versions of every
              worksheet).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={assetUrl("/templates/leader-templates-bundle.zip")}
              download="leader-templates-bundle.zip"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-teal-dark)]"
            >
              <Package className="h-3.5 w-3.5" />
              <span>{ALL_TEMPLATES_ZIP_LABEL}</span>
            </a>
            <a
              href="#leader-templates"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <span>Jump to all {LEAD_GOVERN_TEMPLATE_TOTAL} Leader Templates ↓</span>
            </a>
          </div>
        </div>

        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {COHORT_KIT_TEMPLATES.map((doc) => {
            const rawMd = templates[doc.slug] ?? "";
            return (
              <li
                key={doc.slug}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <h3 className="font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)]">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {doc.summary}
                  </p>
                </div>

                <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex flex-wrap items-start gap-1.5">
                    {rawMd ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyForDocs(`cohort-docs:${doc.slug}`, rawMd)
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                      >
                        {copiedKey === `cohort-docs:${doc.slug}` ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <FileText className="h-3 w-3" />
                        )}
                        <span>
                          {copiedKey === `cohort-docs:${doc.slug}`
                            ? "Copied for Docs"
                            : "Copy for Word / Docs"}
                        </span>
                      </button>
                    ) : (
                      <a
                        href={assetUrl(doc.downloadMdUrl)}
                        download={`${doc.slug}.md`}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                      >
                        <Download className="h-3 w-3" />
                        <span>Download .md</span>
                      </a>
                    )}
                    {rawMd && (
                      <details className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2">
                        <summary className="cursor-pointer text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
                          More formats
                        </summary>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(`cohort-md:${doc.slug}`, rawMd)
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                          >
                            {copiedKey === `cohort-md:${doc.slug}` ? (
                              <Check className="h-3 w-3 text-[var(--safety-green-ink)]" />
                            ) : (
                              <Copy className="h-3 w-3 text-[var(--accent-teal)]" />
                            )}
                            <span>
                              {copiedKey === `cohort-md:${doc.slug}`
                                ? "Copied"
                                : "Copy .md"}
                            </span>
                          </button>
                          <a
                            href={assetUrl(doc.downloadMdUrl)}
                            download={`${doc.slug}.md`}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                          >
                            <Download className="h-3 w-3 text-[var(--accent-teal)]" />
                            <span>Download .md</span>
                          </a>
                        </div>
                      </details>
                    )}
                  </div>

                  {rawMd && (
                    <TemplateOutlinePreview
                      rawMd={rawMd}
                      compact
                      className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <a
                href={assetUrl("/templates/pilot-value-tracker.csv")}
                download="pilot-value-tracker.csv"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Before/After Value Tracker (.csv)</span>
              </a>
              <a
                href={assetUrl(
                  "/templates/scorm-launch-kit/scorm-launch-wrapper.zip"
                )}
                download="scorm-launch-wrapper.zip"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
              >
                <Package className="h-3.5 w-3.5 text-[var(--accent-teal-dark)]" />
                <span>LMS SCORM 1.2 Launcher (.zip)</span>
              </a>
            </div>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              Your LMS administrator uploads this file once (Workday,
              Cornerstone, Moodle, or Canvas). Completion is self-reported:
              learners click Confirm Completion when they finish.
            </p>
          </div>

          <details className="mt-2.5 border-t border-[var(--border-subtle)] pt-2.5">
            <summary className="cursor-pointer text-xs font-semibold text-[var(--accent-teal-dark)]">
              How your LMS administrator uploads the SCORM 1.2 launcher (3
              steps)
            </summary>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Forward these steps to your LMS administrator. The LMS records{" "}
              <strong className="text-[var(--ink-primary)]">Completed</strong>{" "}
              only when a learner clicks{" "}
              <strong className="text-[var(--ink-primary)]">
                Confirm Completion &amp; Record in LMS
              </strong>
              . It cannot see which lessons someone finished, so treat it as an
              honor-system record, not a test score.
            </p>
            <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <li>
                <strong className="text-[var(--ink-primary)]">
                  1. Upload the ZIP as SCORM 1.2:
                </strong>{" "}
                Upload{" "}
                <code className="rounded bg-[var(--bg-canvas)] px-1 py-0.5 text-[11px]">
                  scorm-launch-wrapper.zip
                </code>{" "}
                directly to Workday Learning, Cornerstone, Moodle, or Canvas. It
                opens this live portal out of the box and records{" "}
                <strong className="text-[var(--ink-primary)]">Completed</strong>{" "}
                when learners confirm completion.
              </li>
              <li>
                <strong className="text-[var(--ink-primary)]">
                  2. Optional custom fork URL:
                </strong>{" "}
                If your agency hosts its own copy, pass{" "}
                <code className="rounded bg-[var(--bg-canvas)] px-1 py-0.5 text-[11px]">
                  ?portal=https://your-site.gov/learn
                </code>{" "}
                in your LMS launch parameters, or edit the single{" "}
                <code className="rounded bg-[var(--bg-canvas)] px-1 py-0.5 text-[11px]">
                  DEFAULT_PORTAL_URL
                </code>{" "}
                line in{" "}
                <code className="rounded bg-[var(--bg-canvas)] px-1 py-0.5 text-[11px]">
                  index.html
                </code>{" "}
                inside the ZIP.
              </li>
              <li>
                <strong className="text-[var(--ink-primary)]">
                  3. Set to open in a new window &amp; test once:
                </strong>{" "}
                Choose{" "}
                <strong className="text-[var(--ink-primary)]">
                  Open in New Window
                </strong>{" "}
                in your LMS settings and run one quick check with a regular
                learner account to verify status updates from In Progress to
                Completed.
              </li>
            </ol>
          </details>
        </div>
      </section>

      {/* Leader Templates & Checklists Shelf */}
      <section
        id="leader-templates"
        className={`mt-12 scroll-mt-24 rounded-2xl border p-6 ${
          templatesFocused
            ? "border-[var(--accent-teal)] bg-[var(--bg-sage-tint)]/45 ring-2 ring-[var(--accent-teal)]/20"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
        }`}
      >
        {ORG_PROFILE.enabled && (
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/80 px-4 py-3.5">
            <div className="max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)]">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                <span>
                  {ORG_PROFILE.organizationName} Template Customization Note
                </span>
              </p>
              <p className="mt-1">
                {ORG_PROFILE.approvedTools.length > 0 ? (
                  <>
                    Approved tools for {ORG_PROFILE.organizationName}:{" "}
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      {ORG_PROFILE.approvedTools.join(", ")}
                    </strong>
                    .{" "}
                  </>
                ) : (
                  <>
                    Align these starter templates with{" "}
                    {ORG_PROFILE.organizationName}&apos;s approved tools and data
                    handling rules before sharing with your team.{" "}
                  </>
                )}
                {ORG_PROFILE.note}
              </p>
            </div>
            {(ORG_PROFILE.policyUrl || ORG_PROFILE.itContactUrl) && (
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {ORG_PROFILE.policyUrl && (
                  <a
                    href={ORG_PROFILE.policyUrl}
                    target={
                      ORG_PROFILE.policyUrl.startsWith("mailto:")
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      ORG_PROFILE.policyUrl.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-teal)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--accent-teal-dark)] hover:bg-[var(--bg-canvas)]"
                  >
                    <span>Internal AI Policy</span>
                    {!ORG_PROFILE.policyUrl.startsWith("mailto:") && (
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    )}
                  </a>
                )}
                {ORG_PROFILE.itContactUrl && (
                  <a
                    href={ORG_PROFILE.itContactUrl}
                    target={
                      ORG_PROFILE.itContactUrl.startsWith("mailto:")
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      ORG_PROFILE.itContactUrl.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>{ORG_PROFILE.itContactLabel || "IT Contact"}</span>
                    {!ORG_PROFILE.itContactUrl.startsWith("mailto:") && (
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    )}
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Download, Copy, or Customize with AI
            </p>
            <h2 className="mt-0.5 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              Leader Templates &amp; Drafting Checklists (
              {LEAD_GOVERN_TEMPLATE_TOTAL})
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Every template is available as a plain-language Markdown document
              you can edit right away or copy directly into Word or Google Docs,
              plus an interactive{" "}
              <code className="rounded bg-[var(--bg-canvas)] px-1 py-0.5 text-xs">
                SKILL.md
              </code>{" "}
              prompt that interviews you before drafting your team version.
            </p>
          </div>
          <a
            href={assetUrl("/templates/leader-templates-bundle.zip")}
            download="leader-templates-bundle.zip"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[var(--accent-teal-dark)]"
          >
            <Package className="h-3.5 w-3.5" />
            <span>{ALL_TEMPLATES_ZIP_LABEL}</span>
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <FilterPill
            active={pillarFilter === "all"}
            onClick={() => setPillarFilter("all")}
            label={`All (${LEAD_GOVERN_TEMPLATE_TOTAL})`}
          />
          {LEAD_GOVERN_PILLARS.map((p) => (
            <FilterPill
              key={p.id}
              active={pillarFilter === p.id}
              onClick={() => setPillarFilter(p.id)}
              label={`Pillar ${p.order}: ${p.title}`}
            />
          ))}
        </div>

        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {filteredTemplates.map((tpl) => {
            const pillar = tpl.pillarId
              ? LEAD_GOVERN_PILLARS.find((p) => p.id === tpl.pillarId)
              : undefined;
            const pillarLabel = pillar ? `Pillar ${pillar.order}` : "Template";
            const rawMd = templates[tpl.slug] ?? "";
            const skill = tpl.skillSlug
              ? skillMap.get(tpl.skillSlug)
              : undefined;
            const moduleId = tpl.moduleId;
            return (
              <TemplateCard
                key={tpl.slug}
                tpl={tpl}
                pillarLabel={pillarLabel}
                rawMd={rawMd}
                skill={skill}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                onCopyForDocs={handleCopyForDocs}
                onOpenModule={
                  moduleId ? () => onSelectModule(moduleId) : undefined
                }
              />
            );
          })}
        </ul>

        {/* Standalone Spanish Essentials Handouts */}
        <section
          id="spanish-handouts"
          aria-labelledby="spanish-handouts-heading"
          className={`mt-6 scroll-mt-24 rounded-xl border p-4 ${
            focusedSection === "spanish"
              ? "border-[var(--accent-teal)] bg-[var(--bg-warm-tint)]/80 ring-2 ring-[var(--accent-teal)]/20"
              : "border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta-dark)]">
            Español · Recursos Listos para Imprimir
          </p>
          <h3
            id="spanish-handouts-heading"
            className="mt-0.5 font-editorial text-lg font-semibold text-[var(--ink-primary)]"
          >
            Spanish Team Handouts (3 Guías Esenciales)
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
            Standalone, idiomatic Spanish handouts ready to print in any browser
            (.html) or customize (.md) for bilingual teams and public staff.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {[
              {
                title: "Guía de IA para el Equipo y Semáforo de Datos",
                html: "/templates/es/guia-equipo-ia-y-datos.html",
                md: "/templates/es/guia-equipo-ia-y-datos.md",
              },
              {
                title: "Matriz de Riesgo y Valor para Pilotos Seguros",
                html: "/templates/es/matriz-riesgo-y-valor.html",
                md: "/templates/es/matriz-riesgo-y-valor.md",
              },
              {
                title: "Preguntas Difíciles sobre Riesgo y Responsabilidad",
                html: "/templates/es/preguntas-riesgo-liderazgo-y-personal.html",
                md: "/templates/es/preguntas-riesgo-liderazgo-y-personal.md",
              },
            ].map((item) => (
              <div
                key={item.html}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
              >
                <p className="text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                  {item.title}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold">
                  <a
                    href={assetUrl(item.html)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-2.5 py-1 text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <span>Imprimir (.html)</span>
                  </a>
                  <a
                    href={assetUrl(item.md)}
                    download
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Editar (.md)</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
        active
          ? "bg-[var(--accent-teal)] text-white"
          : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-teal)] hover:text-[var(--ink-primary)]"
      }`}
    >
      {label}
    </button>
  );
}

function TemplateCard({
  tpl,
  pillarLabel,
  rawMd,
  skill,
  copiedKey,
  onCopy,
  onCopyForDocs,
  onOpenModule,
}: {
  tpl: ShelfTemplateItem;
  pillarLabel: string;
  rawMd: string;
  skill: SkillAsset | undefined;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  onCopyForDocs: (key: string, markdown: string) => void;
  onOpenModule?: () => void;
}) {
  return (
    <li className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--bg-warm-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
            {pillarLabel}
          </span>
          {onOpenModule && (
            <button
              type="button"
              onClick={onOpenModule}
              className="text-xs font-semibold text-[var(--accent-teal-dark)] hover:underline"
            >
              Read module →
            </button>
          )}
        </div>
        <h3 className="mt-2 font-editorial text-lg font-semibold leading-snug text-[var(--ink-primary)]">
          {tpl.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {tpl.summary}
        </p>
        <p className="mt-2 text-xs text-[var(--ink-muted)]">
          <strong className="font-semibold text-[var(--ink-primary)]">
            Best for:
          </strong>{" "}
          {tpl.bestFor}
        </p>
      </div>

      <div className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-3.5">
        <div className="flex flex-wrap gap-2">
          {rawMd ? (
            <button
              type="button"
              onClick={() => onCopyForDocs(`shelf-docs:${tpl.slug}`, rawMd)}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
            >
              {copiedKey === `shelf-docs:${tpl.slug}` ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              <span>
                {copiedKey === `shelf-docs:${tpl.slug}`
                  ? "Copied for Docs"
                  : "Copy for Word / Docs"}
              </span>
            </button>
          ) : (
            <a
              href={assetUrl(tpl.downloadMdUrl)}
              download={`${tpl.slug}.md`}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .md</span>
            </a>
          )}
        </div>

        {(rawMd || skill) && (
          <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <summary className="cursor-pointer text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
              More formats
            </summary>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {rawMd && (
                <button
                  type="button"
                  onClick={() => onCopy(`shelf-tpl:${tpl.slug}`, rawMd)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  {copiedKey === `shelf-tpl:${tpl.slug}` ? (
                    <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  )}
                  <span>
                    {copiedKey === `shelf-tpl:${tpl.slug}`
                      ? "Copied"
                      : "Copy .md"}
                  </span>
                </button>
              )}
              {rawMd && (
                <a
                  href={assetUrl(tpl.downloadMdUrl)}
                  download={`${tpl.slug}.md`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>Download .md</span>
                </a>
              )}
              {skill && (
                <button
                  type="button"
                  onClick={() =>
                    onCopy(`shelf-skill:${skill.slug}`, skill.copyPromptText)
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                >
                  {copiedKey === `shelf-skill:${skill.slug}` ? (
                    <Check className="h-3.5 w-3.5 text-[var(--safety-green-ink)]" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  )}
                  <span>
                    {copiedKey === `shelf-skill:${skill.slug}`
                      ? "Prompt copied"
                      : "Copy AI drafting prompt"}
                  </span>
                </button>
              )}
              {skill && (
                <a
                  href={assetUrl(`/skills/${skill.slug}/${skill.slug}.zip`)}
                  download={`${skill.slug}.zip`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <Package className="h-3.5 w-3.5 text-[var(--accent-teal-dark)]" />
                  <span>Claude Skill (.zip)</span>
                </a>
              )}
            </div>
          </details>
        )}

        {rawMd && (
          <TemplateOutlinePreview
            rawMd={rawMd}
            className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
          />
        )}
      </div>
    </li>
  );
}

function extractTemplateSections(rawMd: string): string[] {
  return rawMd
    .split(/\r?\n/)
    .filter((line) => /^##\s+/.test(line))
    .map((line) =>
      line
        .replace(/^##\s+/, "")
        .replace(/[*_`]/g, "")
        .trim()
    )
    .filter(Boolean);
}

function TemplateOutlinePreview({
  rawMd,
  compact = false,
  open,
  className = "",
}: {
  rawMd: string;
  compact?: boolean;
  open?: boolean;
  className?: string;
}) {
  const sections = extractTemplateSections(rawMd);
  if (sections.length === 0) return null;

  return (
    <details open={open} className={className}>
      <summary
        className={`cursor-pointer font-semibold text-[var(--accent-teal-dark)] ${
          compact ? "text-[11px]" : "text-xs"
        }`}
      >
        What&apos;s inside ({sections.length} sections)
      </summary>
      <ul
        className={`mt-2 space-y-1.5 border-t border-[var(--border-subtle)] pt-2 text-[var(--ink-secondary)] ${
          compact ? "text-[11px] leading-snug" : "text-xs leading-relaxed"
        }`}
      >
        {sections.map((heading) => (
          <li key={heading} className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-teal)]"
            />
            <span>{heading}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] leading-snug text-[var(--ink-muted)]">
        Use Copy for Word / Docs above to paste formatted tables and checklists,
        or use{" "}
        <a
          href={assetUrl("/templates/leader-templates-bundle.zip")}
          download="leader-templates-bundle.zip"
          className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
        >
          {ALL_TEMPLATES_ZIP_LABEL}
        </a>{" "}
        for printable HTML.
      </p>
    </details>
  );
}

function Block({
  id,
  icon,
  title,
  tone = "plain",
  children,
}: {
  id?: string;
  icon: ReactNode;
  title: string;
  tone?: "plain" | "amber" | "sage";
  children: ReactNode;
}) {
  const toneClass =
    tone === "amber"
      ? "border-[var(--border-strong)] bg-[var(--bg-amber-tint)]"
      : tone === "sage"
        ? "border-[var(--border-strong)] bg-[var(--bg-sage-tint)]/75"
        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]";
  return (
    <section
      id={id}
      className={`mt-6 scroll-mt-24 rounded-2xl border p-5 sm:p-6 ${toneClass}`}
    >
      <h2 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
        <span className="text-[var(--accent-teal)]">{icon}</span>
        <span>{title}</span>
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
