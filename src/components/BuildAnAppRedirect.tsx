"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const LEGACY_APP_STEP_MAP: Record<string, string> = {
  "artifact-vs-app": "artifact-vs-app",
  "local-vs-cloud": "local-vs-cloud",
  "safety-gear": "safety-gear",
  "example-apps": "example-apps",
  videos: "hosting-practice",
};

export function BuildAnAppRedirect() {
  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const step = params.get("step");
    const mapped =
      step && LEGACY_APP_STEP_MAP[step]
        ? LEGACY_APP_STEP_MAP[step]
        : "artifact-vs-app";
    router.replace(`/learn?part=4&screen=${encodeURIComponent(mapped)}`);
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
        Moved Into the Unified 4-Part Course
      </p>
      <h1 className="mt-2 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
        Opening Part 4: Build Your First Real App…
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
        Building an app is now Part 4 of The Course so every lesson, diagram,
        interactive lab, and video flows in one sequence.
      </p>
      <Link
        href="/learn?part=4&screen=artifact-vs-app"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
      >
        <span>Continue to Part 4</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
