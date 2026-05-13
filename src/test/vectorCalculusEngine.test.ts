import { describe, it, expect } from "vitest";
import { simplify } from "mathjs";
import {
  gradient,
  divergence,
  curl,
  laplacian,
  isConservative,
  evaluateAtPoint,
} from "@/lib/vectorCalculusEngine";

const eq = (a: string, b: string) =>
  simplify(`(${a}) - (${b})`).toString().replace(/\s/g, "") === "0";

describe("vectorCalculusEngine", () => {
  it("gradient of x^2+y^2+z^2 = (2x,2y,2z)", () => {
    const g = gradient("x^2 + y^2 + z^2");
    expect(eq(g.components.dx, "2*x")).toBe(true);
    expect(eq(g.components.dy, "2*y")).toBe(true);
    expect(eq(g.components.dz, "2*z")).toBe(true);
  });

  it("divergence of (x,y,z) = 3", () => {
    const d = divergence({ P: "x", Q: "y", R: "z" });
    expect(eq(d.value, "3")).toBe(true);
  });

  it("curl of (-y, x, 0) = (0,0,2)", () => {
    const c = curl({ P: "-y", Q: "x", R: "0" });
    expect(eq(c.components.i, "0")).toBe(true);
    expect(eq(c.components.j, "0")).toBe(true);
    expect(eq(c.components.k, "2")).toBe(true);
  });

  it("laplacian of x^2+y^2+z^2 = 6", () => {
    const l = laplacian("x^2 + y^2 + z^2");
    expect(eq(l.value, "6")).toBe(true);
  });

  it("conservative field gradient(f) has zero curl", () => {
    // F = grad(x^2 y + z) = (2xy, x^2, 1)
    expect(isConservative({ P: "2*x*y", Q: "x^2", R: "1" })).toBe(true);
  });

  it("non-conservative field detected", () => {
    expect(isConservative({ P: "-y", Q: "x", R: "0" })).toBe(false);
  });

  it("evaluateAtPoint computes numeric value", () => {
    expect(evaluateAtPoint("x^2 + y*z", { x: 2, y: 3, z: 4 })).toBe(16);
  });
});
