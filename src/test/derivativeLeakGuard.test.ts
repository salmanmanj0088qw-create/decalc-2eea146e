import { describe, it, expect } from "vitest";
import { solveEquation } from "@/lib/equationSolver";

const LEAK = /\b(?:inner|mul|add|pow|Derivative|Symbol|Mul|Add|Pow)\s*\(/;

describe("Derivative pipeline — no internal AST leak, clean cosmetics", () => {
  const cases = [
    { in: "derivative of x^3*sin(x)", must: [/3\s*x\^2/, /sin\(x\)/, /cos\(x\)/] },
    { in: "derivative of x^2*cos(x)", must: [/2\s*x/, /cos\(x\)/, /sin\(x\)/] },
    { in: "derivative of e^x*sin(x)", must: [/e\^x/, /sin\(x\)/, /cos\(x\)/] },
    { in: "derivative of ln(x^2+1)",  must: [/2\s*x/, /x\^2/] },
    { in: "derivative of sqrt(1+x^2)", must: [/x/, /sqrt|\^/] },
    { in: "derivative of tan(x)",     must: [/sec\(x\)/] },
  ];

  for (const c of cases) {
    it(`${c.in} → clean symbolic answer, no leaked tokens`, () => {
      const r = solveEquation(c.in);
      expect(LEAK.test(r.finalAnswer)).toBe(false);
      // No raw " * " or " ^ " with spaces should reach the UI from CAS
      expect(/\s\*\s/.test(r.finalAnswer)).toBe(false);
      expect(/\s\^\s/.test(r.finalAnswer)).toBe(false);
      for (const re of c.must) expect(r.finalAnswer).toMatch(re);
    });
  }
});
