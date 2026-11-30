"use client";

import { useState } from "react";
import { Building2, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import type { ResourceItem } from "@/lib/types";

interface PublicSectorCornerProps {
  items: ResourceItem[];
}

export function PublicSectorCorner({
  items: publicSectorItems,
}: PublicSectorCornerProps) {
  const [showPublicSector, setShowPublicSector] = useState(false);

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setShowPublicSector((prev) => !prev)}
        aria-expanded={showPublicSector}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-4 text-left shadow-xs transition-colors hover:border-[var(--accent-teal)]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
            <Building2 className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-editorial text-lg font-semibold text-[var(--ink-primary)]">
              Working in City Government or a Regulated Agency?
            </span>
            <span className="block text-xs text-[var(--ink-muted)]">
              Helpful public-sector links: InnovateUS training, Microsoft
              Government Cloud guidance, AI in City Work, and Texas DIR rules
            </span>
          </span>
        </span>
        {showPublicSector ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
        )}
      </button>

      {showPublicSector && (
        <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <p className="text-sm text-[var(--ink-secondary)]">
            Public-sector and regulated teams often work in Microsoft Government
            Community Cloud (GCC) environments, where live app connectors roll
            out more slowly. Plain-text{" "}
            <strong className="text-[var(--ink-primary)]">SKILL.md</strong>{" "}
            checklists and exported file snapshots work safely right away, even
            before live connectors are turned on.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {publicSectorItems.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 hover:border-[var(--accent-teal)]"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-teal-dark)]">
                    {item.format} · {item.creator}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)] group-hover:underline">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {item.why}
                  </p>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
