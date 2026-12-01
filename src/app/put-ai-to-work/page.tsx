import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { PutAiToWorkClient } from "@/components/PutAiToWorkClient";

export const metadata: Metadata = {
  title: "Put AI to Work | Getting Started with AI at Work",
  description:
    "The next step after the course: move from single tasks to research assignments, consulting-style engagements and agent teams, mostly in the AI tool you already use.",
};

export default function PutAiToWorkPage() {
  const data = loadPortalData();
  return <PutAiToWorkClient data={data} />;
}
