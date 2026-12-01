import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { SkillsPageClient } from "@/components/SkillsPageClient";

export const metadata: Metadata = {
  title: "Starter Prompts & SKILL.md Library | Getting Started with AI at Work",
  description:
    "Copy-paste prompts and open-standard agentskills.io SKILL.md bundles for everyday office workshops, agent teams, and building your first app.",
};

export default function SkillsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <SkillsPageClient data={data} />
    </Suspense>
  );
}
