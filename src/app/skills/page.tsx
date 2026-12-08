import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { SkillsPageClient } from "@/components/SkillsPageClient";

export const metadata: Metadata = {
  title: "Reusable Checklists | Getting Started with AI at Work",
  description:
    "52 copy-paste prompts and downloadable reusable checklists for everyday office workshops, multi-step workflows, and starter apps.",
};

function SkillsLoading() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
        Reusable Checklists
      </h1>
      <p role="status" className="mt-3 text-sm text-[var(--ink-secondary)]">
        Loading checklists...
      </p>
    </main>
  );
}

export default function SkillsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={<SkillsLoading />}>
      <SkillsPageClient data={data} />
    </Suspense>
  );
}
