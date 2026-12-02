import { Suspense } from "react";
import type { Metadata } from "next";
import { FieldGuideClient } from "@/components/FieldGuideClient";

export const metadata: Metadata = {
  title: "Lead, Govern & Understand AI | Getting Started with AI at Work",
  description:
    "Practical governance lanes, vendor and data checks, manager habits for AI-ready teams, and plain-English mental models for modern AI systems.",
};

export default function FieldGuidePage() {
  return (
    <Suspense fallback={null}>
      <FieldGuideClient />
    </Suspense>
  );
}
