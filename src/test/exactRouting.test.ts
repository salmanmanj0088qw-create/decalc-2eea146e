import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

describe("Exact equation routing — unparenthesized M dx + N dy = 0", () => {
  it("2*x*y*dx + x^2*dy = 0 → x^2*y = C", () => {
    const r = solveEquation("2*x*y*dx + x^2*dy = 0");
    expect(r.equationType.toLowerCase()).toContain("exact");
    // Expect x^2*y (or x²y) on the LHS of solution
    expect(r.finalAnswer).toMatch(/x\s*\^?\s*2\s*\*?\s*y/);
    expect(r.finalAnswer).toMatch(/=\s*C/);
  });

  it("2xy dx + x^2 dy = 0 (no asterisks) routes to exact solver", () => {
    const r = solveEquation("2xy dx + x^2 dy = 0");
    expect(r.equationType.toLowerCase()).toContain("exact");
  });

  it("(2xy + 3) dx + (x^2 - 1) dy = 0 still works", () => {
    const r = solveEquation("(2xy + 3) dx + (x^2 - 1) dy = 0");
    expect(r.equationType.toLowerCase()).toContain("exact");
  });
});
