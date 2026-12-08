import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { FieldGuideClient } from "@/components/FieldGuideClient";

export const metadata: Metadata = {
  title: "Lead & Govern AI Playbook | Getting Started with AI at Work",
  description:
    "A 10-module leadership and governance playbook with 10 ready-to-use templates covering human-first adoption, live workshops, risk vs. value matrices, license and token costs, vendor checks, IT approvals, and shared team and IT maintenance, plus a plain-language AI Concepts Field Guide.",
};

function FieldGuideLoading() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
        Lead &amp; Govern
      </h1>
      <p role="status" className="mt-3 text-sm text-[var(--ink-secondary)]">
        Loading the playbook...
      </p>
    </main>
  );
}

export default function FieldGuidePage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={<FieldGuideLoading />}>
      <FieldGuideClient templates={data.templates} skills={data.skills} />
    </Suspense>
  );
}
