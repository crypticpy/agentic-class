import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { ProjectsStepper } from "@/components/ProjectsStepper";

export const metadata: Metadata = {
  title: "Master AI Projects — Getting Started with AI at Work",
  description:
    "Step screen-by-screen through Access Self-Check, the 6-Stage AI Project Playbook, Modern Building Blocks, and 4 Everyday Work Recipes.",
};

export default function ProjectsPage() {
  const data = loadPortalData();
  return <ProjectsStepper data={data} />;
}
