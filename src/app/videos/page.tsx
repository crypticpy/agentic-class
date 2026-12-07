import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { VideoLibraryClient } from "@/components/VideoLibraryClient";

export const metadata: Metadata = {
  title: "Video Directory | Getting Started with AI at Work",
  description:
    "Browse 69 vetted AI YouTube channels, official vendor academies, and open university lecture series, plus course walkthrough videos and 30-day starter watch packs.",
};

export default function VideosPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <VideoLibraryClient resources={data.resources} tracks={data.tracks} />
    </Suspense>
  );
}
