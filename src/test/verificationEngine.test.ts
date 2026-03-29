import { describe, it, expect } from "vitest";
import { verifyDerivative, verifyDefiniteIntegral, verifyQuadraticRoots, verifyAtPoints } from "@/lib/verificationEngine";

describe("Verification Engine", () => {
  it("verifies correct derivative: d/dx[x^2] = 2x", () => {
    const r = verifyDerivative("x^2", "2*x");
    expect(r.verified).toBe(true);
  });

  it("verifies correct derivative: d/dx[sin(x)] = cos(x)", () => {
    const r = verifyDerivative("sin(x)", "cos(x)");
    expect(r.verified).toBe(true);
  });

  it("detects incorrect derivative", () => {
    const r = verifyDerivative("x^2", "3*x");
    expect(r.verified).toBe(false);
  });

  it("verifies definite integral: ∫₀¹ x² dx = 1/3", () => {
    const r = verifyDefiniteIntegral("x^2", 0, 1, 1/3);
    expect(r.verified).toBe(true);
  });

  it("verifies definite integral: ∫₀^π sin(x) dx = 2", () => {
    const r = verifyDefiniteIntegral("sin(x)", 0, Math.PI, 2);
    expect(r.verified).toBe(true);
  });

  it("verifies quadratic roots: x²-5x+6=0 → x=2,3", () => {
    const r = verifyQuadraticRoots(1, -5, 6, [2, 3]);
    expect(r.verified).toBe(true);
  });

  it("detects wrong quadratic roots", () => {
    const r = verifyQuadraticRoots(1, -5, 6, [1, 4]);
    expect(r.verified).toBe(false);
  });

  it("verifies point equality", () => {
    const r = verifyAtPoints("2*x", "x+x");
    expect(r.verified).toBe(true);
  });
});
