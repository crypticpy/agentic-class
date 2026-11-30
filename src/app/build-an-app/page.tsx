import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { AppBuilderStepper } from "@/components/AppBuilderStepper";

export const metadata: Metadata = {
  title: "Beyond Artifacts: Build Your First Real App — AI at Work Playbook",
  description:
    "Plain-English guide to moving beyond Claude Artifacts into building real apps: Local vs. Cloud sessions, Git, Virtual Environments, Sandboxes, and two interactive starter app walkthroughs.",
};

export default function BuildAnAppPage() {
  const data = loadPortalData();
  return <AppBuilderStepper data={data} />;
}
