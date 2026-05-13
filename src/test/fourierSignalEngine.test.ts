import { describe, it, expect } from "vitest";
import { dft, idft, convolve, amplitudeSpectrum, fourierSeriesPartialSum } from "@/lib/fourierSignalEngine";

describe("fourierSignalEngine", () => {
  it("dft of [1,0,0,0] → all 1s (impulse)", () => {
    const r = dft([{ re: 1, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }]);
    expect(r.length).toBe(4);
    r.forEach(z => { expect(z.re).toBeCloseTo(1); expect(z.im).toBeCloseTo(0); });
  });
  it("dft of [1,1,1,1] → [4,0,0,0]", () => {
    const r = dft([{ re: 1, im: 0 }, { re: 1, im: 0 }, { re: 1, im: 0 }, { re: 1, im: 0 }]);
    expect(r[0].re).toBeCloseTo(4); expect(r[0].im).toBeCloseTo(0);
    expect(Math.abs(r[1].re) < 1e-10).toBe(true);
    expect(Math.abs(r[2].re) < 1e-10).toBe(true);
  });
  it("idft is inverse of dft", () => {
    const orig = [2, 3, 5, 7].map(v => ({ re: v, im: 0 }));
    const X = dft(orig);
    const back = idft(X);
    back.forEach((z, i) => {
      expect(z.re).toBeCloseTo(orig[i].re, 8);
      expect(z.im).toBeCloseTo(0, 8);
    });
  });
  it("convolve with delta = identity", () => {
    const a = [1, 2, 3, 4];
    const delta = [1, 0, 0, 0];
    const c = convolve(a, delta);
    c.forEach((v, i) => expect(v).toBeCloseTo(a[i], 8));
  });
  it("amplitudeSpectrum of [1,0,0,0] peaks at all frequencies", () => {
    const amp = amplitudeSpectrum([1, 0, 0, 0]);
    amp.forEach(v => expect(v).toBeCloseTo(1, 6));
  });
  it("fourierSeriesPartialSum reconstructs constant function", () => {
    const samples = [5, 5, 5, 5, 5, 5, 5, 5];
    expect(fourierSeriesPartialSum(samples, 0, 0)).toBeCloseTo(5, 6);
    expect(fourierSeriesPartialSum(samples, 2, 0.3)).toBeCloseTo(5, 6);
  });
  it("parses to Cooley-Tukey for power-of-2", () => {
    // 8-point real input
    const x = Array.from({ length: 8 }, (_, i) => ({ re: Math.sin((2 * Math.PI * i) / 8), im: 0 }));
    const X = dft(x);
    expect(X.length).toBe(8);
    // Main energy in bins 1 and 7
    expect(Math.hypot(X[1].re, X[1].im)).toBeGreaterThan(2);
  });
});
