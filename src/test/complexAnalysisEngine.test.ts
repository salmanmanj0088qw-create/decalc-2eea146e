import { describe, it, expect } from "vitest";
import {
  parse, format, add, sub, mul, div, conj, modulus, argument,
  toPolar, exp, log, pow, nthRoots, rootsOfUnity, sin,
} from "@/lib/complexAnalysisEngine";

describe("complexAnalysisEngine", () => {
  it("parses 3+4i", () => expect(parse("3+4i")).toEqual({ re: 3, im: 4 }));
  it("parses -2-3i", () => expect(parse("-2-3i")).toEqual({ re: -2, im: -3 }));
  it("parses i", () => expect(parse("i")).toEqual({ re: 0, im: 1 }));
  it("parses 5", () => expect(parse("5")).toEqual({ re: 5, im: 0 }));
  it("formats round-trip", () => expect(format({ re: 3, im: -4 })).toBe("3 - 4i"));

  it("adds", () => expect(add({re:1,im:2},{re:3,im:4})).toEqual({re:4,im:6}));
  it("subtracts", () => expect(sub({re:5,im:7},{re:2,im:3})).toEqual({re:3,im:4}));
  it("multiplies (i*i = -1)", () => {
    const r = mul({re:0,im:1},{re:0,im:1});
    expect(r.re).toBeCloseTo(-1); expect(r.im).toBeCloseTo(0);
  });
  it("divides", () => {
    const r = div({re:1,im:2},{re:3,im:4});
    expect(r.re).toBeCloseTo(11/25); expect(r.im).toBeCloseTo(2/25);
  });
  it("conjugates", () => expect(conj({re:3,im:4})).toEqual({re:3,im:-4}));
  it("modulus of 3+4i = 5", () => expect(modulus({re:3,im:4})).toBeCloseTo(5));
  it("argument of i = π/2", () => expect(argument({re:0,im:1})).toBeCloseTo(Math.PI/2));

  it("exp(iπ) ≈ -1 (Euler)", () => {
    const r = exp({re:0,im:Math.PI});
    expect(r.re).toBeCloseTo(-1); expect(r.im).toBeCloseTo(0);
  });
  it("log(e) = 1", () => {
    const r = log({re:Math.E,im:0});
    expect(r.re).toBeCloseTo(1); expect(r.im).toBeCloseTo(0);
  });
  it("pow((1+i)^2) = 2i", () => {
    const r = pow({re:1,im:1}, 2);
    expect(r.re).toBeCloseTo(0); expect(r.im).toBeCloseTo(2);
  });
  it("3rd roots of unity sum to 0", () => {
    const rs = rootsOfUnity(3);
    expect(rs).toHaveLength(3);
    const s = rs.reduce((a,b)=>({re:a.re+b.re,im:a.im+b.im}),{re:0,im:0});
    expect(s.re).toBeCloseTo(0); expect(s.im).toBeCloseTo(0);
  });
  it("nthRoots(8,3) includes 2", () => {
    const rs = nthRoots({re:8,im:0}, 3);
    expect(rs[0].re).toBeCloseTo(2); expect(rs[0].im).toBeCloseTo(0);
  });
  it("toPolar of 1+i", () => {
    const p = toPolar({re:1,im:1});
    expect(p.r).toBeCloseTo(Math.SQRT2); expect(p.theta).toBeCloseTo(Math.PI/4);
  });
  it("sin(z) consistent with real sin", () => {
    expect(sin({re:Math.PI/2,im:0}).re).toBeCloseTo(1);
  });
});
