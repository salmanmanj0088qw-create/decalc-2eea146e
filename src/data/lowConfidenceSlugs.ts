/**
 * Sprint 1 — confidence gating in sitemap.
 *
 * Pages listed here are excluded from the public sitemap because their
 * solver output is currently UNVERIFIED (only structural verification
 * passed) or has known edge-case mismatches we haven't patched yet.
 *
 * Each entry is a `${type}:${slug}` pair so we can target a single page
 * without ambiguity. They still render and are crawlable if linked,
 * but we don't actively advertise them to search engines until the
 * canonical-problem snapshot suite passes for that page.
 */
export const LOW_CONFIDENCE_PAGES: ReadonlySet<string> = new Set<string>([
  // Add entries as `${type}:${slug}` — e.g. "solver:partial-differential-equation-solver"
]);

export const isLowConfidence = (type: string, slug: string) =>
  LOW_CONFIDENCE_PAGES.has(`${type}:${slug}`);
