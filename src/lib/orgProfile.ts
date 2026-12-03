/**
 * Client-safe organization profile configuration.
 *
 * Reads `NEXT_PUBLIC_ORG_*` environment variables, which can be set directly
 * in `.env.local` / hosting settings or populated automatically at build time
 * from a gitignored `data/org-profile.local.json` file via `next.config.ts`
 * (explicit `NEXT_PUBLIC_ORG_*` env vars always take precedence).
 */
export interface OrgProfile {
  enabled: boolean;
  organizationName: string;
  approvedTools: string[];
  itContactLabel: string;
  itContactUrl: string | null;
  policyUrl: string | null;
  note: string;
}

/**
 * Accepts only `https://` and `mailto:` links so untrusted or accidental
 * protocols (such as `javascript:` or `http:`) are ignored cleanly.
 */
export function sanitizeOrgUrl(raw?: string): string | null {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
    if (parsed.protocol === "mailto:" && parsed.pathname.trim().length > 0) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function parseApprovedTools(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

const organizationName = (process.env.NEXT_PUBLIC_ORG_NAME ?? "").trim();
const approvedTools = parseApprovedTools(
  process.env.NEXT_PUBLIC_ORG_APPROVED_TOOLS
);
const itContactUrl = sanitizeOrgUrl(process.env.NEXT_PUBLIC_ORG_IT_URL);
const rawItLabel = (process.env.NEXT_PUBLIC_ORG_IT_LABEL ?? "").trim();
const itContactLabel = rawItLabel || (itContactUrl ? "IT Contact" : "");
const policyUrl = sanitizeOrgUrl(process.env.NEXT_PUBLIC_ORG_POLICY_URL);
const note = (process.env.NEXT_PUBLIC_ORG_NOTE ?? "").trim();

export const ORG_PROFILE: OrgProfile = {
  enabled: Boolean(organizationName),
  organizationName,
  approvedTools,
  itContactLabel,
  itContactUrl,
  policyUrl,
  note,
};
