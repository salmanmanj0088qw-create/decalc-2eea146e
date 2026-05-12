/**
 * Alternate-forms generator — Sprint B.
 *
 * Wolfram|Alpha shows multiple "Alternate forms" for any closed-form result
 * (factored, expanded, trig identities, exponential form). We mirror that
 * with a deliberately conservative engine: we attempt several CAS rewrites
 * and keep only those that are syntactically distinct from the original.
 */
import { simplify } from "mathjs";

/**
 * Algebrite is loaded asynchronously by casEngine.ts and stashed on
 * globalThis. We read it from there so this module stays synchronous
 * and safe to call from the main solver entry point.
 */
function getAlgebrite(): any | null {
  return (globalThis as any).__algebrite_module ?? null;
}

/** Normalise whitespace and trivial typographic differences for comparison. */
const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();

function tryAlgebrite(expr: string, op: "factor" | "expand" | "simplify" | "rationalize"): string | null {
  const A = getAlgebrite();
  if (!A) return null;
  try {
    const r = A.run(`${op}(${expr})`);
    if (!r || r === "Stop" || r.startsWith("Error")) return null;
    return String(r).trim();
  } catch { return null; }
}

function tryMathjs(expr: string): string | null {
  try {
    const out = simplify(expr).toString();
    return out;
  } catch { return null; }
}

/**
 * Strip everything before the first "=" if the input is "y(x) = …" so we
 * only manipulate the actual closed-form expression.
 */
function rhsOnly(input: string): string {
  const i = input.indexOf("=");
  return i === -1 ? input : input.slice(i + 1).trim();
}

/**
 * Generate up to 4 alternate forms for a closed-form answer string.
 * Returns an empty list when no distinct rewrite is found — callers should
 * skip rendering when the array is empty.
 */
export function generateAlternateForms(finalAnswer: string): string[] {
  if (!finalAnswer) return [];
  const original = rhsOnly(finalAnswer);
  if (!original || original.length > 200) return []; // skip absurdly long expressions

  const candidates: { label: string; value: string }[] = [];

  // Factored
  const f = tryAlgebrite(original, "factor");
  if (f) candidates.push({ label: "Factored", value: f });

  // Expanded
  const e = tryAlgebrite(original, "expand");
  if (e) candidates.push({ label: "Expanded", value: e });

  // Simplified (mathjs)
  const s = tryMathjs(original);
  if (s) candidates.push({ label: "Simplified", value: s });

  // Trig / exponential rewrites — naive textual rewrites that are still
  // mathematically valid for the typical solver outputs (e^(ix) form).
  if (/cos|sin/.test(original)) {
    candidates.push({
      label: "Exponential form",
      value: original
        .replace(/cos\(([^)]+)\)/g, "(e^(i·$1)+e^(-i·$1))/2")
        .replace(/sin\(([^)]+)\)/g, "(e^(i·$1)-e^(-i·$1))/(2i)"),
    });
  }

  // Deduplicate vs original and vs each other
  const seen = new Set<string>([norm(original)]);
  const out: string[] = [];
  for (const c of candidates) {
    const key = norm(c.value);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(`${c.label}: ${c.value}`);
    if (out.length >= 4) break;
  }
  return out;
}
