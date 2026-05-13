import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import {
  parse, format, add, sub, mul, div, modulus, argument, toPolar,
  exp, log, pow, nthRoots, rootsOfUnity,
} from "@/lib/complexAnalysisEngine";

const safe = <T,>(fn: () => T, fallback: T): T => { try { return fn(); } catch { return fallback; } };

export default function ComplexAnalysisCalculatorPage() {
  const [a, setA] = useState("3+4i");
  const [b, setB] = useState("1-2i");
  const [op, setOp] = useState<"add"|"sub"|"mul"|"div">("add");
  const [n, setN] = useState("3");
  const [powN, setPowN] = useState("2");

  const za = useMemo(() => safe(() => parse(a), null as never), [a]);
  const zb = useMemo(() => safe(() => parse(b), null as never), [b]);

  const opResult = useMemo(() => {
    if (!za || !zb) return null;
    try {
      const fns = { add, sub, mul, div };
      return fns[op](za, zb);
    } catch (e) { return (e as Error).message; }
  }, [za, zb, op]);

  const polar = za ? toPolar(za) : null;
  const roots = useMemo(() => za ? safe(() => nthRoots(za, parseInt(n) || 1), []) : [], [za, n]);
  const unity = useMemo(() => safe(() => rootsOfUnity(parseInt(n) || 1), []), [n]);
  const powResult = za ? safe(() => pow(za, parseFloat(powN) || 0), null) : null;
  const expResult = za ? exp(za) : null;
  const logResult = za && modulus(za) > 0 ? log(za) : null;

  return (
    <>
      <Helmet>
        <title>Complex Number Calculator — Polar Form, Roots, Euler's Formula</title>
        <meta name="description" content="Free complex analysis calculator: arithmetic, polar form, modulus, argument, exp/log, n-th roots, roots of unity. Exact deterministic results." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/complex-analysis-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Complex Analysis Calculator</h1>
          <p className="text-muted-foreground">
            Complex arithmetic, polar form, exp/log, powers, and all n-th roots — computed with
            deterministic complex arithmetic (no AI approximation).
          </p>
        </header>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Complex Arithmetic</h2>
          <div className="grid md:grid-cols-3 gap-3 items-end">
            <div>
              <Label htmlFor="a">a</Label>
              <Input id="a" value={a} onChange={(e)=>setA(e.target.value)} className="font-mono" />
            </div>
            <div>
              <Label>operation</Label>
              <Select value={op} onValueChange={(v)=>setOp(v as typeof op)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="add">a + b</SelectItem>
                  <SelectItem value="sub">a − b</SelectItem>
                  <SelectItem value="mul">a × b</SelectItem>
                  <SelectItem value="div">a ÷ b</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="b">b</Label>
              <Input id="b" value={b} onChange={(e)=>setB(e.target.value)} className="font-mono" />
            </div>
          </div>
          <div className="font-mono p-3 bg-muted rounded">
            Result: {typeof opResult === "string" ? opResult : opResult ? format(opResult) : "—"}
          </div>
        </Card>

        <Card className="p-6 space-y-3">
          <h2 className="text-xl font-semibold">Polar Form & Properties of a</h2>
          {za && polar && (
            <div className="grid md:grid-cols-2 gap-2 font-mono text-sm">
              <div>|a| (modulus): {modulus(za).toFixed(6)}</div>
              <div>arg(a): {argument(za).toFixed(6)} rad ({(argument(za)*180/Math.PI).toFixed(4)}°)</div>
              <div>Polar: {polar.r.toFixed(6)} · (cos θ + i sin θ)</div>
              <div>Exp form: {polar.r.toFixed(6)} · e^(i·{polar.theta.toFixed(6)})</div>
              <div>exp(a) = {expResult && format(expResult)}</div>
              <div>log(a) = {logResult ? format(logResult) : "undefined (a = 0)"}</div>
            </div>
          )}
        </Card>

        <Card className="p-6 space-y-3">
          <h2 className="text-xl font-semibold">Powers and Roots</h2>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="powN">Power n</Label>
              <Input id="powN" value={powN} onChange={(e)=>setPowN(e.target.value)} className="font-mono" />
              <p className="font-mono text-sm mt-2">a^n = {powResult ? format(powResult) : "—"}</p>
            </div>
            <div>
              <Label htmlFor="n">n (for n-th roots)</Label>
              <Input id="n" value={n} onChange={(e)=>setN(e.target.value)} className="font-mono" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mt-4 mb-2">All n-th roots of a</h3>
            <ul className="font-mono text-sm space-y-1">
              {roots.map((r, i) => <li key={i}>k = {i}: {format(r)}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mt-4 mb-2">n-th roots of unity</h3>
            <ul className="font-mono text-sm space-y-1">
              {unity.map((r, i) => <li key={i}>ω^{i} = {format(r)}</li>)}
            </ul>
          </div>
        </Card>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About</h2>
          <p>
            Complex numbers are computed via direct arithmetic on (re, im) pairs. Polar
            conversion uses <code>r = √(re² + im²)</code> and <code>θ = atan2(im, re)</code>.
            All n-th roots are generated via de Moivre's theorem, and Euler's formula
            <code> e^(iθ) = cos θ + i sin θ </code> underlies the exponential and logarithm.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
