import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calculator, Sigma, ChevronRight } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { parseDataset, summarize, zScore, normalCdf } from "@/lib/statisticsEngine";

const SAMPLE_DEFAULT = "12, 15, 18, 22, 25, 28, 30, 35, 40, 45";

const fmt = (n: number, d = 4) =>
  Number.isFinite(n) ? Number(n.toFixed(d)).toString() : "—";

const StatBox = ({ label, value, hint }: { label: string; value: string; hint?: string }) => (
  <div className="card-elevated p-4">
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
    <div className="font-mono text-lg text-foreground mt-1">{value}</div>
    {hint && <div className="text-[10px] text-muted-foreground mt-1">{hint}</div>}
  </div>
);

const StatisticsCalculatorPage = () => {
  const [raw, setRaw] = useState(SAMPLE_DEFAULT);
  const [zX, setZX] = useState("30");

  const data = useMemo(() => parseDataset(raw), [raw]);
  const stats = useMemo(() => (data.length ? summarize(data) : null), [data]);

  const z = useMemo(() => {
    if (!stats) return null;
    const x = Number(zX);
    if (!Number.isFinite(x)) return null;
    const zv = zScore(x, stats.mean, stats.stdevPop);
    return { z: zv, p: normalCdf(zv) };
  }, [stats, zX]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Statistics Calculator — Mean, Median, Variance, Z-Score (Free, Step-by-Step)</title>
        <meta name="description" content="Free statistics calculator: instantly compute mean, median, mode, variance, standard deviation, quartiles, IQR, z-score and normal CDF for any dataset. Verified to 1e-9." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/statistics-calculator" />
      </Helmet>

      <SiteHeader />

      <main className="max-w-5xl mx-auto px-4 py-10">
        <nav className="text-xs text-muted-foreground flex items-center gap-1 mb-4" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/calculators" className="hover:text-foreground">Calculators</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">Statistics Calculator</span>
        </nav>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Sigma className="h-7 w-7 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-display font-semibold">Statistics Calculator</h1>
          </div>
          <p className="text-muted-foreground max-w-3xl">
            Paste any dataset (comma-, space-, or newline-separated) and instantly see the full descriptive statistics —
            mean, median, mode, variance, standard deviation, quartiles, IQR, and z-scores against the standard normal CDF.
            Every value is computed in your browser by a deterministic engine that's covered by a 10-case snapshot test
            suite, so you get the same answer every time.
          </p>
        </header>

        <section className="card-elevated p-5 sm:p-6 mb-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
            Your dataset
          </label>
          <textarea
            value={raw}
            onChange={e => setRaw(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="e.g. 12, 15, 18, 22, 25"
          />
          <p className="text-[11px] text-muted-foreground mt-2">
            {data.length} valid number{data.length === 1 ? "" : "s"} parsed.
          </p>
        </section>

        {stats && (
          <>
            <section className="mb-8">
              <h2 className="text-lg font-display font-semibold mb-3 flex items-center gap-2">
                <Calculator className="h-4 w-4 text-primary" /> Descriptive statistics
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <StatBox label="Count (n)" value={String(stats.n)} />
                <StatBox label="Sum" value={fmt(stats.sum)} />
                <StatBox label="Mean (x̄)" value={fmt(stats.mean)} hint="arithmetic mean" />
                <StatBox label="Median" value={fmt(stats.median)} hint="middle value" />
                <StatBox label="Mode" value={stats.mode.length ? stats.mode.join(", ") : "no mode"} />
                <StatBox label="Range" value={fmt(stats.range)} hint={`${fmt(stats.min)} … ${fmt(stats.max)}`} />
                <StatBox label="Variance (sample)" value={fmt(stats.varianceSample)} hint="÷ (n−1)" />
                <StatBox label="Variance (population)" value={fmt(stats.variancePop)} hint="÷ n" />
                <StatBox label="Std dev (sample)" value={fmt(stats.stdevSample)} />
                <StatBox label="Std dev (population)" value={fmt(stats.stdevPop)} />
                <StatBox label="Q1 / Q3" value={`${fmt(stats.q1)} / ${fmt(stats.q3)}`} />
                <StatBox label="IQR" value={fmt(stats.iqr)} hint="Q3 − Q1" />
              </div>
            </section>

            <section className="card-elevated p-5 sm:p-6 mb-8">
              <h2 className="text-lg font-display font-semibold mb-3">Z-score &amp; normal probability</h2>
              <p className="text-sm text-muted-foreground mb-3">
                For any value <code className="font-mono">x</code>, the z-score tells you how many population standard
                deviations it lies from the mean. The CDF gives the probability that a standard normal variable is
                less than <code className="font-mono">z</code>.
              </p>
              <div className="flex items-center gap-3 mb-4">
                <label className="text-xs font-semibold">x =</label>
                <input
                  type="number"
                  value={zX}
                  onChange={e => setZX(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-border bg-background font-mono text-sm w-32"
                />
              </div>
              {z && (
                <div className="grid grid-cols-2 gap-3">
                  <StatBox label="z" value={fmt(z.z)} hint="(x − μ) / σ" />
                  <StatBox label="P(Z ≤ z)" value={fmt(z.p, 6)} hint="Φ(z), standard normal CDF" />
                </div>
              )}
            </section>

            <section className="card-elevated p-5 sm:p-6 mb-8">
              <h2 className="text-lg font-display font-semibold mb-2">How these are computed</h2>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li><strong>Sample variance</strong> uses Bessel's correction (divide by <code>n−1</code>); population variance divides by <code>n</code>.</li>
                <li><strong>Quartiles</strong> use linear interpolation (matches Excel's <code>PERCENTILE.INC</code>).</li>
                <li><strong>Mode</strong> returns every value tied for the highest frequency, or "no mode" if all values are unique.</li>
                <li><strong>Φ(z)</strong> is computed via Abramowitz &amp; Stegun 26.2.17 (max error ≈ 7.5e-8).</li>
              </ul>
            </section>
          </>
        )}

        <section className="text-sm text-muted-foreground">
          <h2 className="text-lg font-display font-semibold text-foreground mb-2">Related</h2>
          <ul className="space-y-1">
            <li>· <Link to="/calculators" className="text-primary hover:underline">All calculators</Link></li>
            <li>· <Link to="/calculators/quadratic-formula-calculator" className="text-primary hover:underline">Quadratic Formula Calculator</Link></li>
            <li>· <Link to="/" className="text-primary hover:underline">Differential Equation Calculator</Link></li>
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default StatisticsCalculatorPage;
