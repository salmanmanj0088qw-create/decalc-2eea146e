import { describe, it, expect } from "vitest";
import {
  factorial, permutations, combinations, multinomial,
  gcd, lcm, isPrime, primeFactorize, divisorCount, modPow,
} from "@/lib/combinatoricsEngine";

describe("Discrete math engine", () => {
  it("factorial — exact via BigInt for large n", () => {
    expect(factorial(0)).toBe(1n);
    expect(factorial(5)).toBe(120n);
    expect(factorial(20)).toBe(2432902008176640000n);
    // 25! is well past Number.MAX_SAFE_INTEGER → BigInt must be exact
    expect(factorial(25)).toBe(15511210043330985984000000n);
  });

  it("permutations nPr", () => {
    expect(permutations(5, 2)).toBe(20n);
    expect(permutations(10, 3)).toBe(720n);
    expect(permutations(5, 5)).toBe(120n);
    expect(permutations(3, 5)).toBe(0n);
  });

  it("combinations nCr — Pascal identities", () => {
    expect(combinations(5, 2)).toBe(10n);
    expect(combinations(10, 3)).toBe(120n);
    expect(combinations(52, 5)).toBe(2598960n); // poker hands
    expect(combinations(100, 50)).toBe(100891344545564193334812497256n);
  });

  it("multinomial coefficient", () => {
    expect(multinomial([2, 2, 2])).toBe(90n); // 6! / (2!2!2!)
    expect(multinomial([3, 3])).toBe(20n);    // = C(6,3)
  });

  it("gcd / lcm", () => {
    expect(gcd(54, 24)).toBe(6);
    expect(gcd(17, 13)).toBe(1);
    expect(gcd(0, 7)).toBe(7);
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(0, 5)).toBe(0);
  });

  it("isPrime — small + classic edge cases", () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(2)).toBe(true);
    expect(isPrime(97)).toBe(true);
    expect(isPrime(100)).toBe(false);
    expect(isPrime(7919)).toBe(true); // 1000th prime
  });

  it("prime factorization", () => {
    expect(primeFactorize(360)).toEqual([[2, 3], [3, 2], [5, 1]]);
    expect(primeFactorize(13)).toEqual([[13, 1]]);
    expect(primeFactorize(1)).toEqual([]);
  });

  it("divisor count τ(n)", () => {
    expect(divisorCount(12)).toBe(6);  // 1,2,3,4,6,12
    expect(divisorCount(360)).toBe(24);
    expect(divisorCount(1)).toBe(1);
  });

  it("modular exponentiation — Fermat's little theorem", () => {
    // For prime p, a^(p-1) ≡ 1 (mod p) when gcd(a,p)=1
    expect(modPow(2, 10, 1000)).toBe(24);
    expect(modPow(3, 6, 7)).toBe(1);    // 3^6 ≡ 1 mod 7
    expect(modPow(7, 256, 13)).toBe(9);
  });

  it("rejects invalid inputs", () => {
    expect(() => factorial(-1)).toThrow();
    expect(() => factorial(2.5)).toThrow();
    expect(() => combinations(5, -1)).toThrow();
  });
});
