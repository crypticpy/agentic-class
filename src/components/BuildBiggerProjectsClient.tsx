"use client";

import { BRIDGE_SECTION } from "@data/build-bigger-projects";
import type { PortalData } from "@/lib/portalData";
import { GuidedSectionPlayer } from "./GuidedSectionPlayer";

export function BuildBiggerProjectsClient({ data }: { data: PortalData }) {
  return <GuidedSectionPlayer section={BRIDGE_SECTION} data={data} />;
}
