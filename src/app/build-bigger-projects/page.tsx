import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { BuildBiggerProjectsClient } from "@/components/BuildBiggerProjectsClient";

export const metadata: Metadata = {
  title: "Build Bigger Projects | Getting Started with AI at Work",
  description:
    "The step after Put AI to Work: carry your Orchestrator, Manager, and Director habits into Claude Code, Codex, Antigravity, and multi-model builders with made-up data.",
};

export default function BuildBiggerProjectsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <BuildBiggerProjectsClient data={data} />
    </Suspense>
  );
}
