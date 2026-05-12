// SEO helper: enforces CTR-friendly title/description patterns.
// - Titles: lead with exact query, include power word, ≤ 60 chars (soft), ≤ 65 (hard).
// - Descriptions: lead with answer/benefit, end with trust phrase, 140-158 chars.

const POWER_WORDS = ["Free", "Step-by-Step", "Instant", "Answer", "✓", "with Steps"];
const TRUST_TAILS = ["No sign-up.", "100% free.", "Instant.", "Verified."];

export interface SeoInput {
  /** Exact-query phrasing (lead of the title) */
  query: string;
  /** Optional one-line answer to embed in title (e.g. "= -csc²(x)") */
  answer?: string;
  /** Body of meta description (action + benefit, no trust tail) */
  description: string;
  /** Optional override for trust tail. Default: "No sign-up." */
  trustTail?: string;
}

export interface SeoOutput {
  title: string;
  description: string;
  warnings: string[];
}

const truncate = (s: string, max: number) =>
  s.length <= max ? s : s.slice(0, max - 1).trimEnd() + "…";

/**
 * Build a CTR-optimized title + meta description.
 * Pattern:
 *   Title:       "{query}{= answer?} | Free Step-by-Step ✓"
 *   Description: "{description} {trustTail}"
 */
export function buildSeo(input: SeoInput): SeoOutput {
  const warnings: string[] = [];
  const tail = input.trustTail ?? "No sign-up.";

  const head = input.answer
    ? `${input.query} = ${input.answer}`
    : input.query;
  let title = `${head} | Free Step-by-Step ✓`;

  if (title.length > 60) warnings.push(`title ${title.length}>60 chars`);
  if (title.length > 65) {
    // Drop the checkmark, then the power phrase, before truncating.
    title = title.replace(" ✓", "");
    if (title.length > 65) title = `${head} | Step-by-Step`;
    if (title.length > 65) title = truncate(title, 65);
  }

  let description = `${input.description.trim()} ${tail}`.trim();
  if (description.length < 120) warnings.push(`desc ${description.length}<120 chars`);
  if (description.length > 158) {
    description = truncate(description, 158);
    warnings.push("desc truncated to 158");
  }

  if (!POWER_WORDS.some((w) => title.includes(w))) {
    warnings.push("title missing power word");
  }
  if (!TRUST_TAILS.some((t) => description.endsWith(t))) {
    warnings.push("desc missing trust tail");
  }

  return { title, description, warnings };
}

/** Convenience for derivative answer pages. */
export const buildDerivativeSeo = (fn: string, answer: string, rule: string) =>
  buildSeo({
    query: `Derivative of ${fn}`,
    answer,
    description: `d/dx[${fn}] = ${answer}. Step-by-step ${rule} derivation, worked example, and instant answer.`,
  });

/** Convenience for integral answer pages. */
export const buildIntegralSeo = (fn: string, answer: string) =>
  buildSeo({
    query: `Integral of ${fn}`,
    answer: `${answer} + C`,
    description: `∫${fn} dx = ${answer} + C. Step-by-step integration with every rule shown and a verified final answer.`,
  });
