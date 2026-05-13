/**
 * Numerical Methods Engine — deterministic, no AI.
 * Root-finding (bisection, Newton, secant), numerical integration
 * (trapezoid, Simpson 1/3, Simpson 3/8), numerical differentiation.
 */
import { create, all } from "mathjs";

const math = create(all, {});

const compile = (expr: string) => {
  const node = math.parse(expr);
  return node.compile();
};

export const evalAt = (expr: string, x: number, varName = "x"): number => {
  const c = compile(expr);
  return Number(c.evaluate({ [varName]: x }));
};

export const derivativeAt = (expr: string, x: number, varName = "x", h = 1e-6): number => {
  // Central difference
  return (evalAt(expr, x + h, varName) - evalAt(expr, x - h, varName)) / (2 * h);
};

export interface RootResult {
  root: number;
  iterations: { i: number; x: number; fx: number; extra?: Record<string, number> }[];
  converged: boolean;
  method: string;
}

export function bisection(
  expr: string,
  a: number,
  b: number,
  tol = 1e-8,
  maxIter = 200,
): RootResult {
  let fa = evalAt(expr, a);
  let fb = evalAt(expr, b);
  if (fa * fb > 0) throw new Error("Bisection requires f(a) and f(b) of opposite signs.");
  const iters: RootResult["iterations"] = [];
  let mid = a;
  for (let i = 0; i < maxIter; i++) {
    mid = (a + b) / 2;
    const fm = evalAt(expr, mid);
    iters.push({ i, x: mid, fx: fm, extra: { a, b } });
    if (Math.abs(fm) < tol || (b - a) / 2 < tol) {
      return { root: mid, iterations: iters, converged: true, method: "Bisection" };
    }
    if (fa * fm < 0) { b = mid; fb = fm; } else { a = mid; fa = fm; }
  }
  return { root: mid, iterations: iters, converged: false, method: "Bisection" };
}

export function newton(
  expr: string,
  x0: number,
  tol = 1e-10,
  maxIter = 100,
): RootResult {
  const iters: RootResult["iterations"] = [];
  let x = x0;
  for (let i = 0; i < maxIter; i++) {
    const fx = evalAt(expr, x);
    const dfx = derivativeAt(expr, x);
    iters.push({ i, x, fx, extra: { dfx } });
    if (Math.abs(fx) < tol) {
      return { root: x, iterations: iters, converged: true, method: "Newton-Raphson" };
    }
    if (Math.abs(dfx) < 1e-14) throw new Error("Derivative ≈ 0; Newton's method fails.");
    x = x - fx / dfx;
  }
  return { root: x, iterations: iters, converged: false, method: "Newton-Raphson" };
}

export function secant(
  expr: string,
  x0: number,
  x1: number,
  tol = 1e-10,
  maxIter = 100,
): RootResult {
  const iters: RootResult["iterations"] = [];
  let f0 = evalAt(expr, x0);
  for (let i = 0; i < maxIter; i++) {
    const f1 = evalAt(expr, x1);
    iters.push({ i, x: x1, fx: f1 });
    if (Math.abs(f1) < tol) {
      return { root: x1, iterations: iters, converged: true, method: "Secant" };
    }
    if (Math.abs(f1 - f0) < 1e-14) throw new Error("Secant denominator ≈ 0.");
    const x2 = x1 - (f1 * (x1 - x0)) / (f1 - f0);
    x0 = x1; f0 = f1; x1 = x2;
  }
  return { root: x1, iterations: iters, converged: false, method: "Secant" };
}

// ===== Integration =====

export function trapezoid(expr: string, a: number, b: number, n: number): number {
  if (n <= 0) throw new Error("n must be positive.");
  const h = (b - a) / n;
  let s = 0.5 * (evalAt(expr, a) + evalAt(expr, b));
  for (let i = 1; i < n; i++) s += evalAt(expr, a + i * h);
  return s * h;
}

export function simpson13(expr: string, a: number, b: number, n: number): number {
  if (n % 2 !== 0) throw new Error("Simpson's 1/3 requires even n.");
  const h = (b - a) / n;
  let s = evalAt(expr, a) + evalAt(expr, b);
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    s += (i % 2 === 0 ? 2 : 4) * evalAt(expr, x);
  }
  return (s * h) / 3;
}

export function simpson38(expr: string, a: number, b: number, n: number): number {
  if (n % 3 !== 0) throw new Error("Simpson's 3/8 requires n divisible by 3.");
  const h = (b - a) / n;
  let s = evalAt(expr, a) + evalAt(expr, b);
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    s += (i % 3 === 0 ? 2 : 3) * evalAt(expr, x);
  }
  return (3 * s * h) / 8;
}
