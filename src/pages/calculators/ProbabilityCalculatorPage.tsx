import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  binomialPMF, binomialCDF, binomialMean, binomialVariance,
  poissonPMF, poissonCDF,
  geometricPMF, geometricCDF,
  normalPDF, normalCDF, normalIntervalProbability,
  expPDF, expCDF, uniformPDF, uniformCDF,
} from "@/lib/probabilityEngine";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
} from "recharts";

const fmt = (x: number) => Number(x.toFixed(8)).toString();

export default function ProbabilityCalculatorPage() {
  // Binomial
  const [bn, setBn] = useState("10");
  const [bp, setBp] = useState("0.5");
  const [bk, setBk] = useState("3");

  // Poisson
  const [pl, setPl] = useState("3");
  const [pk, setPk] = useState("2");

  // Normal
  const [mu, setMu] = useState("0");
  const [sigma, setSigma] = useState("1");
  const [na, setNa] = useState("-1");
  const [nb, setNb] = useState("1");

  // Exponential
  const [el, setEl] = useState("1");
  const [ex, setEx] = useState("2");

  const binomChart = useMemo(() => {
    const n = Math.max(0, Math.floor(Number(bn))); const p = Number(bp);
    return Array.from({length: n + 1}, (_, k) => ({ k, pmf: binomialPMF(k, n, p) }));
  }, [bn, bp]);

  const poissonChart = useMemo(() => {
    const lam = Number(pl);
    const max = Math.max(10, Math.floor(lam * 4));
    return Array.from({length: max + 1}, (_, k) => ({ k, pmf: poissonPMF(k, lam) }));
  }, [pl]);

  const normalChart = useMemo(() => {
    const m = Number(mu), s = Number(sigma);
    const xs: { x: number; pdf: number }[] = [];
    for (let x = m - 4*s; x <= m + 4*s; x += s/40) xs.push({ x: Number(x.toFixed(4)), pdf: normalPDF(x, m, s) });
    return xs;
  }, [mu, sigma]);

  return (
    <>
      <Helmet>
        <title>Probability Distribution Calculator — Binomial, Poisson, Normal</title>
        <meta name="description" content="Free probability calculator: binomial, Poisson, geometric, normal, exponential, uniform PDF/CDF, mean, variance with charts. Deterministic exact computation." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/probability-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Probability Distribution Calculator</h1>
          <p className="text-muted-foreground">
            PMF, CDF, mean, and variance for the most-used discrete and continuous
            distributions — Binomial, Poisson, Geometric, Normal, Exponential, Uniform.
            All computed deterministically with high-precision approximations.
          </p>
        </header>

        <Tabs defaultValue="binomial">
          <TabsList>
            <TabsTrigger value="binomial">Binomial</TabsTrigger>
            <TabsTrigger value="poisson">Poisson</TabsTrigger>
            <TabsTrigger value="geometric">Geometric</TabsTrigger>
            <TabsTrigger value="normal">Normal</TabsTrigger>
            <TabsTrigger value="exp">Exponential</TabsTrigger>
            <TabsTrigger value="uniform">Uniform</TabsTrigger>
          </TabsList>

          <TabsContent value="binomial">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-3 gap-3">
                <div><Label>n</Label><Input value={bn} onChange={(e)=>setBn(e.target.value)} className="font-mono" /></div>
                <div><Label>p</Label><Input value={bp} onChange={(e)=>setBp(e.target.value)} className="font-mono" /></div>
                <div><Label>k</Label><Input value={bk} onChange={(e)=>setBk(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>P(X = k) = {fmt(binomialPMF(Number(bk), Number(bn), Number(bp)))}</div>
                <div>P(X ≤ k) = {fmt(binomialCDF(Number(bk), Number(bn), Number(bp)))}</div>
                <div>Mean = {fmt(binomialMean(Number(bn), Number(bp)))}, Variance = {fmt(binomialVariance(Number(bn), Number(bp)))}</div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={binomChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="k" /><YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="pmf" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          <TabsContent value="poisson">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div><Label>λ (rate)</Label><Input value={pl} onChange={(e)=>setPl(e.target.value)} className="font-mono" /></div>
                <div><Label>k</Label><Input value={pk} onChange={(e)=>setPk(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>P(X = k) = {fmt(poissonPMF(Number(pk), Number(pl)))}</div>
                <div>P(X ≤ k) = {fmt(poissonCDF(Number(pk), Number(pl)))}</div>
                <div>Mean = Variance = λ = {pl}</div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={poissonChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="k" /><YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="pmf" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          <TabsContent value="geometric">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div><Label>p</Label><Input value={bp} onChange={(e)=>setBp(e.target.value)} className="font-mono" /></div>
                <div><Label>k (≥1)</Label><Input value={bk} onChange={(e)=>setBk(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>P(X = k) = {fmt(geometricPMF(Number(bk), Number(bp)))}</div>
                <div>P(X ≤ k) = {fmt(geometricCDF(Number(bk), Number(bp)))}</div>
                <div>Mean = 1/p = {fmt(1 / Number(bp))}, Variance = (1-p)/p² = {fmt((1 - Number(bp)) / (Number(bp) ** 2))}</div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="normal">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-4 gap-3">
                <div><Label>μ</Label><Input value={mu} onChange={(e)=>setMu(e.target.value)} className="font-mono" /></div>
                <div><Label>σ</Label><Input value={sigma} onChange={(e)=>setSigma(e.target.value)} className="font-mono" /></div>
                <div><Label>a</Label><Input value={na} onChange={(e)=>setNa(e.target.value)} className="font-mono" /></div>
                <div><Label>b</Label><Input value={nb} onChange={(e)=>setNb(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>Φ(b) - Φ(a) = P(a ≤ X ≤ b) = {fmt(normalIntervalProbability(Number(na), Number(nb), Number(mu), Number(sigma)))}</div>
                <div>Φ(a) = {fmt(normalCDF(Number(na), Number(mu), Number(sigma)))}, Φ(b) = {fmt(normalCDF(Number(nb), Number(mu), Number(sigma)))}</div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={normalChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" /><YAxis />
                  <RechartsTooltip />
                  <Line dataKey="pdf" stroke="hsl(var(--primary))" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          <TabsContent value="exp">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div><Label>λ</Label><Input value={el} onChange={(e)=>setEl(e.target.value)} className="font-mono" /></div>
                <div><Label>x</Label><Input value={ex} onChange={(e)=>setEx(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>f(x) = {fmt(expPDF(Number(ex), Number(el)))}</div>
                <div>F(x) = P(X ≤ x) = {fmt(expCDF(Number(ex), Number(el)))}</div>
                <div>Mean = 1/λ = {fmt(1 / Number(el))}, Variance = 1/λ² = {fmt(1 / (Number(el) ** 2))}</div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="uniform">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-3 gap-3">
                <div><Label>a</Label><Input value={na} onChange={(e)=>setNa(e.target.value)} className="font-mono" /></div>
                <div><Label>b</Label><Input value={nb} onChange={(e)=>setNb(e.target.value)} className="font-mono" /></div>
                <div><Label>x</Label><Input value={ex} onChange={(e)=>setEx(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="font-mono text-sm space-y-1">
                <div>f(x) = {fmt(uniformPDF(Number(ex), Number(na), Number(nb)))}</div>
                <div>F(x) = {fmt(uniformCDF(Number(ex), Number(na), Number(nb)))}</div>
                <div>Mean = (a+b)/2 = {fmt((Number(na) + Number(nb)) / 2)}, Variance = (b-a)²/12 = {fmt(((Number(nb) - Number(na)) ** 2) / 12)}</div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About</h2>
          <p>
            Discrete PMFs are computed in log-space using a Lanczos log-Γ function so factorials
            for large <em>n</em> remain numerically stable. The normal CDF uses the
            Abramowitz-Stegun erf approximation (accuracy ≈ 1.5×10⁻⁷). All distributions are
            deterministic — there is no random sampling or AI involved.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
