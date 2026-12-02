import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { PutAiToWorkClient } from "@/components/PutAiToWorkClient";

export const metadata: Metadata = {
  title: "Advanced Workflows | Getting Started with AI at Work",
  description:
    "Grow across five outcome-based workflow levels: Scoped Research, Chained Workflows, Project Orchestration, Standing Routines, and Multi-Model Portfolios.",
};

export default function PutAiToWorkPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <PutAiToWorkClient data={data} />
    </Suspense>
  );
}
