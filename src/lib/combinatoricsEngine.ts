/**
 * Sprint 3 — Discrete mathematics engine.
 *
 * Pure-numeric, deterministic, BigInt-safe where it matters.
 * Combinatorics + elementary number theory in one place.
 *
 * Design notes:
 *  - factorial / nPr / nCr return `bigint` so they don't silently
 *    overflow at n ≥ 21. UI converts with .toString() for display.
 *  - All number-theory helpers operate on safe integers; we throw
 *    on non-integer or negative input rather than return NaN, so
 *    bugs surface at the call site instead of poisoning later math.
 */

const requireNonNegInt = (n: number, name = "n"): number => {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(`${name} must be a non-negative integer (got ${n})`);
  }
  return n;
};

// ---------- Combinatorics ----------

export function factorial(n: number): bigint {
  requireNonNegInt(n);
  let f = 1n;
  for (let i = 2n; i <= BigInt(n); i++) f *= i;
  return f;
}

/** nPr = n! / (n−r)! — number of ordered arrangements. */
export function permutations(n: number, r: number): bigint {
  requireNonNegInt(n, "n");
  requireNonNegInt(r, "r");
  if (r > n) return 0n;
  let p = 1n;
  for (let i = BigInt(n - r + 1); i <= BigInt(n); i++) p *= i;
  return p;
}

/** nCr = n! / (r!(n−r)!) via multiplicative formula (no large intermediates). */
export function combinations(n: number, r: number): bigint {
  requireNonNegInt(n, "n");
  requireNonNegInt(r, "r");
  if (r > n) return 0n;
  if (r > n - r) r = n - r;
  let c = 1n;
  for (let i = 0n; i < BigInt(r); i++) {
    c = (c * BigInt(n) - c * i) / (i + 1n);
  }
  return c;
}

/** Multinomial coefficient n! / (k₁! · k₂! · …). */
export function multinomial(parts: number[]): bigint {
  const total = parts.reduce((s, k) => s + requireNonNegInt(k, "kᵢ"), 0);
  let num = factorial(total);
  for (const k of parts) num /= factorial(k);
  return num;
}

// ---------- Number theory ----------

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

export const lcm = (a: number, b: number): number =>
  a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b);

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0) return false;
  const lim = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= lim; i += 2) if (n % i === 0) return false;
  return true;
}

/** Returns the prime factorization as a sorted list of [prime, exponent]. */
export function primeFactorize(n: number): [number, number][] {
  requireNonNegInt(n);
  if (n < 2) return [];
  const out: [number, number][] = [];
  let x = n;
  for (let p = 2; p * p <= x; p++) {
    if (x % p !== 0) continue;
    let e = 0;
    while (x % p === 0) { x = x / p; e++; }
    out.push([p, e]);
  }
  if (x > 1) out.push([x, 1]);
  return out;
}

/** Number of positive divisors via prime factorization: ∏(eᵢ + 1). */
export function divisorCount(n: number): number {
  return primeFactorize(n).reduce((p, [, e]) => p * (e + 1), 1);
}

/** Modular exponentiation (base^exp mod m) using fast squaring on BigInt. */
export function modPow(base: number, exp: number, m: number): number {
  if (m <= 0 || !Number.isInteger(m)) throw new Error("m must be a positive integer");
  let b = BigInt(((base % m) + m) % m);
  let e = BigInt(exp);
  const mod = BigInt(m);
  let r = 1n;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % mod;
    e >>= 1n;
    b = (b * b) % mod;
  }
  return Number(r);
}
