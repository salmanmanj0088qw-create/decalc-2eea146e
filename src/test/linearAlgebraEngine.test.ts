import { describe, it, expect } from "vitest";
import {
  parse,
  determinant,
  inverse,
  transpose,
  multiply,
  rank,
  trace,
  eigenvalues,
  solveLinearSystem,
} from "@/lib/linearAlgebraEngine";

describe("linearAlgebraEngine", () => {
  it("parses matrices from string", () => {
    expect(parse("1,2;3,4")).toEqual([
      [1, 2],
      [3, 4],
    ]);
  });

  it("computes determinant 2x2", () => {
    expect(determinant([[1, 2], [3, 4]])).toBeCloseTo(-2);
  });

  it("computes determinant 3x3", () => {
    expect(determinant([[6, 1, 1], [4, -2, 5], [2, 8, 7]])).toBeCloseTo(-306);
  });

  it("computes inverse", () => {
    const inv = inverse([[4, 7], [2, 6]]);
    expect(inv[0][0]).toBeCloseTo(0.6);
    expect(inv[1][1]).toBeCloseTo(0.4);
  });

  it("transposes", () => {
    expect(transpose([[1, 2, 3], [4, 5, 6]])).toEqual([
      [1, 4],
      [2, 5],
      [3, 6],
    ]);
  });

  it("multiplies", () => {
    expect(multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]])).toEqual([
      [19, 22],
      [43, 50],
    ]);
  });

  it("computes rank", () => {
    expect(rank([[1, 2, 3], [2, 4, 6], [1, 1, 1]])).toBe(2);
  });

  it("computes trace", () => {
    expect(trace([[1, 2], [3, 4]])).toBe(5);
  });

  it("computes eigenvalues of diagonal matrix", () => {
    const ev = eigenvalues([[2, 0], [0, 3]]).map((x) => Math.round(x * 1e6) / 1e6).sort();
    expect(ev).toEqual([2, 3]);
  });

  it("solves linear system", () => {
    const x = solveLinearSystem([[2, 1], [1, 3]], [5, 10]);
    expect(x[0]).toBeCloseTo(1);
    expect(x[1]).toBeCloseTo(3);
  });
});
