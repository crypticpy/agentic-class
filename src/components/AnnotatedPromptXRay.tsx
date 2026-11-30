"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Lightbulb,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { copyText } from "@/lib/clipboard";
import type { AnnotatedPrompt, PromptHighlight, SkillAsset } from "@/lib/types";

interface AnnotatedPromptXRayProps {
  annotatedPrompt: AnnotatedPrompt;
  matchingSkill?: SkillAsset;
  onOpenTranslator?: (term?: string) => void;
}

interface PromptSegment {
  type: "text" | "highlight";
  text: string;
  highlight?: PromptHighlight;
  highlightIndex?: number;
}

const TONE_STYLES: Record<
  PromptHighlight["tone"],
  { chip: string; active: string; dot: string; badge: string }
> = {
  terracotta: {
    chip: "bg-[var(--bg-warm-tint)] text-[var(--ink-primary)] decoration-[var(--accent-terracotta)]/70 hover:bg-[#ecdcc9]",
    active:
      "bg-[#ecdcc9] text-[var(--ink-primary)] ring-2 ring-[var(--accent-terracotta)]",
    dot: "bg-[var(--accent-terracotta)] text-white",
    badge:
      "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)] border-[var(--accent-terracotta)]/30",
  },
  teal: {
    chip: "bg-[var(--bg-sage-tint)] text-[var(--ink-primary)] decoration-[var(--accent-teal)]/70 hover:bg-[#d7eae8]",
    active:
      "bg-[#d7eae8] text-[var(--ink-primary)] ring-2 ring-[var(--accent-teal)]",
    dot: "bg-[var(--accent-teal)] text-white",
    badge:
      "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)] border-[var(--accent-teal)]/30",
  },
  ochre: {
    chip: "bg-[var(--bg-amber-tint)] text-[var(--ink-primary)] decoration-[var(--accent-ochre)]/70 hover:bg-[#f5e4c3]",
    active:
      "bg-[#f5e4c3] text-[var(--ink-primary)] ring-2 ring-[var(--accent-ochre)]",
    dot: "bg-[var(--accent-ochre)] text-white",
    badge:
      "bg-[var(--bg-amber-tint)] text-[var(--safety-yellow-ink)] border-[var(--accent-ochre)]/30",
  },
};

function buildSegments(annotatedPrompt: AnnotatedPrompt): {
  segments: PromptSegment[];
  orderedHighlights: PromptHighlight[];
} {
  const { starterPrompt, highlights } = annotatedPrompt;
  const located = highlights
    .map((h) => ({
      highlight: h,
      start: starterPrompt.indexOf(h.exactText),
      end: starterPrompt.indexOf(h.exactText) + h.exactText.length,
    }))
    .filter((entry) => entry.start >= 0)
    .sort((a, b) => a.start - b.start);

  const segments: PromptSegment[] = [];
  const orderedHighlights: PromptHighlight[] = [];
  let cursor = 0;

  for (const item of located) {
    if (item.start < cursor) continue;
    if (item.start > cursor) {
      segments.push({
        type: "text",
        text: starterPrompt.slice(cursor, item.start),
      });
    }
    const idx = orderedHighlights.length;
    orderedHighlights.push(item.highlight);
    segments.push({
      type: "highlight",
      text: item.highlight.exactText,
      highlight: item.highlight,
      highlightIndex: idx,
    });
    cursor = item.end;
  }

  if (cursor < starterPrompt.length) {
    segments.push({
      type: "text",
      text: starterPrompt.slice(cursor),
    });
  }

  return { segments, orderedHighlights };
}

interface PopoverCoords {
  top: number;
  left: number;
  isMobile: boolean;
}

export function AnnotatedPromptXRay({
  annotatedPrompt,
  matchingSkill,
  onOpenTranslator,
}: AnnotatedPromptXRayProps) {
  const { segments, orderedHighlights } = useMemo(
    () => buildSegments(annotatedPrompt),
    [annotatedPrompt]
  );

  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const [copiedMode, setCopiedMode] = useState<"starter" | "skill" | null>(
    null
  );

  const triggerRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeHighlight =
    activeIdx !== null ? orderedHighlights[activeIdx] ?? null : null;

  const computeCoordsForIndex = useCallback((idx: number): PopoverCoords => {
    const isMobile = window.innerWidth < 640;
    if (isMobile) {
      return { top: 0, left: 0, isMobile: true };
    }
    const el = triggerRefs.current[idx];
    const popWidth = Math.min(440, window.innerWidth - 32);
    const estHeight = 340;

    if (!el) {
      return {
        top: Math.max(24, (window.innerHeight - estHeight) / 2),
        left: Math.max(16, (window.innerWidth - popWidth) / 2),
        isMobile: false,
      };
    }

    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top = rect.bottom + 12;
    if (spaceBelow < estHeight && spaceAbove > spaceBelow) {
      top = Math.max(16, rect.top - estHeight - 12);
    }
    top = Math.min(Math.max(16, top), window.innerHeight - estHeight - 16);

    const idealLeft = rect.left + rect.width / 2 - popWidth / 2;
    const left = Math.min(
      Math.max(16, idealLeft),
      window.innerWidth - popWidth - 16
    );

    return { top, left, isMobile: false };
  }, []);

  const openHighlight = useCallback(
    (idx: number) => {
      setActiveIdx(idx);
      setCoords(computeCoordsForIndex(idx));
    },
    [computeCoordsForIndex]
  );

  const closePopover = useCallback(() => {
    const lastIdx = activeIdx;
    setActiveIdx(null);
    setCoords(null);
    if (lastIdx !== null) {
      setTimeout(() => triggerRefs.current[lastIdx]?.focus(), 0);
    }
  }, [activeIdx]);

  // Reposition smoothly on resize/scroll while open
  useEffect(() => {
    if (activeIdx === null) return;
    const update = () => setCoords(computeCoordsForIndex(activeIdx));
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [activeIdx, computeCoordsForIndex]);

  // Keyboard shortcuts inside popup (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (activeIdx === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePopover();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (activeIdx + 1) % orderedHighlights.length;
        openHighlight(next);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev =
          (activeIdx - 1 + orderedHighlights.length) % orderedHighlights.length;
        openHighlight(prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, orderedHighlights.length, closePopover, openHighlight]);

  async function handleCopyStarter() {
    await copyText(annotatedPrompt.starterPrompt);
    setCopiedMode("starter");
    setTimeout(() => setCopiedMode((p) => (p === "starter" ? null : p)), 2200);
  }

  async function handleCopySkill() {
    if (!matchingSkill) return;
    await copyText(matchingSkill.copyPromptText);
    setCopiedMode("skill");
    setTimeout(() => setCopiedMode((p) => (p === "skill" ? null : p)), 2200);
  }

  return (
    <div className="mt-6 space-y-4">
      {/* Main Interactive Annotated Orchestrator Prompt */}
      <div className="rounded-2xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-canvas)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Prompt X-Ray (Learn the Orchestrator Moves)</span>
          </p>
          {orderedHighlights.length > 0 && (
            <button
              type="button"
              onClick={() => openHighlight(0)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
            >
              <Lightbulb className="h-3 w-3" />
              <span>Tour all {orderedHighlights.length} moves</span>
            </button>
          )}
        </div>

        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          {annotatedPrompt.intro}
        </p>

        {/* Annotated Prompt Text Box */}
        <div className="mt-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-[1.9] text-[var(--ink-primary)] shadow-2xs sm:p-5">
          {segments.map((seg, i) => {
            if (seg.type === "text" || !seg.highlight) {
              return <span key={i}>{seg.text}</span>;
            }
            const hIdx = seg.highlightIndex ?? 0;
            const tone = TONE_STYLES[seg.highlight.tone];
            const isOpen = activeIdx === hIdx;
            return (
              <button
                key={seg.highlight.id}
                ref={(el) => {
                  triggerRefs.current[hIdx] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                onClick={() => (isOpen ? closePopover() : openHighlight(hIdx))}
                className={`inline cursor-pointer rounded-md px-1.5 py-0.5 text-left font-medium underline decoration-dotted underline-offset-4 transition-all ${
                  isOpen ? tone.active : tone.chip
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full align-middle text-[10px] font-bold ${tone.dot}`}
                >
                  {hIdx + 1}
                </span>
                <span>{seg.text}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Legend Pills for One-Click Jumping */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {orderedHighlights.map((h, idx) => {
            const tone = TONE_STYLES[h.tone];
            const isOpen = activeIdx === idx;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => openHighlight(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  isOpen
                    ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white"
                    : `${tone.badge} hover:opacity-85`
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                    isOpen ? "bg-white text-[var(--ink-primary)]" : tone.dot
                  }`}
                >
                  {idx + 1}
                </span>
                <span>{h.label}</span>
              </button>
            );
          })}
        </div>

        {/* Primary Action: Copy Starter Prompt */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={handleCopyStarter}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              copiedMode === "starter"
                ? "bg-[var(--safety-green-ink)] text-white"
                : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
            }`}
          >
            {copiedMode === "starter" ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied starter prompt! Paste and make it yours</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy this starter prompt (tweak to fit your desk)</span>
              </>
            )}
          </button>

          <span className="text-[11px] text-[var(--ink-muted)]">
            Try typing these 5 moves in your own words next week!
          </span>
        </div>
      </div>

      {/* Secondary Bridge: Why a SKILL.md Goes Further (Methodologies + Tool Rules) */}
      {matchingSkill && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                <Wrench className="h-3.5 w-3.5" />
                <span>
                  Want the full saved checklist? ({matchingSkill.plainTitle})
                </span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Why a Skill goes beyond a prompt:
                </strong>{" "}
                {annotatedPrompt.whySkillGoesFurther}
              </p>
            </div>
            {onOpenTranslator && (
              <button
                type="button"
                onClick={() => onOpenTranslator("Skill")}
                className="text-[11px] font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
              >
                What is a Skill?
              </button>
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopySkill}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                copiedMode === "skill"
                  ? "bg-[var(--safety-green-ink)] text-white"
                  : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              }`}
            >
              {copiedMode === "skill" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied full checklist!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  <span>Copy Full Checklist Prompt</span>
                </>
              )}
            </button>

            <a
              href={matchingSkill.downloadUrl}
              download="SKILL.md"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Download SKILL.md</span>
            </a>
          </div>
        </div>
      )}

      {/* Contextual Popup Anchored Right Near the Clicked Phrase */}
      {activeHighlight && activeIdx !== null && coords && (
        <div
          className={`fixed inset-0 z-50 ${
            coords.isMobile
              ? "flex items-center justify-center bg-[#1f2421]/40 p-4 backdrop-blur-[1px]"
              : "bg-[#1f2421]/10"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Prompt move ${activeIdx + 1}: ${activeHighlight.label}`}
          onClick={closePopover}
        >
          <div
            ref={popoverRef}
            onClick={(e) => e.stopPropagation()}
            style={
              coords.isMobile
                ? undefined
                : {
                    position: "fixed",
                    top: `${coords.top}px`,
                    left: `${coords.left}px`,
                    width: "min(440px, calc(100vw - 2rem))",
                  }
            }
            className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Popup Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      TONE_STYLES[activeHighlight.tone].dot
                    }`}
                  >
                    {activeIdx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    Move {activeIdx + 1} of {orderedHighlights.length}
                  </span>
                </div>
                <h4 className="mt-1 font-editorial text-base font-semibold text-[var(--ink-primary)]">
                  {activeHighlight.label}
                </h4>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closePopover}
                aria-label="Close explanation"
                className="rounded-full p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="max-h-[65vh] space-y-3 overflow-y-auto px-4 py-4 text-xs leading-relaxed">
              <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/50 px-3 py-2 italic text-[var(--ink-primary)]">
                &ldquo;{activeHighlight.exactText}&rdquo;
              </p>

              <div>
                <p className="font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                  Why this line is here
                </p>
                <p className="mt-0.5 text-[var(--ink-primary)]">
                  {activeHighlight.whyItIsHere}
                </p>
              </div>

              <div className="rounded-lg bg-[var(--safety-yellow-bg)]/70 p-2.5 text-[var(--safety-yellow-ink)]">
                <p className="font-semibold">What happens if you skip it:</p>
                <p className="mt-0.5">{activeHighlight.ifYouSkipIt}</p>
              </div>

              <div className="rounded-lg bg-[var(--bg-sage-tint)]/75 p-2.5 text-[var(--accent-teal-dark)]">
                <p className="font-semibold">Reuse this move on any task:</p>
                <p className="mt-0.5 text-[var(--ink-primary)]">
                  {activeHighlight.reuseAnywhere}
                </p>
              </div>
            </div>

            {/* Popup Footer: Prev / Next Stepping */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5">
              <button
                type="button"
                onClick={() =>
                  openHighlight(
                    (activeIdx - 1 + orderedHighlights.length) %
                      orderedHighlights.length
                  )
                }
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>
              <span className="text-[11px] text-[var(--ink-muted)]">
                Use ← / → or Esc
              </span>
              <button
                type="button"
                onClick={() =>
                  openHighlight((activeIdx + 1) % orderedHighlights.length)
                }
                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
              >
                <span>
                  {activeIdx === orderedHighlights.length - 1
                    ? "Back to Move 1"
                    : `Next (Move ${activeIdx + 2})`}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
