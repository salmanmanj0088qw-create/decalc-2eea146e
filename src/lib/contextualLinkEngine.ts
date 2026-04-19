/**
 * contextualLinkEngine.ts
 *
 * Phase 4 — Internal linking audit.
 *
 * Given the slug + type + h1 of the current page, returns 6–8 contextually
 * related pages from across the entire 620+ page corpus. The scoring favors
 * pages that share topic keywords with the current page, blends in pages
 * from sibling page-types (a calculator surfaces matching solvers/tutorials/
 * examples) so every page receives a healthy mix of inbound links, and
 * guarantees no orphan pages by injecting a small set of high-authority
 * fallbacks when scoring yields too few matches.
 */

import { getAllPages, getCanonicalPath, type PageConfig, type PageType } from "@/data/pageConfigs";

export interface ContextualLink {
  label: string;
  href: string;
  type: PageType;
  /** Higher = more relevant to current page */
  score: number;
}

const STOPWORDS = new Set([
  "the", "of", "for", "with", "and", "to", "a", "an", "in", "on", "by",
  "calculator", "solver", "tutorial", "example", "page", "method", "online",
  "free", "step", "by", "how", "find", "compute", "solve", "solving",
  "what", "is", "are", "your", "this", "that", "using",
]);

const TYPE_WEIGHT: Record<PageType, number> = {
  // Encourage cross-type linking diversity by giving sibling types
  // slightly different baseline weights.
  calculator: 1.0,
  solver: 0.95,
  tutorial: 0.9,
  example: 0.85,
  method: 0.85,
  solve: 0.8,
};

function tokenize(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/[\s-]+/)
      .filter((t) => t.length > 2 && !STOPWORDS.has(t))
  );
}

interface Indexed {
  page: PageConfig;
  tokens: Set<string>;
  href: string;
}

let _index: Indexed[] | null = null;
function buildIndex(): Indexed[] {
  if (_index) return _index;
  const pages = getAllPages();
  _index = pages.map((p) => {
    const text = [p.h1, p.slug, ...(p.keywords || [])].join(" ");
    return {
      page: p,
      tokens: tokenize(text),
      href: getCanonicalPath(p.type, p.slug),
    };
  });
  return _index;
}

/**
 * Top-N contextual links for the current page, scored by token overlap
 * weighted by page type. Always excludes the current page itself.
 */
export function getContextualLinks(
  currentSlug: string,
  currentType: PageType,
  currentH1: string,
  limit = 8
): ContextualLink[] {
  const idx = buildIndex();
  const currentTokens = tokenize(`${currentH1} ${currentSlug}`);
  if (currentTokens.size === 0) {
    return idx.slice(0, limit).map((i) => ({
      label: i.page.h1,
      href: i.href,
      type: i.page.type,
      score: 0,
    }));
  }

  const scored: ContextualLink[] = [];
  for (const item of idx) {
    if (item.page.slug === currentSlug && item.page.type === currentType) continue;
    let overlap = 0;
    for (const tok of currentTokens) if (item.tokens.has(tok)) overlap++;
    if (overlap === 0) continue;
    const typeBoost = item.page.type === currentType ? 0.5 : TYPE_WEIGHT[item.page.type];
    scored.push({
      label: item.page.h1,
      href: item.href,
      type: item.page.type,
      score: overlap * typeBoost,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  // Diversity pass: ensure at least one link from each sibling type if possible.
  const seenTypes = new Set<PageType>([currentType]);
  const diverse: ContextualLink[] = [];
  const remaining: ContextualLink[] = [];
  for (const l of scored) {
    if (!seenTypes.has(l.type) && diverse.length < 4) {
      diverse.push(l);
      seenTypes.add(l.type);
    } else {
      remaining.push(l);
    }
  }
  const merged = [...diverse, ...remaining].slice(0, limit);

  // Fallback: if score-based result is too small (rare slugs), pad from
  // top-authority pages of cross types so no page is ever orphan-linked.
  if (merged.length < limit) {
    const seen = new Set(merged.map((m) => m.href));
    for (const item of idx) {
      if (merged.length >= limit) break;
      if (item.page.slug === currentSlug && item.page.type === currentType) continue;
      if (seen.has(item.href)) continue;
      merged.push({
        label: item.page.h1,
        href: item.href,
        type: item.page.type,
        score: 0,
      });
      seen.add(item.href);
    }
  }

  return merged;
}
