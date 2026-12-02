"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListTree,
  Scale,
  Telescope,
  Wrench,
} from "lucide-react";
import {
  GUIDE_CHAPTERS,
  GUIDE_CHECKED_ON,
  GUIDE_ENTRIES,
  GUIDE_ENTRY_TOTAL,
  GUIDE_ROUTE,
  buildTeachPrompt,
  chapterForEntry,
  guideProgressKey,
} from "@data/field-guide";
import { copyText } from "@/lib/clipboard";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";

/** The Field Guide: an index of ideas and tools, and one page per entry. */
export function FieldGuideClient() {
  const { state, hydrated, toggleAppStep } = useLearningProgress();
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const didMountRef = useRef(false);

  // Sync with Next.js URL params (covers breadcrumbs, top nav links, and Back/Forward)
  useEffect(() => {
    setActiveId(
      topicParam && GUIDE_ENTRIES.some((e) => e.id === topicParam)
        ? topicParam
        : null
    );
    setCopied(false);
  }, [topicParam]);

  useEffect(() => {
    function onPopState() {
      const wanted = new URLSearchParams(window.location.search).get("topic");
      setActiveId(
        wanted && GUIDE_ENTRIES.some((e) => e.id === wanted) ? wanted : null
      );
      setCopied(false);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [activeId]);

  function open(id: string | null) {
    if (id === activeId) return;
    setActiveId(id);
    setCopied(false);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("topic", id);
    else url.searchParams.delete("topic");
    window.history.pushState(null, "", url.toString());
  }

  const isRead = (id: string) =>
    state.completedAppSteps.includes(guideProgressKey(id));
  const readCount = GUIDE_ENTRIES.filter((e) => isRead(e.id)).length;

  const index = activeId
    ? GUIDE_ENTRIES.findIndex((e) => e.id === activeId)
    : -1;
  const entry = index >= 0 ? GUIDE_ENTRIES[index] : null;
  const chapter = entry ? chapterForEntry(entry.id) : null;
  const prev = index > 0 ? GUIDE_ENTRIES[index - 1] : null;
  const next =
    index >= 0 && index < GUIDE_ENTRIES.length - 1
      ? GUIDE_ENTRIES[index + 1]
      : null;
  const checkedLabel = new Date(
    `${GUIDE_CHECKED_ON}T12:00:00`
  ).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <SiteFrame
      breadcrumbs={
        entry && chapter
          ? [
              { label: "Home", href: "/" },
              { label: "Lead & Govern", href: GUIDE_ROUTE },
              { label: chapter.title },
              { label: entry.title },
            ]
          : [{ label: "Home", href: "/" }, { label: "Lead & Govern" }]
      }
      progressState={state}
      hydrated={hydrated}
      hideProgressBar
    >
      {({ openTranslator }) => (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
          {!entry && (
            <>
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    Leadership, Governance &amp; Field Guide · Plain-English Briefings
                  </p>
                  <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                    Lead, Govern &amp; Understand AI
                  </h1>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    Start with practical governance lanes, procurement checks,
                    and team-leadership habits, or explore plain-English
                    explanations of modern AI concepts. Every page stands alone
                    with zero coding steps and ends with a Teach-Me prompt you
                    can run in your own AI workspace.
                  </p>
                  <button
                    type="button"
                    onClick={() => openTranslator()}
                    className="mt-3 text-xs font-semibold text-[var(--accent-teal-dark)] underline underline-offset-4 hover:opacity-80"
                  >
                    Want a quick plain-English lookup? Open Buzzwords →
                  </button>
                </div>
                <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-sm md:col-span-5">
                  <Image
                    src="/images/guide-leading-governance.webp"
                    alt="Four pillars for leading and governing AI at work: Value Check, Data Tiers, Safe Sandbox, and Human Sign-Off."
                    width={1376}
                    height={768}
                    priority
                    className="h-auto w-full rounded-xl"
                  />
                </figure>
              </div>

              {/* Leadership & Rollout Quick-Start Strip */}
              <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-sage-tint)]/75 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                    Sponsoring a rollout or managing a team? Start here
                  </p>
                  <span className="text-xs text-[var(--ink-muted)]">
                    Direct briefings &amp; playbooks
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => open("leading-and-governing-ai")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-4 py-2 text-white hover:bg-[var(--accent-teal-dark)]"
                  >
                    <span>Governance Lanes &amp; Vendor Checks</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => open("leading-an-ai-ready-team")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Leading an AI-Ready Team</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => open("before-real-work")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                  >
                    <span>6-Question IT Intake</span>
                  </button>
                  <Link
                    href="/resources?tab=playbooks&role=executive"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Municipal &amp; Team Playbooks →</span>
                  </Link>
                  <Link
                    href="/resources?role=manager"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--accent-teal-dark)] hover:border-[var(--accent-teal)]"
                  >
                    <span>Role Starter Playlists →</span>
                  </Link>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                  How to use these briefings
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Read in any order (most take 5 to 7 minutes). Every page ends
                  with a self-contained Teach-Me prompt you can paste into
                  Copilot, ChatGPT, Claude, or Gemini to explore how the topic
                  applies to your specific unit.
                </p>
              </div>

              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                {hydrated ? readCount : 0} of {GUIDE_ENTRY_TOTAL} briefings
                marked read · Reviewed {checkedLabel}
              </p>

              {GUIDE_CHAPTERS.map((c) => {
                const cardGrid = (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {c.entries.map((e) => (
                      <li key={e.id}>
                        <button
                          type="button"
                          onClick={() => open(e.id)}
                          className="editorial-card flex h-full w-full flex-col p-4 text-left transition-colors hover:border-[var(--accent-teal)]"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="font-editorial text-base font-semibold text-[var(--ink-primary)]">
                              {e.title}
                            </span>
                            {hydrated && isRead(e.id) && (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                            )}
                          </span>
                          <span className="mt-0.5 text-xs font-semibold text-[var(--accent-terracotta-dark)]">
                            {e.plain}
                          </span>
                          <span className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {e.oneLine}
                          </span>
                          <span className="mt-2 text-xs text-[var(--ink-muted)]">
                            About {e.minutes} minutes
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                );

                if (c.id === "tools") {
                  return (
                    <details
                      key={c.id}
                      className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <summary className="cursor-pointer font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                        {c.title} ({c.entries.length} briefings)
                      </summary>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                        {c.summary}
                      </p>
                      {cardGrid}
                    </details>
                  );
                }

                return (
                  <section key={c.id} className="mt-8">
                    <h2 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                      {c.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      {c.summary}
                    </p>
                    {cardGrid}
                  </section>
                );
              })}
            </>
          )}

          {entry && chapter && (
            <article>
              <button
                type="button"
                onClick={() => open(null)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-teal-dark)] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All pages</span>
              </button>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {chapter.title} · About {entry.minutes} minutes
              </p>
              <h1 className="mt-1 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
                {entry.title}
              </h1>
              <p className="mt-2 inline-block rounded-full bg-[var(--bg-warm-tint)] px-3 py-1 text-sm font-semibold text-[var(--ink-primary)]">
                {entry.plain}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-[var(--ink-secondary)]">
                {entry.oneLine}
              </p>

              <Block icon={<Lightbulb className="h-4 w-4" />} title="The idea">
                <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {entry.explain.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {entry.image && (
                  <figure className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <Image
                      src={entry.image.src}
                      alt={entry.image.alt}
                      width={1376}
                      height={768}
                      className="h-auto w-full rounded-xl"
                    />
                  </figure>
                )}
              </Block>

              <Block
                icon={<ListTree className="h-4 w-4" />}
                title={entry.partsTitle}
              >
                <ol className="grid gap-2 sm:grid-cols-2">
                  {entry.parts.map((part, i) => (
                    <li
                      key={part.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">
                        <span className="mr-1.5 text-[var(--accent-terracotta)]">
                          {i + 1}
                        </span>
                        {part.name}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {part.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block
                icon={<Telescope className="h-4 w-4" />}
                title={entry.example.title}
              >
                <div className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {entry.example.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Block>

              <Block
                icon={<Scale className="h-4 w-4" />}
                title="When it's worth it (and when to skip it)"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--safety-green-ink)]">
                      Use it when
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {entry.reachFor.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-terracotta-dark)]">
                      Skip it when
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {entry.leaveIt.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Block>

              {entry.tools && entry.tools.length > 0 && (
                <Block
                  icon={<Wrench className="h-4 w-4" />}
                  title={
                    entry.id === "leading-and-governing-ai" ||
                    entry.id === "leading-an-ai-ready-team"
                      ? "Frameworks, research & programs"
                      : "Tools you may hear about"
                  }
                >
                  {entry.toolsNote && (
                    <p className="mb-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {entry.toolsNote}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {entry.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed"
                      >
                        <p className="text-[var(--ink-primary)]">
                          <strong className="font-semibold">{tool.name}</strong>{" "}
                          <span className="text-[var(--ink-muted)]">
                            · {tool.maker}
                          </span>
                          {!tool.verified && (
                            <span className="ml-2 rounded-full bg-[var(--bg-amber-tint)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                              Not confirmed
                            </span>
                          )}
                        </p>
                        <p className="text-[var(--ink-secondary)]">{tool.what}</p>
                        <p className="text-[var(--ink-secondary)]">
                          <strong className="font-semibold text-[var(--ink-primary)]">
                            What you need:
                          </strong>{" "}
                          {tool.needs}{" "}
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whitespace-nowrap font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                          >
                            Official site ↗
                          </a>
                        </p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-[var(--ink-muted)]">
                    {entry.id === "leading-and-governing-ai" ||
                    entry.id === "leading-an-ai-ready-team"
                      ? `Naming a framework, study, or program here is for orientation, not an endorsement. Confirm legal or policy requirements with your organization's counsel and IT security team. Checked ${checkedLabel}.`
                      : `Naming a tool here is not a recommendation, and none of these are approved for work use unless your IT team says so. Checked ${checkedLabel}. These tools change quickly.`}
                  </p>
                </Block>
              )}

              <Block
                icon={<GraduationCap className="h-4 w-4" />}
                title="Have your AI teach you"
                tone="amber"
              >
                <p className="mb-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Paste this into the AI tool you already use. It will ask
                  what you know, teach in small pieces, and check your
                  understanding along the way.
                </p>
                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-secondary)]">
                      Teach-me prompt
                    </p>
                    <button
                      type="button"
                      onClick={async () => {
                        if (await copyText(buildTeachPrompt(entry))) {
                          setCopied(true);
                          window.setTimeout(() => setCopied(false), 2000);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-teal)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap px-4 py-3 font-sans text-sm leading-relaxed text-[var(--ink-primary)] print:max-h-none print:overflow-visible">
                    {buildTeachPrompt(entry)}
                  </pre>
                </div>
              </Block>

              <Block
                icon={<HelpCircle className="h-4 w-4" />}
                title="Questions to ask yourself"
              >
                <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {entry.askYourself.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </Block>

              {entry.related.length > 0 && (
                <div className="mt-6 text-sm">
                  <p className="font-semibold text-[var(--ink-primary)]">
                    Related lessons and pages
                  </p>
                  <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {entry.related.map((link) => {
                      const guideMatch = link.href.match(
                        /^\/field-guide\?topic=([a-z0-9-]+)$/
                      );
                      return (
                        <li key={link.href}>
                          {guideMatch ? (
                            <button
                              type="button"
                              onClick={() => open(guideMatch[1])}
                              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                            >
                              {link.label}
                            </button>
                          ) : (
                            <Link
                              href={link.href}
                              className="font-semibold text-[var(--accent-teal-dark)] underline underline-offset-2"
                            >
                              {link.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                <button
                  type="button"
                  onClick={() => open(prev ? prev.id : null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span>{prev ? `Back: ${prev.title}` : "All Field Guide pages"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleAppStep(guideProgressKey(entry.id))}
                  aria-pressed={isRead(entry.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
                    isRead(entry.id)
                      ? "border border-[var(--accent-teal)] bg-[var(--bg-sage-tint)] text-[var(--ink-primary)]"
                      : "bg-[var(--accent-teal)] text-white hover:bg-[var(--accent-teal-dark)]"
                  }`}
                >
                  <Check className="h-4 w-4" />
                  <span>{isRead(entry.id) ? "Marked read" : "Mark as read"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => open(next ? next.id : null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
                >
                  <span>{next ? `Next: ${next.title}` : "All Field Guide pages"}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </article>
          )}
        </div>
      )}
    </SiteFrame>
  );
}

function Block({
  icon,
  title,
  tone = "plain",
  children,
}: {
  icon: ReactNode;
  title: string;
  tone?: "plain" | "amber";
  children: ReactNode;
}) {
  return (
    <section
      className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
        tone === "amber"
          ? "border-[var(--border-strong)] bg-[var(--bg-amber-tint)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      }`}
    >
      <h2 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[var(--ink-primary)]">
        <span className="text-[var(--accent-teal)]">{icon}</span>
        <span>{title}</span>
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
