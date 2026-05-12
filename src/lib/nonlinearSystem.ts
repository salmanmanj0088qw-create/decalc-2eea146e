/**
 * Nonlinear 2-D autonomous system solver — Sprint C.
 *
 *   x'(t) = f(x, y)
 *   y'(t) = g(x, y)
 *
 * Pipeline:
 *   1. Parse f, g as mathjs expressions.
 *   2. Find equilibria via a multi-start Newton iteration on a coarse grid.
 *   3. Compute the Jacobian J at each equilibrium (numerical finite diff).
 *   4. Classify (stable/unstable node, saddle, spiral, center, degenerate).
 *   5. Sample a handful of trajectories with RK4 to build a phase portrait.
 *
 * The trajectories are returned as `phaseTrajectories` (arrays of [x,y]
 * points) on the SolverResult; downstream UI can render them with the
 * existing phase-portrait component.
 */
import type { SolverResult, SolverStep } from "./equationSolver";
import { evaluate, derivative } from "mathjs";

interface Detection {
  isSystem: boolean;
  fExpr?: string;
  gExpr?: string;
}

const SIDE = String.raw`[^,;\n]+`;

/**
 * Detect inputs like:
 *   x' = x*y - x, y' = -y + x^2
 *   dx/dt = sin(y), dy/dt = -x + y^3
 */
export function detectNonlinearSystem(input: string): Detection {
  const s = input.replace(/\s+/g, "");
  const re1 = new RegExp(String.raw`x'?=(${SIDE.replace(/,/g, "")}),y'?=(${SIDE.replace(/,/g, "")})`);
  const re2 = /dx\/dt=([^,;]+),dy\/dt=([^,;]+)/;
  const m = s.match(re1) || s.match(re2);
  if (!m) return { isSystem: false };
  const f = m[1].trim();
  const g = m[2].trim();
  // Reject pure linear systems (handled by existing system-of-ODEs code).
  // Heuristic: nonlinear if any term contains x*y, x^2, y^2, sin/cos/exp/log of variables.
  const nonlinearMarkers = /(x\*y|y\*x|x\^2|y\^2|x\*x|y\*y|sin\(|cos\(|tan\(|exp\(|log\(|ln\()/;
  if (!nonlinearMarkers.test(f) && !nonlinearMarkers.test(g)) return { isSystem: false };
  return { isSystem: true, fExpr: f, gExpr: g };
}

const safeEval = (expr: string, x: number, y: number): number => {
  try { const v = Number(evaluate(expr, { x, y })); return Number.isFinite(v) ? v : NaN; }
  catch { return NaN; }
};

function newton2D(f: string, g: string, x0: number, y0: number): { x: number; y: number } | null {
  let x = x0, y = y0;
  for (let i = 0; i < 60; i++) {
    const fv = safeEval(f, x, y), gv = safeEval(g, x, y);
    if (!Number.isFinite(fv) || !Number.isFinite(gv)) return null;
    if (Math.abs(fv) + Math.abs(gv) < 1e-10) return { x, y };
    const h = 1e-6;
    const fx = (safeEval(f, x + h, y) - fv) / h;
    const fy = (safeEval(f, x, y + h) - fv) / h;
    const gx = (safeEval(g, x + h, y) - gv) / h;
    const gy = (safeEval(g, x, y + h) - gv) / h;
    const det = fx * gy - fy * gx;
    if (Math.abs(det) < 1e-14) return null;
    const dx = (gy * fv - fy * gv) / det;
    const dy = (-gx * fv + fx * gv) / det;
    x -= dx; y -= dy;
    if (Math.abs(x) > 1e6 || Math.abs(y) > 1e6) return null;
  }
  return null;
}

function findEquilibria(f: string, g: string): { x: number; y: number }[] {
  const found: { x: number; y: number }[] = [];
  const range = [-3, -1.5, 0, 1.5, 3];
  for (const x0 of range) for (const y0 of range) {
    const eq = newton2D(f, g, x0, y0);
    if (!eq) continue;
    if (found.some(e => Math.hypot(e.x - eq.x, e.y - eq.y) < 1e-3)) continue;
    found.push({ x: Math.abs(eq.x) < 1e-9 ? 0 : eq.x, y: Math.abs(eq.y) < 1e-9 ? 0 : eq.y });
  }
  return found;
}

interface Classification {
  type: string;
  trace: number;
  det: number;
  discriminant: number;
  jacobian: [[number, number], [number, number]];
  eigenvalues: { re: number; im: number }[];
}

function classifyEquilibrium(f: string, g: string, x: number, y: number): Classification {
  const h = 1e-5;
  const fx = (safeEval(f, x + h, y) - safeEval(f, x - h, y)) / (2 * h);
  const fy = (safeEval(f, x, y + h) - safeEval(f, x, y - h)) / (2 * h);
  const gx = (safeEval(g, x + h, y) - safeEval(g, x - h, y)) / (2 * h);
  const gy = (safeEval(g, x, y + h) - safeEval(g, x, y - h)) / (2 * h);
  const trace = fx + gy;
  const det = fx * gy - fy * gx;
  const disc = trace * trace - 4 * det;
  let evals: { re: number; im: number }[];
  if (disc >= 0) {
    const r = Math.sqrt(disc);
    evals = [{ re: (trace + r) / 2, im: 0 }, { re: (trace - r) / 2, im: 0 }];
  } else {
    const r = Math.sqrt(-disc);
    evals = [{ re: trace / 2, im: r / 2 }, { re: trace / 2, im: -r / 2 }];
  }
  let type = "Degenerate";
  if (Math.abs(det) < 1e-10) type = "Degenerate / non-isolated";
  else if (det < 0) type = "Saddle (unstable)";
  else if (disc >= 0) type = trace < 0 ? "Stable node" : trace > 0 ? "Unstable node" : "Degenerate";
  else type = Math.abs(trace) < 1e-10 ? "Center" : trace < 0 ? "Stable spiral" : "Unstable spiral";
  return { type, trace, det, discriminant: disc, jacobian: [[fx, fy], [gx, gy]], eigenvalues: evals };
}

function rk4Trajectory(f: string, g: string, x0: number, y0: number, steps = 400, dt = 0.05): Array<[number, number]> {
  const out: Array<[number, number]> = [[x0, y0]];
  let x = x0, y = y0;
  for (let i = 0; i < steps; i++) {
    const k1x = safeEval(f, x, y), k1y = safeEval(g, x, y);
    const k2x = safeEval(f, x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
    const k2y = safeEval(g, x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
    const k3x = safeEval(f, x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
    const k3y = safeEval(g, x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
    const k4x = safeEval(f, x + dt * k3x, y + dt * k3y);
    const k4y = safeEval(g, x + dt * k3x, y + dt * k3y);
    if (![k1x, k1y, k2x, k2y, k3x, k3y, k4x, k4y].every(Number.isFinite)) break;
    x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    if (Math.abs(x) > 50 || Math.abs(y) > 50) break;
    out.push([x, y]);
  }
  return out;
}

const fmt = (v: number) => Math.abs(v - Math.round(v)) < 1e-7 ? String(Math.round(v)) : Number(v.toFixed(6)).toString();

export interface NonlinearSystemResult extends SolverResult {
  /** Equilibria + classification. */
  equilibria?: Array<{ point: [number, number]; classification: Classification }>;
  /** Sampled trajectories for phase portrait. */
  phaseTrajectories?: Array<Array<[number, number]>>;
}

export function solveNonlinearSystem(input: string): NonlinearSystemResult | null {
  const det = detectNonlinearSystem(input);
  if (!det.isSystem || !det.fExpr || !det.gExpr) return null;
  const { fExpr: f, gExpr: g } = det;

  const eqs = findEquilibria(f, g);
  const classified = eqs.map(p => ({ point: [p.x, p.y] as [number, number], classification: classifyEquilibrium(f, g, p.x, p.y) }));

  // Build trajectories from a small grid of starting points.
  const starts: Array<[number, number]> = [];
  for (const x0 of [-2, -1, 1, 2]) for (const y0 of [-2, -1, 1, 2]) starts.push([x0, y0]);
  const trajectories = starts.map(([x0, y0]) => rk4Trajectory(f, g, x0, y0));

  const eqStr = classified.length === 0
    ? "No equilibria found in the search window."
    : classified
      .map(e => `  • (${fmt(e.point[0])}, ${fmt(e.point[1])})  →  ${e.classification.type}`)
      .join("\n");

  const linearAttempt = (() => {
    try {
      const fx = derivative(f, "x").toString();
      const fy = derivative(f, "y").toString();
      const gx = derivative(g, "x").toString();
      const gy = derivative(g, "y").toString();
      return `J(x,y) = [[ ${fx}, ${fy} ], [ ${gx}, ${gy} ]]`;
    } catch { return null; }
  })();

  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Identify the autonomous system",
      content: `x' = ${f}\ny' = ${g}\nNonlinear in (x, y) — closed-form solutions in elementary functions are typically unavailable, so we analyse it qualitatively.`,
      rule: "Planar autonomous nonlinear system",
      why: "For nonlinear systems the global picture is built from local linearisation around equilibria + simulated trajectories.",
    },
    {
      number: 2,
      title: "Find the equilibrium points",
      content: `Solve f(x,y) = g(x,y) = 0 by multi-start Newton iteration on a coarse grid:\n${eqStr}`,
      rule: "Newton's method in 2-D",
    },
    ...(linearAttempt ? [{
      number: 3,
      title: "Compute the Jacobian (linearisation)",
      content: linearAttempt,
      rule: "Hartman–Grobman theorem",
      why: "Near each hyperbolic equilibrium the system is qualitatively equivalent to its linearisation.",
    }] : []),
    {
      number: linearAttempt ? 4 : 3,
      title: "Classify each equilibrium",
      content: classified.length === 0 ? "No equilibria found in [−3, 3]²." : classified.map(e => {
        const c = e.classification;
        const ev = c.eigenvalues.map(λ => Math.abs(λ.im) < 1e-10 ? `λ = ${fmt(λ.re)}` : `λ = ${fmt(λ.re)} ± ${fmt(Math.abs(λ.im))}i`).join(",  ");
        return `(${fmt(e.point[0])}, ${fmt(e.point[1])}):  trace = ${fmt(c.trace)}, det = ${fmt(c.det)}, Δ = ${fmt(c.discriminant)}\n   Eigenvalues: ${ev}\n   Type: ${c.type}`;
      }).join("\n\n"),
      rule: "Trace–determinant plane",
    },
    {
      number: linearAttempt ? 5 : 4,
      title: "Sample phase trajectories (RK4)",
      content: `${trajectories.length} trajectories integrated for t ∈ [0, 20] from a 4×4 grid of initial points.\nThe phase portrait is rendered alongside this solution.`,
      result: `${classified.length} equilibrium ${classified.length === 1 ? "point" : "points"} classified; phase portrait ready.`,
      rule: "Runge–Kutta 4 numerical integration",
    },
  ];

  return {
    steps,
    finalAnswer: classified.length === 0
      ? "No equilibria found; trajectories simulated for qualitative analysis."
      : `Equilibria: ${classified.map(e => `(${fmt(e.point[0])}, ${fmt(e.point[1])}) — ${e.classification.type}`).join(";  ")}`,
    equationType: "Nonlinear autonomous 2-D system",
    method: "Equilibrium analysis + Jacobian linearisation + RK4 phase portrait",
    equilibria: classified,
    phaseTrajectories: trajectories,
  };
}
