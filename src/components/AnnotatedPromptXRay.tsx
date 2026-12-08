"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Lightbulb,
  Repeat2,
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
  {
    chip: string;
    hoverRing: string;
    active: string;
    dot: string;
    badge: string;
  }
> = {
  terracotta: {
    chip: "bg-[#f6e8dc] text-[var(--ink-primary)] border-b-2 border-[var(--accent-terracotta)]/45 hover:bg-[#efdac7] hover:border-[var(--accent-terracotta)]",
    hoverRing: "bg-[#efdac7] border-b-2 border-[var(--accent-terracotta)]",
    active:
      "bg-[#ebd0b8] text-[var(--ink-primary)] border-b-2 border-[var(--accent-terracotta-dark)] shadow-2xs",
    dot: "bg-[var(--accent-terracotta)] text-white",
    badge:
      "bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta-dark)] border-[var(--accent-terracotta)]/30",
  },
  teal: {
    chip: "bg-[#e3f0ef] text-[var(--ink-primary)] border-b-2 border-[var(--accent-teal)]/45 hover:bg-[#d1e7e5] hover:border-[var(--accent-teal)]",
    hoverRing: "bg-[#d1e7e5] border-b-2 border-[var(--accent-teal)]",
    active:
      "bg-[#c5e1df] text-[var(--ink-primary)] border-b-2 border-[var(--accent-teal-dark)] shadow-2xs",
    dot: "bg-[var(--accent-teal)] text-white",
    badge:
      "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)] border-[var(--accent-teal)]/30",
  },
  ochre: {
    chip: "bg-[#f9eed8] text-[var(--ink-primary)] border-b-2 border-[var(--accent-ochre)]/45 hover:bg-[#f2e0bc] hover:border-[var(--accent-ochre)]",
    hoverRing: "bg-[#f2e0bc] border-b-2 border-[var(--accent-ochre)]",
    active:
      "bg-[#edd5a6] text-[var(--ink-primary)] border-b-2 border-[var(--safety-yellow-ink)] shadow-2xs",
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

interface PopoverLayout {
  mode: "anchored" | "sheet";
  top: number;
  left: number;
  width: number;
  placement: "below" | "above";
  arrowLeft: number; // px relative to popover left edge
}

/**
 * Picks the exact visual rect for a potentially multi-line inline button:
 * prefers the numbered dot badge for horizontal aiming and the first/last
 * line rects for crisp vertical placement without covering wrapped text.
 */
function getHighlightAnchorRects(
  btn: HTMLButtonElement,
  dot: HTMLSpanElement | null
) {
  const clientRects = Array.from(btn.getClientRects()).filter(
    (r) => r.width > 1 && r.height > 1
  );
  const firstRect = clientRects[0] ?? btn.getBoundingClientRect();
  const lastRect =
    clientRects[clientRects.length - 1] ?? btn.getBoundingClientRect();
  const outerRect = btn.getBoundingClientRect();
  const dotRect = dot?.getBoundingClientRect() ?? firstRect;

  return {
    topEdge: Math.min(firstRect.top, outerRect.top),
    bottomEdge: Math.max(lastRect.bottom, outerRect.bottom),
    // Aim horizontally at the dot/start when wrapped across lines, or center on single line
    aimX:
      clientRects.length > 1
        ? dotRect.left + Math.min(120, firstRect.width / 2)
        : firstRect.left + firstRect.width / 2,
  };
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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [layout, setLayout] = useState<PopoverLayout | null>(null);
  const [copiedMode, setCopiedMode] = useState<"starter" | "skill" | null>(
    null
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const dotRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeHighlight =
    activeIdx !== null ? orderedHighlights[activeIdx] ?? null : null;

  // Reset exploration state only when switching to a different workshop
  useEffect(() => {
    setActiveIdx(null);
    setHoveredIdx(null);
    setVisitedIds([]);
    setLayout(null);
  }, [annotatedPrompt.highlights]);

  const computeLayout = useCallback((idx: number): PopoverLayout => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isNarrow = vw < 768;

    if (isNarrow) {
      return {
        mode: "sheet",
        top: 0,
        left: 0,
        width: Math.min(460, vw - 24),
        placement: "below",
        arrowLeft: 0,
      };
    }

    const popWidth = Math.min(432, vw - 32);
    const measuredHeight = popoverRef.current?.offsetHeight ?? 350;
    const gap = 14;
    const margin = 16;

    const btn = triggerRefs.current[idx];
    if (!btn) {
      return {
        mode: "sheet",
        top: 0,
        left: 0,
        width: popWidth,
        placement: "below",
        arrowLeft: popWidth / 2,
      };
    }

    const { topEdge, bottomEdge, aimX } = getHighlightAnchorRects(
      btn,
      dotRefs.current[idx]
    );

    const spaceBelow = vh - bottomEdge - gap - margin;
    const spaceAbove = topEdge - gap - margin;

    let placement: "below" | "above" = "below";
    let top = bottomEdge + gap;

    if (spaceBelow >= measuredHeight) {
      placement = "below";
      top = bottomEdge + gap;
    } else if (spaceAbove >= measuredHeight) {
      placement = "above";
      top = topEdge - measuredHeight - gap;
    } else if (spaceAbove > spaceBelow) {
      placement = "above";
      top = Math.max(margin, topEdge - measuredHeight - gap);
    } else {
      placement = "below";
      top = Math.min(vh - measuredHeight - margin, bottomEdge + gap);
    }

    // Clamp cleanly inside viewport
    top = Math.max(margin, Math.min(top, vh - measuredHeight - margin));

    const idealLeft = aimX - popWidth / 2;
    const left = Math.max(margin, Math.min(idealLeft, vw - popWidth - margin));

    // Point the directional caret straight at aimX, clamped inside the rounded corners
    const arrowLeft = Math.max(28, Math.min(popWidth - 28, aimX - left));

    return {
      mode: "anchored",
      top,
      left,
      width: popWidth,
      placement,
      arrowLeft,
    };
  }, []);

  const openHighlight = useCallback(
    (idx: number, options?: { ensureVisible?: boolean }) => {
      const target = orderedHighlights[idx];
      if (!target) return;

      setActiveIdx(idx);
      setVisitedIds((prev) =>
        prev.includes(target.id) ? prev : [...prev, target.id]
      );

      const btn = triggerRefs.current[idx];
      if (options?.ensureVisible && btn) {
        const rect = btn.getBoundingClientRect();
        const outOfView =
          rect.top < 96 || rect.bottom > window.innerHeight - 140;
        if (outOfView) {
          btn.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    },
    [orderedHighlights]
  );

  const closePopover = useCallback(
    (restoreFocus = true) => {
      const lastIdx = activeIdx;
      setActiveIdx(null);
      setLayout(null);
      if (restoreFocus && lastIdx !== null) {
        setTimeout(() => triggerRefs.current[lastIdx]?.focus(), 0);
      }
    },
    [activeIdx]
  );

  // Measure real popover height right after render (and when sector adaptation shifts prompt text) so it NEVER clips or overlaps
  useLayoutEffect(() => {
    if (activeIdx === null) return;
    setLayout(computeLayout(activeIdx));
  }, [activeIdx, annotatedPrompt.starterPrompt, computeLayout]);

  // Keep anchored popover locked to the phrase during resize, scroll, or content height change
  useEffect(() => {
    if (activeIdx === null) return;
    const update = () => setLayout(computeLayout(activeIdx));
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);

    let ro: ResizeObserver | null = null;
    if (popoverRef.current && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      ro.observe(popoverRef.current);
    }

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      ro?.disconnect();
    };
  }, [activeIdx, computeLayout]);

  // Desktop 1-click outside dismiss (allows clicking ANY other highlight or legend pill in 1 click!)
  useEffect(() => {
    if (activeIdx === null) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      // If clicking another X-Ray highlight or legend pill inside this component, let its onClick switch immediately!
      const clickedInteractive = (target as HTMLElement).closest?.(
        "[data-xray-trigger='true']"
      );
      if (clickedInteractive && containerRef.current?.contains(clickedInteractive)) {
        return;
      }
      closePopover(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [activeIdx, closePopover]);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) + mobile body scroll lock
  useEffect(() => {
    if (activeIdx === null) return;
    const isSheet = layout?.mode === "sheet";
    const previousOverflow = document.body.style.overflow;
    if (isSheet) {
      document.body.style.overflow = "hidden";
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePopover(true);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        openHighlight((activeIdx + 1) % orderedHighlights.length, {
          ensureVisible: true,
        });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        openHighlight(
          (activeIdx - 1 + orderedHighlights.length) % orderedHighlights.length,
          { ensureVisible: true }
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (isSheet) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [
    activeIdx,
    layout?.mode,
    orderedHighlights.length,
    closePopover,
    openHighlight,
  ]);

  // Move keyboard focus into sheet close button on mobile open
  useEffect(() => {
    if (activeIdx !== null && layout?.mode === "sheet") {
      closeBtnRef.current?.focus();
    }
  }, [activeIdx, layout?.mode]);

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

  const exploredCount = visitedIds.length;
  const allExplored =
    orderedHighlights.length > 0 && exploredCount >= orderedHighlights.length;

  const popoverContent =
    activeHighlight && activeIdx !== null ? (
      <>
        {/* Popover Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  TONE_STYLES[activeHighlight.tone].dot
                }`}
              >
                {activeIdx + 1}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                  TONE_STYLES[activeHighlight.tone].badge
                }`}
              >
                Technique {activeIdx + 1} of {orderedHighlights.length}
              </span>
            </div>
            <h4 className="mt-1.5 font-editorial text-base font-semibold leading-snug text-[var(--ink-primary)]">
              {activeHighlight.label}
            </h4>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => closePopover(true)}
            aria-label="Close explanation"
            className="shrink-0 rounded-full p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="max-h-[54dvh] space-y-3 overflow-y-auto px-4 py-3.5 text-xs leading-relaxed md:max-h-[min(300px,42vh)]">
          <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 px-3 py-2 text-[12px] italic text-[var(--ink-primary)]">
            &ldquo;{activeHighlight.exactText}&rdquo;
          </p>

          <div className="flex items-start gap-2">
            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]" />
            <div>
              <p className="font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                Why this phrase is here
              </p>
              <p className="mt-0.5 text-[var(--ink-primary)]">
                {activeHighlight.whyItIsHere}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[var(--safety-yellow-bg)]/80 p-2.5 text-[var(--safety-yellow-ink)]">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div>
              <p className="font-semibold">What happens if you skip it</p>
              <p className="mt-0.5">{activeHighlight.ifYouSkipIt}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[var(--bg-sage-tint)]/80 p-2.5 text-[var(--accent-teal-dark)]">
            <Repeat2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div>
              <p className="font-semibold">Reuse this technique anywhere</p>
              <p className="mt-0.5 text-[var(--ink-primary)]">
                {activeHighlight.reuseAnywhere}
              </p>
            </div>
          </div>
        </div>

        {/* Footer: Stepping Controls + Progress Dots */}
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5">
          <button
            type="button"
            onClick={() =>
              openHighlight(
                (activeIdx - 1 + orderedHighlights.length) %
                  orderedHighlights.length,
                { ensureVisible: true }
              )
            }
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          <div
            className="flex items-center gap-1.5"
            aria-label={`Technique ${activeIdx + 1} of ${orderedHighlights.length}`}
          >
            {orderedHighlights.map((h, i) => (
              <button
                key={h.id}
                type="button"
                aria-label={`Jump to technique ${i + 1}: ${h.label}`}
                onClick={() => openHighlight(i, { ensureVisible: true })}
                className={`h-2 rounded-full transition-all ${
                  i === activeIdx
                    ? "w-5 bg-[var(--accent-teal)]"
                    : visitedIds.includes(h.id)
                      ? "w-2 bg-[var(--safety-green-ink)]/65 hover:bg-[var(--safety-green-ink)]"
                      : "w-2 bg-[var(--border-strong)] hover:bg-[var(--ink-muted)]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              openHighlight((activeIdx + 1) % orderedHighlights.length, {
                ensureVisible: true,
              })
            }
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
          >
            <span>
              {activeIdx === orderedHighlights.length - 1
                ? "Start over"
                : `Next (${activeIdx + 2}/${orderedHighlights.length})`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </>
    ) : null;

  return (
    <div ref={containerRef} className="mt-6 space-y-4">
      {/* Primary Action Card: Full Reusable Checklist (Matches Step 2 CTA verbatim) */}
      {matchingSkill && (
        <div className="rounded-2xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-canvas)] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                <Wrench className="h-3.5 w-3.5" />
                <span>
                  Step 2 Prompt: Full Reusable Checklist ({matchingSkill.plainTitle})
                </span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Why a Skill goes beyond a short prompt:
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

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={handleCopySkill}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                copiedMode === "skill"
                  ? "bg-[var(--safety-green-ink)] text-white"
                  : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
              }`}
            >
              {copiedMode === "skill" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied! Paste into your AI chat and press Send</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy {matchingSkill.plainTitle} Prompt</span>
                </>
              )}
            </button>

            <a
              href={matchingSkill.downloadUrl}
              download={`${matchingSkill.slug}-SKILL.md`}
              title="Download reusable checklist instructions (.md)"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Checklist (.md)</span>
            </a>

            <a
              href={matchingSkill.zipUrl}
              download={`${matchingSkill.slug}.zip`}
              title="Download ready-to-upload ZIP bundle for Claude or Copilot Cowork"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>ZIP Bundle</span>
            </a>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
            The orange button copies the full checklist, which is longer than
            the short example further down. Paste it into your AI chat, then
            follow what the AI asks for.
          </p>

          <details className="group mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-teal-dark)] [&::-webkit-details-marker]:hidden">
              <span>See exactly what you will paste</span>
              <ChevronDown
                className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap border-t border-[var(--border-subtle)] px-3.5 py-3 font-sans text-[11.5px] leading-relaxed text-[var(--ink-primary)]">
              {matchingSkill.copyPromptText}
            </pre>
          </details>
        </div>
      )}

      {/* Secondary Optional Card: Interactive Prompt X-Ray (Short Starter Version) */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {matchingSkill
                  ? "Optional: Why a good prompt works (short example)"
                  : "Your prompt: Why each part works"}
              </span>
            </p>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                allExplored
                  ? "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]"
                  : "bg-[var(--bg-canvas)] text-[var(--ink-muted)] border border-[var(--border-subtle)]"
              }`}
            >
              {allExplored && <Check className="h-3 w-3" />}
              <span>
                {exploredCount}/{orderedHighlights.length} techniques explored
              </span>
            </span>
          </div>

          {orderedHighlights.length > 0 && (
            <button
              type="button"
              data-xray-trigger="true"
              onClick={() => openHighlight(activeIdx === null ? 0 : activeIdx)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-teal)]/40 bg-[var(--bg-canvas)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-teal-dark)] shadow-2xs transition-colors hover:bg-[var(--bg-sage-tint)]"
            >
              <Lightbulb className="h-3 w-3" />
              <span>
                {activeIdx !== null
                  ? "Inspecting technique " + (activeIdx + 1)
                  : `Tour all ${orderedHighlights.length} techniques`}
              </span>
            </button>
          )}
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {annotatedPrompt.intro}
        </p>

        {/* Annotated Prompt Manuscript Card */}
        <div className="mt-3.5 rounded-xl border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-teal)] bg-[var(--bg-canvas)] px-4 py-4 shadow-2xs sm:px-5 sm:py-5">
          <p className="whitespace-pre-wrap text-[14.5px] leading-[2.05] text-[var(--ink-primary)] sm:text-[15px]">
            {segments.map((seg, i) => {
              if (seg.type === "text" || !seg.highlight) {
                return <span key={i}>{seg.text}</span>;
              }
              const hIdx = seg.highlightIndex ?? 0;
              const tone = TONE_STYLES[seg.highlight.tone];
              const isOpen = activeIdx === hIdx;
              const isHoveredFromLegend = hoveredIdx === hIdx && !isOpen;
              return (
                <button
                  key={seg.highlight.id}
                  ref={(el) => {
                    triggerRefs.current[hIdx] = el;
                  }}
                  type="button"
                  data-xray-trigger="true"
                  aria-expanded={isOpen}
                  onMouseEnter={() => setHoveredIdx(hIdx)}
                  onMouseLeave={() =>
                    setHoveredIdx((prev) => (prev === hIdx ? null : prev))
                  }
                  onClick={() =>
                    isOpen ? closePopover(false) : openHighlight(hIdx)
                  }
                  className={`xray-highlight-btn cursor-pointer rounded-[5px] px-1.5 py-[2px] text-left font-medium transition-colors duration-150 ${
                    isOpen
                      ? tone.active
                      : isHoveredFromLegend
                        ? tone.hoverRing
                        : tone.chip
                  }`}
                >
                  <span
                    ref={(el) => {
                      dotRefs.current[hIdx] = el;
                    }}
                    aria-hidden="true"
                    className={`mr-1.5 inline-flex h-[18px] w-[18px] -translate-y-[1px] items-center justify-center rounded-full align-middle text-[10px] font-bold shadow-2xs transition-transform ${
                      tone.dot
                    } ${isOpen ? "scale-110" : ""}`}
                  >
                    {hIdx + 1}
                  </span>
                  <span>{seg.text}</span>
                </button>
              );
            })}
          </p>
        </div>

        {/* Bi-Directional Interactive Legend Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {orderedHighlights.map((h, idx) => {
            const tone = TONE_STYLES[h.tone];
            const isOpen = activeIdx === idx;
            const isVisited = visitedIds.includes(h.id);
            return (
              <button
                key={h.id}
                type="button"
                data-xray-trigger="true"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() =>
                  setHoveredIdx((prev) => (prev === idx ? null : prev))
                }
                onClick={() =>
                  isOpen
                    ? closePopover(false)
                    : openHighlight(idx, { ensureVisible: true })
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  isOpen
                    ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white shadow-xs"
                    : `${tone.badge} hover:opacity-90`
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                    isOpen ? "bg-white text-[var(--ink-primary)]" : tone.dot
                  }`}
                >
                  {isVisited && !isOpen ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    idx + 1
                  )}
                </span>
                <span>{h.label}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Action: Copy Short Starter Prompt */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={handleCopyStarter}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              copiedMode === "starter"
                ? "bg-[var(--safety-green-ink)] text-white"
                : matchingSkill
                  ? "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
                  : "bg-[var(--accent-terracotta)] text-white hover:bg-[var(--accent-terracotta-dark)]"
            }`}
          >
            {copiedMode === "starter" ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied short starter prompt!</span>
              </>
            ) : (
              <>
                <Copy
                  className={`h-3.5 w-3.5 ${
                    matchingSkill ? "text-[var(--accent-terracotta)]" : ""
                  }`}
                />
                <span>Copy short starter prompt instead (optional)</span>
              </>
            )}
          </button>

          <span className="text-[11px] text-[var(--ink-muted)]">
            Tap or click any numbered phrase to see why it is there.
          </span>
        </div>
      </div>

      {/* DESKTOP (>= 768px): Floating Contextual Popover Anchored Right at Clicked Phrase (1-Click Switching!) */}
      {activeHighlight && activeIdx !== null && layout?.mode === "anchored" && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-modal="false"
          aria-label={`Prompt technique ${activeIdx + 1}: ${activeHighlight.label}`}
          style={{
            position: "fixed",
            top: `${layout.top}px`,
            left: `${layout.left}px`,
            width: `${layout.width}px`,
          }}
          className="animate-xray-pop z-50 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_20px_50px_-15px_rgba(31,36,33,0.28)]"
        >
          {/* Directional Pointer Caret pointing directly at the clicked phrase */}
          <span
            aria-hidden="true"
            style={{ left: `${layout.arrowLeft - 7}px` }}
            className={`pointer-events-none absolute h-3.5 w-3.5 rotate-45 border-[var(--border-strong)] bg-[var(--bg-canvas)] ${
              layout.placement === "below"
                ? "-top-[7px] border-t border-l"
                : "-bottom-[7px] border-r border-b"
            }`}
          />
          <div className="overflow-hidden rounded-2xl">{popoverContent}</div>
        </div>
      )}

      {/* MOBILE / SMALL SCREENS (< 768px): Centered / Bottom-Friendly Sheet with Soft Backdrop */}
      {activeHighlight && activeIdx !== null && layout?.mode === "sheet" && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1f2421]/40 p-3 backdrop-blur-[2px] sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Prompt technique ${activeIdx + 1}: ${activeHighlight.label}`}
          onClick={() => closePopover(true)}
        >
          <div
            ref={popoverRef}
            onClick={(e) => e.stopPropagation()}
            className="animate-xray-pop max-h-[84dvh] w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {popoverContent}
          </div>
        </div>
      )}
    </div>
  );
}
