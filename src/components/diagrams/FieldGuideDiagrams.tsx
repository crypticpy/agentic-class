import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  BookOpen,
  Bot,
  Box,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Coffee,
  FileCheck,
  FileText,
  FileWarning,
  Folder,
  FolderOpen,
  Inbox,
  KeyRound,
  Layers,
  MessageSquare,
  Monitor,
  Pin,
  Plug,
  Repeat,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Table2,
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

/** Decorative text-free SVG: rising terracotta cost and risk wedge */
function RisingRiskWedgeSvg() {
  return (
    <svg
      viewBox="0 0 600 28"
      className="block h-6 w-full sm:h-7"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <polygon
        points="0,26 600,2 600,26"
        fill="var(--accent-terracotta)"
        fillOpacity="0.16"
      />
      <polygon
        points="260,26 600,11 600,26"
        fill="var(--accent-terracotta)"
        fillOpacity="0.16"
      />
      <line
        x1="0"
        y1="26"
        x2="600"
        y2="2"
        stroke="var(--accent-terracotta)"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <line
        x1="0"
        y1="26"
        x2="600"
        y2="26"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Decorative text-free SVG: four geometric orchestration topologies */
function OrchestrationPatternSvg({
  pattern,
}: {
  pattern: "chain" | "split-gather" | "router" | "maker-checker";
}) {
  if (pattern === "chain") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-14 w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="28" r="10" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="2" />
        <path d="M36 28H64M60 24L65 28L60 32" stroke="var(--accent-teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="78" cy="28" r="10" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="2" />
        <path d="M90 28H118M114 24L119 28L114 32" stroke="var(--accent-teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="132" cy="28" r="10" fill="var(--bg-sage-tint)" stroke="var(--accent-teal-dark)" strokeWidth="2" />
        <path d="M144 28H172M168 24L173 28L168 32" stroke="var(--accent-teal-dark)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="190" cy="28" r="12" fill="var(--safety-green-bg)" stroke="var(--safety-green-ink)" strokeWidth="2" />
        <path d="M185 28.5L188.5 32L195.5 24.5" stroke="var(--safety-green-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (pattern === "split-gather") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-14 w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="28" r="9" fill="var(--bg-warm-tint)" stroke="var(--ink-secondary)" strokeWidth="2" />
        <path d="M31 28C46 28 50 11 66 11" stroke="var(--accent-teal)" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M31 28H66" stroke="var(--accent-teal)" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M31 28C46 28 50 45 66 45" stroke="var(--accent-teal)" strokeWidth="1.75" strokeLinecap="round" />
        <rect x="68" y="4" width="38" height="13" rx="6.5" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="1.75" />
        <rect x="68" y="21.5" width="38" height="13" rx="6.5" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="1.75" />
        <rect x="68" y="39" width="38" height="13" rx="6.5" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="1.75" />
        <path d="M106 11C122 11 126 28 139 28" stroke="var(--accent-teal-dark)" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M106 28H139" stroke="var(--accent-teal-dark)" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M106 45C122 45 126 28 139 28" stroke="var(--accent-teal-dark)" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="148" cy="28" r="9" fill="var(--bg-sage-tint)" stroke="var(--accent-teal-dark)" strokeWidth="2" />
        <path d="M157 28H174M170 24L175 28L170 32" stroke="var(--safety-green-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="192" cy="28" r="12" fill="var(--safety-green-bg)" stroke="var(--safety-green-ink)" strokeWidth="2" />
        <path d="M187 28.5L190.5 32L197.5 24.5" stroke="var(--safety-green-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (pattern === "router") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-14 w-full"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="36,12 52,28 36,44 20,28"
          fill="var(--bg-amber-tint)"
          stroke="var(--accent-ochre)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M52 28C72 28 76 11 98 11" stroke="var(--border-strong)" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M52 28H98M94 24L99 28L94 32" stroke="var(--accent-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52 28C72 28 76 45 98 45" stroke="var(--border-strong)" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
        <rect x="104" y="4" width="44" height="13" rx="4" fill="var(--bg-warm-tint)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <rect x="104" y="21.5" width="44" height="13" rx="4" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="2" />
        <rect x="104" y="39" width="44" height="13" rx="4" fill="var(--bg-warm-tint)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <path d="M148 28H174M170 24L175 28L170 32" stroke="var(--safety-green-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="192" cy="28" r="12" fill="var(--safety-green-bg)" stroke="var(--safety-green-ink)" strokeWidth="2" />
        <path d="M187 28.5L190.5 32L197.5 24.5" stroke="var(--safety-green-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 56"
      className="h-14 w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect x="14" y="16" width="44" height="24" rx="8" fill="var(--bg-sage-tint)" stroke="var(--accent-teal)" strokeWidth="2" />
      <rect x="96" y="16" width="44" height="24" rx="8" fill="var(--bg-amber-tint)" stroke="var(--accent-ochre)" strokeWidth="2" />
      <path d="M58 21C70 10 84 10 95 20M91 14L96 20L89 21" stroke="var(--accent-teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 35C84 46 70 46 59 36M63 42L58 36L65 35" stroke="var(--accent-ochre)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M140 28H172M168 24L173 28L168 32" stroke="var(--safety-green-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="190" cy="28" r="12" fill="var(--safety-green-bg)" stroke="var(--safety-green-ink)" strokeWidth="2" />
      <path d="M185 28.5L188.5 32L195.5 24.5" stroke="var(--safety-green-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Decorative text-free SVG: three routine streams funneling into one inbox */
function FleetFunnelSvg() {
  return (
    <svg
      viewBox="0 0 360 30"
      className="hidden h-7 w-full text-[var(--accent-teal)] sm:block"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 2V12C60 15 64 16 70 16H180"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M300 2V12C300 15 296 16 290 16H180"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M180 2V26M175 21L180 26L185 21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 8. Five Checks Before Trusting a Routine (/images/guide-good-enough.webp) */
export function GoodEnoughEvalDiagram() {
  const topSteps = [
    { num: 1, label: "Sample Cases", Icon: FileText },
    { num: 2, label: "Pass Rules", Icon: ClipboardCheck },
    { num: 3, label: "Repeat Runs", Icon: Repeat },
  ];

  return (
    <div role="region" aria-label="Five Checks Before Trusting a Routine">
      <DiagramTitleBar title="Five Checks Before Trusting a Routine" />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-2">
          {/* Top Row: 1 -> 2 -> 3 */}
          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-2">
            {topSteps.map((step, index) => {
              const Icon = step.Icon;
              return (
                <div key={step.num} className="contents">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                      {step.num}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                    />
                    <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                      {step.label}
                    </span>
                  </div>
                  {index < topSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center text-[var(--accent-teal)]"
                    >
                      <ArrowDown className="h-4 w-4 sm:hidden" />
                      <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Step-down connector from 3 to 4 */}
          <div aria-hidden="true" className="flex justify-center text-[var(--accent-teal)]">
            <ArrowDown className="h-4 w-4 sm:hidden" />
            <svg
              viewBox="0 0 600 24"
              className="hidden h-6 w-full sm:block"
              fill="none"
            >
              <path
                d="M500 2V11H210V21"
                stroke="var(--accent-teal)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M205 16L210 21L215 16"
                stroke="var(--accent-teal)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Bottom Row: 4 -> 5 */}
          <div className="grid grid-cols-1 items-center gap-2 sm:mx-auto sm:w-[70%] sm:grid-cols-[1fr_auto_1fr] sm:gap-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/75 px-3.5 py-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] text-xs font-bold text-white">
                4
              </span>
              <Table2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
              />
              <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Score Table
              </span>
            </div>

            <div
              aria-hidden="true"
              className="flex justify-center text-[var(--accent-teal)]"
            >
              <ArrowDown className="h-4 w-4 sm:hidden" />
              <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" />
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/90 px-3.5 py-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-xs font-bold text-white">
                5
              </span>
              <CheckCircle2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--safety-green-ink)]"
              />
              <span className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-[15px]">
                Keep or Fix
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 9. Use the Smallest Tool That Works (/images/guide-simple-wins.webp) */
export function SimpleWinsRampDiagram() {
  return (
    <div role="region" aria-label="Use the Smallest Tool That Works">
      <DiagramTitleBar title="Use the Smallest Tool That Works" />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col">
          {/* Four Grounded Ascending Tiers */}
          <div className="grid grid-cols-1 items-end gap-2 sm:grid-cols-[1.45fr_1fr_1fr_1fr]">
            {/* Tier 1: Widest Teal Base */}
            <div className="flex flex-col justify-between gap-2 rounded-t-xl rounded-b-md border border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] px-3.5 py-3 sm:min-h-[92px]">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] text-xs font-bold text-white">
                  1
                </span>
                <span className="rounded-full bg-[var(--accent-teal)] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Start Here
                </span>
              </div>
              <p className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)] sm:text-[15px]">
                Prompt or Checklist
              </p>
            </div>

            {/* Tier 2: Sage */}
            <div className="flex flex-col justify-between gap-2 rounded-t-xl rounded-b-md border border-[var(--accent-teal)]/40 bg-[var(--safety-green-bg)]/90 px-3 py-3 sm:min-h-[106px]">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal-dark)] text-xs font-bold text-white">
                2
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Fixed Chain
              </p>
            </div>

            {/* Tier 3: Amber */}
            <div className="flex flex-col justify-between gap-2 rounded-t-xl rounded-b-md border border-[var(--accent-ochre)]/50 bg-[var(--bg-amber-tint)]/85 px-3 py-3 sm:min-h-[120px]">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-ochre)] text-xs font-bold text-white">
                3
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--safety-yellow-ink)] sm:text-[15px]">
                Single Agent
              </p>
            </div>

            {/* Tier 4: Terracotta */}
            <div className="flex flex-col justify-between gap-2 rounded-t-xl rounded-b-md border border-[var(--accent-terracotta)]/55 bg-[var(--safety-red-bg)]/90 px-3 py-3 sm:min-h-[134px]">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-terracotta)] text-xs font-bold text-white">
                4
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--safety-red-ink)] sm:text-[15px]">
                Team or Fleet
              </p>
            </div>
          </div>

          {/* Rising Terracotta Cost/Risk Wedge */}
          <div className="mt-1">
            <RisingRiskWedgeSvg />
          </div>

          <p className="mt-1.5 flex items-center justify-end gap-1.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
            <span>Higher cost, wait time &amp; failure risk</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          </p>
        </div>
      </div>
    </div>
  );
}

/** 10. Twenty Minutes Once a Month (/images/guide-keeping-up.webp) */
export function KeepingUpMonthlyDiagram() {
  const steps = [
    { num: 1, label: "One Source" },
    { num: 2, label: "One Question" },
    { num: 3, label: "One Safe Try" },
    { num: 4, label: "One Saved Note" },
  ];

  return (
    <div role="region" aria-label="Twenty Minutes Once a Month">
      <DiagramTitleBar title="Twenty Minutes Once a Month" />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col items-center gap-3">
          {/* Calm Monthly Calendar/Coffee Header Chip */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-teal)]/40 bg-[var(--bg-sage-tint)]/85 px-4 py-1.5 text-xs font-semibold text-[var(--accent-teal-dark)] sm:text-[13px]">
            <Calendar aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
            <Coffee aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent-ochre)]" />
            <span>1 Monthly Slot</span>
          </div>

          <ArrowDown
            aria-hidden="true"
            className="h-4 w-4 text-[var(--accent-teal)]"
          />

          {/* Four Calm Left-to-Right Steps */}
          <div className="grid w-full grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:gap-1.5">
            {steps.map((step, index) => (
              <div key={step.num} className="contents">
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-3 ${
                    step.num === 4
                      ? "border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]/85"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                      step.num === 4
                        ? "bg-[var(--accent-teal-dark)]"
                        : "bg-[var(--accent-teal)]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex justify-center text-[var(--accent-teal)]"
                  >
                    <ArrowDown className="h-4 w-4 md:hidden" />
                    <ArrowRight className="hidden h-4 w-4 shrink-0 md:block" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 11. Context Is Finite Desk Space (/images/guide-context-desk.webp) */
export function ContextDeskDiagram() {
  return (
    <div role="region" aria-label="Context Is Finite Desk Space">
      <DiagramTitleBar title="Context Is Finite Desk Space" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[2.4fr_1fr] md:items-end md:gap-3">
          {/* Solid Warm Desk Tabletop (left & bottom wood/canvas edge, open right edge) */}
          <div className="rounded-bl-xl rounded-tl-md border-b-4 border-l-4 border-[var(--border-strong)] bg-[var(--bg-warm-tint)]/70 p-3.5 sm:p-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {/* Pile 1: Pinned House Rules */}
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--bg-sage-tint)]/90 p-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white"
                >
                  <Pin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-editorial text-sm font-semibold text-[var(--accent-teal-dark)]">
                    Pinned House Rules
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
                    Stays put
                  </p>
                </div>
              </div>

              {/* Pile 2: Current Files */}
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]"
                >
                  <FileText className="h-4 w-4" />
                </span>
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                  Current Files
                </p>
              </div>

              {/* Pile 3: Growing Chat */}
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/80 p-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-ochre)] text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                </span>
                <p className="font-editorial text-sm font-semibold text-[var(--safety-yellow-ink)]">
                  Growing Chat
                </p>
              </div>
            </div>
          </div>

          {/* Tilted Card Visibly Tipping Off Right Edge */}
          <div className="flex items-center justify-center px-1 pb-1 pt-0.5">
            <div className="w-full origin-top-left rotate-2 rounded-xl border border-dashed border-[var(--accent-terracotta)]/70 bg-[var(--safety-red-bg)]/90 p-3.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-editorial text-sm font-semibold text-[var(--safety-red-ink)]">
                  Early Chat Notes
                </p>
                <ArrowDownRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
                />
              </div>
              <p className="mt-1 text-xs font-medium text-[var(--accent-terracotta-dark)]">
                Falls off when full
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 12. Sub-Agent: Clean Desk for One Job (/images/guide-sub-agents.webp) */
export function SubAgentsDeskDiagram() {
  return (
    <div role="region" aria-label="Sub-Agent: Clean Desk for One Job">
      <DiagramTitleBar title="Sub-Agent: Clean Desk for One Job" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          {/* Left Desk: Main Agent */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-warm-tint)] text-[var(--ink-primary)]"
              >
                <Layers className="h-4 w-4" />
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                Main Agent
              </p>
            </div>
            <p className="text-xs font-medium text-[var(--ink-secondary)] sm:text-[13px]">
              Keeps big picture
            </p>
          </div>

          {/* Center Exchange Arrows: Short Brief -> & <- Clean Summary */}
          <div className="flex flex-row justify-center gap-2 sm:flex-col sm:gap-2.5">
            <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/85 px-3 py-1.5 text-xs font-semibold text-[var(--safety-yellow-ink)]">
              <span>Short Brief</span>
              <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 shrink-0 sm:hidden" />
              <ArrowRight aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
            </div>
            <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--accent-teal)]/45 bg-[var(--safety-green-bg)]/90 px-3 py-1.5 text-xs font-semibold text-[var(--safety-green-ink)]">
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5 shrink-0 sm:hidden" />
              <ArrowLeft aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              <span>Clean Summary</span>
            </div>
          </div>

          {/* Right Desk: Helper */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/85 p-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-teal)] text-white"
              >
                <FileCheck className="h-4 w-4" />
              </span>
              <p className="font-editorial text-sm font-semibold text-[var(--safety-green-ink)] sm:text-base">
                Helper
              </p>
            </div>
            <p className="text-xs font-medium text-[var(--ink-secondary)] sm:text-[13px]">
              Clean desk, one task
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 13. Four Ways to Arrange Agents (/images/guide-orchestration-patterns.webp) */
export function OrchestrationPatternsDiagram() {
  const patterns: Array<{
    key: "chain" | "split-gather" | "router" | "maker-checker";
    title: string;
    caption: string;
  }> = [
    { key: "chain", title: "Chain", caption: "Step by step" },
    { key: "split-gather", title: "Split & Gather", caption: "Parallel, combine" },
    { key: "router", title: "Router", caption: "Pick right specialist" },
    {
      key: "maker-checker",
      title: "Maker & Checker",
      caption: "Draft, critique, approve",
    },
  ];

  return (
    <div role="region" aria-label="Four Ways to Arrange Agents">
      <DiagramTitleBar title="Four Ways to Arrange Agents" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {patterns.map((item) => (
            <div
              key={item.key}
              className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                  {item.title}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--safety-green-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--safety-green-ink)]">
                  <span>You</span>
                  <CheckCircle2 aria-hidden="true" className="h-3 w-3 shrink-0" />
                </span>
              </div>

              <div className="rounded-lg bg-[var(--bg-canvas)]/75 px-2 py-1.5">
                <OrchestrationPatternSvg pattern={item.key} />
              </div>

              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 14. One Desk for Several Routines (/images/guide-fleet.webp) */
export function FleetDeskDiagram() {
  const routines = [
    { label: "Weekly Brief", Icon: FileText },
    { label: "Intake Count", Icon: ClipboardCheck },
    { label: "Policy Watch", Icon: BookOpen },
  ];

  return (
    <div role="region" aria-label="One Desk for Several Routines">
      <DiagramTitleBar title="One Desk for Several Routines" />
      <div className="p-4 sm:p-5">
        <div className="flex flex-col items-center">
          {/* Top Row: 3 Everyday Office Routines */}
          <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3">
            {routines.map((routine) => {
              const Icon = routine.Icon;
              return (
                <div
                  key={routine.label}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                  />
                  <span className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
                    {routine.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Funnel Down Into Your Inbox */}
          <div className="my-1 flex w-full justify-center">
            <ArrowDown
              aria-hidden="true"
              className="my-1 h-4 w-4 text-[var(--accent-teal)] sm:hidden"
            />
            <FleetFunnelSvg />
          </div>

          {/* Middle Zone: Your Inbox with 2 Trays */}
          <div className="w-full rounded-xl border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/65 p-3.5">
            <div className="mb-2.5 flex items-center justify-center gap-2">
              <Inbox
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--safety-yellow-ink)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                Your Inbox
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--accent-ochre)]/40 bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--safety-yellow-ink)] sm:text-[13px]">
                <span>1. Needs Decision</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] sm:text-[13px]">
                <span>2. FYI</span>
              </div>
            </div>
          </div>

          <ArrowDown
            aria-hidden="true"
            className="my-2 h-4 w-4 text-[var(--accent-teal)]"
          />

          {/* Bottom Gate: You Review Before Sending */}
          <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)] px-4 py-2 text-xs font-semibold text-[var(--safety-green-ink)] sm:text-sm">
            <UserCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>You Review Before Sending</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 15. Parallel Agents, Separate Folder Copies (/images/guide-control-room.webp) */
export function ControlRoomDiagram() {
  const copies = ["Copy A", "Copy B", "Copy C"];

  return (
    <div role="region" aria-label="Parallel Agents, Separate Folder Copies">
      <DiagramTitleBar title="Parallel Agents, Separate Folder Copies" />
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1.2fr] sm:items-center">
          {/* Left Zone: Isolated Folders */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/65 p-3.5">
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
              Isolated Folders
            </p>

            <div className="flex flex-wrap gap-2 sm:flex-col">
              {copies.map((copy) => (
                <div
                  key={copy}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]"
                >
                  <Folder
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                  />
                  <span>{copy}</span>
                </div>
              ))}
            </div>

            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>No overwrites</span>
            </p>
          </div>

          {/* Center Arrow */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center text-[var(--accent-teal)]"
          >
            <ArrowDown className="h-5 w-5 sm:hidden" />
            <ArrowRight className="hidden h-5 w-5 shrink-0 sm:block" />
          </div>

          {/* Right Zone: One Review Screen */}
          <div className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--accent-teal)]/45 bg-[var(--bg-surface)] p-3.5">
            <div className="flex items-center gap-2">
              <Monitor
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
              />
              <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)] sm:text-[15px]">
                One Review Screen
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)]/80 px-3 py-2 text-xs font-semibold text-[var(--accent-teal-dark)] sm:text-[13px]">
                <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Working</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-ochre)]/45 bg-[var(--bg-amber-tint)]/85 px-3 py-2 text-xs font-semibold text-[var(--safety-yellow-ink)] sm:text-[13px]">
                <UserCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Waiting on You</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-teal)]/50 bg-[var(--safety-green-bg)]/90 px-3 py-2 text-xs font-semibold text-[var(--safety-green-ink)] sm:text-[13px]">
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Done: Keep or Discard</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
