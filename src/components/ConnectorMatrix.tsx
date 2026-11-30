"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Plug } from "lucide-react";
import {
  CONNECTOR_MATRIX_ROWS,
  CONNECTOR_MATRIX_VERIFIED,
  VENDOR_CONNECTOR_DOCS,
  type ConnectorSupport,
} from "@data/connectors-and-ecosystems";

type CategoryFilter =
  | "All"
  | "Files & Docs"
  | "Email & Chat"
  | "Tasks & Code"
  | "Design & Custom";

function badgeClass(status: ConnectorSupport) {
  switch (status) {
    case "Built-in":
      return "bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]";
    case "Official Connector":
      return "bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]";
    case "Via MCP / Admin":
      return "bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]";
    default:
      return "bg-[var(--bg-warm-tint)] text-[var(--ink-secondary)]";
  }
}

export function ConnectorMatrix() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<CategoryFilter>("All");

  const rows =
    category === "All"
      ? CONNECTOR_MATRIX_ROWS
      : CONNECTOR_MATRIX_ROWS.filter((r) => r.category === category);

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-4 text-left shadow-xs transition-colors hover:border-[var(--accent-teal)]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-tint)] text-[var(--accent-teal)]">
            <Plug className="h-4 w-4" />
          </span>
          <span>
            <span className="block font-editorial text-base font-semibold text-[var(--ink-primary)] sm:text-lg">
              Connector Availability Matrix (Copilot vs. Claude vs. ChatGPT vs.
              Gemini)
            </span>
            <span className="block text-xs text-[var(--ink-muted)]">
              Compare which workplace apps connect natively, via official
              connectors, or via IT-managed MCP
            </span>
          </span>
        </span>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
        )}
      </button>

      {open && (
        <div className="mt-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "All",
                  "Files & Docs",
                  "Email & Chat",
                  "Tasks & Code",
                  "Design & Custom",
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    category === cat
                      ? "bg-[var(--ink-primary)] text-white"
                      : "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs text-[var(--ink-muted)]">
              Verified {CONNECTOR_MATRIX_VERIFIED} · Paid/work tiers; admins may
              restrict connectors
            </span>
          </div>

          {/* Desktop Table */}
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[var(--border-subtle)] md:block">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/75 text-[11px] uppercase tracking-wide text-[var(--ink-secondary)]">
                  <th className="px-4 py-3 font-semibold">Workplace App</th>
                  <th className="px-3 py-3 font-semibold">M365 Copilot</th>
                  <th className="px-3 py-3 font-semibold">Claude</th>
                  <th className="px-3 py-3 font-semibold">ChatGPT</th>
                  <th className="px-3 py-3 font-semibold">Gemini</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {rows.map((row) => (
                  <tr key={row.app} className="align-top">
                    <td className="px-4 py-3">
                      <span className="block font-semibold text-[var(--ink-primary)]">
                        {row.app}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--ink-muted)]">
                        {row.plainNote}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(
                          row.copilot
                        )}`}
                      >
                        {row.copilot}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(
                          row.claude
                        )}`}
                      >
                        {row.claude}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(
                          row.chatgpt
                        )}`}
                      >
                        {row.chatgpt}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(
                          row.gemini
                        )}`}
                      >
                        {row.gemini}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="mt-4 grid gap-3 md:hidden">
            {rows.map((row) => (
              <div
                key={row.app}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs"
              >
                <p className="font-semibold text-[var(--ink-primary)]">
                  {row.app}
                </p>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                  {row.plainNote}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
                  <div>
                    <span className="text-[var(--ink-muted)]">Copilot: </span>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-semibold ${badgeClass(
                        row.copilot
                      )}`}
                    >
                      {row.copilot}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Claude: </span>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-semibold ${badgeClass(
                        row.claude
                      )}`}
                    >
                      {row.claude}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">ChatGPT: </span>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-semibold ${badgeClass(
                        row.chatgpt
                      )}`}
                    >
                      {row.chatgpt}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Gemini: </span>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-semibold ${badgeClass(
                        row.gemini
                      )}`}
                    >
                      {row.gemini}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Official Vendor Connector Docs */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">
              Official directories:
            </span>
            {VENDOR_CONNECTOR_DOCS.map((doc) => (
              <a
                key={doc.platform}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
              >
                <span>{doc.platform}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
