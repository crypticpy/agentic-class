import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearnPageClient } from "@/components/LearnPageClient";

export const metadata: Metadata = {
  title: "Guided Self-Paced Learning Paths — Getting Started with AI at Work",
  description:
    "Self-paced YouTube lessons with 10–20 minute Green-data practice exercises, downloadable practice files, worked examples, and saved browser progress.",
};

export default function LearnPage() {
  const data = loadPortalData();
  return <LearnPageClient data={data} />;
}
