// Vector calculus engine — symbolic gradient, divergence, curl, Laplacian, Jacobian, Hessian.
// Uses mathjs for symbolic differentiation. Pure-deterministic, no AI.
import { derivative, parse, simplify } from "mathjs";

const VARS = ["x", "y", "z"] as const;
type Var = (typeof VARS)[number];

const d = (expr: string, v: Var): string => {
  try {
    return simplify(derivative(expr, v)).toString();
  } catch {
    return "0";
  }
};

export interface ScalarField {
  expr: string; // f(x,y,z)
}
export interface VectorField {
  P: string; // i-component
  Q: string; // j-component
  R: string; // k-component
}

export interface GradientResult {
  components: { dx: string; dy: string; dz: string };
  latex: string;
}

export function gradient(f: string): GradientResult {
  const dx = d(f, "x");
  const dy = d(f, "y");
  const dz = d(f, "z");
  return {
    components: { dx, dy, dz },
    latex: `\\nabla f = \\left(${dx},\\; ${dy},\\; ${dz}\\right)`,
  };
}

export interface DivergenceResult {
  value: string;
  terms: { dPdx: string; dQdy: string; dRdz: string };
  latex: string;
}

export function divergence(F: VectorField): DivergenceResult {
  const dPdx = d(F.P, "x");
  const dQdy = d(F.Q, "y");
  const dRdz = d(F.R, "z");
  const sum = simplify(`(${dPdx}) + (${dQdy}) + (${dRdz})`).toString();
  return {
    value: sum,
    terms: { dPdx, dQdy, dRdz },
    latex: `\\nabla \\cdot \\mathbf{F} = ${dPdx} + ${dQdy} + ${dRdz} = ${sum}`,
  };
}

export interface CurlResult {
  components: { i: string; j: string; k: string };
  latex: string;
}

export function curl(F: VectorField): CurlResult {
  // (∂R/∂y - ∂Q/∂z, ∂P/∂z - ∂R/∂x, ∂Q/∂x - ∂P/∂y)
  const i = simplify(`(${d(F.R, "y")}) - (${d(F.Q, "z")})`).toString();
  const j = simplify(`(${d(F.P, "z")}) - (${d(F.R, "x")})`).toString();
  const k = simplify(`(${d(F.Q, "x")}) - (${d(F.P, "y")})`).toString();
  return {
    components: { i, j, k },
    latex: `\\nabla \\times \\mathbf{F} = \\left(${i},\\; ${j},\\; ${k}\\right)`,
  };
}

export interface LaplacianResult {
  value: string;
  latex: string;
}

export function laplacian(f: string): LaplacianResult {
  const fxx = d(d(f, "x"), "x");
  const fyy = d(d(f, "y"), "y");
  const fzz = d(d(f, "z"), "z");
  const sum = simplify(`(${fxx}) + (${fyy}) + (${fzz})`).toString();
  return {
    value: sum,
    latex: `\\nabla^2 f = ${fxx} + ${fyy} + ${fzz} = ${sum}`,
  };
}

export interface HessianResult {
  matrix: string[][]; // 3x3
  vars: Var[];
}

export function hessian(f: string): HessianResult {
  const vars: Var[] = ["x", "y", "z"];
  const matrix = vars.map((vi) => vars.map((vj) => d(d(f, vi), vj)));
  return { matrix, vars };
}

export interface JacobianResult {
  matrix: string[][];
  rows: string[]; // component labels
  vars: Var[];
}

export function jacobian(F: VectorField): JacobianResult {
  const vars: Var[] = ["x", "y", "z"];
  const comps = [F.P, F.Q, F.R];
  const matrix = comps.map((c) => vars.map((v) => d(c, v)));
  return { matrix, rows: ["P", "Q", "R"], vars };
}

// Identity check: curl(grad f) ≡ 0; div(curl F) ≡ 0
export function isConservative(F: VectorField): boolean {
  const c = curl(F);
  try {
    const all = [c.components.i, c.components.j, c.components.k].every((e) => {
      const s = simplify(e).toString().replace(/\s/g, "");
      return s === "0";
    });
    return all;
  } catch {
    return false;
  }
}

export function evaluateAtPoint(expr: string, point: { x: number; y: number; z: number }): number {
  try {
    const node = parse(expr);
    return node.evaluate(point);
  } catch {
    return NaN;
  }
}
