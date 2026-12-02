import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { BuildAnAppClient } from "@/components/BuildAnAppClient";

export const metadata: Metadata = {
  title: "Build a Starter App | Getting Started with AI at Work",
  description:
    "Prototype interactive browser tools in Gemini, Claude, or ChatGPT, learn version control and workplace IT guardrails, test optional hosted builders, and know when simple automation wins.",
};

export default function BuildAnAppPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <BuildAnAppClient data={data} />
    </Suspense>
  );
}
