import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Bot,
  Box,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileWarning,
  Folder,
  FolderOpen,
  KeyRound,
  MessageSquare,
  Plug,
  RotateCcw,
  ShieldAlert,
  User,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { DiagramTitleBar } from "./WorkflowDiagrams";

/** Decorative text-free SVG: dense wall of jargon text crossed out */
function JargonWallSvg() {
  return (
    <svg
      viewBox="0 0 140 68"
      className="h-14 w-full max-w-[148px] text-[var(--ink-muted)]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="132"
        height="60"
        rx="8"
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <line x1="16" y1="16" x2="112" y2="16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
      <line x1="16" y1="26" x2="122" y2="26" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />
      <line x1="16" y1="36" x2="118" y2="36" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
      <line x1="16" y1="46" x2="106" y2="46" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />
      <line x1="16" y1="56" x2="94" y2="56" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.3" />
      <path
        d="M22 58L118 10"
        stroke="var(--accent-terracotta)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

/** Decorative text-free SVG: stepping-stone effort meter (1 to 3 bars) */
function EffortBarsSvg({ tier }: { tier: 1 | 2 | 3 }) {
  const colorClass =
    tier === 1
      ? "text-[var(--accent-teal)]"
      : tier === 2
        ? "text-[var(--accent-teal-dark)]"
        : "text-[var(--accent-ochre)]";
  return (
    <svg
      viewBox="0 0 36 22"
      className={`h-5 w-9 shrink-0 ${colorClass}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="12"
        width="8"
        height="8"
        rx="2"
        fill="currentColor"
      />
      <rect
        x="14"
        y="7"
        width="8"
        height="13"
        rx="2"
        fill={tier >= 2 ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        opacity={tier >= 2 ? 1 : 0.35}
      />
      <rect
        x="26"
        y="2"
        width="8"
        height="18"
        rx="2"
        fill={tier >= 3 ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        opacity={tier >= 3 ? 1 : 0.35}
      />
    </svg>
  );
}

/** Decorative text-free SVG: sealed box vs modular plug-in kit */
function ModularKitSvg({ variant }: { variant: "sealed" | "modular" }) {
  if (variant === "sealed") {
    return (
      <svg
        viewBox="0 0 88 32"
        className="hidden h-6 w-16 shrink-0 text-[var(--ink-secondary)] md:block"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="4"
          width="76"
          height="24"
          rx="6"
          fill="var(--bg-warm-tint)"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect x="16" y="10" width="22" height="12" rx="3" fill="currentColor" opacity="0.22" />
        <rect x="44" y="10" width="28" height="12" rx="3" fill="currentColor" opacity="0.16" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 88 32"
      className="hidden h-6 w-16 shrink-0 text-[var(--accent-ochre)] md:block"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="5"
        width="34"
        height="22"
        rx="5"
        fill="var(--bg-surface)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="3 2"
      />
      <path
        d="M38 16H50M47 12L51 16L47 20"
        stroke="var(--accent-teal)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="54"
        y="5"
        width="30"
        height="22"
        rx="5"
        fill="var(--accent-teal)"
        opacity="0.2"
        stroke="var(--accent-teal)"
        strokeWidth="1.75"
      />
    </svg>
  );
}

/** 1. Ask to Be Taught, Not Told (/images/guide-ai-as-teacher.webp) */
export function AiAsTeacherDiagram() {
  return (
    <div role="region" aria-label="Ask to Be Taught, Not Told">
      <DiagramTitleBar title="Ask to Be Taught, Not Told" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-12">
          {/* Left Panel: Muted contrast */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4 md:col-span-5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--accent-terracotta)]"
              >
                <FileWarning className="h-4 w-4" />
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                &ldquo;Explain APIs&rdquo;
              </p>
            </div>

            <div className="flex justify-center py-1">
              <JargonWallSvg />
            </div>

            <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-center text-xs font-medium text-[var(--ink-secondary)]">
              One jargon wall
            </p>
          </div>

          {/* Right Panel: Warm teal 4-beat clockwise loop */}
          <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/75 p-4 md:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <p className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)] sm:text-[15px]">
                &ldquo;Be My Teacher&rdquo;
              </p>
              <RotateCcw
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
              />
            </div>

            <div className="flex flex-col gap-2">
              {/* Top row: 1 -> 2 */}
              <ol className="order-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-1.5">
                <li className="flex flex-1 items-center gap-2 rounded-lg border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-[11px] font-bold text-white">
                    1
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                    Ask my level
                  </span>
                </li>
                <li
                  aria-hidden="true"
                  className="flex justify-center text-[var(--accent-teal)]"
                >
                  <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
                </li>
                <li className="flex flex-1 items-center gap-2 rounded-lg border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-[11px] font-bold text-white">
                    2
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                    One small piece
                  </span>
                </li>
              </ol>

              {/* Mobile connector 2 -> 3 */}
              <div
                aria-hidden="true"
                className="order-2 flex justify-center text-[var(--accent-teal)] sm:hidden"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </div>

              {/* Desktop turn rail: Left return up to 1, Right down from 2 */}
              <div
                aria-hidden="true"
                className="order-4 hidden items-center justify-between px-12 text-[var(--accent-teal)] sm:order-2 sm:flex"
              >
                <ArrowUp className="h-4 w-4" />
                <ArrowDown className="h-4 w-4" />
              </div>

              {/* Bottom row: DOM order 3 -> 4; visually 4 <- 3 on sm+ */}
              <ol
                start={3}
                className="order-3 flex flex-col gap-2 sm:flex-row-reverse sm:items-center sm:gap-1.5"
              >
                <li className="flex flex-1 items-center gap-2 rounded-lg border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-[11px] font-bold text-white">
                    3
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                    Quiz me
                  </span>
                </li>
                <li
                  aria-hidden="true"
                  className="flex justify-center text-[var(--accent-teal)]"
                >
                  <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                  <ArrowLeft className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
                </li>
                <li className="flex flex-1 items-center justify-between gap-2 rounded-lg border border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-[11px] font-bold text-white">
                      4
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                      I explain back
                    </span>
                  </div>
                  <RotateCcw
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal-dark)]"
                  />
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2. Pick a Safe Practice Project (/images/guide-project-ideas.webp) */
export function ProjectIdeasFilterDiagram() {
  const checks = [
    "Fits one sentence",
    "Checkable by hand",
    "Public or fake data",
  ];
  const tiers = [
    {
      num: 1 as const,
      label: "Chat Checklist",
      cardClass:
        "border-[var(--accent-teal)]/35 bg-[var(--bg-sage-tint)]/70",
      badgeClass: "bg-[var(--accent-teal)] text-white",
    },
    {
      num: 2 as const,
      label: "Multi-Step Chain",
      cardClass: "border-[var(--border-strong)] bg-[var(--bg-surface)]",
      badgeClass: "bg-[var(--accent-teal-dark)] text-white",
    },
    {
      num: 3 as const,
      label: "Folder Report",
      cardClass:
        "border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80",
      badgeClass: "bg-[var(--accent-ochre)] text-white",
    },
  ];

  return (
    <div role="region" aria-label="Pick a Safe Practice Project">
      <DiagramTitleBar title="Pick a Safe Practice Project" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1.15fr]">
          {/* Left Panel: 3-Check Filter */}
          <div className="rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]/85 p-3.5">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--safety-green-ink)]">
              Pass All 3
            </p>
            <ul className="flex flex-col gap-2">
              {checks.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-5 w-5 md:hidden" />
            <ArrowRight className="hidden h-5 w-5 md:block" />
          </div>

          {/* Right Panel: 3 Stepping-Stone Effort Tiers */}
          <ol className="flex flex-col justify-center gap-2">
            {tiers.map((tier) => (
              <li
                key={tier.num}
                className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 ${tier.cardClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${tier.badgeClass}`}
                  >
                    {tier.num}
                  </span>
                  <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                    {tier.label}
                  </span>
                </div>
                <EffortBarsSvg tier={tier.num} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** 3. Connectors: An Approved App Keycard (/images/guide-connectors.webp) */
export function ConnectorsKeycardDiagram() {
  return (
    <div role="region" aria-label="Connectors: An Approved App Keycard">
      <DiagramTitleBar title="Connectors: An Approved App Keycard" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1.5fr_auto_1fr] sm:items-center sm:gap-2">
          {/* Left Box: Your AI Tool */}
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-4 text-center">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]"
            >
              <Bot className="h-5 w-5" />
            </span>
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
              Your AI Tool
            </p>
          </div>

          {/* Left Bridge Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-ochre)]"
          >
            <ArrowUpDown className="h-4 w-4 sm:hidden" />
            <ArrowLeftRight className="hidden h-4 w-4 shrink-0 sm:block" />
          </div>

          {/* Center Bridge: IT-Approved Connector */}
          <div className="rounded-xl border border-[var(--accent-ochre)]/55 bg-[var(--bg-amber-tint)]/80 p-3.5 text-center">
            <div
              aria-hidden="true"
              className="mb-1.5 flex items-center justify-center gap-1.5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-ochre)] text-white">
                <KeyRound className="h-4 w-4" />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white">
                <Plug className="h-4 w-4" />
              </span>
            </div>

            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
              IT-Approved Connector
            </p>
            <p className="mt-0.5 text-xs font-medium text-[var(--safety-yellow-ink)]">
              MCP = Universal Plug
            </p>

            <div className="mt-2.5 flex flex-col gap-1.5">
              <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--accent-teal)]/35 bg-[var(--safety-green-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--safety-green-ink)]">
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Read: Allowed</span>
              </div>
              <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--accent-terracotta)]/45 bg-[var(--safety-red-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--safety-red-ink)]">
                <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Write / Send: Ask You First</span>
              </div>
            </div>
          </div>

          {/* Right Bridge Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowUpDown className="h-4 w-4 sm:hidden" />
            <ArrowLeftRight className="hidden h-4 w-4 shrink-0 sm:block" />
          </div>

          {/* Right Box: Work Apps */}
          <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-teal)]/40 bg-[var(--bg-sage-tint)]/75 px-3 py-4 text-center">
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 text-[var(--accent-teal-dark)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-surface)]">
                <Calendar className="h-4 w-4" />
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-surface)]">
                <Folder className="h-4 w-4" />
              </span>
            </div>
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
              Work Apps
            </p>
            <p className="text-xs leading-snug text-[var(--ink-secondary)]">
              Calendar, Drive, Tickets
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 4. Personal Chat vs. Shared Team Bot (/images/guide-team-chat-agents.webp) */
export function TeamChatBotsDiagram() {
  return (
    <div role="region" aria-label="Personal Chat vs. Shared Team Bot">
      <DiagramTitleBar title="Personal Chat vs. Shared Team Bot" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Left Panel: Personal AI Chat */}
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="flex items-center gap-1">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]">
                  <User className="h-4 w-4" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]">
                  <MessageSquare className="h-4 w-4" />
                </span>
              </div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                Personal AI Chat
              </p>
            </div>

            <ul className="mt-3 flex flex-col gap-2">
              <li className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Only you see it
              </li>
              <li className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Your uploaded files
              </li>
            </ul>
          </div>

          {/* Right Panel: Shared Channel Bot */}
          <div className="rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/75 p-4">
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="flex items-center gap-1">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white">
                  <Users className="h-4 w-4" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-ochre)] text-white">
                  <KeyRound className="h-4 w-4" />
                </span>
              </div>
              <p className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)] sm:text-base">
                Shared Channel Bot
              </p>
            </div>

            <ul className="mt-3 flex flex-col gap-2">
              <li className="rounded-lg border border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                IT sets app access
              </li>
              <li className="rounded-lg border border-[var(--accent-teal)]/25 bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Whole channel sees replies
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 5. Workbench: AI Inside Your Folder (/images/guide-agent-workbench.webp) */
export function AgentWorkbenchDiagram() {
  return (
    <div role="region" aria-label="Workbench: AI Inside Your Folder">
      <DiagramTitleBar title="Workbench: AI Inside Your Folder" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
          {/* Step 1: Your Project Folder */}
          <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-xs font-bold text-white">
                1
              </span>
              <FolderOpen
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--accent-teal)]"
              />
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Your Project Folder
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Rules, skills, files
              </p>
            </div>
          </div>

          {/* Arrow 1 -> 2 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--border-strong)]"
          >
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
          </div>

          {/* Step 2: Agent Proposes Plan */}
          <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] text-xs font-bold text-white">
                2
              </span>
              <ClipboardList
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--safety-yellow-ink)]"
              />
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Agent Proposes Plan
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Edits inside folder
              </p>
            </div>
          </div>

          {/* Arrow 2 -> 3 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
          </div>

          {/* Step 3: You Approve Changes */}
          <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/85 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                3
              </span>
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 text-[var(--safety-green-ink)]"
              >
                <UserCheck className="h-5 w-5" />
                <RotateCcw className="h-4 w-4" />
              </div>
            </div>
            <div>
              <p className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-[15px]">
                You Approve Changes
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                Check &amp; undo anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 6. Vendor App vs. Run-Your-Own Agent (/images/guide-run-your-own.webp) */
export function RunYourOwnAgentDiagram() {
  return (
    <div role="region" aria-label="Vendor App vs. Run-Your-Own Agent">
      <DiagramTitleBar title="Vendor App vs. Run-Your-Own Agent" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Left Panel: Sealed Vendor App */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]"
                >
                  <Box className="h-4 w-4" />
                </span>
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                  Vendor App
                </p>
              </div>
              <ModularKitSvg variant="sealed" />
            </div>

            <ul className="mt-3 flex flex-col gap-2">
              <li className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Model &amp; tools bundled
              </li>
              <li className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Vendor handles updates
              </li>
            </ul>
          </div>

          {/* Right Panel: Modular Run-Your-Own Kit */}
          <div className="flex flex-col justify-between rounded-xl border border-dashed border-[var(--accent-ochre)]/65 bg-[var(--bg-amber-tint)]/75 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div aria-hidden="true" className="flex items-center gap-1">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-ochre)] text-white">
                    <Wrench className="h-4 w-4" />
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white">
                    <Plug className="h-4 w-4" />
                  </span>
                </div>
                <p className="font-editorial text-sm font-semibold text-[var(--safety-yellow-ink)] sm:text-base">
                  Run-Your-Own Kit
                </p>
              </div>
              <ModularKitSvg variant="modular" />
            </div>

            <ul className="mt-3 flex flex-col gap-2">
              <li className="rounded-lg border border-[var(--accent-ochre)]/25 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Open-source body (&ldquo;Harness&rdquo;)
              </li>
              <li className="rounded-lg border border-[var(--accent-ochre)]/25 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Plug in any AI model
              </li>
              <li className="rounded-lg border border-[var(--accent-ochre)]/25 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]">
                Setup &amp; safety on you
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 7. Chat Answers Once. Agents Keep Working. (/images/guide-agent-loop.webp) */
export function AgentLoopDiagram() {
  return (
    <div role="region" aria-label="Chat Answers Once. Agents Keep Working.">
      <DiagramTitleBar title="Chat Answers Once. Agents Keep Working." />
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        {/* Top Muted Strip: Chat */}
        <div className="flex flex-col gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/60 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            Chat
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
              Prompt
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--border-strong)]"
            />
            <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
              One Reply (Stops)
            </span>
          </div>
        </div>

        {/* Main Warm Teal Band: Agent Loop + Direct Exit from 1. Decide */}
        <div className="rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-sage-tint)]/75 p-3.5 sm:p-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-teal-dark)]">
            Agent
          </p>

          <div className="grid grid-cols-[1.18fr_1fr] items-center gap-x-2 gap-y-2 md:grid-cols-[auto_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-1.5 md:gap-y-1.5">
            {/* Goal */}
            <div className="col-span-2 flex justify-center md:col-span-1 md:col-start-1 md:row-start-2">
              <span className="rounded-lg border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                Goal
              </span>
            </div>

            {/* Arrow: Goal -> 1. Decide */}
            <div
              aria-hidden="true"
              className="col-span-2 flex justify-center text-[var(--accent-teal)] md:col-span-1 md:col-start-2 md:row-start-2"
            >
              <ArrowDown className="h-4 w-4 md:hidden" />
              <ArrowRight className="hidden h-4 w-4 shrink-0 md:block" />
            </div>

            {/* Desktop Return Loop Rail: top of 3. Check Result -> back into top of 1. Decide */}
            <div
              aria-hidden="true"
              className="relative hidden md:col-start-3 md:col-end-8 md:row-start-1 md:block"
            >
              <div className="relative mx-[16%] h-4 rounded-t-xl border-x-2 border-t-2 border-[var(--accent-teal)]">
                <ArrowDown className="absolute -bottom-1.5 -left-[9px] h-4 w-4 text-[var(--accent-teal)]" />
              </div>
            </div>

            {/* Hub: 1. Decide */}
            <div className="col-span-2 flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--accent-teal)] bg-[var(--bg-surface)] px-3 py-2.5 shadow-2xs md:col-span-1 md:col-start-3 md:row-start-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-[11px] font-bold text-white">
                1
              </span>
              <span className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)]">
                Decide
              </span>
            </div>

            {/* Mobile Fork Connector directly off 1. Decide (left to loop, right to exit) */}
            <div aria-hidden="true" className="col-span-2 md:hidden">
              <svg
                viewBox="0 0 240 24"
                className="h-6 w-full"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M120 0V8H64V22"
                  stroke="var(--accent-teal)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M59 17L64 22L69 17"
                  stroke="var(--accent-teal)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M120 8H185V22"
                  stroke="var(--accent-ochre)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M180 17L185 22L190 17"
                  stroke="var(--accent-ochre)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Desktop Arrow: 1. Decide -> 2. Use Tool */}
            <div
              aria-hidden="true"
              className="hidden items-center justify-center text-[var(--accent-teal)] md:col-start-4 md:row-start-2 md:flex"
            >
              <ArrowRight className="h-4 w-4 shrink-0" />
            </div>

            {/* 2. Use Tool */}
            <div className="col-start-1 row-start-5 flex items-center justify-center gap-2 rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-2.5 py-2.5 md:col-start-5 md:row-start-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-[11px] font-bold text-white">
                2
              </span>
              <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                Use Tool
              </span>
            </div>

            {/* Arrow: 2. Use Tool -> 3. Check Result */}
            <div
              aria-hidden="true"
              className="col-start-1 row-start-6 flex justify-center text-[var(--accent-teal)] md:col-start-6 md:row-start-2"
            >
              <ArrowDown className="h-3.5 w-3.5 md:hidden" />
              <ArrowRight className="hidden h-4 w-4 shrink-0 md:block" />
            </div>

            {/* 3. Check Result */}
            <div className="col-start-1 row-start-7 flex items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-teal)]/35 bg-[var(--bg-surface)] px-2.5 py-2.5 md:col-start-7 md:row-start-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-[11px] font-bold text-white">
                3
              </span>
              <span className="text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                Check Result
              </span>
              <RotateCcw
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)] md:hidden"
              />
            </div>

            {/* Desktop Exit Arrow directly down from 1. Decide */}
            <div
              aria-hidden="true"
              className="hidden justify-center text-[var(--accent-ochre)] md:col-start-3 md:row-start-3 md:flex"
            >
              <ArrowDown className="h-4 w-4" />
            </div>

            {/* Exit Card: Done or Ask You (branches strictly from 1. Decide) */}
            <div className="col-start-2 row-start-5 row-end-8 flex items-center justify-center self-center rounded-xl border border-[var(--accent-ochre)]/60 bg-[var(--bg-amber-tint)] px-3 py-2.5 text-center shadow-2xs md:col-start-2 md:col-end-5 md:row-start-4 md:row-end-5">
              <div className="flex items-center justify-center gap-1.5">
                <UserCheck
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
                />
                <span className="font-editorial text-xs font-semibold text-[var(--ink-primary)] sm:text-sm">
                  Done or Ask You
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
