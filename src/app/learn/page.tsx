import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearnPageClient } from "@/components/LearnPageClient";

export const metadata: Metadata = {
  title: "Core Course (3 Parts) | Getting Started with AI at Work",
  description:
    "A calm, self-paced 3-part core course moving from data safety and everyday foundations to real office documents, dashboards, flyers, and reusable checklists.",
};

export default function LearnPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <LearnPageClient data={data} />
    </Suspense>
  );
}
