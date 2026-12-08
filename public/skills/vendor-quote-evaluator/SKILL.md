---
name: vendor-quote-evaluator
description: Use this skill when comparing 2 to 4 competing vendor quotes or RFP proposals side by side. Normalizes pricing to the same multi-year horizon and user count, cites the exact quote section per cell, flags omitted fees or SLAs as [Not Stated: Ask Vendor] instead of $0, and produces a transparent weighted scoring matrix.
metadata:
  author: getting-started-ai-portal
  version: "1.0"
  category: deliverable
  opening: paste
  plain_title: Vendor Quote & Proposal Comparator
---

# Vendor Quote & Proposal Comparator

## Objective
Turn competing vendor PDFs or quote notes into an apples-to-apples multi-year cost comparison, a transparent weighted scoring matrix, and a vendor follow-up question list with section citations for every claim.

**Data Safety Rule:** Never paste personal or confidential records (names, ID or account numbers, or a bid that is still sealed) into an unapproved AI tool; remove names and IDs first. Quote prices and terms you are allowed to share are fine to paste into the AI tool your organization has approved, or practice with made-up quotes.

## Procurement & Honesty Rules
1. **Normalize Every Quote to the Same Horizon & User Count:** Convert monthly per-seat quotes, annual licenses, mandatory onboarding fees, and multi-year bundles into the exact same multi-year total (for example, 3 years for 25 users) showing the math step by step.
2. **Cite Section or Page Numbers Per Cell:** Attach the exact quote section (for example, `Sec 2.1`) to every dollar figure, feature claim, and contract term.
3. **Never Turn Missing Terms Into `$0`:** If a quote omits response-time guarantees (SLAs), renewal price caps, add-on pricing, or exit/export fees, write `[Not Stated: Ask Vendor]` explicitly.
4. **Separate Weights from Scores:** Let the user confirm evaluation weights (totaling 100%) before ranking vendors.

## Step 1: Cost Normalization & Gap Audit
Inspect all vendor quotes the user attached or pasted (if a PDF will not upload, ask the user to paste each quote's text and keep its section numbers) and report:
- Normalized multi-year total cost per vendor with exact arithmetic and section citations
- Hidden or one-time setup fees surfaced
- Every missing or vague term flagged as `[Not Stated: Ask Vendor]`
- Proposed evaluation weights (totaling 100%) for the user to confirm

**STOP after Step 1** and ask the user to confirm the normalized totals, gaps, and scoring weights before building the weighted matrix and recommendation in Step 2.

## Step 2: Cited Side-by-Side Comparison & Weighted Matrix
Produce:
1. **Side-by-Side Fact Table:** Price breakdown, onboarding, required features, support SLA, contract lock/exit terms, and `[Not Stated]` gaps (every cell cited).
2. **Weighted Scoring Table (1 to 5 scale):** Exact weighted calculation per criterion summing to a transparent final score out of `5.00`, paired with a copy-paste Excel formula (`=SUMPRODUCT(weights, scores)` when weights are decimals/percentages summing to `100%`, or `=SUMPRODUCT(weights, scores)/SUM(weights)` when weights are whole numbers).

## Step 3: Vendor Follow-Up Email Questions & Conditional Recommendation
Write:
- A bulleted list of exact written questions to send each vendor covering every `[Not Stated]` item
- A 1-paragraph conditional recommendation stating which vendor leads today and which written confirmation is required before signing

## Step 4: Manual Verification Checklist
- [ ] Re-calculate every vendor's multi-year total by hand (`Upfront + Annual x Years` or `Users x Monthly x 36`)
- [ ] Spot-check at least 4 cited section numbers against the original vendor quotes
- [ ] Keep bids that are still sealed inside your organization's approved AI tool only (never paste them into a free personal account; practice with made-up quotes)
