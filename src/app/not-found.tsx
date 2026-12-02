import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Compass,
  FolderCog,
  GraduationCap,
  Hammer,
  Library,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 py-16 text-[var(--ink-primary)]">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-warm-tint)] text-[var(--accent-terracotta)]">
          <Compass className="h-6 w-6" />
        </span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Page Not Found
        </p>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)]">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          The link may be outdated or mistyped. Jump right back into any part of
          Getting Started with AI at Work below.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-terracotta-dark)]"
          >
            <span>Go to Home</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Core Course</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <Hammer className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span>Work Recipes</span>
          </Link>
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <Wrench className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Reusable Checklists</span>
          </Link>
          <Link
            href="/put-ai-to-work"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <BriefcaseBusiness className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Advanced Workflows</span>
          </Link>
          <Link
            href="/build-an-app"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <Code2 className="h-3.5 w-3.5 text-[var(--accent-teal-dark)]" />
            <span>Build a Starter App</span>
          </Link>
          <Link
            href="/build-bigger-projects"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <FolderCog className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span>Folder Tools</span>
          </Link>
          <Link
            href="/field-guide"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Lead &amp; Govern</span>
          </Link>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          >
            <Library className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span>Learning Hub</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
