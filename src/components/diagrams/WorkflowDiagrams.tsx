import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  ClipboardCheck,
  Eye,
  FileText,
  MessageSquarePlus,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";

export function DiagramTitleBar({ title }: { title: string }) {
  return (
    <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/45 px-4 py-3 sm:px-5">
      <h4 className="font-editorial text-base font-semibold text-[var(--ink-primary)] sm:text-lg">
        {title}
      </h4>
    </div>
  );
}

/** Inline topology micro-SVGs (text-free so all copy stays live, translatable HTML) */
function LevelTopologySvg({ level }: { level: 1 | 2 | 3 | 4 | 5 }) {
  if (level === 1) {
    // 1-to-1 Chat: You <-> 1 AI
    return (
      <svg
        viewBox="0 0 96 40"
        className="h-9 w-24 shrink-0 text-[var(--accent-teal)]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="18" cy="20" r="8" stroke="currentColor" strokeWidth="2" />
        <path
          d="M32 16H64M64 16L59 12M64 16L59 20"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M64 24H32M32 24L37 20M32 24L37 28"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        />
        <circle cx="78" cy="20" r="8" fill="currentColor" />
      </svg>
    );
  }
  if (level === 2) {
    // Multi-Step Workflow: Fixed order of operations with gates
    return (
      <svg
        viewBox="0 0 96 40"
        className="h-9 w-24 shrink-0 text-[var(--accent-teal-dark)]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="6" y="13" width="12" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M18 20H28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="34" cy="20" r="6" fill="currentColor" />
        <path d="M40 20H54" stroke="currentColor" strokeWidth="1.8" />
        <path d="M47 13V27" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" opacity="0.7" />
        <circle cx="60" cy="20" r="6" fill="currentColor" />
        <path d="M66 20H78" stroke="currentColor" strokeWidth="1.8" />
        <path d="M72 13V27" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" opacity="0.7" />
        <circle cx="84" cy="20" r="6" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (level === 3) {
    // Single Agent: Goal -> autonomous plan/act/check loop -> output
    return (
      <svg
        viewBox="0 0 96 40"
        className="h-9 w-24 shrink-0 text-[var(--ink-primary)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 20H24M24 20L20 16M24 20L20 24"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34 14A14 14 0 0 1 62 14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M59 10L62.5 14.5L57 15.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M62 26A14 14 0 0 1 34 26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M37 30L33.5 25.5L39 24.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <circle cx="48" cy="20" r="6.5" fill="currentColor" />
        <path
          d="M68 20H86M86 20L82 16M86 20L82 24"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (level === 4) {
    // Orchestrator + Sub-Agents: 1 Lead Agent directing a team of sub-agents
    return (
      <svg
        viewBox="0 0 96 40"
        className="h-9 w-24 shrink-0 text-[var(--accent-ochre)]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="20" r="8" fill="currentColor" />
        <path
          d="M30 20H46M46 20L64 8M46 20H64M46 20L64 32"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="72" cy="8" r="5" fill="currentColor" opacity="0.78" />
        <circle cx="72" cy="20" r="5" fill="currentColor" opacity="0.78" />
        <circle cx="72" cy="32" r="5" fill="currentColor" opacity="0.78" />
      </svg>
    );
  }
  // Level 5: Fleet — multiple orchestrators running parallel teams & nested sub-agents
  return (
    <svg
      viewBox="0 0 96 40"
      className="h-9 w-24 shrink-0 text-[var(--accent-terracotta)]"
      fill="none"
      aria-hidden="true"
    >
      {/* You / Director */}
      <circle cx="10" cy="20" r="5" stroke="currentColor" strokeWidth="2" />
      {/* Branch to 2 Orchestrators */}
      <path d="M15 20L27 11M15 20L27 29" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="31" cy="11" r="5" fill="currentColor" />
      <circle cx="31" cy="29" r="5" fill="currentColor" />
      {/* Orchestrator 1 -> 2 Agents -> nested sub-agents */}
      <path d="M36 11L51 6M36 11L51 15" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="54" cy="6" r="3.4" fill="currentColor" opacity="0.82" />
      <circle cx="54" cy="15" r="3.4" fill="currentColor" opacity="0.82" />
      <path d="M58 6L74 3.5M58 6L74 8.5M58 15L74 13M58 15L74 17.5" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <circle cx="78" cy="3.5" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="8.5" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="13" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="17.5" r="2.2" fill="currentColor" opacity="0.6" />
      {/* Orchestrator 2 -> 2 Agents -> nested sub-agents */}
      <path d="M36 29L51 25M36 29L51 34" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="54" cy="25" r="3.4" fill="currentColor" opacity="0.82" />
      <circle cx="54" cy="34" r="3.4" fill="currentColor" opacity="0.82" />
      <path d="M58 25L74 22.5M58 25L74 27M58 34L74 31.5M58 34L74 36.5" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <circle cx="78" cy="22.5" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="27" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="31.5" r="2.2" fill="currentColor" opacity="0.6" />
      <circle cx="78" cy="36.5" r="2.2" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

/** 6. Five Levels of AI Delegation (/images/five-levels-ladder.webp) */
export function FiveLevelsDiagram() {
  const levels = [
    {
      num: 1 as const,
      label: "1-to-1 Chat",
      summary: "Ask for one thing, get one result back",
      cardClass:
        "border-[var(--accent-teal)]/40 bg-[var(--safety-green-bg)]/80",
      badgeClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      num: 2 as const,
      label: "Multi-Step Workflow",
      summary: "Files run through a fixed order of steps",
      cardClass: "border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/80",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
    },
    {
      num: 3 as const,
      label: "Single Agent",
      summary: "One agent plans a goal and runs its steps",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--ink-primary)] text-white",
    },
    {
      num: 4 as const,
      label: "Orchestrator & Sub-Agents",
      summary: "One lead plans and directs a specialist team",
      cardClass: "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
    },
    {
      num: 5 as const,
      label: "Fleet",
      summary: "Parallel orchestrators running multi-tier teams",
      cardClass:
        "border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]/85",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
    },
  ];

  return (
    <div role="region" aria-label="Five Levels of AI Delegation">
      <DiagramTitleBar title="Five Levels of AI Delegation" />
      <div className="p-4 sm:p-5">
        <ol className="space-y-2.5">
          {levels.map((level) => (
            <li
              key={level.num}
              className={`flex flex-col gap-2 rounded-xl border px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${level.cardClass}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${level.badgeClass}`}
                >
                  {level.num}
                </span>
                <div>
                  <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {level.label}
                  </p>
                  <p className="text-xs leading-snug text-[var(--ink-secondary)]">
                    {level.summary}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end sm:shrink-0">
                <LevelTopologySvg level={level.num} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 7. The 1-Page Research Brief (/images/research-brief-anatomy.webp) */
export function ResearchBriefDiagram() {
  const sections = [
    { num: "1", label: "Exact Question", highlight: false },
    { num: "2", label: "Decision & Decider", highlight: false },
    { num: "3", label: "Current Belief to Test", highlight: true },
    { num: "4", label: "In & Out of Scope", highlight: false },
    { num: "5", label: "Trusted Sources", highlight: false },
    { num: "6", label: "Return Format", highlight: false },
  ];

  return (
    <div role="region" aria-label="The 1-Page Research Brief">
      <DiagramTitleBar title="The 1-Page Research Brief" />
      <div className="p-4 sm:p-5">
        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-xs sm:p-5">
          {/* Subtle folded top-right paper corner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="pointer-events-none absolute right-0 top-0 h-9 w-9"
            fill="none"
          >
            <path d="M0 0H36V36L0 0Z" fill="var(--bg-canvas)" />
            <path
              d="M0 0V36H36L0 0Z"
              fill="var(--bg-warm-tint)"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
          </svg>

          <ol className="grid grid-cols-1 gap-2.5 pr-4 sm:grid-cols-2 sm:gap-3 sm:pr-6">
            {sections.map((section) => (
              <li
                key={section.num}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${
                  section.highlight
                    ? "border-[var(--accent-terracotta)]/50 bg-[var(--safety-red-bg)]/60"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      section.highlight
                        ? "bg-[var(--accent-terracotta)] text-white"
                        : "bg-[var(--accent-teal)] text-white"
                    }`}
                  >
                    {section.num}
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink-primary)]">
                    {section.label}
                  </span>
                </div>
                {section.highlight && (
                  <span className="shrink-0 rounded-full bg-[var(--accent-terracotta)] px-2 py-0.5 text-[11px] font-semibold text-white">
                    Don&apos;t skip
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** 8. A Workflow Chain With Gates (/images/chain-with-gates.webp) */
export function ChainWithGatesDiagram() {
  const steps = [
    { num: "1", label: "Clean Data", isFinal: false },
    { num: "2", label: "Count", isFinal: false },
    { num: "3", label: "Draft Note", isFinal: false },
    { num: "4", label: "You Decide", isFinal: true },
  ];

  return (
    <div role="region" aria-label="A Workflow Chain With Gates">
      <DiagramTitleBar title="A Workflow Chain With Gates" />
      <div className="p-4 sm:p-5">
        <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-1.5">
          {steps.map((step, idx) => (
            <li
              key={step.num}
              className="flex flex-col items-stretch md:flex-1 md:flex-row md:items-center"
            >
              <div
                className={`flex flex-1 items-center gap-2.5 rounded-xl border px-3.5 py-3 md:flex-col md:items-start md:gap-1.5 md:px-3 ${
                  step.isFinal
                    ? "border-[var(--accent-ochre)]/65 bg-[var(--bg-amber-tint)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      step.isFinal
                        ? "bg-[var(--accent-ochre)] text-white"
                        : "bg-[var(--accent-teal)] text-white"
                    }`}
                  >
                    {step.num}
                  </span>
                  {step.isFinal && (
                    <UserCheck
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--safety-yellow-ink)]"
                    />
                  )}
                </div>
                <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  {step.label}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div className="flex items-center justify-center gap-1 py-1 md:px-1 md:py-0">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-terracotta-dark)]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[var(--accent-terracotta)]"
                    />
                    <span>Gate</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-3.5 w-3.5 shrink-0 text-[var(--border-strong)] md:block"
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 9. Five Phases, Separate Roles (/images/engagement-phases.webp) */
export function EngagementPhasesDiagram() {
  const buildPhases = [
    { num: "1", phase: "Scope", role: "Lead" },
    { num: "2", phase: "Count", role: "Analyst" },
    { num: "3", phase: "Options", role: "Strategist" },
    { num: "4", phase: "Recommend", role: "Lead" },
  ];

  return (
    <div role="region" aria-label="Five Phases, Separate Roles">
      <DiagramTitleBar title="Five Phases, Separate Roles" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1.55fr_auto_1fr]">
          {/* Zone 1: Build Phases */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-tint)]/60 p-3.5">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-teal-dark)]">
              Build Phases
            </p>
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {buildPhases.map((item) => (
                <li
                  key={item.num}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-[11px] font-bold text-white">
                      {item.num}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {item.phase}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    {item.role}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Center Fresh Chat Divider */}
          <div className="flex items-center justify-center gap-2 md:flex-col">
            <div
              aria-hidden="true"
              className="h-px flex-1 border-t-2 border-dashed border-[var(--accent-terracotta)]/60 md:h-auto md:w-px md:border-l-2 md:border-t-0"
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-terracotta)]/50 bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-terracotta-dark)] shadow-2xs">
              <MessageSquarePlus
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--accent-terracotta)]"
              />
              <span>Fresh Chat</span>
            </span>
            <div
              aria-hidden="true"
              className="h-px flex-1 border-t-2 border-dashed border-[var(--accent-terracotta)]/60 md:h-auto md:w-px md:border-l-2 md:border-t-0"
            />
          </div>

          {/* Zone 2: Independent Check */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75 p-3.5">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--safety-yellow-ink)]">
              Independent Check
            </p>
            <div className="flex flex-1 flex-col justify-center gap-2">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--accent-terracotta)]/45 bg-[var(--bg-surface)] px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-terracotta)] text-[11px] font-bold text-white">
                    5
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink-primary)]">
                    Challenge
                  </span>
                </div>
                <span className="text-xs font-medium text-[var(--accent-terracotta-dark)]">
                  Critic
                </span>
              </div>

              <div aria-hidden="true" className="flex justify-center">
                <ArrowDown className="h-4 w-4 text-[var(--accent-ochre)]" />
              </div>

              <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--accent-ochre)]/60 bg-[var(--bg-surface)] px-3 py-2">
                <UserCheck
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--safety-yellow-ink)]"
                />
                <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                  You Decide
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 10. Set Up Once, Build One Step at a Time (/images/project-loop.webp) */
export function ProjectLoopDiagram() {
  const setupSteps = [
    { num: "1", label: "House Rules", Icon: FileText },
    { num: "2", label: "Approve Plan", Icon: ClipboardCheck },
  ];
  const loopSteps = [
    { num: "3", label: "Build 1 Step", Icon: Wrench },
    { num: "4", label: "Open & Check", Icon: Eye },
    { num: "5", label: "Save a Copy", Icon: BookmarkCheck },
  ];

  return (
    <div role="region" aria-label="Set Up Once, Build One Step at a Time">
      <DiagramTitleBar title="Set Up Once, Build One Step at a Time" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1.45fr]">
          {/* Zone 1: Set Up Once */}
          <div className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 p-3.5">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
              Setup
            </p>
            <ol className="flex flex-1 flex-col justify-center gap-2">
              {setupSteps.map((step, idx) => (
                <li key={step.num} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-xs font-bold text-white">
                        {step.num}
                      </span>
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        {step.label}
                      </span>
                    </div>
                    <step.Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                    />
                  </div>
                  {idx === 0 && (
                    <div aria-hidden="true" className="flex justify-center">
                      <ArrowDown className="h-3.5 w-3.5 text-[var(--border-strong)]" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Bridge Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-5 w-5 md:hidden" />
            <ArrowRight className="hidden h-5 w-5 md:block" />
          </div>

          {/* Zone 2: Repeat Loop */}
          <div className="rounded-xl border border-dashed border-[var(--accent-teal)]/55 bg-[var(--bg-sage-tint)]/65 p-3.5">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-teal-dark)]">
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <p>Repeat Loop</p>
            </div>

            <div className="flex items-stretch gap-2.5">
              <ol className="flex flex-1 flex-col gap-2">
                {loopSteps.map((step, idx) => (
                  <li key={step.num} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                          {step.num}
                        </span>
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {step.label}
                        </span>
                      </div>
                      <step.Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                      />
                    </div>
                    {idx < loopSteps.length - 1 && (
                      <div aria-hidden="true" className="flex justify-center">
                        <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-teal)]/65" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              {/* Visual Return Bracket from Step 5 back up to Step 3 */}
              <div
                aria-hidden="true"
                className="relative flex w-5 shrink-0 items-center py-4"
              >
                <div className="h-full w-3.5 rounded-r-xl border-y-2 border-r-2 border-[var(--accent-teal)]/75" />
                <ArrowLeft className="absolute -left-1 top-2 h-4 w-4 text-[var(--accent-teal)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
