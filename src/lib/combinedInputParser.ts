/**
 * Combined Input Parser
 * 
 * Extracts initial / boundary conditions written inline with the equation,
 * matching the convention used by Wolfram|Alpha and eMathHelp.
 * 
 * Examples it understands:
 *   "y'' + 25y = 0, y(0) = 1, y'(0) = 2"
 *   "y' = x*y, y(0)=1"
 *   "y'' - 4y = 0, y(0)=1, y'(0)=0"
 * 
 * Returns the cleaned equation plus parsed conditions. If no conditions are
 * found, the original input is returned untouched. Purely additive — never
 * throws and never alters non-matching inputs.
 */

export interface InitialCondition {
  /** Order of the derivative: 0 for y, 1 for y', 2 for y''. */
  order: number;
  /** The point at which the condition applies, e.g. 0 in y(0)=1. Stored as a string to preserve symbolic values like "pi". */
  x: string;
  /** The value, e.g. 1 in y(0)=1. */
  y: string;
}

export interface ParsedCombinedInput {
  /** The equation with all condition clauses stripped. */
  equation: string;
  /** Ordered list of initial conditions found, in input order. */
  conditions: InitialCondition[];
  /** True if at least one condition was extracted. */
  hasConditions: boolean;
}

/**
 * Matches a single condition clause:
 *   y(0) = 1
 *   y'(0)=2
 *   y''(pi) = -1
 *   y'''(0) = 0
 * Optional whitespace around all tokens. Captures (primes, x, value).
 */
const CONDITION_RE = /\by(['′]*)\s*\(\s*([^)]+?)\s*\)\s*=\s*([^,;]+?)(?=\s*[,;]|\s*$)/gi;

import { nlpPreParse } from "./nlpPreParser";

export function parseCombinedInput(raw: string): ParsedCombinedInput {
  if (!raw || typeof raw !== "string") {
    return { equation: raw ?? "", conditions: [], hasConditions: false };
  }

  // Sprint Gap-1 — NLP pre-parser: convert spoken-form input to math syntax
  // before extracting initial conditions. Pure-additive: no-op when input is
  // already mathematical.
  const nlp = nlpPreParse(raw);
  const source = nlp.detected ? nlp.output : raw;

  const conditions: InitialCondition[] = [];
  // Use replace to both extract and strip in one pass.
  let stripped = source.replace(CONDITION_RE, (_match, primes: string, xRaw: string, yRaw: string) => {
    const order = (primes || "").length;
    conditions.push({
      order,
      x: xRaw.trim(),
      y: yRaw.trim(),
    });
    return "";
  });

  // Tidy up: collapse double commas, trailing commas, redundant whitespace.
  stripped = stripped
    .replace(/,\s*,/g, ",")
    .replace(/,\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return {
    equation: stripped,
    conditions,
    hasConditions: conditions.length > 0,
  };
}

/**
 * Convenience: format conditions back into the comma-separated form so the
 * downstream solver receives them in the canonical syntax it already expects.
 */
export function formatConditions(conditions: InitialCondition[]): string {
  return conditions
    .map((c) => `y${"'".repeat(c.order)}(${c.x})=${c.y}`)
    .join(", ");
}
