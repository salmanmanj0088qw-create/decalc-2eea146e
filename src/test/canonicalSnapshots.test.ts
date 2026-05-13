/**
 * Sprint 1 — canonical-problem snapshot regression suite.
 *
 * These are problems whose answers are mathematically fixed. If any of
 * them ever drift, a refactor of the solver/verification pipeline has
 * broken something and the PR must be blocked.
 *
 * Keep this list small, exact, and additive — never relax an assertion
 * to make a regression go away. Fix the engine instead.
 */
import { describe, it, expect } from "vitest";
import {
  verifyDerivative,
  verifyDefiniteIntegral,
  verifyQuadraticRoots,
  verifySymbolicEquality,
  verifyAtPoints,
  MULTI_REGION_POINTS,
} from "@/lib/verificationEngine";

describe("Canonical math snapshots — must never regress", () => {
  describe("Derivatives", () => {
    const cases: { f: string; df: string }[] = [
      { f: "x^2", df: "2*x" },
      { f: "x^3", df: "3*x^2" },
      { f: "sin(x)", df: "cos(x)" },
      { f: "cos(x)", df: "-sin(x)" },
      { f: "exp(x)", df: "exp(x)" },
      { f: "log(x)", df: "1/x" },
      { f: "x*sin(x)", df: "sin(x) + x*cos(x)" },
      { f: "x^2 + 3*x + 1", df: "2*x + 3" },
      { f: "1/x", df: "-1/x^2" },
      { f: "sqrt(x)", df: "1/(2*sqrt(x))" },
    ];
    cases.forEach(({ f, df }) => {
      it(`d/dx[${f}] = ${df}`, () => {
        const r = verifyDerivative(f, df, "x", MULTI_REGION_POINTS);
        expect(r.verified, r.details).toBe(true);
      });
    });
  });

  describe("Quadratic roots", () => {
    it("x² − 5x + 6 → roots 2, 3", () => {
      expect(verifyQuadraticRoots(1, -5, 6, [2, 3]).verified).toBe(true);
    });
    it("x² − 1 → roots ±1", () => {
      expect(verifyQuadraticRoots(1, 0, -1, [1, -1]).verified).toBe(true);
    });
    it("2x² − 4x + 2 → root 1 (double)", () => {
      expect(verifyQuadraticRoots(2, -4, 2, [1]).verified).toBe(true);
    });
  });

  describe("Definite integrals", () => {
    it("∫₀¹ x² dx = 1/3", () => {
      expect(verifyDefiniteIntegral("x^2", 0, 1, 1 / 3).verified).toBe(true);
    });
    it("∫₀^π sin(x) dx = 2", () => {
      expect(verifyDefiniteIntegral("sin(x)", 0, Math.PI, 2).verified).toBe(true);
    });
    it("∫₁^e (1/x) dx = 1", () => {
      expect(verifyDefiniteIntegral("1/x", 1, Math.E, 1).verified).toBe(true);
    });
    it("∫₀¹ exp(x) dx = e − 1", () => {
      expect(verifyDefiniteIntegral("exp(x)", 0, 1, Math.E - 1).verified).toBe(true);
    });
  });

  describe("Algebraic identities (symbolic)", () => {
    it("(x+1)² ≡ x² + 2x + 1", () => {
      // Either symbolic-equal or numerically equal at sample points must hold.
      const sym = verifySymbolicEquality("(x+1)^2", "x^2 + 2*x + 1");
      const num = verifyAtPoints("(x+1)^2", "x^2 + 2*x + 1");
      expect(sym.verified || num.verified).toBe(true);
    });
    it("sin²(x) + cos²(x) ≡ 1", () => {
      const num = verifyAtPoints("sin(x)^2 + cos(x)^2", "1");
      expect(num.verified).toBe(true);
    });
  });

  describe("Negative cases — must be detected", () => {
    it("Wrong derivative of x² is rejected", () => {
      expect(verifyDerivative("x^2", "3*x").verified).toBe(false);
    });
    it("Wrong quadratic roots are rejected", () => {
      expect(verifyQuadraticRoots(1, -5, 6, [1, 4]).verified).toBe(false);
    });
    it("Wrong integral value is rejected", () => {
      expect(verifyDefiniteIntegral("x^2", 0, 1, 0.5).verified).toBe(false);
    });
  });
});
