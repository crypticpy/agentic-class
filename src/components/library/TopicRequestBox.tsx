"use client";

import { useState } from "react";
import { Github, Mail, MessageSquarePlus } from "lucide-react";

const FEEDBACK_EMAIL =
  process.env.NEXT_PUBLIC_FEEDBACK_EMAIL || "info@aboveearthproductions.com";
const GITHUB_REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ||
  "https://github.com/crypticpy/agentic-class";

export function TopicRequestBox() {
  const [topicTitle, setTopicTitle] = useState("");
  const [topicDetails, setTopicDetails] = useState("");

  const encodedSubject = encodeURIComponent(
    `[AI at Work Playbook] Topic Request: ${topicTitle.trim() || "New Idea"}`
  );
  const encodedBody = encodeURIComponent(
    [
      `Topic or Workflow Requested: ${topicTitle.trim() || "(describe topic)"}`,
      "",
      `Details / Team Context:`,
      topicDetails.trim() || "(What tool or everyday task would help most?)",
      "",
      "Submitted from the Getting Started with AI at Work playbook.",
    ].join("\n")
  );

  const mailtoHref = `mailto:${FEEDBACK_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
  const githubIssueHref = `${GITHUB_REPO_URL}/issues/new?title=${encodedSubject}&body=${encodedBody}&labels=topic-request`;

  return (
    <div className="editorial-card mt-8 p-6 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta)]">
            <MessageSquarePlus className="h-4 w-4" />
            <span>Request a Topic or Recipe</span>
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-[var(--ink-primary)]">
            What everyday task should we add next?
          </h3>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Want a new Work Recipe, a Connector Availability Matrix, or a
            starter{" "}
            <code className="font-mono text-xs">SKILL.md</code> for your
            department? Send a quick note via email or open a pre-filled
            GitHub Issue.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div>
            <label
              htmlFor="topic-title"
              className="block text-xs font-semibold text-[var(--ink-secondary)]"
            >
              Topic or workflow idea
            </label>
            <input
              id="topic-title"
              type="text"
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              placeholder="e.g., Grant proposal review skill, Meeting minutes to action tracker..."
              className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)]"
            />
          </div>

          <div>
            <label
              htmlFor="topic-details"
              className="block text-xs font-semibold text-[var(--ink-secondary)]"
            >
              Context or tools your team uses (optional)
            </label>
            <textarea
              id="topic-details"
              rows={2}
              value={topicDetails}
              onChange={(e) => setTopicDetails(e.target.value)}
              placeholder="e.g., We use unlicensed Microsoft 365 Copilot Chat and Excel..."
              className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-teal)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-terracotta-dark)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Send via Email</span>
            </a>

            <a
              href={githubIssueHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal-dark)]"
            >
              <Github className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Open GitHub Issue</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
