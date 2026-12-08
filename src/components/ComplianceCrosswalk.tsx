import { ChevronDown, Globe, Scale, ShieldCheck } from "lucide-react";

interface CrosswalkRow {
  id: string;
  framework: string;
  scope: string;
  laneBadge: string;
  tierTone: "green" | "yellow" | "red" | "mixed";
  mapping: string;
  guardrail: string;
}

const CROSSWALK_ROWS: CrosswalkRow[] = [
  {
    id: "iso-42001",
    framework: "ISO/IEC 42001",
    scope: "International AI Management System",
    laneBadge: "Lanes 1 to 3 (Everyday Safe, Embedded Vendor, Connected & Shared)",
    tierTone: "mixed",
    mapping:
      "Maps across Lane 1: Everyday Safe, Lane 2: Embedded Vendor, and Lane 3: Connected & Shared through a documented AI inventory, risk assessment, human oversight checkpoints, and recurring management review.",
    guardrail:
      "Keep an up-to-date tool inventory and review cycle across Modules 7, 9, and 10.",
  },
  {
    id: "eu-ai-act",
    framework: "EU AI Act Risk Tiers",
    scope: "European Union AI Regulation",
    laneBadge: "Lane 1 → Minimal/Limited · Lane 3 → High-Risk",
    tierTone: "yellow",
    mapping:
      "Lane 1: Everyday Safe generally lines up with Minimal and Limited Risk uses (with transparency disclosures). Lane 2: Embedded Vendor usually calls for vendor transparency checks, while Lane 3: Connected & Shared and the Hard Risk Gate can fall under High-Risk systems, which typically require formal conformity checks and human oversight.",
    guardrail:
      "Explicitly exclude Prohibited AI practices; never deploy biometric categorization, social scoring, or manipulative uses.",
  },
  {
    id: "ferpa",
    framework: "Education (FERPA)",
    scope: "K-12 & Higher Education",
    laneBadge: "Red / Restricted · Lane 3: Connected & Shared",
    tierTone: "red",
    mapping:
      "Student education records belong in the Red/restricted data tier and stay outside Lane 1: Everyday Safe chat tools; any institutional tool handling records typically needs Lane 2: Embedded Vendor or Lane 3: Connected & Shared contract clearance.",
    guardrail:
      "Never paste identifiable student names, IDs, grades, or counseling notes into unapproved chat tools.",
  },
  {
    id: "hipaa",
    framework: "Healthcare-Adjacent (HIPAA / BAA)",
    scope: "Health, Clinics & Benefits Admin",
    laneBadge: "Red / Restricted · Lane 3: Connected & Shared only",
    tierTone: "red",
    mapping:
      "Protected Health Information (PHI) typically requires a signed Business Associate Agreement (BAA) and an IT-cleared Lane 3: Connected & Shared environment, and generally does not belong in Lane 1: Everyday Safe.",
    guardrail:
      "De-identify data completely before any Lane 1: Everyday Safe or Lane 2: Embedded Vendor drafting, or stay inside a signed BAA workspace.",
  },
  {
    id: "commercial",
    framework: "Commercial / Private Sector",
    scope: "SOC 2 Type II, NDAs & Customer Contracts",
    laneBadge: "Yellow / Red · Lane 2: Embedded Vendor or Lane 3: Connected & Shared",
    tierTone: "yellow",
    mapping:
      "Client confidential files, proprietary source code, and M&A or financial data usually call for Lane 2: Embedded Vendor contract review or Lane 3: Connected & Shared controls with NDA limits and zero-training enterprise rules.",
    guardrail:
      "Verify vendor SOC 2 Type II status and confirm model training is turned off before uploading customer or financial records.",
  },
  {
    id: "state-local-gov",
    framework: "U.S. State & Local Government",
    scope: "Public Records / FOIA & ADA Title II",
    laneBadge: "Lanes 1 to 3 · Public transparency",
    tierTone: "green",
    mapping:
      "Across Lane 1: Everyday Safe, Lane 2: Embedded Vendor, and Lane 3: Connected & Shared, prompts and AI outputs may count as public records depending on state law, and public-facing web outputs are generally expected to meet WCAG 2.1 Level AA.",
    guardrail:
      "Treat work prompts as potentially disclosable and run an accessibility check before publishing AI-drafted web content or notices.",
  },
];

const BADGE_STYLES: Record<CrosswalkRow["tierTone"], string> = {
  green:
    "border border-[#c7dfc9] bg-[var(--safety-green-bg)] text-[var(--safety-green-ink)]",
  yellow:
    "border border-[var(--accent-ochre)]/30 bg-[var(--safety-yellow-bg)] text-[var(--safety-yellow-ink)]",
  red: "border border-[var(--safety-red-ink)]/25 bg-[var(--safety-red-bg)] text-[var(--safety-red-ink)]",
  mixed:
    "border border-[var(--accent-teal)]/30 bg-[var(--bg-sage-tint)] text-[var(--accent-teal-dark)]",
};

interface ComplianceCrosswalkProps {
  className?: string;
  forceOpen?: boolean;
}

export function ComplianceCrosswalk({
  className = "",
  forceOpen = false,
}: ComplianceCrosswalkProps) {
  return (
    <section
      id="compliance-crosswalk"
      aria-labelledby="compliance-crosswalk-heading"
      className={className}
    >
      <details
        open={forceOpen || undefined}
        className="group rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6"
      >
        <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-teal)]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cross-Sector &amp; Standards Crosswalk</span>
            </p>
            <h2
              id="compliance-crosswalk-heading"
              className="mt-1 font-editorial text-lg font-semibold text-[var(--ink-primary)] sm:text-xl"
            >
              Cross-Sector &amp; International Compliance Crosswalk (ISO 42001,
              EU AI Act, FERPA, HIPAA, SOC 2, Public Sector)
            </h2>
            <p className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium leading-relaxed text-[var(--ink-secondary)]">
              <Scale
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-terracotta)]"
                aria-hidden="true"
              />
              <span>
                General orientation, not legal advice. Confirm how any rule
                applies to your work with your counsel.
              </span>
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-teal-dark)] transition-colors group-hover:border-[var(--accent-teal)]">
            <span className="group-open:hidden">
              Expand 6-framework mapping
            </span>
            <span className="hidden group-open:inline">
              Collapse mapping
            </span>
            <ChevronDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </span>
        </summary>

        <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              Our 3 Governance Lanes (Lane 1: Everyday Safe, Lane 2: Embedded
              Vendor, and Lane 3: Connected &amp; Shared) and Green / Yellow /
              Red data tiers are written in plain language so teams in any
              sector can align them with existing legal and security
              obligations.
            </p>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
              <span className="rounded-full bg-[var(--safety-green-bg)] px-2.5 py-0.5 text-[var(--safety-green-ink)]">
                Green: Public / Safe
              </span>
              <span className="rounded-full bg-[var(--safety-yellow-bg)] px-2.5 py-0.5 text-[var(--safety-yellow-ink)]">
                Yellow: Internal / Approved Tool
              </span>
              <span className="rounded-full bg-[var(--safety-red-bg)] px-2.5 py-0.5 text-[var(--safety-red-ink)]">
                Red: Restricted / Regulated
              </span>
            </div>
          </div>

          {/* Mobile Stacked Cards (375px+ zero horizontal scroll) */}
          <div className="mt-5 space-y-3 md:hidden print:hidden">
            {CROSSWALK_ROWS.map((row) => (
              <article
                key={row.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                      {row.framework}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {row.scope}
                    </p>
                  </div>
                  <span
                    className={`inline-block rounded-lg px-2.5 py-1 text-[11px] font-semibold leading-snug ${BADGE_STYLES[row.tierTone]}`}
                  >
                    {row.laneBadge}
                  </span>
                </div>

                <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed">
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">
                      How it maps:{" "}
                    </strong>
                    {row.mapping}
                  </p>
                  <p className="flex items-start gap-1.5 text-[var(--ink-primary)]">
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold">Guardrail: </strong>
                      {row.guardrail}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop & Print Crosswalk Table */}
          <div className="mt-5 hidden overflow-hidden rounded-xl border border-[var(--border-subtle)] md:block print:block">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  <th scope="col" className="px-4 py-3 sm:w-[22%]">
                    Standard or Sector
                  </th>
                  <th scope="col" className="px-4 py-3 sm:w-[24%]">
                    Lane &amp; Data Tier Fit
                  </th>
                  <th scope="col" className="px-4 py-3 sm:w-[30%]">
                    How the Framework Maps
                  </th>
                  <th scope="col" className="px-4 py-3 sm:w-[24%]">
                    Practical Guardrail
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {CROSSWALK_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-[var(--bg-canvas)]/60"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 text-left font-normal"
                    >
                      <p className="font-semibold text-[var(--ink-primary)]">
                        {row.framework}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                        {row.scope}
                      </p>
                    </th>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-lg px-2.5 py-1 text-[11px] font-semibold leading-snug ${BADGE_STYLES[row.tierTone]}`}
                      >
                        {row.laneBadge}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {row.mapping}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                      <span className="inline-flex items-start gap-1.5">
                        <ShieldCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                          aria-hidden="true"
                        />
                        <span>{row.guardrail}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Plain-Language Legal Orientation Note */}
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-warm-tint)]/55 px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <Scale
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
              aria-hidden="true"
            />
            <p>
              This crosswalk is for practical orientation, not legal advice.
              Confirm exact statutory, contractual, and regulatory rules with
              your organization&apos;s legal counsel.
            </p>
          </div>
        </div>
      </details>
    </section>
  );
}
