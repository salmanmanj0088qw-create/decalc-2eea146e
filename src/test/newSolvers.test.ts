import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

const expectSolved = (eq: string) => {
  const result = solveEquation(eq);
  expect(result.finalAnswer).not.toContain("not yet supported");
  expect(result.steps.length).toBeGreaterThan(0);
  return result;
};

describe("Absolute Value Equations", () => {
  it("|2x + 3| = 5", () => {
    const r = solveEquation("|2x + 3| = 5");
    expect(r.equationType).toContain("Absolute value");
    expect(r.finalAnswer).toContain("1");
  });
  it("abs(x - 1) = 3", () => {
    const r = solveEquation("abs(x - 1) = 3");
    expect(r.equationType).toContain("Absolute value");
  });
});

describe("Sign Function", () => {
  it("sign(5) = 1", () => {
    const r = solveEquation("sign(5)");
    expect(r.finalAnswer).toContain("1");
  });
  it("sign(-3) = -1", () => {
    const r = solveEquation("sign(-3)");
    expect(r.finalAnswer).toContain("-1");
  });
});

describe("Bessel Functions", () => {
  it("Bessel equation detection", () => {
    const r = solveEquation("bessel equation n=0");
    expect(r.equationType).toContain("Bessel");
    expect(r.finalAnswer).toContain("J_0");
  });
});

describe("Airy Functions", () => {
  it("Airy equation detection", () => {
    const r = solveEquation("airy equation");
    expect(r.equationType).toContain("Airy");
    expect(r.finalAnswer).toContain("Ai");
  });
});

describe("Phase Plane Analysis", () => {
  it("phase plane detection", () => {
    const r = solveEquation("phase plane analysis");
    expect(r.equationType).toContain("Autonomous");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("PDE Classification", () => {
  it("elliptic PDE", () => {
    const r = solveEquation("elliptic PDE classification");
    expect(r.equationType).toContain("Elliptic");
  });
  it("parabolic PDE", () => {
    const r = solveEquation("parabolic PDE classification");
    expect(r.equationType).toContain("Parabolic");
  });
  it("hyperbolic PDE", () => {
    const r = solveEquation("hyperbolic PDE classification");
    expect(r.equationType).toContain("Hyperbolic");
  });
});

describe("Bisection Method", () => {
  it("bisection for x^3 - 2", () => {
    const r = solveEquation("bisection method x^3 - 2");
    expect(r.equationType).toContain("Bisection");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Secant Method", () => {
  it("secant method for x^2 - 4", () => {
    const r = solveEquation("secant method x^2 - 4");
    expect(r.equationType).toContain("Secant");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Fixed Point Iteration", () => {
  it("fixed point cos(x)", () => {
    const r = solveEquation("fixed point iteration cos(x)");
    expect(r.equationType).toContain("Fixed point");
    expect(r.steps.length).toBeGreaterThan(0);
  });
});

describe("Piecewise Functions", () => {
  it("piecewise detection", () => {
    const r = solveEquation("piecewise function");
    expect(r.equationType).toContain("Piecewise");
  });
});

describe("Nonlinear Recurrence", () => {
  it("nonlinear recurrence detection", () => {
    const r = solveEquation("nonlinear recurrence relation");
    expect(r.equationType).toContain("Nonlinear recurrence");
  });
});
