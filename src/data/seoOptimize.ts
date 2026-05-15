import type { PageConfig } from "./pageTypes";

// CTR-optimization rewriter applied site-wide at build time.
//
// Rules (only rewrites when current value is sub-optimal — never overwrites
// already-optimized titles/descriptions):
//
// TITLE:
//  - Must contain at least one power word ("Free", "Step-by-Step", "Instant",
//    "Answer", "✓", "with Steps").
//  - Should be 30..60 chars. Hard cap 65.
//  - For 'solve' pages with a finalAnswer, prefer "{h1} = {answer} | Step-by-Step".
//
// DESCRIPTION:
//  - Should end in a trust tail ("No sign-up.", "100% free.", "Instant.", "Verified.").
//  - 120..158 chars. If too long, truncate at 158 with ellipsis.
//  - Lead with the answer/result when available.

const POWER_WORDS = ["Free", "Step-by-Step", "Instant", "Answer", "✓", "with Steps"];
const TRUST_TAILS = ["No sign-up.", "100% free.", "Instant.", "Verified."];
const DEFAULT_TAIL = "No sign-up.";

const truncate = (s: string, max: number) =>
  s.length <= max ? s : s.slice(0, max - 1).trimEnd() + "…";

const hasPowerWord = (s: string) => POWER_WORDS.some((w) => s.includes(w));
const hasTrustTail = (s: string) => TRUST_TAILS.some((t) => s.trim().endsWith(t));

export interface SeoRewriteStats {
  scanned: number;
  titlesRewritten: number;
  descriptionsRewritten: number;
}

const stats: SeoRewriteStats = {
  scanned: 0,
  titlesRewritten: 0,
  descriptionsRewritten: 0,
};

/** Returns the running counter (mutates over time). */
export const getSeoRewriteStats = (): SeoRewriteStats => stats;

function buildOptimizedTitle(p: PageConfig): string | null {
  // 'solve' pages: "Derivative of cos(x) = -sin(x) | Step-by-Step"
  if (p.type === "solve" && p.finalAnswer) {
    // Try to extract a clean RHS answer from finalAnswer (e.g. "d/dx[...] = -sin(x)")
    const eq = p.finalAnswer.split("=").slice(-1)[0]?.trim();
    if (eq && eq.length < 30) {
      const candidate = `${p.h1} = ${eq} | Step-by-Step`;
      if (candidate.length <= 65) return candidate;
    }
  }
  // Default: "{h1} | Free Step-by-Step ✓"
  let t = `${p.h1} | Free Step-by-Step ✓`;
  if (t.length <= 60) return t;
  t = `${p.h1} | Step-by-Step`;
  if (t.length <= 65) return t;
  // h1 itself is already long — truncate.
  return truncate(p.h1, 60);
}

function buildOptimizedDescription(p: PageConfig): string | null {
  // Lead with subtitle / explanation; ensure trust tail.
  const lead = (p.seoDescription || p.subtitle || p.explanationContent || "").trim();
  if (!lead) return null;

  let body = lead.replace(/\s+/g, " ").trim();
  for (const t of TRUST_TAILS) {
    if (body.endsWith(t)) body = body.slice(0, -t.length).trim();
  }
  body = body.replace(/[.\s]+$/, "");

  // Answer-led prefix: when we have a clean exampleEquation = finalAnswer
  // pair, lead the description with it. This is the single biggest CTR
  // lever for queries where the user just wants the result (e.g.
  // "derivative of cos(x)" → "Derivative of cos(x) = -sin(x). ...").
  const ans = (p.finalAnswer || "").trim();
  const inEq = (p.exampleEquation || "").trim();
  const isCleanAnswer = ans && ans.length <= 60 && !ans.includes("\n");
  const startsWithAnswer =
    body.toLowerCase().startsWith(`${inEq.toLowerCase()}`) ||
    body.toLowerCase().includes(`= ${ans.toLowerCase()}`);
  if (isCleanAnswer && inEq && !startsWithAnswer) {
    // If finalAnswer already contains "=", emit verbatim, otherwise build "lhs = rhs".
    const opener = ans.includes("=") ? ans : `${inEq} = ${ans}`;
    body = `${opener}. ${body}`;
  }

  // Pad short bodies with a relevant filler so we land in the 120-158 sweet spot.
  const subject = p.h1.replace(/\s+(Calculator|Solver|Tutorial|Example)s?$/i, "").trim();
  const padOptions = [
    `Free ${p.h1.toLowerCase()} with full step-by-step working`,
    `Solve ${subject} instantly with verified, textbook-style steps`,
    `Get the worked example, every step explained, and the verified final answer`,
  ];
  let padIdx = 0;
  while (body.length < 110 && padIdx < padOptions.length) {
    const extra = padOptions[padIdx++];
    if (!body.toLowerCase().includes(extra.slice(0, 20).toLowerCase())) {
      body = body ? `${body}. ${extra}` : extra;
    }
  }

  const maxBody = 158 - (DEFAULT_TAIL.length + 2);
  if (body.length > maxBody) body = truncate(body, maxBody);

  return `${body}. ${DEFAULT_TAIL}`;
}

/**
 * Apply CTR-optimized title/description to a config, but only when the
 * current values fail the heuristic. Hand-tuned configs that already
 * include power words + trust tails are left untouched.
 */
export function optimizeSeo(p: PageConfig): PageConfig {
  stats.scanned += 1;
  let next = p;

  const titleOk =
    p.seoTitle &&
    p.seoTitle.length >= 25 &&
    p.seoTitle.length <= 65 &&
    hasPowerWord(p.seoTitle);
  if (!titleOk) {
    const t = buildOptimizedTitle(p);
    if (t && t !== p.seoTitle) {
      next = { ...next, seoTitle: t };
      stats.titlesRewritten += 1;
    }
  }

  // Description is "ok" only when it (a) hits length+tail rules AND
  // (b) leads with the answer when one is available. Otherwise we
  // rewrite to surface the verified result up front — biggest CTR
  // win for striking-distance queries.
  const ans = (p.finalAnswer || "").trim();
  const inEq = (p.exampleEquation || "").trim();
  const cleanAnswer = ans && ans.length <= 60 && !ans.includes("\n");
  const dLower = (p.seoDescription || "").toLowerCase();
  const leadsWithAnswer =
    !cleanAnswer ||
    dLower.startsWith(inEq.toLowerCase()) ||
    dLower.includes(`= ${ans.toLowerCase()}`);
  const descOk =
    p.seoDescription &&
    p.seoDescription.length >= 120 &&
    p.seoDescription.length <= 158 &&
    hasTrustTail(p.seoDescription) &&
    leadsWithAnswer;
  if (!descOk) {
    const d = buildOptimizedDescription(next);
    if (d && d !== p.seoDescription) {
      next = { ...next, seoDescription: d };
      stats.descriptionsRewritten += 1;
    }
  }

  return next;
}
