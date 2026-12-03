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

/** 6. Five Levels of AI Delegation (/images/five-levels-ladder.webp) */
export function FiveLevelsDiagram() {
  const levels = [
    {
      num: "1",
      label: "One Research Brief",
      role: "Client role",
      isStart: true,
      indentClass: "sm:ml-[0%]",
      cardClass:
        "border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      roleClass:
        "bg-[var(--bg-surface)] text-[var(--safety-green-ink)] border-[var(--accent-teal)]/25",
    },
    {
      num: "2",
      label: "Linked Checklists",
      role: "Check gates",
      isStart: false,
      indentClass: "sm:ml-[6%]",
      cardClass: "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
      roleClass:
        "bg-[var(--bg-surface)] text-[var(--accent-teal-dark)] border-[var(--border-subtle)]",
    },
    {
      num: "3",
      label: "Specialist Roles",
      role: "In phases",
      isStart: false,
      indentClass: "sm:ml-[12%]",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--ink-primary)] text-white",
      roleClass:
        "bg-[var(--bg-warm-tint)]/75 text-[var(--ink-secondary)] border-[var(--border-subtle)]",
    },
    {
      num: "4",
      label: "Standing Team",
      role: "Shared memory",
      isStart: false,
      indentClass: "sm:ml-[18%]",
      cardClass: "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      roleClass:
        "bg-[var(--bg-surface)] text-[var(--safety-yellow-ink)] border-[var(--accent-ochre)]/25",
    },
    {
      num: "5",
      label: "Parallel Streams",
      role: "Morning review",
      isStart: false,
      indentClass: "sm:ml-[24%]",
      cardClass:
        "border-[var(--accent-terracotta)]/45 bg-[var(--bg-warm-tint)]",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      roleClass:
        "bg-[var(--bg-surface)] text-[var(--accent-terracotta-dark)] border-[var(--accent-terracotta)]/25",
    },
  ];

  return (
    <div role="region" aria-label="Five Levels of AI Delegation">
      <DiagramTitleBar title="Five Levels of AI Delegation" />
      <div className="p-4 sm:p-5">
        <ol className="flex flex-col gap-2.5 sm:flex-col-reverse">
          {levels.map((level) => (
            <li
              key={level.num}
              className={`w-full sm:w-[76%] ${level.indentClass}`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${level.cardClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${level.badgeClass}`}
                  >
                    {level.num}
                  </span>
                  <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {level.label}
                  </span>
                  {level.isStart && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full bg-[var(--accent-teal)]"
                    />
                  )}
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${level.roleClass}`}
                >
                  {level.role}
                </span>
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
