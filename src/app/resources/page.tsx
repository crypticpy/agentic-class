import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearningHubClient } from "@/components/LearningHubClient";

export const metadata: Metadata = {
  title: "External Learning Hub | Getting Started with AI at Work",
  description:
    "Curated external certifications, structured courses, books, trusted voices, public-sector governance guidance, and our verified video and guide directory.",
};

export default function ResourcesPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <LearningHubClient data={data} />
    </Suspense>
  );
}
