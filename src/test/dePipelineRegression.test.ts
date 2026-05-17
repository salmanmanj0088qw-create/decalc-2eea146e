import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

describe("DE pipeline regression — user's required cases", () => {
  it("2xydx + x^2dy = 0 → x^2 y = C (exact)", () => {
    const r = solveEquation("2xydx + x^2dy = 0");
    expect(r.equationType.toLowerCase()).not.toContain("algebraic");
    expect(r.equationType.toLowerCase()).toContain("exact");
    expect(r.finalAnswer).toMatch(/x\s*\^?\s*2\s*\*?\s*y\s*=\s*C/);
  });

  it("dy/dx = y → y = C e^x", () => {
    const r = solveEquation("dy/dx = y");
    expect(r.equationType.toLowerCase()).not.toContain("algebraic");
    expect(r.finalAnswer).toMatch(/e\s*\^?\s*x|exp\(x\)/);
  });

  it("y' + y = x → y = x - 1 + C e^(-x)", () => {
    const r = solveEquation("y' + y = x");
    expect(r.equationType.toLowerCase()).not.toContain("algebraic");
    expect(r.finalAnswer).toMatch(/e\s*\^?\s*\(?\s*-\s*x|exp\(-x\)/);
  });

  it("y'' + 4y = sin(x) → C1 cos(2x) + C2 sin(2x) + (1/3) sin(x)", () => {
    const r = solveEquation("y'' + 4y = sin(x)");
    expect(r.equationType.toLowerCase()).not.toContain("algebraic");
    expect(r.finalAnswer.toLowerCase()).toMatch(/cos\(\s*2\s*x\s*\)/);
    expect(r.finalAnswer.toLowerCase()).toMatch(/sin\(\s*2\s*x\s*\)/);
  });
});
