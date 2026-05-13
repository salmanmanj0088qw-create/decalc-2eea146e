import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import {
  bisection, newton, secant,
  trapezoid, simpson13, simpson38,
  type RootResult,
} from "@/lib/numericalMethodsEngine";

type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const safe = <T,>(fn: () => T): Result<T> => {
  try { return { ok: true, value: fn() }; } catch (e) { return { ok: false, error: (e as Error).message }; }
};

export default function NumericalMethodsCalculatorPage() {
  // Root finding
  const [rExpr, setRExpr] = useState("x^2 - 2");
  const [method, setMethod] = useState<"bisection"|"newton"|"secant">("bisection");
  const [a, setA] = useState("1");
  const [b, setB] = useState("2");
  const [x0, setX0] = useState("1.5");

  const rootRes = useMemo(() => safe<RootResult>(() => {
    if (method === "bisection") return bisection(rExpr, parseFloat(a), parseFloat(b));
    if (method === "newton") return newton(rExpr, parseFloat(x0));
    return secant(rExpr, parseFloat(a), parseFloat(b));
  }), [rExpr, method, a, b, x0]);

  // Integration
  const [iExpr, setIExpr] = useState("sin(x)");
  const [iA, setIA] = useState("0");
  const [iB, setIB] = useState("3.14159265358979");
  const [n, setN] = useState("30");
  const [iMethod, setIMethod] = useState<"trapezoid"|"simpson13"|"simpson38">("simpson13");

  const intRes = useMemo(() => safe(() => {
    const fns = { trapezoid, simpson13, simpson38 };
    return fns[iMethod](iExpr, parseFloat(iA), parseFloat(iB), parseInt(n));
  }), [iExpr, iA, iB, n, iMethod]);

  return (
    <>
      <Helmet>
        <title>Numerical Methods Calculator — Bisection, Newton, Simpson</title>
        <meta name="description" content="Free numerical methods calculator: root finding (bisection, Newton-Raphson, secant) and numerical integration (trapezoid, Simpson 1/3, Simpson 3/8) with full iteration tables." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/numerical-methods-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Numerical Methods Calculator</h1>
          <p className="text-muted-foreground">
            Root-finding and numerical integration — deterministic implementations of bisection,
            Newton-Raphson, secant, trapezoidal, and Simpson's rules with full iteration tables.
          </p>
        </header>

        <Tabs defaultValue="root">
          <TabsList>
            <TabsTrigger value="root">Root Finding</TabsTrigger>
            <TabsTrigger value="int">Numerical Integration</TabsTrigger>
          </TabsList>

          <TabsContent value="root">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="rexpr">f(x)</Label>
                  <Input id="rexpr" value={rExpr} onChange={(e)=>setRExpr(e.target.value)} className="font-mono" />
                </div>
                <div>
                  <Label>Method</Label>
                  <Select value={method} onValueChange={(v)=>setMethod(v as typeof method)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bisection">Bisection</SelectItem>
                      <SelectItem value="newton">Newton-Raphson</SelectItem>
                      <SelectItem value="secant">Secant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {method !== "newton" ? (
                  <>
                    <div><Label>a</Label><Input value={a} onChange={(e)=>setA(e.target.value)} className="font-mono" /></div>
                    <div><Label>b</Label><Input value={b} onChange={(e)=>setB(e.target.value)} className="font-mono" /></div>
                  </>
                ) : (
                  <div><Label>x₀</Label><Input value={x0} onChange={(e)=>setX0(e.target.value)} className="font-mono" /></div>
                )}
              </div>

              {rootRes.ok ? (
                <>
                  <div className="font-mono p-3 bg-muted rounded">
                    Root ≈ <strong>{rootRes.value.root.toPrecision(12)}</strong>{" "}
                    ({rootRes.value.converged ? "converged" : "not converged"} in {rootRes.value.iterations.length} iter)
                  </div>
                  <details>
                    <summary className="cursor-pointer text-sm font-semibold">Iteration table</summary>
                    <div className="overflow-auto max-h-64 mt-2">
                      <table className="text-xs font-mono w-full">
                        <thead><tr><th className="text-left pr-3">i</th><th className="text-left pr-3">x</th><th className="text-left">f(x)</th></tr></thead>
                        <tbody>
                          {rootRes.value.iterations.map(it => (
                            <tr key={it.i}>
                              <td className="pr-3">{it.i}</td>
                              <td className="pr-3">{it.x.toPrecision(10)}</td>
                              <td>{it.fx.toExponential(3)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>
                </>
              ) : (
                <div className="text-destructive text-sm">{(rootRes as { error: string }).error}</div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="int">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <Label>f(x)</Label>
                  <Input value={iExpr} onChange={(e)=>setIExpr(e.target.value)} className="font-mono" />
                </div>
                <div>
                  <Label>Method</Label>
                  <Select value={iMethod} onValueChange={(v)=>setIMethod(v as typeof iMethod)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="trapezoid">Trapezoidal</SelectItem>
                      <SelectItem value="simpson13">Simpson's 1/3</SelectItem>
                      <SelectItem value="simpson38">Simpson's 3/8</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>a</Label><Input value={iA} onChange={(e)=>setIA(e.target.value)} className="font-mono" /></div>
                <div><Label>b</Label><Input value={iB} onChange={(e)=>setIB(e.target.value)} className="font-mono" /></div>
                <div><Label>n (subintervals)</Label><Input value={n} onChange={(e)=>setN(e.target.value)} className="font-mono" /></div>
              </div>

              {intRes.ok ? (
                <div className="font-mono p-3 bg-muted rounded">
                  ∫ ≈ <strong>{intRes.value.toPrecision(12)}</strong>
                </div>
              ) : (
                <div className="text-destructive text-sm">{(intRes as { error: string }).error}</div>
              )}
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About</h2>
          <p>
            All routines are deterministic implementations operating on user expressions
            parsed by mathjs. Bisection requires opposite-sign endpoints. Newton's method
            uses central-difference derivatives so it works with any expression. Simpson's
            1/3 requires <code>n</code> even; Simpson's 3/8 requires <code>n</code> divisible by 3.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
