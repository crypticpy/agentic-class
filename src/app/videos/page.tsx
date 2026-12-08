import { Suspense } from "react";
import type { Metadata } from "next";
import { loadPortalData } from "@/lib/portalData";
import { VideoLibraryClient } from "@/components/VideoLibraryClient";
import { VIDEO_ENTRY_MIX } from "@data/video-library";

export const metadata: Metadata = {
  title: "Video Directory | Getting Started with AI at Work",
  description: `Browse ${VIDEO_ENTRY_MIX} for learning AI at work, plus course walkthrough videos and 30-day starter watch packs.`,
};

export default function VideosPage() {
  const data = loadPortalData();
  return (
    <Suspense fallback={null}>
      <VideoLibraryClient resources={data.resources} tracks={data.tracks} />
    </Suspense>
  );
}
