/**
 * Higher-order constant-coefficient linear ODE solver — Sprint B.
 *
 *   a_n y^(n) + … + a_1 y' + a_0 y = 0,    n ≥ 3
 *
 * Detection: input contains derivative markers like  y''',  y^(4),  d^4y/dx^4
 * with constant coefficients on the LHS (and RHS = 0).
 *
 * Strategy:
 *   1. Parse coefficients [a_0, a_1, …, a_n].
 *   2. Find roots of the characteristic polynomial via the Aberth–Ehrlich
 *      method (handles complex and repeated roots robustly).
 *   3. Group roots into real / complex / repeated multiplicities.
 *   4. Build the general solution with the standard textbook rules:
 *        – simple real root r       → C·e^(rx)
 *        – repeated real root (m)   → (C₁ + C₂ x + … + C_m x^(m−1)) e^(rx)
 *        – complex pair α ± βi      → e^(αx)(C₁ cos(βx) + C₂ sin(βx))
 *        – repeated complex pair    → multiplied by powers of x.
 */
import type { SolverResult, SolverStep } from "./equationSolver";

interface Detection {
  isHigherOrder: boolean;
  /** Coefficient list [a_0, a_1, …, a_n] from low to high derivative. */
  coeffs?: number[];
  /** Detected order n. */
  order?: number;
}

/* --------------------------- complex helpers --------------------------- */
type C = { re: number; im: number };
const cAdd = (a: C, b: C): C => ({ re: a.re + b.re, im: a.im + b.im });
const cSub = (a: C, b: C): C => ({ re: a.re - b.re, im: a.im - b.im });
const cMul = (a: C, b: C): C => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
const cDiv = (a: C, b: C): C => {
  const d = b.re * b.re + b.im * b.im;
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
const cAbs = (a: C) => Math.hypot(a.re, a.im);

/** Evaluate poly with real coeffs (low→high) at complex z. */
function evalPoly(coeffs: number[], z: C): C {
  let r: C = { re: 0, im: 0 };
  for (let i = coeffs.length - 1; i >= 0; i--) r = cAdd(cMul(r, z), { re: coeffs[i], im: 0 });
  return r;
}
function evalPolyDeriv(coeffs: number[], z: C): C {
  let r: C = { re: 0, im: 0 };
  for (let i = coeffs.length - 1; i >= 1; i--)
    r = cAdd(cMul(r, z), { re: i * coeffs[i], im: 0 });
  return r;
}

/** Aberth–Ehrlich simultaneous root finder. */
function findAllRoots(coeffs: number[]): C[] {
  const n = coeffs.length - 1;
  if (n < 1) return [];
  // Initial guesses on a circle of radius based on Cauchy bound.
  const an = coeffs[n];
  const bound = 1 + Math.max(...coeffs.slice(0, n).map((c) => Math.abs(c / an)));
  const roots: C[] = Array.from({ length: n }, (_, k) => ({
    re: bound * Math.cos((2 * Math.PI * k) / n + 0.4),
    im: bound * Math.sin((2 * Math.PI * k) / n + 0.4),
  }));
  for (let iter = 0; iter < 200; iter++) {
    let maxDelta = 0;
    for (let i = 0; i < n; i++) {
      const p = evalPoly(coeffs, roots[i]);
      const dp = evalPolyDeriv(coeffs, roots[i]);
      const ratio = cDiv(p, dp);
      let sum: C = { re: 0, im: 0 };
      for (let j = 0; j < n; j++) if (j !== i) sum = cAdd(sum, cDiv({ re: 1, im: 0 }, cSub(roots[i], roots[j])));
      const denom = cSub({ re: 1, im: 0 }, cMul(ratio, sum));
      const w = cDiv(ratio, denom);
      roots[i] = cSub(roots[i], w);
      maxDelta = Math.max(maxDelta, cAbs(w));
    }
    if (maxDelta < 1e-12) break;
  }
  return roots;
}

/** Cluster numerically equal roots. Threshold tuned for repeated roots. */
function clusterRoots(roots: C[]): { value: C; mult: number }[] {
  const out: { value: C; mult: number }[] = [];
  const used = new Array(roots.length).fill(false);
  for (let i = 0; i < roots.length; i++) {
    if (used[i]) continue;
    let sumRe = roots[i].re, sumIm = roots[i].im, count = 1;
    used[i] = true;
    for (let j = i + 1; j < roots.length; j++) {
      if (!used[j] && cAbs(cSub(roots[i], roots[j])) < 1e-4) {
        sumRe += roots[j].re; sumIm += roots[j].im; count++;
        used[j] = true;
      }
    }
    out.push({ value: { re: sumRe / count, im: sumIm / count }, mult: count });
  }
  return out;
}

/* --------------------------- detection --------------------------- */

const NUM = String.raw`(?:-?\d+(?:\.\d+)?|-)`;

/**
 * Parse coefficients from input like:
 *   y''' + 3y'' + 2y' + y = 0
 *   y^(4) - 5y'' + 4y = 0
 *   2*y'''' + y' = 0
 */
export function detectHigherOrder(input: string): Detection {
  const s = input.replace(/\s+/g, "").toLowerCase();
  if (!/=0$/.test(s)) return { isHigherOrder: false };

  // Determine order: max number of primes or max ^(k).
  const primeMatches = s.match(/y'+/g) ?? [];
  const carMatches = [...s.matchAll(/y\^\(?(\d+)\)?/g)];
  let order = 0;
  for (const m of primeMatches) order = Math.max(order, m.length - 1);
  for (const m of carMatches) order = Math.max(order, parseInt(m[1], 10));
  if (order < 3) return { isHigherOrder: false };

  // Build coefficient list (low → high derivative).
  const coeffs = new Array(order + 1).fill(0);
  const lhs = s.split("=")[0];

  // Tokenize by + / -
  let buf = lhs.startsWith("-") || lhs.startsWith("+") ? lhs : "+" + lhs;
  const tokens: string[] = [];
  let depth = 0, last = 0;
  for (let i = 1; i < buf.length; i++) {
    const c = buf[i];
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (depth === 0 && (c === "+" || c === "-")) {
      tokens.push(buf.slice(last, i));
      last = i;
    }
  }
  tokens.push(buf.slice(last));

  for (const tok of tokens) {
    if (!tok) continue;
    // Determine derivative order from this token.
    let k = 0;
    const car = tok.match(/y\^\(?(\d+)\)?/);
    if (car) k = parseInt(car[1], 10);
    else {
      const pr = tok.match(/y('+)/);
      if (pr) k = pr[1].length;
      else if (/y$/.test(tok)) k = 0;
      else return { isHigherOrder: false }; // term doesn't contain y → not pure linear const-coeff
    }
    // Coefficient: strip the y... part.
    const coefRaw = tok.replace(/y(?:\^\(?\d+\)?|'+)?$/, "").replace(/\*$/, "");
    let coef: number;
    if (coefRaw === "+" || coefRaw === "") coef = 1;
    else if (coefRaw === "-") coef = -1;
    else { const v = parseFloat(coefRaw); if (!Number.isFinite(v)) return { isHigherOrder: false }; coef = v; }
    coeffs[k] += coef;
  }
  if (coeffs[order] === 0) return { isHigherOrder: false };
  return { isHigherOrder: true, coeffs, order };
}

/* --------------------------- solver --------------------------- */

export function solveHigherOrderConstantCoeff(input: string): SolverResult | null {
  const det = detectHigherOrder(input);
  if (!det.isHigherOrder || !det.coeffs) return null;
  const { coeffs, order } = det as Required<Detection>;

  // Characteristic polynomial uses same coefficients (low → high).
  const charPolyStr = coeffs
    .map((c, k) => {
      if (c === 0) return null;
      const sign = c >= 0 ? "+" : "−";
      const abs = Math.abs(c);
      const pow = k === 0 ? "" : k === 1 ? "r" : `r^${k}`;
      const body = abs === 1 && k > 0 ? pow : `${abs}${pow ? "·" + pow : ""}`;
      return `${sign} ${body}`;
    })
    .filter(Boolean)
    .reverse()
    .join(" ")
    .replace(/^\+\s*/, "");

  const roots = findAllRoots(coeffs);
  const clusters = clusterRoots(roots);

  // Pair complex conjugates; collect real with multiplicity.
  type Term = { kind: "real" | "complex"; alpha: number; beta?: number; mult: number };
  const terms: Term[] = [];
  const consumed = new Array(clusters.length).fill(false);
  for (let i = 0; i < clusters.length; i++) {
    if (consumed[i]) continue;
    const c = clusters[i];
    if (Math.abs(c.value.im) < 1e-6) {
      terms.push({ kind: "real", alpha: c.value.re, mult: c.mult });
      consumed[i] = true;
    } else {
      // find conjugate
      for (let j = i + 1; j < clusters.length; j++) {
        if (consumed[j]) continue;
        const d = clusters[j];
        if (Math.abs(d.value.re - c.value.re) < 1e-4 && Math.abs(d.value.im + c.value.im) < 1e-4) {
          terms.push({
            kind: "complex",
            alpha: c.value.re,
            beta: Math.abs(c.value.im),
            mult: Math.min(c.mult, d.mult),
          });
          consumed[i] = consumed[j] = true;
          break;
        }
      }
    }
  }

  const fmt = (v: number) => {
    if (Math.abs(v) < 1e-9) return "0";
    if (Math.abs(v - Math.round(v)) < 1e-7) return String(Math.round(v));
    return Number(v.toFixed(6)).toString();
  };

  let cIdx = 1;
  const groupStrs: string[] = [];
  for (const t of terms) {
    if (t.kind === "real") {
      const polyParts: string[] = [];
      for (let m = 0; m < t.mult; m++) {
        const pwr = m === 0 ? "" : m === 1 ? "·x" : `·x^${m}`;
        polyParts.push(`C_${cIdx++}${pwr}`);
      }
      const poly = polyParts.length === 1 ? polyParts[0] : "(" + polyParts.join(" + ") + ")";
      const expPart = Math.abs(t.alpha) < 1e-9 ? "" : `·e^(${fmt(t.alpha)}x)`;
      groupStrs.push(poly + expPart);
    } else {
      const expPart = Math.abs(t.alpha) < 1e-9 ? "" : `e^(${fmt(t.alpha)}x)`;
      const cosPart: string[] = [];
      const sinPart: string[] = [];
      for (let m = 0; m < t.mult; m++) {
        const pwr = m === 0 ? "" : m === 1 ? "x·" : `x^${m}·`;
        cosPart.push(`${pwr}C_${cIdx++}`);
        sinPart.push(`${pwr}C_${cIdx++}`);
      }
      const trig = `(${cosPart.join(" + ")})·cos(${fmt(t.beta!)}x) + (${sinPart.join(" + ")})·sin(${fmt(t.beta!)}x)`;
      groupStrs.push(`${expPart ? expPart + "·[" : "["}${trig}]`);
    }
  }

  const general = groupStrs.join(" + ");
  const rootListStr = clusters
    .map((c) =>
      Math.abs(c.value.im) < 1e-6
        ? `${fmt(c.value.re)}${c.mult > 1 ? ` (mult ${c.mult})` : ""}`
        : `${fmt(c.value.re)} ± ${fmt(Math.abs(c.value.im))}i${c.mult > 1 ? ` (mult ${c.mult})` : ""}`
    )
    .join(",  ");

  const steps: SolverStep[] = [
    {
      number: 1,
      title: `Identify the ${order}-th order linear ODE`,
      content: `Coefficients (low→high derivative): [${coeffs.map(fmt).join(", ")}].\nThe ODE has constant real coefficients and zero forcing → solve via the characteristic equation.`,
      rule: `Linear constant-coefficient ODE, order n = ${order}`,
    },
    {
      number: 2,
      title: "Form the characteristic polynomial",
      content: `Substitute y = e^(rx). The ODE reduces to:\n  ${charPolyStr} = 0`,
      rule: "Characteristic equation",
      why: "Each derivative of e^(rx) brings down a factor of r, so a linear const-coeff ODE becomes a polynomial in r.",
    },
    {
      number: 3,
      title: "Find all roots (real and complex)",
      content: `Roots: ${rootListStr}`,
      rule: "Aberth–Ehrlich simultaneous root finding",
      why: "Reliable for high-degree polynomials with repeated and complex roots; converges quadratically.",
    },
    {
      number: 4,
      title: "Build the general solution",
      content:
        "Apply textbook rules:\n  • simple real root r  →  C·e^(rx)\n  • repeated real root (m)  →  (C₁ + C₂x + … + C_m x^{m−1})e^(rx)\n  • complex pair α ± βi  →  e^(αx)(C₁cos(βx) + C₂sin(βx))\n  • repeated complex pair  →  multiply by additional powers of x.",
      rule: "Superposition of fundamental solutions",
    },
    {
      number: 5,
      title: "Final general solution",
      content: `y(x) = ${general}`,
      result: `y(x) = ${general}`,
      rule: "General solution (n linearly independent fundamental solutions)",
    },
  ];

  return {
    steps,
    finalAnswer: `y(x) = ${general}`,
    equationType: `Linear ODE of order ${order} (constant coefficients)`,
    method: "Characteristic equation — handles complex & repeated roots",
  };
}
