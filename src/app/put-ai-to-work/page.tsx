import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { PutAiToWorkClient } from "@/components/PutAiToWorkClient";

export const metadata: Metadata = {
  title: "Advanced Workflows | Getting Started with AI at Work",
  description:
    "Grow across five levels of AI delegation: 1-to-1 Chat, Multi-Step Workflows, Single Agent, Orchestrator & Sub-Agents, and Fleets.",
};

export default function PutAiToWorkPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <PutAiToWorkClient data={data} />
    </Suspense>
  );
}
