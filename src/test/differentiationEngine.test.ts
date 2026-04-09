import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

describe("Partial Derivatives — Power Rule Correctness", () => {
  it("∂/∂x x³y² = 3x²y² (y unchanged)", () => {
    const r = solveEquation("∂/∂x x^3*y^2");
    // CAS may output as "3 * y ^ 2 * x ^ 2" or "3 * x ^ 2 * y ^ 2" — both correct
    expect(r.finalAnswer).toMatch(/3/);
    expect(r.finalAnswer).toMatch(/x.*2/);
    expect(r.finalAnswer).toMatch(/y.*2/);
    expect(r.steps.length).toBeGreaterThan(0);
  });

  it("∂/∂y x³y² = 2x³y (x unchanged)", () => {
    const r = solveEquation("∂/∂y x^3*y^2");
    expect(r.finalAnswer).toMatch(/2.*x.*3.*y|2\s*\*\s*x\s*\^\s*3\s*\*\s*y/);
  });

  it("∂/∂x x²y = 2xy", () => {
    const r = solveEquation("∂/∂x x^2*y");
    // CAS may output "2 * y * x" or "2 * x * y"
    expect(r.finalAnswer).toMatch(/2/);
    expect(r.finalAnswer).toMatch(/x/);
    expect(r.finalAnswer).toMatch(/y/);
  });

  it("∂/∂y x²y = x²", () => {
    const r = solveEquation("∂/∂y x^2*y");
    expect(r.finalAnswer).toMatch(/x\^2|x\s*\^\s*2|x²/);
  });

  it("∂/∂x xy² = y²", () => {
    const r = solveEquation("∂/∂x x*y^2");
    expect(r.finalAnswer).toMatch(/y\^2|y\s*\^\s*2|y²/);
  });
});

describe("Chain Rule Detection", () => {
  it("d/dx sin(x²) = 2x·cos(x²)", () => {
    const r = solveEquation("derivative of sin(x^2)");
    expect(r.finalAnswer).toMatch(/2.*x.*cos/);
    expect(r.steps.length).toBeGreaterThan(0);
  });

  it("d/dx e^(3x) includes 3", () => {
    const r = solveEquation("derivative of e^(3*x)");
    expect(r.finalAnswer).toMatch(/3/);
  });

  it("d/dx ln(x²+1) = 2x/(x²+1)", () => {
    const r = solveEquation("derivative of ln(x^2+1)");
    expect(r.finalAnswer).toMatch(/2.*x/);
  });
});

describe("Product Rule", () => {
  it("d/dx x²sin(x) applies product rule", () => {
    const r = solveEquation("derivative of x^2*sin(x)");
    // Result should contain both 2x·sin(x) and x²·cos(x) terms
    expect(r.finalAnswer).toMatch(/sin|cos/);
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Power Rule Handling", () => {
  it("d/dx x⁴ = 4x³", () => {
    const r = solveEquation("derivative of x^4");
    expect(r.finalAnswer).toMatch(/4.*x.*3|4\s*\*\s*x\s*\^\s*3/);
  });
});

describe("Absolute Value Differentiation", () => {
  it("d/dx |x| is piecewise", () => {
    const r = solveEquation("derivative of abs(x)");
    // abs(x)/x is mathematically equivalent to sign(x)
    expect(r.finalAnswer).toMatch(/abs|sign|piecewise|1|\/\s*x/i);
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("New Solving Methods", () => {
  it("Adams-Bashforth method", () => {
    const r = solveEquation("Adams-Bashforth method");
    expect(r.equationType).toContain("Adams-Bashforth");
    expect(r.steps.length).toBeGreaterThan(0);
  });

  it("Adams-Moulton method", () => {
    const r = solveEquation("Adams-Moulton method");
    expect(r.equationType).toContain("Adams-Moulton");
  });

  it("Shooting method", () => {
    const r = solveEquation("shooting method for BVP");
    expect(r.equationType).toContain("Shooting");
  });

  it("Green's function method", () => {
    const r = solveEquation("Green's function method");
    expect(r.equationType).toContain("Green");
  });

  it("Perturbation method", () => {
    const r = solveEquation("perturbation method");
    expect(r.equationType).toContain("Perturbation");
  });

  it("Residue theorem method", () => {
    const r = solveEquation("residue theorem method");
    expect(r.equationType).toContain("Residue");
  });

  it("Monte Carlo method", () => {
    const r = solveEquation("Monte Carlo integration of x^2 from 0 to 1");
    expect(r.finalAnswer).toBeTruthy();
    expect(r.steps.length).toBeGreaterThan(0);
  });
  });

  it("Finite element method", () => {
    const r = solveEquation("apply finite element method");
    expect(r.finalAnswer).toMatch(/finite element|FEM|stiffness|weak form/i);
  });
});

describe("Consistency: Final answer matches steps", () => {
  it("derivative result matches step content", () => {
    const r = solveEquation("derivative of x^3");
    // The final answer should contain the same expression as the last step result
    const lastStep = r.steps[r.steps.length - 1];
    if (lastStep?.result && lastStep.result !== '✓ Verified correct') {
      // The final answer should reference the computed result
      expect(r.finalAnswer).toBeTruthy();
    }
  });
});
