import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { PutAiToWorkClient } from "@/components/PutAiToWorkClient";

export const metadata: Metadata = {
  title: "Put AI to Work | Getting Started with AI at Work",
  description:
    "Take the next step after the course: put AI to work like a teammate across five levels from Client to Director, with orchestrators, agent teams, and multi-model workflows.",
};

export default function PutAiToWorkPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <PutAiToWorkClient data={data} />
    </Suspense>
  );
}
