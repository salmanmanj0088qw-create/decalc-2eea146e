/**
 * Sprint 2 — Statistics engine.
 *
 * Pure-numeric, no symbolic engine needed. All functions take a
 * numeric sample and return rigorously-defined summary statistics.
 * Designed to be CAS-first compatible: deterministic, no AI, and
 * every output is exactly reproducible.
 *
 * Conventions:
 *  - `sample` = list of observed numbers (size n).
 *  - `Sample variance` divides by (n − 1) (Bessel-corrected).
 *  - `Population variance` divides by n.
 *  - All probability functions use natural logs / standard CDFs.
 */

export interface SummaryStats {
  n: number;
  sum: number;
  mean: number;
  median: number;
  mode: number[];
  min: number;
  max: number;
  range: number;
  variancePop: number;
  varianceSample: number;
  stdevPop: number;
  stdevSample: number;
  q1: number;
  q3: number;
  iqr: number;
}

const sortAsc = (a: number[]) => [...a].sort((x, y) => x - y);

export function parseDataset(input: string): number[] {
  return input
    .split(/[\s,;]+/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter(n => Number.isFinite(n));
}

export function mean(data: number[]): number {
  if (data.length === 0) return NaN;
  return data.reduce((s, x) => s + x, 0) / data.length;
}

export function median(data: number[]): number {
  if (data.length === 0) return NaN;
  const s = sortAsc(data);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid];
}

export function mode(data: number[]): number[] {
  if (data.length === 0) return [];
  const freq = new Map<number, number>();
  for (const x of data) freq.set(x, (freq.get(x) ?? 0) + 1);
  let max = 0;
  for (const v of freq.values()) if (v > max) max = v;
  if (max <= 1) return []; // no repeated value → no mode
  return [...freq.entries()].filter(([, c]) => c === max).map(([k]) => k).sort((a, b) => a - b);
}

export function variance(data: number[], opts: { population?: boolean } = {}): number {
  const n = data.length;
  if (n === 0) return NaN;
  const m = mean(data);
  const sq = data.reduce((s, x) => s + (x - m) ** 2, 0);
  const denom = opts.population ? n : Math.max(1, n - 1);
  return sq / denom;
}

export const stdev = (data: number[], opts: { population?: boolean } = {}) =>
  Math.sqrt(variance(data, opts));

/** Linear interpolation quantile (matches Excel PERCENTILE.INC). */
export function quantile(data: number[], q: number): number {
  if (data.length === 0 || q < 0 || q > 1) return NaN;
  const s = sortAsc(data);
  const pos = q * (s.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return s[lo];
  return s[lo] + (pos - lo) * (s[hi] - s[lo]);
}

export function summarize(data: number[]): SummaryStats {
  const n = data.length;
  const sum = data.reduce((s, x) => s + x, 0);
  const sorted = sortAsc(data);
  return {
    n,
    sum,
    mean: mean(data),
    median: median(data),
    mode: mode(data),
    min: sorted[0] ?? NaN,
    max: sorted[n - 1] ?? NaN,
    range: n > 0 ? sorted[n - 1] - sorted[0] : NaN,
    variancePop: variance(data, { population: true }),
    varianceSample: variance(data),
    stdevPop: stdev(data, { population: true }),
    stdevSample: stdev(data),
    q1: quantile(data, 0.25),
    q3: quantile(data, 0.75),
    iqr: quantile(data, 0.75) - quantile(data, 0.25),
  };
}

/** Z-score: how many population stdevs an observation is from the mean. */
export const zScore = (x: number, mu: number, sigma: number) =>
  sigma === 0 ? NaN : (x - mu) / sigma;

/**
 * Standard normal CDF Φ(z) via Abramowitz & Stegun 26.2.17 (max error ≈ 7.5e-8).
 */
export function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  // erf approximation
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const t = 1 / (1 + p * x);
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}

/** Standard normal PDF φ(z). */
export const normalPdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);

/** Pearson correlation coefficient r. */
export function pearsonR(x: number[], y: number[]): number {
  const n = Math.min(x.length, y.length);
  if (n < 2) return NaN;
  const mx = mean(x.slice(0, n));
  const my = mean(y.slice(0, n));
  let num = 0, dx2 = 0, dy2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i] - mx;
    const dy = y[i] - my;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  const denom = Math.sqrt(dx2 * dy2);
  return denom === 0 ? NaN : num / denom;
}

/** Ordinary least squares y = a + b·x. Returns slope, intercept, r². */
export function linearRegression(x: number[], y: number[]): {
  slope: number; intercept: number; r2: number;
} {
  const n = Math.min(x.length, y.length);
  if (n < 2) return { slope: NaN, intercept: NaN, r2: NaN };
  const mx = mean(x.slice(0, n));
  const my = mean(y.slice(0, n));
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) {
    num += (x[i] - mx) * (y[i] - my);
    den += (x[i] - mx) ** 2;
  }
  const slope = den === 0 ? NaN : num / den;
  const intercept = my - slope * mx;
  const r = pearsonR(x, y);
  return { slope, intercept, r2: r * r };
}
