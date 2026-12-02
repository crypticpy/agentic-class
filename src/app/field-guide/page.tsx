import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { FieldGuideClient } from "@/components/FieldGuideClient";

export const metadata: Metadata = {
  title: "Lead & Govern AI Playbook | Getting Started with AI at Work",
  description:
    "A 10-module leadership and governance playbook with 10 ready-to-use templates covering human-first adoption, live workshops, risk vs. value matrices, license and token costs, vendor checks, IT approvals, and ongoing two-level maintenance, plus a plain-language AI Concepts Field Guide.",
};

export default function FieldGuidePage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <FieldGuideClient templates={data.templates} skills={data.skills} />
    </Suspense>
  );
}
