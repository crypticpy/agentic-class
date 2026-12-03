import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

interface RawLocalOrgProfile {
  organizationName?: unknown;
  approvedTools?: unknown;
  itContactLabel?: unknown;
  itContactUrl?: unknown;
  policyUrl?: unknown;
  note?: unknown;
}

function readStringField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readApprovedToolsField(value: unknown): string {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
      .join(", ");
  }
  return readStringField(value);
}

function loadOrgProfileEnvFallbacks(): Record<string, string> {
  const localProfilePath = path.join(__dirname, "data", "org-profile.local.json");
  let local: RawLocalOrgProfile = {};

  if (fs.existsSync(localProfilePath)) {
    try {
      const raw = fs.readFileSync(localProfilePath, "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        local = parsed as RawLocalOrgProfile;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(
        `Failed to parse data/org-profile.local.json: ${message}`
      );
    }
  }

  const pick = (envVal: string | undefined, fallback: string): string =>
    envVal !== undefined && envVal.trim().length > 0 ? envVal : fallback;

  return {
    NEXT_PUBLIC_ORG_NAME: pick(
      process.env.NEXT_PUBLIC_ORG_NAME,
      readStringField(local.organizationName)
    ),
    NEXT_PUBLIC_ORG_APPROVED_TOOLS: pick(
      process.env.NEXT_PUBLIC_ORG_APPROVED_TOOLS,
      readApprovedToolsField(local.approvedTools)
    ),
    NEXT_PUBLIC_ORG_IT_LABEL: pick(
      process.env.NEXT_PUBLIC_ORG_IT_LABEL,
      readStringField(local.itContactLabel)
    ),
    NEXT_PUBLIC_ORG_IT_URL: pick(
      process.env.NEXT_PUBLIC_ORG_IT_URL,
      readStringField(local.itContactUrl)
    ),
    NEXT_PUBLIC_ORG_POLICY_URL: pick(
      process.env.NEXT_PUBLIC_ORG_POLICY_URL,
      readStringField(local.policyUrl)
    ),
    NEXT_PUBLIC_ORG_NOTE: pick(
      process.env.NEXT_PUBLIC_ORG_NOTE,
      readStringField(local.note)
    ),
  };
}

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const isStaticExport =
  process.env.STATIC_EXPORT === "1" || process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  env: loadOrgProfileEnvFallbacks(),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
