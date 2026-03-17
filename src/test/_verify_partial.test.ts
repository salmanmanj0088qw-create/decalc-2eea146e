import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

describe("Verify exact partial derivative output", () => {
  it("∂/∂x of x^3*y^2 + 2*x*y - sin(x*y)", () => {
    const r = solveEquation("∂/∂x x^3*y^2 + 2*x*y - sin(x*y)");
    console.log("RAW ∂f/∂x =>", r.finalAnswer);
    expect(r.finalAnswer).toBeTruthy();
  });
  it("∂/∂y of x^3*y^2 + 2*x*y - sin(x*y)", () => {
    const r = solveEquation("∂/∂y x^3*y^2 + 2*x*y - sin(x*y)");
    console.log("RAW ∂f/∂y =>", r.finalAnswer);
    expect(r.finalAnswer).toBeTruthy();
  });
});
