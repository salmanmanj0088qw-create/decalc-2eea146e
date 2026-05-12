/**
 * SubstitutionHighlighter — Tier-1 Pedagogy Polish.
 *
 * Color-codes substitutions across consecutive solver steps. When step k
 * introduces a substitution like  u = x²  or  v = y^(1-n), every
 * occurrence of `u` (and the original `x²`) gets the same color in the
 * surrounding step text, so students can visually trace which symbol
 * stands in for which expression.
 *
 * Heuristic only — purely a presentation layer. We never modify solver
 * output; we only wrap matching tokens in <span> elements with a stable
 * tailwind color class chosen from a fixed palette.
 *
 * Usage:
 *   const palette = buildSubstitutionPalette(steps);
 *   <HighlightedText text={step.content} palette={palette} />
 */
import React from "react";

/** Stable, accessible color palette for substitution highlighting. */
const PALETTE_CLASSES = [
  "text-[hsl(var(--primary))] font-semibold",
  "text-[hsl(var(--accent))] font-semibold",
  "text-emerald-600 dark:text-emerald-400 font-semibold",
  "text-amber-600 dark:text-amber-400 font-semibold",
  "text-rose-600 dark:text-rose-400 font-semibold",
  "text-violet-600 dark:text-violet-400 font-semibold",
];

export interface SubstitutionEntry {
  /** Single-letter symbol introduced by the substitution (u, v, w, t, …). */
  symbol: string;
  /** Original expression the symbol stands for, e.g. "x^2", "y^(1-n)". */
  expression: string;
  /** Tailwind class to apply to both `symbol` and `expression` occurrences. */
  className: string;
}

export type Palette = SubstitutionEntry[];

/**
 * Detect substitutions inside a list of step contents. We look for
 * patterns of the form "let X = …", "u = …", "substitute X = …",
 * "set X = …", and accept single-letter Latin symbols u/v/w/t/p/q/r/s.
 */
const SUB_RE = /(?:let|set|substitute|substitution|put|take)\s+([a-z])\s*=\s*([^,.;\n]+?)(?=[,.;\n]|$)/gi;
const SHORT_SUB_RE = /\b([uvwt])\s*=\s*([^,.;\n]+?)(?=[,.;\n]|$)/g;

export function buildSubstitutionPalette(
  steps: { content?: string; title?: string; result?: string }[]
): Palette {
  const found = new Map<string, string>(); // symbol -> expression (first wins)
  for (const s of steps) {
    const blob = `${s.title ?? ""}\n${s.content ?? ""}\n${s.result ?? ""}`;
    const grab = (re: RegExp) => {
      let m: RegExpExecArray | null;
      while ((m = re.exec(blob)) !== null) {
        const sym = m[1].trim();
        const expr = m[2].trim().replace(/\s+/g, " ");
        if (!sym || !expr || expr.length > 60) continue;
        if (!found.has(sym)) found.set(sym, expr);
      }
    };
    grab(SUB_RE);
    grab(SHORT_SUB_RE);
  }
  const entries: Palette = [];
  let i = 0;
  for (const [symbol, expression] of found) {
    entries.push({
      symbol,
      expression,
      className: PALETTE_CLASSES[i % PALETTE_CLASSES.length],
    });
    i++;
  }
  return entries;
}

/** Escape a string for use inside a regex. */
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Wrap matches of either the substitution symbol or its expression in a
 * span with the matching color class. We process longest expressions
 * first so that `x^2` colors before `x` would (we never color bare `x`
 * unless it's an introduced symbol).
 */
export const HighlightedText: React.FC<{
  text: string;
  palette: Palette;
  className?: string;
}> = ({ text, palette, className }) => {
  if (!palette.length || !text) {
    return <span className={className}>{text}</span>;
  }
  // Build an alternation regex of all tokens to color, longest first.
  const tokens: { token: string; cls: string }[] = [];
  for (const p of palette) {
    tokens.push({ token: p.expression, cls: p.className });
    tokens.push({ token: p.symbol, cls: p.className });
  }
  tokens.sort((a, b) => b.token.length - a.token.length);

  const pattern = new RegExp(
    "(" + tokens.map((t) => `\\b${esc(t.token)}\\b|${esc(t.token)}`).join("|") + ")",
    "g"
  );

  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const matched = m[0];
    const hit = tokens.find((t) => t.token === matched);
    out.push(
      <span key={key++} className={hit?.cls ?? ""}>
        {matched}
      </span>
    );
    last = m.index + matched.length;
    if (matched.length === 0) pattern.lastIndex++; // safety
  }
  if (last < text.length) out.push(text.slice(last));

  return <span className={className}>{out}</span>;
};

/** Compact legend explaining the colors above the steps. */
export const SubstitutionLegend: React.FC<{ palette: Palette }> = ({ palette }) => {
  if (!palette.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3 px-3 py-2 rounded-lg bg-muted/40 border border-border">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        Substitutions
      </span>
      {palette.map((p) => (
        <span
          key={p.symbol}
          className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-md bg-background border border-border"
        >
          <span className={p.className}>{p.symbol}</span>
          <span className="text-muted-foreground">=</span>
          <span className={p.className}>{p.expression}</span>
        </span>
      ))}
    </div>
  );
};
