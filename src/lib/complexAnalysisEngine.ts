/**
 * Complex Analysis Engine — deterministic, no AI.
 * Pure complex arithmetic, polar form, roots of unity, nth roots, exp/log/trig.
 */

export interface Complex {
  re: number;
  im: number;
}

export const C = (re: number, im = 0): Complex => ({ re, im });

export function parse(input: string): Complex {
  // Accept forms: "3", "2i", "3+4i", "3-4i", "-2-3i", "i", "-i"
  const s = input.replace(/\s+/g, "").replace(/j/g, "i");
  if (s === "i") return { re: 0, im: 1 };
  if (s === "-i") return { re: 0, im: -1 };
  if (!s.includes("i")) return { re: Number(s), im: 0 };
  // pure imaginary
  if (/^[-+]?[\d.eE+-]*i$/.test(s)) {
    const coef = s.replace("i", "");
    const im = coef === "" || coef === "+" ? 1 : coef === "-" ? -1 : Number(coef);
    return { re: 0, im };
  }
  // a±bi  — split on last + or - that isn't at index 0 and not part of exponent
  const m = s.match(/^([+-]?[\d.]+(?:[eE][+-]?\d+)?)([+-][\d.]*(?:[eE][+-]?\d+)?)i$/);
  if (!m) throw new Error(`Cannot parse complex number: ${input}`);
  const re = Number(m[1]);
  const imStr = m[2];
  const im = imStr === "+" ? 1 : imStr === "-" ? -1 : Number(imStr);
  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    throw new Error(`Cannot parse complex number: ${input}`);
  }
  return { re, im };
}

export function format(z: Complex, digits = 6): string {
  const r = round(z.re, digits);
  const i = round(z.im, digits);
  if (i === 0) return `${r}`;
  if (r === 0) return i === 1 ? "i" : i === -1 ? "-i" : `${i}i`;
  const sign = i >= 0 ? "+" : "-";
  const abs = Math.abs(i);
  return `${r} ${sign} ${abs === 1 ? "" : abs}i`;
}

const round = (x: number, d: number) => {
  if (Math.abs(x) < 1e-12) return 0;
  const p = Math.pow(10, d);
  return Math.round(x * p) / p;
};

export const add = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
export const sub = (a: Complex, b: Complex): Complex => ({ re: a.re - b.re, im: a.im - b.im });
export const mul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
export const div = (a: Complex, b: Complex): Complex => {
  const d = b.re * b.re + b.im * b.im;
  if (d === 0) throw new Error("Division by zero.");
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
export const conj = (z: Complex): Complex => ({ re: z.re, im: -z.im });
export const modulus = (z: Complex): number => Math.hypot(z.re, z.im);
export const argument = (z: Complex): number => Math.atan2(z.im, z.re);

export interface Polar { r: number; theta: number }

export const toPolar = (z: Complex): Polar => ({ r: modulus(z), theta: argument(z) });
export const fromPolar = (p: Polar): Complex => ({
  re: p.r * Math.cos(p.theta),
  im: p.r * Math.sin(p.theta),
});

export const exp = (z: Complex): Complex => {
  const e = Math.exp(z.re);
  return { re: e * Math.cos(z.im), im: e * Math.sin(z.im) };
};
export const log = (z: Complex): Complex => ({ re: Math.log(modulus(z)), im: argument(z) });

export const pow = (z: Complex, n: number): Complex => {
  const { r, theta } = toPolar(z);
  const rn = Math.pow(r, n);
  return { re: rn * Math.cos(n * theta), im: rn * Math.sin(n * theta) };
};

/** All n-th roots of z (de Moivre). */
export const nthRoots = (z: Complex, n: number): Complex[] => {
  if (n <= 0 || !Number.isInteger(n)) throw new Error("n must be a positive integer.");
  const { r, theta } = toPolar(z);
  const rn = Math.pow(r, 1 / n);
  return Array.from({ length: n }, (_, k) => {
    const a = (theta + 2 * Math.PI * k) / n;
    return { re: rn * Math.cos(a), im: rn * Math.sin(a) };
  });
};

/** n-th roots of unity. */
export const rootsOfUnity = (n: number): Complex[] => nthRoots({ re: 1, im: 0 }, n);

export const sin = (z: Complex): Complex => ({
  re: Math.sin(z.re) * Math.cosh(z.im),
  im: Math.cos(z.re) * Math.sinh(z.im),
});
export const cos = (z: Complex): Complex => ({
  re: Math.cos(z.re) * Math.cosh(z.im),
  im: -Math.sin(z.re) * Math.sinh(z.im),
});
