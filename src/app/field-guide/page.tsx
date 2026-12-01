import { Suspense } from "react";
import type { Metadata } from "next";
import { FieldGuideClient } from "@/components/FieldGuideClient";

export const metadata: Metadata = {
  title: "The Field Guide | Getting Started with AI at Work",
  description:
    "Plain-English explanations of orchestrators, fleets, swarms, and multi-model tools, with honest guidance on what is worth using and a Teach-Me prompt on every page.",
};

export default function FieldGuidePage() {
  return (
    <Suspense fallback={null}>
      <FieldGuideClient />
    </Suspense>
  );
}
