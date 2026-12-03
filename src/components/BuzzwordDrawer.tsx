"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, RefreshCw, Search, X } from "lucide-react";
import { BUZZWORDS, TOOL_RENAMES } from "@data/portal-content";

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
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) setQuery("");
  }, [open, highlightedTerm]);

  const filteredBuzzwords = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BUZZWORDS;
    return BUZZWORDS.filter((item) =>
      `${item.term} ${item.plainEnglish} ${item.example}`.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredRenames = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOL_RENAMES;
    return TOOL_RENAMES.filter((item) =>
      `${item.oldName} ${item.newName} ${item.note} ${item.since}`.toLowerCase().includes(q)
    );
  }, [query]);

  // While open: stop the page behind from scrolling, and hand focus back on close
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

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
      if (event.key !== "Tab" || !panelRef.current) return;
      // Keep Tab inside the modal
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, highlightedTerm]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2421]/45 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Plain-Language Buzzword Translator"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-2xl"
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
                Plain-language meanings for modern AI, data &amp; app terms
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--ink-secondary)] hover:bg-[var(--bg-warm-tint)]"
            aria-label="Close Buzzword Translator"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-6 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter terms (e.g., Skill, Connector, RACI, XLOOKUP, Truth Table)..."
              aria-label="Filter buzzword terms"
              className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-1.5 pr-8 pl-9 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto px-6 py-5">
          {filteredBuzzwords.length === 0 && filteredRenames.length === 0 ? (
            <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-center text-xs text-[var(--ink-muted)]">
              No matching terms found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filteredBuzzwords.map((item) => {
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
            })
          )}

          {filteredRenames.length > 0 && (
            <div className={filteredBuzzwords.length > 0 ? "pt-3" : ""}>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                <RefreshCw className="h-4 w-4 text-[var(--accent-ochre)]" />
                Renamed tools
              </h3>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Older videos and guides may still use the old name. It&apos;s the
                same tool.
              </p>
              <div className="mt-2.5 space-y-2.5">
                {filteredRenames.map((rename) => (
                  <div
                    key={rename.oldName}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {rename.oldName === "Copilot Notebook"
                        ? "Copilot Notebooks"
                        : rename.oldName}{" "}
                      <span className="font-normal text-[var(--ink-muted)]">→</span>{" "}
                      {rename.newName}
                      <span className="ml-2 text-xs font-medium text-[var(--ink-muted)]">
                        since {rename.since}
                      </span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {rename.note}{" "}
                      <a
                        href={rename.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                      >
                        Source ↗
                      </a>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm-tint)] px-6 py-3.5 text-xs text-[var(--ink-secondary)]">
          Tip: Whenever a new AI term pops up in a meeting, ask: &ldquo;Is that
          a <strong>checklist</strong>, a <strong>folder</strong>, a{" "}
          <strong>keycard</strong>, or a <strong>project manager</strong>?&rdquo;
        </div>
      </div>
    </div>
  );
}
