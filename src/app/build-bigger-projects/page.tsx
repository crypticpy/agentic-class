import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { BuildBiggerProjectsClient } from "@/components/BuildBiggerProjectsClient";

export const metadata: Metadata = {
  title: "Build Bigger Projects | Getting Started with AI at Work",
  description:
    "The step after Put AI to Work: use Claude Code, Codex or Antigravity on your own computer to build a small project properly, with a plan, small steps, a way back and checks you run yourself.",
};

export default function BuildBiggerProjectsPage() {
  const data = loadPortalData();
  return <BuildBiggerProjectsClient data={data} />;
}
