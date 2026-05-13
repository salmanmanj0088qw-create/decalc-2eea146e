import { describe, it, expect } from "vitest";
import {
  evalAt, derivativeAt, bisection, newton, secant,
  trapezoid, simpson13, simpson38,
} from "@/lib/numericalMethodsEngine";

describe("numericalMethodsEngine", () => {
  it("evaluates expressions", () => {
    expect(evalAt("x^2 + 1", 3)).toBe(10);
  });
  it("numerical derivative of x^3 at x=2 ≈ 12", () => {
    expect(derivativeAt("x^3", 2)).toBeCloseTo(12, 4);
  });
  it("bisection finds √2 root of x^2-2 in [1,2]", () => {
    const r = bisection("x^2 - 2", 1, 2);
    expect(r.converged).toBe(true);
    expect(r.root).toBeCloseTo(Math.SQRT2, 7);
  });
  it("Newton finds √2 from x0=1.5", () => {
    const r = newton("x^2 - 2", 1.5);
    expect(r.converged).toBe(true);
    expect(r.root).toBeCloseTo(Math.SQRT2, 9);
  });
  it("Secant finds root of cos(x) - x near π/4", () => {
    const r = secant("cos(x) - x", 0, 1);
    expect(r.converged).toBe(true);
    expect(r.root).toBeCloseTo(0.7390851332, 7);
  });
  it("trapezoid ∫₀¹ x² dx ≈ 1/3", () => {
    expect(trapezoid("x^2", 0, 1, 1000)).toBeCloseTo(1 / 3, 5);
  });
  it("Simpson 1/3 ∫₀¹ x² dx = 1/3 (exact for polynomials ≤ 3)", () => {
    expect(simpson13("x^2", 0, 1, 10)).toBeCloseTo(1 / 3, 10);
  });
  it("Simpson 3/8 ∫₀π sin(x) dx ≈ 2", () => {
    expect(simpson38("sin(x)", 0, Math.PI, 30)).toBeCloseTo(2, 5);
  });
  it("Simpson 1/3 rejects odd n", () => {
    expect(() => simpson13("x", 0, 1, 3)).toThrow();
  });
  it("bisection rejects same-sign endpoints", () => {
    expect(() => bisection("x^2 + 1", 0, 1)).toThrow();
  });
});
