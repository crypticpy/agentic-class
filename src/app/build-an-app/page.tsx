import type { Metadata } from "next";
import { BuildAnAppRedirect } from "@/components/BuildAnAppRedirect";

export const metadata: Metadata = {
  title: "Part 4: Build Your First Real App — Getting Started with AI at Work",
  description:
    "Build Your First Real App is now Part 4 of the unified 4-Part Course.",
};

export default function BuildAnAppPage() {
  return <BuildAnAppRedirect />;
}
