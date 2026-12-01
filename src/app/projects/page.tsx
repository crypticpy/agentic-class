import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { ProjectsStepper } from "@/components/ProjectsStepper";

export const metadata: Metadata = {
  title: "Work Recipes & Use Case Catalog | Getting Started with AI at Work",
  description:
    "19 practical 4-step office workshops across 6 categories (budgets, spreadsheets, surveys, vendor quotes, PMO trackers, meeting logs, training hubs, and events) with safe practice files and data-handling habits.",
};

export default function ProjectsPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <ProjectsStepper data={data} />
    </Suspense>
  );
}
