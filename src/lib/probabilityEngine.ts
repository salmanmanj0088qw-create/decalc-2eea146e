/**
 * Probability Engine — deterministic, no AI.
 * Discrete: Binomial, Poisson, Geometric.
 * Continuous: Normal, Exponential, Uniform.
 * Plus expectation, variance, and tail probabilities.
 */

// ===== Helpers =====
function logGamma(x: number): number {
  // Stirling/Lanczos approximation
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  x -= 1;
  let a = c[0];
  const t = x + g + 0.5;
  for (let i = 1; i < g + 2; i++) a += c[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

function logFactorial(n: number): number { return logGamma(n + 1); }

function logBinomCoef(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity;
  return logFactorial(n) - logFactorial(k) - logFactorial(n - k);
}

function erf(x: number): number {
  // Abramowitz-Stegun 7.1.26
  const sign = Math.sign(x);
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return sign * y;
}

// ===== Binomial =====
export const binomialPMF = (k: number, n: number, p: number): number => {
  if (k < 0 || k > n || p < 0 || p > 1) return 0;
  return Math.exp(logBinomCoef(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
};
export const binomialCDF = (k: number, n: number, p: number): number => {
  let s = 0;
  for (let i = 0; i <= Math.floor(k); i++) s += binomialPMF(i, n, p);
  return Math.min(1, s);
};
export const binomialMean = (n: number, p: number): number => n * p;
export const binomialVariance = (n: number, p: number): number => n * p * (1 - p);

// ===== Poisson =====
export const poissonPMF = (k: number, lambda: number): number => {
  if (k < 0 || lambda < 0) return 0;
  return Math.exp(-lambda + k * Math.log(lambda) - logFactorial(k));
};
export const poissonCDF = (k: number, lambda: number): number => {
  let s = 0;
  for (let i = 0; i <= Math.floor(k); i++) s += poissonPMF(i, lambda);
  return Math.min(1, s);
};

// ===== Geometric (P(X=k) = (1-p)^(k-1) p, k=1,2,...) =====
export const geometricPMF = (k: number, p: number): number => {
  if (k < 1) return 0;
  return Math.pow(1 - p, k - 1) * p;
};
export const geometricCDF = (k: number, p: number): number => {
  if (k < 1) return 0;
  return 1 - Math.pow(1 - p, Math.floor(k));
};

// ===== Normal =====
export const normalPDF = (x: number, mu = 0, sigma = 1): number => {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
};
export const normalCDF = (x: number, mu = 0, sigma = 1): number => {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
};
export const normalIntervalProbability = (a: number, b: number, mu = 0, sigma = 1): number => {
  return normalCDF(b, mu, sigma) - normalCDF(a, mu, sigma);
};

// ===== Exponential =====
export const expPDF = (x: number, lambda: number): number => x < 0 ? 0 : lambda * Math.exp(-lambda * x);
export const expCDF = (x: number, lambda: number): number => x < 0 ? 0 : 1 - Math.exp(-lambda * x);

// ===== Uniform =====
export const uniformPDF = (x: number, a: number, b: number): number => x < a || x > b ? 0 : 1 / (b - a);
export const uniformCDF = (x: number, a: number, b: number): number => {
  if (x < a) return 0;
  if (x > b) return 1;
  return (x - a) / (b - a);
};

export interface DistributionStats {
  mean: number;
  variance: number;
  stdev: number;
}

export const stats = (mean: number, variance: number): DistributionStats => ({
  mean, variance, stdev: Math.sqrt(variance),
});
