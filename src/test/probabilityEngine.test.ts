import { describe, it, expect } from "vitest";
import {
  binomialPMF, binomialCDF, binomialMean, binomialVariance,
  poissonPMF, poissonCDF,
  geometricPMF, geometricCDF,
  normalPDF, normalCDF, normalIntervalProbability,
  expPDF, expCDF, uniformPDF, uniformCDF,
} from "@/lib/probabilityEngine";

describe("probabilityEngine", () => {
  it("Binomial PMF: C(10,3) * 0.5^10 ≈ 0.1171875", () => {
    expect(binomialPMF(3, 10, 0.5)).toBeCloseTo(120 / 1024, 8);
  });
  it("Binomial CDF P(X≤10)=1 for n=10", () => {
    expect(binomialCDF(10, 10, 0.3)).toBeCloseTo(1, 8);
  });
  it("Binomial mean & variance", () => {
    expect(binomialMean(20, 0.4)).toBeCloseTo(8);
    expect(binomialVariance(20, 0.4)).toBeCloseTo(4.8);
  });

  it("Poisson PMF: λ=3, k=2", () => {
    expect(poissonPMF(2, 3)).toBeCloseTo(0.224041807955, 6);
  });
  it("Poisson CDF λ=2, k=3", () => {
    expect(poissonCDF(3, 2)).toBeCloseTo(0.857123460498, 6);
  });

  it("Geometric P(X=1) = p", () => {
    expect(geometricPMF(1, 0.3)).toBeCloseTo(0.3);
  });
  it("Geometric CDF k=3, p=0.5 = 0.875", () => {
    expect(geometricCDF(3, 0.5)).toBeCloseTo(0.875);
  });

  it("Standard normal: φ(0) = 1/√(2π)", () => {
    expect(normalPDF(0)).toBeCloseTo(1 / Math.sqrt(2 * Math.PI), 8);
  });
  it("Standard normal Φ(0) = 0.5", () => {
    expect(normalCDF(0)).toBeCloseTo(0.5, 8);
  });
  it("68-95-99.7: P(|Z|<1) ≈ 0.6827", () => {
    expect(normalIntervalProbability(-1, 1)).toBeCloseTo(0.6827, 3);
  });
  it("P(|Z|<2) ≈ 0.9545", () => {
    expect(normalIntervalProbability(-2, 2)).toBeCloseTo(0.9545, 3);
  });

  it("Exponential CDF F(2; λ=1) = 1 - e^-2", () => {
    expect(expCDF(2, 1)).toBeCloseTo(1 - Math.exp(-2), 8);
  });
  it("Exponential PDF f(0; λ=2) = 2", () => {
    expect(expPDF(0, 2)).toBeCloseTo(2);
  });

  it("Uniform PDF on [0,4] = 0.25", () => {
    expect(uniformPDF(2, 0, 4)).toBeCloseTo(0.25);
  });
  it("Uniform CDF F(3; 0,4) = 0.75", () => {
    expect(uniformCDF(3, 0, 4)).toBeCloseTo(0.75);
  });
});
