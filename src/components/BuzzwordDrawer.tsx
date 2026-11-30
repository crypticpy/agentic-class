"use client";

import { useEffect, useRef } from "react";
import { BookOpen, X } from "lucide-react";
import { BUZZWORDS } from "@data/portal-content";

interface BuzzwordDrawerProps {
  open: boolean;
  onClose: () => void;
  highlightedTerm?: string | null;
}

export function BuzzwordDrawer({
  open,
  onClose,
  highlightedTerm,
}: BuzzwordDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const highlightedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    if (highlightedTerm && highlightedRef.current) {
      highlightedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, highlightedTerm]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1f2421]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Plain-English Buzzword Translator"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[var(--accent-teal)]" />
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                Buzzword Translator
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Plain-English meanings for modern AI &amp; app terms
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-teal)]"
            aria-label="Close Buzzword Translator"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto px-6 py-5">
          {BUZZWORDS.map((item) => {
            const isHighlighted = Boolean(
              highlightedTerm &&
                item.term.toLowerCase().includes(highlightedTerm.toLowerCase())
            );
            return (
              <div
                key={item.term}
                ref={isHighlighted ? highlightedRef : undefined}
                className={`rounded-xl border p-4 ${
                  isHighlighted
                    ? "border-[var(--accent-terracotta)] bg-[var(--bg-amber-tint)] ring-1 ring-[var(--accent-terracotta)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {item.term}
                  </span>
                  <span className="rounded-full bg-[var(--bg-sage-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-teal-dark)]">
                    = {item.plainEnglish}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.example}
                </p>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)] px-6 py-3.5 text-xs text-[var(--ink-secondary)]">
          Tip: Whenever a new AI term pops up in a meeting, ask: &ldquo;Is that
          a <strong>checklist</strong>, a <strong>folder</strong>, a{" "}
          <strong>keycard</strong>, or a <strong>project manager</strong>?&rdquo;
        </div>
      </aside>
    </div>
  );
}
