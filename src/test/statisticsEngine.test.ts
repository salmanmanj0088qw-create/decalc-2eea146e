import { describe, it, expect } from "vitest";
import {
  mean, median, mode, variance, stdev, quantile, zScore,
  normalCdf, pearsonR, linearRegression, summarize, parseDataset,
} from "@/lib/statisticsEngine";

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol);

describe("Statistics engine", () => {
  it("mean / median / range", () => {
    const d = [1, 2, 3, 4, 5];
    close(mean(d), 3);
    close(median(d), 3);
    close(median([1, 2, 3, 4]), 2.5);
  });

  it("mode handles no-mode and multimodal", () => {
    expect(mode([1, 2, 3])).toEqual([]);
    expect(mode([1, 1, 2, 3])).toEqual([1]);
    expect(mode([1, 1, 2, 2, 3])).toEqual([1, 2]);
  });

  it("variance: sample (n−1) and population (n)", () => {
    const d = [2, 4, 4, 4, 5, 5, 7, 9];
    close(variance(d), 4 * 8 / 7); // sample variance = 32/7
    close(variance(d, { population: true }), 4);
    close(stdev(d, { population: true }), 2);
  });

  it("quantile / IQR (Excel PERCENTILE.INC)", () => {
    const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    close(quantile(d, 0.5), 5.5);
    close(quantile(d, 0.25), 3.25);
    close(quantile(d, 0.75), 7.75);
  });

  it("z-score", () => {
    close(zScore(70, 50, 10), 2);
    close(zScore(50, 50, 10), 0);
  });

  it("standard normal CDF Φ(0) = 0.5, Φ(1.96) ≈ 0.975", () => {
    close(normalCdf(0), 0.5, 1e-7);
    expect(Math.abs(normalCdf(1.96) - 0.975)).toBeLessThan(1e-3);
    expect(Math.abs(normalCdf(-1.96) - 0.025)).toBeLessThan(1e-3);
  });

  it("Pearson r — perfectly correlated → 1, anti → −1", () => {
    close(pearsonR([1, 2, 3, 4], [2, 4, 6, 8]), 1, 1e-12);
    close(pearsonR([1, 2, 3, 4], [8, 6, 4, 2]), -1, 1e-12);
  });

  it("linear regression y = 2x + 1", () => {
    const x = [1, 2, 3, 4, 5];
    const y = [3, 5, 7, 9, 11];
    const r = linearRegression(x, y);
    close(r.slope, 2, 1e-12);
    close(r.intercept, 1, 1e-12);
    close(r.r2, 1, 1e-12);
  });

  it("summarize integrates everything", () => {
    const s = summarize([10, 20, 30, 40, 50]);
    expect(s.n).toBe(5);
    close(s.mean, 30);
    close(s.median, 30);
    close(s.range, 40);
    close(s.iqr, 20);
  });

  it("parseDataset handles commas, spaces, semicolons, newlines", () => {
    expect(parseDataset("1, 2 3;4\n5")).toEqual([1, 2, 3, 4, 5]);
    expect(parseDataset("")).toEqual([]);
    expect(parseDataset("not, a, number")).toEqual([]);
  });
});
