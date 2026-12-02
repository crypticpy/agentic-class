import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { SkillsPageClient } from "@/components/SkillsPageClient";

export const metadata: Metadata = {
  title: "Reusable Checklists | Getting Started with AI at Work",
  description:
    "41 copy-paste prompts and downloadable reusable checklists for everyday office workshops, multi-step workflows, and starter apps.",
};

export default function SkillsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <SkillsPageClient data={data} />
    </Suspense>
  );
}
