import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearningHubClient } from "@/components/LearningHubClient";

export const metadata: Metadata = {
  title: "Courses & Career Plans | Getting Started with AI at Work",
  description:
    "Role-based starter playlists and career plans, AI certifications, municipal and public-sector playbooks, team-leadership research, books, and a directory of walkthrough videos and written guides.",
};

export default function ResourcesPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <LearningHubClient data={data} />
    </Suspense>
  );
}
