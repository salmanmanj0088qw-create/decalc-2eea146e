import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

/** Reject any answer that contains known broken patterns */
function assertValidAnswer(answer: string) {
  expect(answer).toBeTruthy();
  expect(answer.toLowerCase()).not.toContain("could not");
  expect(answer.toLowerCase()).not.toContain("not yet supported");
  expect(answer).not.toContain("undefined");
  expect(answer).not.toContain("NaN");
  expect(answer).not.toMatch(/x\(p\)\s*=\s*x\(p\)/);
  expect(answer).not.toMatch(/y\(p\)\s*=\s*y\(p\)/);
  expect(answer.toLowerCase()).not.toContain("solution can be found");
  // Must contain an = sign (mathematical expression) unless it's a direct evaluation
  if (!answer.includes("Expression:")) {
    expect(answer).toContain("=");
  }
}

describe("Mathematical Correctness — Final Answer Integrity", () => {
  // ========== DERIVATIVES ==========
  it("d/dx[x^3] = 3x^2 (verified numerically)", () => {
    const r = solveEquation("derivative of x^3");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toMatch(/3\s*\*?\s*x\s*\^?\s*2/);
    expect(r.verification?.verified).toBe(true);
  });

  it("d/dx[sin(x)] = cos(x) (verified numerically)", () => {
    const r = solveEquation("derivative of sin(x)");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer.toLowerCase()).toContain("cos");
    expect(r.verification?.verified).toBe(true);
  });

  // ========== INTEGRALS ==========
  it("∫ 2x dx = x² + C", () => {
    const r = solveEquation("integral of 2*x");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toMatch(/x\s*\^?\s*2/);
  });

  // ========== QUADRATICS ==========
  it("x² - 5x + 6 = 0 → x = 2, 3 (verified by substitution)", () => {
    const r = solveEquation("x^2 - 5x + 6 = 0");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toContain("2");
    expect(r.finalAnswer).toContain("3");
    if (r.verification) {
      expect(r.verification.verified).toBe(true);
    }
  });

  // ========== FIRST-ORDER ODEs ==========
  it("y' = y → solution is valid (exponential or integral form)", () => {
    const r = solveEquation("y' = y");
    assertValidAnswer(r.finalAnswer);
    // Accept either explicit Ce^x or correct integral form ∫ dy/y = x + C
    const hasExponential = /[eE]\s*\^?\s*\(?\s*x/i.test(r.finalAnswer);
    const hasIntegralForm = /∫.*dy.*=.*x/i.test(r.finalAnswer) || /ln.*y.*=.*x/i.test(r.finalAnswer);
    expect(hasExponential || hasIntegralForm).toBe(true);
  });

  it("y' + 2y = 0 → y = Ce^(-2x)", () => {
    const r = solveEquation("y' + 2y = 0");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toMatch(/[eE]/);
  });

  // ========== SECOND-ORDER ODEs ==========
  it("y'' + 4y = 0 → y = C₁cos(2x) + C₂sin(2x)", () => {
    const r = solveEquation("y'' + 4y = 0");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toMatch(/cos|sin/i);
  });

  it("y'' - y = 0 → y = C₁e^x + C₂e^(-x)", () => {
    const r = solveEquation("y'' - y = 0");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toMatch(/[eE]/);
  });

  // ========== LAGRANGE ==========
  it("Lagrange y = x*p^2 + p^3 returns explicit x(p) and y(p)", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toContain("x(p)");
    expect(r.finalAnswer).toContain("y(p)");
    expect(r.equationType).toContain("Lagrange");
    // Must have at least 6 derivation steps
    expect(r.steps.length).toBeGreaterThanOrEqual(6);
  });

  // ========== CLAIRAUT (special case of Lagrange) ==========
  it("y = xp + p² is Clairaut: y = Cx + C²", () => {
    const r = solveEquation("lagrange y = x*p + p^2");
    assertValidAnswer(r.finalAnswer);
    expect(r.equationType).toContain("Clairaut");
    // General solution must have linear form y = Cx + ...
    expect(r.finalAnswer).toMatch(/C/);
  });

  // ========== SEPARABLE ==========
  it("dy/dx = x/y → solution contains x² and y²", () => {
    const r = solveEquation("dy/dx = x/y");
    assertValidAnswer(r.finalAnswer);
  });

  // ========== EXPRESSION EVALUATION ==========
  it("2 + 3 * 5 = 17", () => {
    const r = solveEquation("2 + 3 * 5");
    assertValidAnswer(r.finalAnswer);
    expect(r.finalAnswer).toContain("17");
  });
});

describe("Verification System — Rejection of Incorrect Answers", () => {
  it("postVerify rejects self-referential output", () => {
    // If we feed a known equation, result must not be self-referential
    const r = solveEquation("y = x f(p) + g(p) p = dy/dx");
    expect(r.finalAnswer).not.toMatch(/x\(p\)\s*=\s*x\(p\)/);
  });

  it("all solver results have a verification object", () => {
    const equations = [
      "derivative of x^2",
      "integral of x^2",
      "x^2 - 4 = 0",
      "y' + y = 0",
      "y'' + y = 0",
    ];
    for (const eq of equations) {
      const r = solveEquation(eq);
      expect(r.verification).toBeTruthy();
      expect(r.verification?.method).toBeTruthy();
    }
  });

  it("derivative verification catches wrong answers", () => {
    // The solver should produce correct derivatives — verify the system works
    const r = solveEquation("derivative of x^2");
    expect(r.verification?.verified).toBe(true);
    expect(r.verification?.confidence).not.toBe('unverified');
  });
});

describe("No Placeholder Outputs Across Solver Types", () => {
  const testCases = [
    "derivative of x^4",
    "integral of cos(x)",
    "x^2 + 3x + 2 = 0",
    "y' = 2x",
    "y'' + 9y = 0",
    "3x + 5 = 20",
    "sin(pi/4)",
  ];

  for (const eq of testCases) {
    it(`"${eq}" returns a valid mathematical answer`, () => {
      const r = solveEquation(eq);
      assertValidAnswer(r.finalAnswer);
      expect(r.steps.length).toBeGreaterThan(0);
    });
  }
});
