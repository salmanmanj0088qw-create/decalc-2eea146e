import { it } from "vitest";
import { solveEquation } from "@/lib/equationSolver";
it("probe", () => {
  for (const eq of ["2xydx + x^2dy = 0", "2*x*y*dx + x^2*dy = 0", "dy/dx = y", "y' + y = x", "y'' + 4y = sin(x)"]) {
    const r = solveEquation(eq);
    console.log("IN:", eq, "| type:", r.equationType, "| ans:", r.finalAnswer);
  }
});
