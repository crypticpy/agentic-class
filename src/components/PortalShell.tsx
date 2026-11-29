"use client";

import { useState } from "react";
import type { RecipeItem, ResourceItem, ResourceTrack, SkillAsset } from "@/lib/types";
import { HeaderNav } from "./HeaderNav";
import { HeroSection } from "./HeroSection";
import { AccessSelfCheck } from "./AccessSelfCheck";
import { PlaybookSection } from "./PlaybookSection";
import { BuildingBlocksSection } from "./BuildingBlocksSection";
import { SkillsInventory } from "./SkillsInventory";
import { WorkRecipes } from "./WorkRecipes";
import { LearningLibrary } from "./LearningLibrary";
import { BuzzwordDrawer } from "./BuzzwordDrawer";

interface PortalShellProps {
  skills: SkillAsset[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  recipes: RecipeItem[];
}

export function PortalShell({
  skills,
  tracks,
  resources,
  recipes,
}: PortalShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);

  function openTranslator(term?: string) {
    setHighlightedTerm(term ?? null);
    setDrawerOpen(true);
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <HeaderNav onOpenTranslator={openTranslator} />

      <main>
        <HeroSection onOpenTranslator={openTranslator} />
        <AccessSelfCheck />
        <PlaybookSection onOpenTranslator={openTranslator} />
        <BuildingBlocksSection onOpenTranslator={openTranslator} />
        <SkillsInventory skills={skills} />
        <WorkRecipes recipes={recipes} resources={resources} skills={skills} />
        <LearningLibrary tracks={tracks} resources={resources} />
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-editorial text-sm font-semibold text-[var(--ink-primary)]">
              Getting Started with AI at Work
            </p>
            <p className="mt-1">
              Open-standard{" "}
              <code className="font-mono text-[11px]">SKILL.md</code> bundles ·
              Plain-English workplace field guide · Built for home or office access
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openTranslator()}
              className="font-semibold text-[var(--accent-teal-dark)] hover:underline"
            >
              Buzzword Translator
            </button>
            <a
              href="#top"
              className="font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      <BuzzwordDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        highlightedTerm={highlightedTerm}
      />
    </div>
  );
}
