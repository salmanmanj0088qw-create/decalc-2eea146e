/**
 * Power-series solution for linear 2nd-order ODEs — Sprint B.
 *
 * Triggered explicitly via the keyword "series" (or method:series) on a
 * second-order ODE. Computes a Taylor expansion y(x) = Σ a_n x^n about
 * x=0 by enforcing the ODE coefficient-by-coefficient and prints the
 * recurrence relation plus the first 6 explicit terms.
 *
 * Supported form (constant or polynomial coefficients):
 *     y'' + p(x) y' + q(x) y = 0
 * with p(x), q(x) polynomial (or constant). Initial conditions:
 *     y(0) = a₀,    y'(0) = a₁    (defaults: a₀=1, a₁=0)
 */
import type { SolverResult, SolverStep } from "./equationSolver";
import { evaluate } from "mathjs";

interface Detection {
  isSeries: boolean;
  ode?: string;
  a0?: number;
  a1?: number;
}

const NUM = String.raw`-?\d+(?:\.\d+)?`;

export function detectSeriesRequest(input: string): Detection {
  const s = input.trim();
  if (!/series|power\s*series|taylor/i.test(s) && !/\[method:series\]/i.test(s))
    return { isSeries: false };

  // Try to extract IC y(0)=v, y'(0)=w
  const ic0 = new RegExp(String.raw`y\s*\(\s*0\s*\)\s*=\s*(${NUM})`).exec(s);
  const ic1 = new RegExp(String.raw`y\s*'\s*\(\s*0\s*\)\s*=\s*(${NUM})`).exec(s);
  const cleaned = s
    .replace(/\[method:series\]/gi, "")
    .replace(/series\s+solution|power\s*series|taylor\s+series/gi, "")
    .replace(new RegExp(String.raw`y\s*\(\s*0\s*\)\s*=\s*${NUM}`, "g"), "")
    .replace(new RegExp(String.raw`y\s*'\s*\(\s*0\s*\)\s*=\s*${NUM}`, "g"), "")
    .replace(/[,;]+\s*$/, "")
    .trim();

  if (!/y\s*''|y\s*"|d\^?2y/.test(cleaned)) return { isSeries: false };
  return {
    isSeries: true,
    ode: cleaned,
    a0: ic0 ? parseFloat(ic0[1]) : 1,
    a1: ic1 ? parseFloat(ic1[1]) : 0,
  };
}

/** Numerically evaluate a coefficient (function of x) at x=0 by mathjs. */
const at0 = (expr: string): number => {
  try { return Number(evaluate(expr, { x: 0 })); } catch { return 0; }
};

/**
 * Extract scalar coefficients α, β, γ from an ODE rewritten as
 *     y'' + p y' + q y = 0
 * by sampling p(x), q(x) at several points and fitting a low-degree polynomial
 * (degree ≤ 2). Returns coefficient functions evaluated at integer powers of x.
 */
function extractPolyCoeffs(ode: string): { p: (n: number) => number; q: (n: number) => number } | null {
  const sides = ode.replace(/\s+/g, "").split("=");
  const lhs = sides[0];
  // Use heuristic: assume normalized form y'' + p(x) y' + q(x) y = 0
  // Replace y'' / y' / y placeholders so we can isolate coefficients.
  const pExpr = (() => {
    const m = lhs.match(/([+-]?[^+\-]*?)\*?y\s*'(?!\s*')/);
    return m ? m[1] || "1" : "0";
  })();
  const qExpr = (() => {
    const m = lhs.match(/([+-]?[^+\-]*?)\*?y(?!\s*['"])/);
    return m ? m[1] || "1" : "0";
  })();

  // Sample at x = 0, 1, 2 to fit constant / linear / quadratic.
  const sample = (e: string) => [0, 1, 2].map((x) => { try { return Number(evaluate(e, { x })); } catch { return 0; } });
  const fit = (vals: number[]) => {
    // y = c0 + c1 x + c2 x²; solve 3x3.
    const [v0, v1, v2] = vals;
    const c0 = v0;
    const c2 = (v2 - 2 * v1 + v0) / 2;
    const c1 = v1 - c0 - c2;
    return [c0, c1, c2];
  };
  const pc = fit(sample(pExpr));
  const qc = fit(sample(qExpr));
  // Return as coefficient-of-x^n accessor.
  return {
    p: (n: number) => pc[n] ?? 0,
    q: (n: number) => qc[n] ?? 0,
  };
}

export function solveSeries(input: string): SolverResult | null {
  const det = detectSeriesRequest(input);
  if (!det.isSeries || !det.ode) return null;
  const coeffs = extractPolyCoeffs(det.ode);
  if (!coeffs) return null;
  const a0 = det.a0 ?? 1;
  const a1 = det.a1 ?? 0;
  const N = 8;
  const a: number[] = new Array(N + 1).fill(0);
  a[0] = a0; a[1] = a1;

  // Apply ODE term-by-term:
  //   Σ (n+2)(n+1) a_{n+2} x^n  +  Σ p_k x^k · Σ (n+1) a_{n+1} x^n  +  Σ q_k x^k · Σ a_n x^n  = 0
  // Solve for a_{n+2}.
  for (let n = 0; n + 2 <= N; n++) {
    let conv = 0;
    for (let k = 0; k <= n; k++) {
      const pk = coeffs.p(k);
      const qk = coeffs.q(k);
      conv += pk * (n - k + 1) * a[n - k + 1] + qk * a[n - k];
    }
    a[n + 2] = -conv / ((n + 2) * (n + 1));
  }

  const fmt = (v: number) => {
    if (Math.abs(v) < 1e-12) return "0";
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    return Number(v.toFixed(6)).toString();
  };
  const terms = a
    .map((v, n) => {
      if (Math.abs(v) < 1e-12) return null;
      if (n === 0) return fmt(v);
      if (n === 1) return `${fmt(v)}·x`;
      return `${fmt(v)}·x^${n}`;
    })
    .filter(Boolean)
    .join(" + ")
    .replace(/\+\s*-/g, "− ");

  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Set up the power-series ansatz",
      content: `Assume y(x) = Σ aₙ xⁿ for n = 0, 1, 2, …\nThen y'(x) = Σ n aₙ xⁿ⁻¹  and  y''(x) = Σ n(n−1) aₙ xⁿ⁻².`,
      rule: "Power-series method (ordinary point at x=0)",
      why: "Polynomial coefficients in p(x), q(x) make x=0 an ordinary point, so a Taylor expansion converges in a neighborhood.",
    },
    {
      number: 2,
      title: "Apply initial conditions",
      content: `From y(0) = ${a0} we get a₀ = ${a0}.\nFrom y'(0) = ${a1} we get a₁ = ${a1}.`,
      rule: "Identification of leading coefficients",
    },
    {
      number: 3,
      title: "Derive the recurrence relation",
      content:
        "Substituting the series into the ODE and equating coefficients of xⁿ gives\n  (n+2)(n+1) a_{n+2} = − Σ_{k=0..n} [ p_k (n−k+1) a_{n−k+1} + q_k a_{n−k} ]\nwhere p_k, q_k are the Taylor coefficients of p(x) and q(x).",
      rule: "Cauchy product of power series",
    },
    {
      number: 4,
      title: "Compute coefficients aₙ",
      content: a
        .map((v, n) => `a_${n} = ${fmt(v)}`)
        .join("\n"),
      rule: "Iterative solution of the recurrence",
    },
    {
      number: 5,
      title: "Assemble the truncated series",
      content: `y(x) ≈ ${terms} + O(x^${N + 1})`,
      result: `y(x) = ${terms}`,
      rule: "Truncation at order N=" + N,
    },
  ];

  return {
    steps,
    finalAnswer: `y(x) = ${terms} + O(x^${N + 1})`,
    equationType: "Linear 2nd-order ODE — series solution",
    method: "Power-series (Frobenius / ordinary point) method",
  };
}
