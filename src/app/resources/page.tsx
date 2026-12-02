import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearningHubClient } from "@/components/LearningHubClient";

export const metadata: Metadata = {
  title: "Learning Hub | Getting Started with AI at Work",
  description:
    "Role-based starter playlists, verified AI certifications, municipal and public-sector playbooks, team-leadership research, books, and our 64-resource walkthrough directory.",
};

export default function ResourcesPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <LearningHubClient data={data} />
    </Suspense>
  );
}
