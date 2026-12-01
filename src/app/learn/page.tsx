import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { LearnPageClient } from "@/components/LearnPageClient";

export const metadata: Metadata = {
  title: "The 4-Part Course | Getting Started with AI at Work",
  description:
    "One sequential, page-by-page course moving from setup and data safety to everyday office work, building blocks, reusable skills, and building your first real app.",
};

export default function LearnPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <LearnPageClient data={data} />
    </Suspense>
  );
}
