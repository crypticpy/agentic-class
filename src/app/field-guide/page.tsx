import type { Metadata } from "next";
import { FieldGuideClient } from "@/components/FieldGuideClient";

export const metadata: Metadata = {
  title: "The Field Guide | Getting Started with AI at Work",
  description:
    "Plain-English explanations of agents, sub-agents, orchestration, fleets and the tools built around them, each with a prompt that has your own AI teach you the rest.",
};

export default function FieldGuidePage() {
  return <FieldGuideClient />;
}
