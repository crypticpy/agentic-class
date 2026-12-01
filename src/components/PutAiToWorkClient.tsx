"use client";

import { WORK_SECTION } from "@data/put-ai-to-work";
import type { PortalData } from "@/lib/portalData";
import { GuidedSectionPlayer } from "./GuidedSectionPlayer";

export function PutAiToWorkClient({ data }: { data: PortalData }) {
  return <GuidedSectionPlayer section={WORK_SECTION} data={data} />;
}
