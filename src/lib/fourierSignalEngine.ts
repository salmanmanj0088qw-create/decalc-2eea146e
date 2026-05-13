/**
 * Fourier / Signal Engine — deterministic, no AI.
 * DFT/IDFT, discrete convolution, and Fourier-series partial sums.
 */

export interface Complex { re: number; im: number }

export const C = (re: number, im = 0): Complex => ({ re, im });

function cAdd(a: Complex, b: Complex): Complex { return { re: a.re + b.re, im: a.im + b.im }; }
function cMul(a: Complex, b: Complex): Complex {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}

const TAU = 2 * Math.PI;

/** Cooley-Tukey radix-2 DFT for power-of-2 lengths; O(N²) fallback otherwise. */
export function dft(x: Complex[]): Complex[] {
  const N = x.length;
  if ((N & (N - 1)) === 0 && N > 1) return cooleyTukey(x);
  const out: Complex[] = [];
  for (let k = 0; k < N; k++) {
    let sum = C(0);
    for (let n = 0; n < N; n++) {
      const angle = -(TAU * k * n) / N;
      sum = cAdd(sum, cMul(x[n], { re: Math.cos(angle), im: Math.sin(angle) }));
    }
    out.push(sum);
  }
  return out;
}

/** Inverse DFT (1/N scaled). */
export function idft(X: Complex[]): Complex[] {
  const N = X.length;
  const out: Complex[] = [];
  for (let n = 0; n < N; n++) {
    let sum = C(0);
    for (let k = 0; k < N; k++) {
      const angle = (TAU * k * n) / N;
      sum = cAdd(sum, cMul(X[k], { re: Math.cos(angle), im: Math.sin(angle) }));
    }
    out.push({ re: sum.re / N, im: sum.im / N });
  }
  return out;
}

function cooleyTukey(x: Complex[]): Complex[] {
  const N = x.length;
  if (N <= 1) return x.slice();
  const half = N / 2;
  const even = cooleyTukey(x.filter((_, i) => i % 2 === 0));
  const odd = cooleyTukey(x.filter((_, i) => i % 2 === 1));
  const out: Complex[] = Array(N).fill(null).map(() => C(0));
  for (let k = 0; k < half; k++) {
    const angle = -(TAU * k) / N;
    const twiddle = { re: Math.cos(angle), im: Math.sin(angle) };
    const t = cMul(odd[k], twiddle);
    out[k] = cAdd(even[k], t);
    out[k + half] = cAdd(even[k], { re: -t.re, im: -t.im });
  }
  return out;
}

/** Circular convolution of two equal-length real/complex sequences. */
export function convolve(a: number[], b: number[]): number[] {
  if (a.length !== b.length) throw new Error("Sequences must have equal length for circular convolution.");
  const N = a.length;
  const A = dft(a.map(v => C(v)));
  const B = dft(b.map(v => C(v)));
  const prod = A.map((av, i) => cMul(av, B[i]));
  return idft(prod).map(z => z.re);
}

/** Fourier-series partial sum (complex form) for a function sampled at N equally-spaced points. */
export function fourierSeriesPartialSum(
  samples: number[],
  nTerms: number,
  tNormalized: number,   // 0 to 1 (fraction across period)
): number {
  const N = samples.length;
  const X = dft(samples.map(v => C(v)));
  let sum = X[0].re / N; // DC term
  for (let k = 1; k <= nTerms && k < N; k++) {
    const angle = TAU * k * tNormalized;
    const ck = { re: Math.cos(angle), im: Math.sin(angle) };
    sum += (2 / N) * (X[k].re * ck.re - X[k].im * ck.im);
  }
  return sum;
}

/** Amplitude spectrum |X[k]| of DFT. */
export function amplitudeSpectrum(samples: number[]): number[] {
  return dft(samples.map(v => C(v))).map(z => Math.hypot(z.re, z.im));
}

/** Phase spectrum ∠X[k] of DFT. */
export function phaseSpectrum(samples: number[]): number[] {
  return dft(samples.map(v => C(v))).map(z => Math.atan2(z.im, z.re));
}
