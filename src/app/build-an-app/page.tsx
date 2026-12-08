import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { BuildAnAppClient } from "@/components/BuildAnAppClient";

export const metadata: Metadata = {
  title: "Build a Starter App | Getting Started with AI at Work",
  description:
    "Prototype interactive browser tools in Gemini, Claude, or ChatGPT, learn version control and workplace IT guardrails, test optional hosted builders, and know when simple automation wins.",
};

function BuildAnAppLoading() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
        Build a Starter App
      </h1>
      <p role="status" className="mt-3 text-sm text-[var(--ink-secondary)]">
        Loading the course...
      </p>
    </main>
  );
}

export default function BuildAnAppPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={<BuildAnAppLoading />}>
      <BuildAnAppClient data={data} />
    </Suspense>
  );
}
