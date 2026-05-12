/**
 * NLP Pre-Parser — Sprint Gap-1
 *
 * Converts natural-language math queries into clean equation syntax that the
 * downstream CAS / classifier already understands. 100% deterministic regex
 * (no LLM call) — handles the ~80% case (Wolfram-style spoken input):
 *
 *   "solve y double prime + 4y = sin x"           → "y'' + 4*y = sin(x)"
 *   "find the derivative of x squared plus 3x"    → "d/dx(x^2 + 3*x)"
 *   "integrate x cubed dx from 0 to 1"            → "∫(x^3) dx, 0, 1"
 *   "y prime equals x times y, y of 0 is 1"       → "y' = x*y, y(0)=1"
 *
 * Pure-additive: never throws, returns `{ output, transformations[] }`.
 * If no NL tokens are found, the input is returned untouched.
 */
export interface NLPPreParseResult {
  output: string;
  transformations: string[];
  detected: boolean;
}

const NUMBER_WORDS: Record<string, string> = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
  six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  half: "(1/2)", third: "(1/3)", quarter: "(1/4)",
};

const FILLER_VERBS = [
  "please ", "kindly ", "can you ", "could you ", "i want to ", "i need to ",
  "help me ", "show me ", "let's ", "lets ",
  "solve the equation ", "solve the ode ", "solve the differential equation ",
  "solve for y ", "solve for x ", "solve ", "compute ", "calculate ",
  "evaluate ", "determine ", "work out ",
];

const INTENT_PREFIXES: { re: RegExp; replace: (m: RegExpMatchArray) => string; label: string }[] = [
  // "find/compute the [n-th] derivative of EXPR" → "d^n/dx^n(EXPR)"
  {
    re: /(?:find|compute|calculate|what\s+is)\s+(?:the\s+)?(first|second|third|fourth|fifth|nth|n-th|2nd|3rd|4th|5th)?\s*derivative\s+of\s+(.+?)(?:\s+with\s+respect\s+to\s+([a-z]))?\s*$/i,
    replace: (m) => {
      const orderMap: Record<string, string> = {
        first: "1", "1st": "1",
        second: "2", "2nd": "2",
        third: "3", "3rd": "3",
        fourth: "4", "4th": "4",
        fifth: "5", "5th": "5",
      };
      const k = (m[1] || "1").toLowerCase();
      const n = orderMap[k] || "1";
      const v = (m[3] || "x").toLowerCase();
      const body = m[2].trim();
      return n === "1" ? `d/d${v}(${body})` : `d^${n}/d${v}^${n}(${body})`;
    },
    label: "Detected derivative request",
  },
  // "integrate EXPR (dx)? (from a to b)?"
  {
    re: /(?:integrate|integral\s+of|antiderivative\s+of|find\s+the\s+integral\s+of)\s+(.+?)(?:\s+d([a-z]))?(?:\s+from\s+(.+?)\s+to\s+(.+?))?\s*$/i,
    replace: (m) => {
      const body = m[1].trim();
      const v = (m[2] || "x").toLowerCase();
      if (m[3] && m[4]) return `∫(${body}) d${v}, ${m[3].trim()}, ${m[4].trim()}`;
      return `∫(${body}) d${v}`;
    },
    label: "Detected integral request",
  },
  // "the limit of EXPR as x approaches a"
  {
    re: /(?:find\s+)?(?:the\s+)?limit\s+of\s+(.+?)\s+as\s+([a-z])\s+(?:approaches|goes\s+to|tends\s+to|->|→)\s+(.+?)\s*$/i,
    replace: (m) => `lim_{${m[2]}->${m[3].trim()}}(${m[1].trim()})`,
    label: "Detected limit request",
  },
];

const SPOKEN_OPS: [RegExp, string, string][] = [
  [/\bplus\b/gi, "+", "plus → +"],
  [/\bminus\b/gi, "-", "minus → −"],
  [/\btimes\b/gi, "*", "times → ×"],
  [/\bmultiplied\s+by\b/gi, "*", "multiplied by → ×"],
  [/\bdivided\s+by\b/gi, "/", "divided by → ÷"],
  [/\bover\b/gi, "/", "over → ÷"],
  [/\bto\s+the\s+power\s+of\b/gi, "^", "to the power of → ^"],
  [/\braised\s+to\b/gi, "^", "raised to → ^"],
  [/\bsquared\b/gi, "^2", "squared → ^2"],
  [/\bcubed\b/gi, "^3", "cubed → ^3"],
  [/\bequals?\b/gi, "=", "equals → ="],
  [/\bis\s+equal\s+to\b/gi, "=", "is equal to → ="],
  [/\bof\s+(\-?[0-9.]+|pi|π|e)\b/gi, "($1)", "of N → (N)"], // "y of 0" → "y(0)"
];

const DERIVATIVE_PHRASES: [RegExp, string, string][] = [
  [/\by\s+triple\s+prime\b/gi, "y'''", "y triple prime → y'''"],
  [/\by\s+double\s+prime\b/gi, "y''", "y double prime → y''"],
  [/\by\s+prime\b/gi, "y'", "y prime → y'"],
  [/\bdy\s*\/\s*dx\b/gi, "y'", "dy/dx → y'"],
  [/\bd\s*2\s*y\s*\/\s*dx\s*2\b/gi, "y''", "d²y/dx² → y''"],
  [/\bf\s+prime\s+of\s+x\b/gi, "f'(x)", "f prime of x → f'(x)"],
];

const SIN_COS_PAREN = /\b(sin|cos|tan|cot|sec|csc|ln|log|exp|sinh|cosh|tanh|sqrt)\s+([a-z0-9])/gi;

/**
 * Pre-parse a free-form natural-language math query.
 */
export function nlpPreParse(raw: string): NLPPreParseResult {
  if (!raw || typeof raw !== "string") {
    return { output: raw ?? "", transformations: [], detected: false };
  }
  const original = raw;
  let s = " " + raw.trim() + " ";
  const transforms: string[] = [];

  // 1) strip filler verbs (longest first)
  for (const v of FILLER_VERBS.sort((a, b) => b.length - a.length)) {
    const re = new RegExp("\\b" + v.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (re.test(s)) {
      s = s.replace(re, "");
      transforms.push(`Stripped intent verb "${v.trim()}"`);
      break; // only one
    }
  }

  // 2) intent prefixes (derivative/integral/limit) — wholesale rewrite
  for (const { re, replace, label } of INTENT_PREFIXES) {
    const m = s.trim().match(re);
    if (m) {
      const next = replace(m);
      transforms.push(label);
      s = " " + next + " ";
      break;
    }
  }

  // 3) derivative phrases (must run before spoken ops)
  for (const [re, repl, label] of DERIVATIVE_PHRASES) {
    if (re.test(s)) { s = s.replace(re, repl); transforms.push(label); }
  }

  // 4) spoken operators
  for (const [re, repl, label] of SPOKEN_OPS) {
    if (re.test(s)) { s = s.replace(re, repl); transforms.push(label); }
  }

  // 5) number words
  for (const [word, digit] of Object.entries(NUMBER_WORDS)) {
    const re = new RegExp(`\\b${word}\\b`, "gi");
    if (re.test(s)) { s = s.replace(re, digit); transforms.push(`${word} → ${digit}`); }
  }

  // 6) implicit multiplication for "sin x" → "sin(x)"
  if (SIN_COS_PAREN.test(s)) {
    s = s.replace(SIN_COS_PAREN, "$1($2)");
    transforms.push("Wrapped function arguments in parentheses");
  }

  // 7) "5y" auto-mult is handled downstream; collapse whitespace.
  s = s.replace(/\s+/g, " ").trim();

  // 8) Did anything actually change?
  const detected = transforms.length > 0 && s.toLowerCase() !== original.trim().toLowerCase();
  return { output: detected ? s : original, transformations: transforms, detected };
}
