import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { ProjectsStepper } from "@/components/ProjectsStepper";

export const metadata: Metadata = {
  title: "Work Recipes — Getting Started with AI at Work",
  description:
    "Copy-and-go step-by-step desk walkthroughs for a mini-app plan, KPI dashboard, staff training handout, and 5-second event flyer.",
};

export default function ProjectsPage() {
  const data = loadPortalData();
  return <ProjectsStepper data={data} />;
}
