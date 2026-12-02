import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { BuildBiggerProjectsClient } from "@/components/BuildBiggerProjectsClient";

export const metadata: Metadata = {
  title: "Folder-Based AI Tools | Getting Started with AI at Work",
  description:
    "Carry your scoping, orchestration, and verification habits into folder-based AI tools like Claude Code, Codex, and Antigravity using safe sample data.",
};

export default function BuildBiggerProjectsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <BuildBiggerProjectsClient data={data} />
    </Suspense>
  );
}
