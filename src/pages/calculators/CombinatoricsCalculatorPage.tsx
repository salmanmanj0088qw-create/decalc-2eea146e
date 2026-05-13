import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Hash, ChevronRight } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import {
  factorial, permutations, combinations,
  gcd, lcm, isPrime, primeFactorize, divisorCount,
} from "@/lib/combinatoricsEngine";

const safe = <T,>(fn: () => T): T | string => { try { return fn(); } catch (e) { return (e as Error).message; } };

const Box = ({ label, value, hint }: { label: string; value: string; hint?: string }) => (
  <div className="card-elevated p-4">
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
    <div className="font-mono text-lg text-foreground mt-1 break-all">{value}</div>
    {hint && <div className="text-[10px] text-muted-foreground mt-1">{hint}</div>}
  </div>
);

const CombinatoricsCalculatorPage = () => {
  const [n, setN] = useState("10");
  const [r, setR] = useState("3");
  const [a, setA] = useState("54");
  const [b, setB] = useState("24");
  const [m, setM] = useState("360");

  const ni = Number(n), ri = Number(r), ai = Number(a), bi = Number(b), mi = Number(m);

  const nrResults = useMemo(() => ({
    factN: safe(() => factorial(ni).toString()),
    factR: safe(() => factorial(ri).toString()),
    nPr: safe(() => permutations(ni, ri).toString()),
    nCr: safe(() => combinations(ni, ri).toString()),
  }), [ni, ri]);

  const ntResults = useMemo(() => ({
    gcd: safe(() => String(gcd(ai, bi))),
    lcm: safe(() => String(lcm(ai, bi))),
    isPrimeM: safe(() => (isPrime(mi) ? "Yes — prime" : "No — composite")),
    factorM: safe(() => primeFactorize(mi).map(([p, e]) => e === 1 ? `${p}` : `${p}^${e}`).join(" · ") || "—"),
    tauM: safe(() => String(divisorCount(mi))),
  }), [ai, bi, mi]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Combinatorics &amp; Number Theory Calculator — Free, Step-by-Step</title>
        <meta name="description" content="Free combinatorics & number theory calculator: factorial, nPr, nCr, GCD, LCM, prime factorization, primality test, divisor count. Exact BigInt arithmetic." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/combinatorics-calculator" />
      </Helmet>

      <SiteHeader />

      <main className="max-w-5xl mx-auto px-4 py-10">
        <nav className="text-xs text-muted-foreground flex items-center gap-1 mb-4" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/calculators" className="hover:text-foreground">Calculators</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">Combinatorics &amp; Number Theory</span>
        </nav>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Hash className="h-7 w-7 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-display font-semibold">Combinatorics &amp; Number Theory Calculator</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl">
            Compute factorials, permutations (nPr), combinations (nCr), greatest common divisor, least common multiple,
            prime factorization and divisor counts — all with exact <strong>BigInt</strong> arithmetic so values never
            silently overflow at <code>n ≥ 21</code>. Every function is locked down by a 10-case snapshot test suite.
          </p>
        </header>

        <section className="card-elevated p-5 sm:p-6 mb-8">
          <h2 className="text-lg font-display font-semibold mb-4">Combinatorics</h2>
          <div className="flex flex-wrap items-end gap-4 mb-5">
            <label className="text-xs font-semibold flex flex-col gap-1">
              n
              <input type="number" value={n} onChange={e => setN(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm w-28" />
            </label>
            <label className="text-xs font-semibold flex flex-col gap-1">
              r
              <input type="number" value={r} onChange={e => setR(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm w-28" />
            </label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Box label="n!" value={String(nrResults.factN)} />
            <Box label="r!" value={String(nrResults.factR)} />
            <Box label="nPr" value={String(nrResults.nPr)} hint="ordered arrangements" />
            <Box label="nCr" value={String(nrResults.nCr)} hint="unordered selections" />
          </div>
        </section>

        <section className="card-elevated p-5 sm:p-6 mb-8">
          <h2 className="text-lg font-display font-semibold mb-4">Number theory</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-5">
            <label className="text-xs font-semibold flex flex-col gap-1">
              a
              <input type="number" value={a} onChange={e => setA(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm" />
            </label>
            <label className="text-xs font-semibold flex flex-col gap-1">
              b
              <input type="number" value={b} onChange={e => setB(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm" />
            </label>
            <label className="text-xs font-semibold flex flex-col gap-1">
              m (factor / test)
              <input type="number" value={m} onChange={e => setM(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm" />
            </label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Box label="gcd(a, b)" value={String(ntResults.gcd)} />
            <Box label="lcm(a, b)" value={String(ntResults.lcm)} />
            <Box label={`Is ${m || "m"} prime?`} value={String(ntResults.isPrimeM)} />
            <Box label={`Prime factors of ${m || "m"}`} value={String(ntResults.factorM)} hint="canonical form" />
            <Box label="τ(m)" value={String(ntResults.tauM)} hint="number of positive divisors" />
          </div>
        </section>

        <section className="card-elevated p-5 sm:p-6 mb-8">
          <h2 className="text-lg font-display font-semibold mb-2">How these are computed</h2>
          <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
            <li><strong>Factorial / nPr / nCr</strong> use <code>BigInt</code> so 25! and beyond stay exact.</li>
            <li><strong>nCr</strong> uses the multiplicative formula to avoid building enormous intermediate factorials.</li>
            <li><strong>GCD</strong> is Euclidean; <strong>LCM</strong> = |ab| / gcd(a,b).</li>
            <li><strong>Primality</strong> is trial division up to √n — sufficient and exact for any 32-bit input.</li>
            <li><strong>Divisor count</strong> uses τ(n) = ∏(eᵢ + 1) over the prime factorization.</li>
          </ul>
        </section>

        <section className="text-sm text-muted-foreground">
          <h2 className="text-lg font-display font-semibold text-foreground mb-2">Related</h2>
          <ul className="space-y-1">
            <li>· <Link to="/calculators/statistics-calculator" className="text-primary hover:underline">Statistics Calculator</Link></li>
            <li>· <Link to="/calculators" className="text-primary hover:underline">All calculators</Link></li>
            <li>· <Link to="/" className="text-primary hover:underline">Differential Equation Calculator</Link></li>
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default CombinatoricsCalculatorPage;
