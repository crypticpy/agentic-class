"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PortalData } from "@/lib/portalData";
import { useLearningProgress } from "@/lib/useLearningProgress";
import { SiteFrame } from "./SiteFrame";
import { SkillsInventory } from "./SkillsInventory";

interface SkillsPageClientProps {
  data: PortalData;
}

export function SkillsPageClient({ data }: SkillsPageClientProps) {
  const { state, hydrated } = useLearningProgress();
  const [focusedSkillSlug, setFocusedSkillSlug] = useState<string | null>(null);

  const totalLessons = data.paths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.length, 0),
    0
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const skill = params.get("skill");
    if (skill) {
      setFocusedSkillSlug(skill);
      setTimeout(() => {
        document
          .getElementById(`skill-${skill}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }, []);

  return (
    <SiteFrame
      progressState={state}
      hydrated={hydrated}
      totalLessons={totalLessons}
    >
      {() => (
        <div>
          <SkillsInventory
            skills={data.skills}
            selectedTierId={state.selectedTierId}
            focusedSkillSlug={focusedSkillSlug}
          />

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
              <Link
                href="/projects?step=recipes"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-terracotta)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Work Recipes</span>
              </Link>
              <Link
                href="/build-an-app"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-teal)] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-teal-dark)]"
              >
                <span>Next: Build Your First Real App</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </SiteFrame>
  );
}
