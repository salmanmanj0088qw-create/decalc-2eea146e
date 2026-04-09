import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

describe("Lagrange Equations", () => {
  it("detects Lagrange equation with f(p) and g(p) notation", () => {
    const r = solveEquation("y = x f(p) + g(p) p = dy/dx");
    expect(r.equationType).toContain("Lagrange");
    expect(r.steps.length).toBeGreaterThan(0);
    // Must NOT contain 'could not' or 'not yet supported'
    expect(r.finalAnswer.toLowerCase()).not.toContain("could not");
    expect(r.finalAnswer.toLowerCase()).not.toContain("not yet supported");
  });

  it("returns parametric x(p) and y(p) in final answer", () => {
    const r = solveEquation("y = x f(p) + g(p) p = dy/dx");
    expect(r.finalAnswer).toContain("x(p)");
    expect(r.finalAnswer).toContain("y(p)");
  });

  it("computes f'(p) and g'(p) in step 2", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    expect(r.equationType).toContain("Lagrange");
    const step2 = r.steps.find(s => s.number === 2);
    expect(step2).toBeTruthy();
    // f'(p) = 2p should appear somewhere in the steps
    expect(step2?.result).toBeTruthy();
  });

  it("shows P(p) and Q(p) in step 3", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    const step3 = r.steps.find(s => s.number === 3);
    expect(step3?.result).toContain("P(p)");
    expect(step3?.result).toContain("Q(p)");
  });

  it("shows integrating factor in step 4", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    const step4 = r.steps.find(s => s.number === 4);
    expect(step4?.result).toContain("μ(p)");
  });

  it("never returns x(p) = x(p) (self-referential)", () => {
    const r = solveEquation("lagrange y = x*p + p^2");
    expect(r.finalAnswer).not.toMatch(/x\(p\)\s*=\s*x\(p\)/);
  });

  it("handles Clairaut special case f(p) = p", () => {
    const r = solveEquation("lagrange y = x*p + p^2");
    // When f(p) = p, it's actually a Clairaut equation
    expect(r.equationType).toContain("Clairaut");
    expect(r.finalAnswer).toContain("Cx");
  });

  it("handles concrete equation y = 2xp + p^3", () => {
    const r = solveEquation("lagrange y = x*2*p + p^3");
    expect(r.equationType).toContain("Lagrange");
    expect(r.steps.length).toBeGreaterThanOrEqual(6);
  });

  it("always has at least 6 derivation steps", () => {
    const r = solveEquation("y = x f(p) + g(p) p = dy/dx");
    expect(r.steps.length).toBeGreaterThanOrEqual(6);
  });

  it("never returns broken/empty expressions", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    expect(r.finalAnswer.length).toBeGreaterThan(10);
    // No undefined or NaN
    expect(r.finalAnswer).not.toContain("undefined");
    expect(r.finalAnswer).not.toContain("NaN");
  });

  it("includes singular solution step", () => {
    const r = solveEquation("lagrange y = x*p^2 + p^3");
    const singularStep = r.steps.find(s => s.title?.toLowerCase().includes("singular"));
    expect(singularStep).toBeTruthy();
  });
});
