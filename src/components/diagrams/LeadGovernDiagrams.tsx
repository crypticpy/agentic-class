import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck,
  FileEdit,
  FileText,
  FolderLock,
  FolderOpen,
  GraduationCap,
  KeyRound,
  MessageCircle,
  Power,
  Shield,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { DiagramTitleBar } from "./WorkflowDiagrams";

/** Text-free stakes meter micro-SVG (1 to 3 rising bars) */
function StakesMeterSvg({ level }: { level: 1 | 2 | 3 }) {
  const activeColor =
    level === 1
      ? "text-[var(--accent-teal)]"
      : level === 2
        ? "text-[var(--accent-ochre)]"
        : "text-[var(--accent-terracotta)]";

  return (
    <svg
      viewBox="0 0 36 24"
      className={`h-5 w-8 shrink-0 ${activeColor}`}
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="14" width="8" height="8" rx="2" fill="currentColor" />
      <rect
        x="14"
        y="8"
        width="8"
        height="14"
        rx="2"
        fill="currentColor"
        opacity={level >= 2 ? 1 : 0.2}
      />
      <rect
        x="26"
        y="2"
        width="8"
        height="20"
        rx="2"
        fill="currentColor"
        opacity={level >= 3 ? 1 : 0.2}
      />
    </svg>
  );
}

/** 1. 3 Pillars of Safe AI Leadership (/images/guide-leading-governance.webp) */
export function LeadHeroPillarsDiagram() {
  const pillars = [
    {
      num: "1",
      title: "People & Safe Wins",
      summary: "Trust, live practice, public data",
      rowClass:
        "border-[var(--accent-teal)]/45 border-l-4 border-l-[var(--accent-teal)] bg-[var(--safety-green-bg)]/80",
      badgeClass: "bg-[var(--accent-teal)] text-white",
      iconClass: "text-[var(--accent-teal)]",
      Icon: Users,
    },
    {
      num: "2",
      title: "Quality & Budgets",
      summary: "Human sign-off, capped spend",
      rowClass:
        "border-[var(--accent-ochre)]/45 border-l-4 border-l-[var(--accent-ochre)] bg-[var(--bg-amber-tint)]/85",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
      iconClass: "text-[var(--accent-ochre)]",
      Icon: ShieldCheck,
    },
    {
      num: "3",
      title: "Lanes & IT Gates",
      summary: "Clear tiers, shared upkeep",
      rowClass:
        "border-[var(--accent-terracotta)]/45 border-l-4 border-l-[var(--accent-terracotta)] bg-[var(--bg-warm-tint)]/85",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
      iconClass: "text-[var(--accent-terracotta)]",
      Icon: KeyRound,
    },
  ];

  return (
    <div role="region" aria-label="3 Pillars of Safe AI Leadership">
      <DiagramTitleBar title="3 Pillars of Safe AI Leadership" />
      <div className="p-3.5 sm:p-4">
        <ol className="space-y-2.5">
          {pillars.map((pillar) => (
            <li
              key={pillar.num}
              className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${pillar.rowClass}`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${pillar.badgeClass}`}
                >
                  {pillar.num}
                </span>
                <div className="min-w-0">
                  <p className="font-editorial text-sm font-semibold leading-tight text-[var(--ink-primary)]">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                    {pillar.summary}
                  </p>
                </div>
              </div>
              <pillar.Icon
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 ${pillar.iconClass}`}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 2. Match Human Sign-Off to Stakes (Module 4: accountability-and-mistakes) */
export function LeadSignOffTiersDiagram() {
  const tiers = [
    {
      level: 1 as const,
      title: "Internal Notes",
      check: "Author skim",
      rowClass:
        "border-[var(--accent-teal)]/45 border-l-4 border-l-[var(--accent-teal)] bg-[var(--safety-green-bg)]/80",
      badgeClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      level: 2 as const,
      title: "Public Files",
      check: "Source, accessibility & peer check",
      rowClass:
        "border-[var(--accent-ochre)]/45 border-l-4 border-l-[var(--accent-ochre)] bg-[var(--bg-amber-tint)]/85",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
    },
    {
      level: 3 as const,
      title: "High-Stakes Decisions",
      check: "Official records + named log",
      rowClass:
        "border-[var(--accent-terracotta)]/45 border-l-4 border-l-[var(--accent-terracotta)] bg-[var(--safety-red-bg)]/75",
      badgeClass: "bg-[var(--accent-terracotta)] text-white",
    },
  ];

  return (
    <div role="region" aria-label="Match Human Sign-Off to Stakes">
      <DiagramTitleBar title="Match Human Sign-Off to Stakes" />
      <div className="p-4 sm:p-5">
        <ol className="space-y-2.5">
          {tiers.map((tier) => (
            <li
              key={tier.level}
              className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${tier.rowClass}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${tier.badgeClass}`}
                >
                  {tier.level}
                </span>
                <div>
                  <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {tier.title}
                  </p>
                  <p className="text-xs leading-snug text-[var(--ink-secondary)]">
                    {tier.check}
                  </p>
                </div>
              </div>
              <StakesMeterSvg level={tier.level} />
            </li>
          ))}
        </ol>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/80 px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)]">
          <Clock
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
          />
          <span>Mistake? Contain (15 min), report without blame</span>
        </div>
      </div>
    </div>
  );
}

/** 3. How AI Habits Actually Stick (/images/lead-learning-ecosystem.webp) */
export function LeadLearningEcosystemDiagram() {
  const loops = [
    {
      title: "90-Min Workshop",
      detail: "Safe work tasks",
      Icon: Users,
    },
    {
      title: "20-Min Show & Tell",
      detail: "Bi-weekly demos",
      Icon: MessageCircle,
    },
    {
      title: "Vendor Training",
      detail: "Already in contracts",
      Icon: GraduationCap,
    },
  ];

  return (
    <div role="region" aria-label="How AI Habits Actually Stick">
      <DiagramTitleBar title="How AI Habits Actually Stick" />
      <div className="p-4 sm:p-5">
        {/* Top Gate Card */}
        <div className="mx-auto flex max-w-md items-center justify-center gap-2.5 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--bg-sage-tint)]/85 px-4 py-3 text-center">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
            1
          </span>
          <ShieldCheck
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent-teal-dark)]"
          />
          <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
            Confirm Approved Tools With IT
          </p>
        </div>

        {/* Downward Branch Connector */}
        <div aria-hidden="true" className="flex justify-center py-1.5 sm:py-0">
          <ArrowDown className="h-4 w-4 text-[var(--accent-teal)] sm:hidden" />
          <svg
            viewBox="0 0 360 28"
            className="hidden h-7 w-full max-w-xl text-[var(--accent-teal)] sm:block"
            fill="none"
          >
            <path
              d="M180 0V12M60 12H300M60 12V24M180 12V24M300 12V24"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M56 20L60 25L64 20M176 20L180 25L184 20M296 20L300 25L304 20"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* 3 Practice Loops */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {loops.map((loop) => (
            <div
              key={loop.title}
              className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3 sm:flex-col sm:items-start sm:gap-1.5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--accent-teal-dark)]"
              >
                <loop.Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                  {loop.title}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {loop.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-center text-xs font-medium text-[var(--ink-muted)]">
          Replaces video playlists
        </p>
      </div>
    </div>
  );
}

/** 4. Scope Your IT Keycard Request (/images/lead-it-connector-gate.webp) */
export function LeadItKeycardScopeDiagram() {
  const stalls = ["Whole drive", "Auto-send", "Shared admin login"];
  const clears = [
    "1 clean folder",
    "Read-only first",
    "Human click to act",
    "Per-user login",
  ];

  return (
    <div role="region" aria-label="Scope Your IT Keycard Request">
      <DiagramTitleBar title="Scope Your IT Keycard Request" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Left Panel: Stalls */}
          <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--safety-red-bg)]/70 p-3.5 sm:p-4">
            <div className="flex items-center gap-2">
              <XCircle
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--safety-red-ink)] sm:text-[15px]">
                Stalls in Queue
              </p>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {stalls.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[var(--accent-terracotta)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Panel: Clears */}
          <div className="rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/80 p-3.5 sm:p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-[15px]">
                Clears 60-Day Pilot
              </p>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {clears.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[var(--accent-teal)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 5. Where Saved AI Time Goes (/images/guide-leading-teams.webp) */
export function LeadLeadingTeamsDiagram() {
  const trapSteps = ["Prompt quotas", "Sloppy drafts", "Rework"];
  const dealSteps = ["Cut busywork", "Fact-check", "Clear backlogs"];

  return (
    <div role="region" aria-label="Where Saved AI Time Goes">
      <DiagramTitleBar title="Where Saved AI Time Goes" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Left Panel: The Burnout Trap */}
          <div className="rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--safety-red-bg)]/70 p-3.5 sm:p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--safety-red-ink)] sm:text-[15px]">
                The Burnout Trap
              </p>
            </div>
            <ol className="mt-2.5 flex flex-col gap-1.5">
              {trapSteps.map((step, idx) => (
                <li key={step} className="flex flex-col gap-1.5">
                  <div className="rounded-lg border border-[var(--accent-terracotta)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-center text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                    {step}
                  </div>
                  {idx < trapSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center text-[var(--accent-terracotta)]/75"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Right Panel: The Team Deal */}
          <div className="rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/80 p-3.5 sm:p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-[15px]">
                The Team Deal
              </p>
            </div>
            <ol className="mt-2.5 flex flex-col gap-1.5">
              {dealSteps.map((step, idx) => (
                <li key={step} className="flex flex-col gap-1.5">
                  <div className="rounded-lg border border-[var(--accent-teal)]/20 bg-[var(--bg-surface)] px-3 py-1.5 text-center text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                    {step}
                  </div>
                  {idx < dealSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center text-[var(--accent-teal)]/75"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)]">
          <Users
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
          />
          <span>Leaders share 1 win + 1 mistake</span>
        </div>
      </div>
    </div>
  );
}

/** 6. One Shared Memory Folder (/images/standing-team-memory.webp) */
export function StandingTeamMemoryDiagram() {
  const folderItems = [
    { num: "1", label: "Standing Rules (<200 words)" },
    { num: "2", label: "Trusted Reference Files" },
    { num: "3", label: "Dated Running Log" },
  ];
  const roles = ["Researcher", "Analyst", "Drafter", "Critic"];

  return (
    <div role="region" aria-label="One Shared Memory Folder">
      <DiagramTitleBar title="One Shared Memory Folder" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1.15fr_auto_1fr]">
          {/* Left: Folder Silhouette Card */}
          <div className="flex flex-col">
            <div
              aria-hidden="true"
              className="ml-2 h-3 w-24 rounded-t-lg border-x border-t border-[var(--border-strong)] bg-[var(--bg-warm-tint)]"
            />
            <div className="flex-1 rounded-b-xl rounded-tr-xl border border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/70 p-3.5">
              <div className="flex items-center gap-2">
                <FolderOpen
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--accent-ochre)]"
                />
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  Shared Project Space
                </p>
              </div>
              <ol className="mt-2.5 space-y-1.5">
                {folderItems.map((item) => (
                  <li
                    key={item.num}
                    className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] text-[11px] font-bold text-white">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Center Outward Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-5 w-5 md:hidden" />
            <ArrowRight className="hidden h-5 w-5 md:block" />
          </div>

          {/* Right: Specialist Team */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/75 p-3.5">
            <div>
              <div className="flex items-center gap-2">
                <Users
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--accent-teal-dark)]"
                />
                <p className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)] sm:text-[15px]">
                  Specialists Read First
                </p>
              </div>
              <ul className="mt-2.5 grid grid-cols-2 gap-2">
                {roles.map((role) => (
                  <li
                    key={role}
                    className="rounded-lg border border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] px-3 py-2 text-center text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 text-center text-xs font-medium text-[var(--ink-muted)]">
              No re-briefing next week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 7. Audit Surprise AI in Current Software (/images/lead-embedded-ai-sweep.webp) */
export function LeadEmbeddedAiDiagram() {
  return (
    <div role="region" aria-label="Audit Surprise AI in Current Software">
      <DiagramTitleBar title="Audit Surprise AI in Current Software" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {/* Beat 1 */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--accent-ochre)]/50 bg-[var(--bg-amber-tint)]/80 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] text-xs font-bold text-white">
                1
              </span>
              <ToggleRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--accent-ochre)]"
              />
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Routine Update
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                New AI button appears
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <ArrowRight className="hidden h-4 w-4 sm:block" />
          </div>

          {/* Beat 2 */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/80 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                2
              </span>
              <ToggleLeft
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--accent-teal)]"
              />
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Flip Default-Off
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                Check folder access
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <ArrowRight className="hidden h-4 w-4 sm:block" />
          </div>

          {/* Beat 3 */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--safety-green-ink)]/35 bg-[var(--safety-green-bg)]/85 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--safety-green-ink)] text-xs font-bold text-white">
                3
              </span>
              <FileCheck
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--safety-green-ink)]"
              />
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Sign First
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                No-training + 5 clauses
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 8. Six Checks Before Sharing Any Bot (/images/guide-six-questions.webp) */
export function LeadSixChecksDiagram() {
  const checks = [
    { num: "1", question: "What can it reach?", Icon: FolderLock },
    { num: "2", question: "What can it change?", Icon: FileEdit },
    { num: "3", question: "Where does data go?", Icon: Shield },
    { num: "4", question: "Official record?", Icon: FileText },
    { num: "5", question: "Who owns it?", Icon: UserCheck },
    { num: "6", question: "15-min off-switch?", Icon: Power },
  ];

  return (
    <div role="region" aria-label="Six Checks Before Sharing Any Bot">
      <DiagramTitleBar title="Six Checks Before Sharing Any Bot" />
      <div className="p-4 sm:p-5">
        <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {checks.map((check) => (
            <li
              key={check.num}
              className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                {check.num}
              </span>
              <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                {check.question}
              </span>
              <check.Icon
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-teal-dark)]"
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
