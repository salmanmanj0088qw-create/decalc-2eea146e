import { lazy, Suspense, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { create, all } from "mathjs";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";

const ContourPlot = lazy(() => import("@/components/visualization/ContourPlot"));
const ComplexDomainColoring = lazy(() => import("@/components/visualization/ComplexDomainColoring"));
const AnimatedParameterPlot = lazy(() => import("@/components/visualization/AnimatedParameterPlot"));
const SlopeFieldParticles = lazy(() => import("@/components/visualization/SlopeFieldParticles"));

const math = create(all, {});

type Tab = "contour" | "complex" | "animated" | "particles";

const TABS: Array<{ id: Tab; label: string; blurb: string }> = [
  { id: "contour", label: "3D Contour", blurb: "Color-banded contour map of f(x, y)." },
  { id: "complex", label: "Complex Domain", blurb: "Domain coloring of f(z) over ℂ." },
  { id: "animated", label: "Animated Slider", blurb: "Watch f(x; a) morph as parameter a evolves." },
  { id: "particles", label: "Slope-Field Particles", blurb: "Live particles flow along dy/dx = f(x, y)." },
];

const safeCompile = (expr: string) => {
  try {
    return math.parse(expr).compile();
  } catch {
    return null;
  }
};

const VisualizationLabPage = () => {
  const [tab, setTab] = useState<Tab>("contour");

  // Per-tab inputs
  const [contourExpr, setContourExpr] = useState("sin(x)*cos(y) + 0.3*x");
  const [complexExpr, setComplexExpr] = useState("z^3 - 1");
  const [animExpr, setAnimExpr] = useState("sin(a*x)");
  const [particleExpr, setParticleExpr] = useState("y - x^2");

  const contourFn = useMemo(() => {
    const c = safeCompile(contourExpr);
    return (x: number, y: number) => {
      try {
        return c ? Number(c.evaluate({ x, y })) : NaN;
      } catch {
        return NaN;
      }
    };
  }, [contourExpr]);

  const complexFn = useMemo(() => {
    const c = safeCompile(complexExpr);
    return ({ re, im }: { re: number; im: number }) => {
      try {
        if (!c) return { re: NaN, im: NaN };
        const z = math.complex(re, im);
        const v = c.evaluate({ z, i: math.complex(0, 1) });
        const cv = math.complex(v as never);
        return { re: cv.re, im: cv.im };
      } catch {
        return { re: NaN, im: NaN };
      }
    };
  }, [complexExpr]);

  const animFn = useMemo(() => {
    const c = safeCompile(animExpr);
    return (x: number, p: number) => {
      try {
        return c ? Number(c.evaluate({ x, a: p })) : NaN;
      } catch {
        return NaN;
      }
    };
  }, [animExpr]);

  const particleFn = useMemo(() => {
    const c = safeCompile(particleExpr);
    return (x: number, y: number) => {
      try {
        return c ? Number(c.evaluate({ x, y })) : NaN;
      } catch {
        return NaN;
      }
    };
  }, [particleExpr]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Visualization Lab — 3D Contour, Complex, Animated & Slope Particles</title>
        <meta
          name="description"
          content="Interactive math visualization lab: 3D contour maps, complex domain coloring, animated parameter sliders, and slope-field particle flows."
        />
        <link rel="canonical" href="https://www.diffcalculator.com/visualization-lab" />
      </Helmet>

      <SiteHeader />

      <main className="flex-1 section-container py-8 space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Visualization Lab
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Four interactive renderers for exploring functions, complex maps, parameter families, and ODE flows. All
            computation runs locally in your browser.
          </p>
        </header>

        <div className="flex flex-wrap gap-2 border-b border-border pb-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">{TABS.find((t) => t.id === tab)?.blurb}</p>

        {tab === "contour" && (
          <section className="card-elevated p-4 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">f(x, y) =</span>
              <input
                value={contourExpr}
                onChange={(e) => setContourExpr(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-md bg-muted text-foreground font-mono text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                spellCheck={false}
              />
            </label>
            <Suspense fallback={<div className="h-[320px] grid place-items-center text-muted-foreground text-sm">Loading…</div>}>
              <ContourPlot fn={contourFn} label={`f(x, y) = ${contourExpr}`} />
            </Suspense>
          </section>
        )}

        {tab === "complex" && (
          <section className="card-elevated p-4 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">f(z) =</span>
              <input
                value={complexExpr}
                onChange={(e) => setComplexExpr(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-md bg-muted text-foreground font-mono text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                spellCheck={false}
                placeholder="e.g. z^3 - 1, sin(z), 1/(z^2+1)"
              />
            </label>
            <Suspense fallback={<div className="h-[320px] grid place-items-center text-muted-foreground text-sm">Loading…</div>}>
              <ComplexDomainColoring fn={complexFn} label={`f(z) = ${complexExpr}`} />
            </Suspense>
          </section>
        )}

        {tab === "animated" && (
          <section className="card-elevated p-4 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">f(x; a) =</span>
              <input
                value={animExpr}
                onChange={(e) => setAnimExpr(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-md bg-muted text-foreground font-mono text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                spellCheck={false}
                placeholder="e.g. sin(a*x), a*x^2, exp(-a*x^2)"
              />
            </label>
            <Suspense fallback={<div className="h-[320px] grid place-items-center text-muted-foreground text-sm">Loading…</div>}>
              <AnimatedParameterPlot fn={animFn} fnLabel={animExpr} paramRange={[-3, 3]} />
            </Suspense>
          </section>
        )}

        {tab === "particles" && (
          <section className="card-elevated p-4 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">dy/dx =</span>
              <input
                value={particleExpr}
                onChange={(e) => setParticleExpr(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-md bg-muted text-foreground font-mono text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                spellCheck={false}
                placeholder="e.g. y - x^2, sin(x)-y, x*y"
              />
            </label>
            <Suspense fallback={<div className="h-[380px] grid place-items-center text-muted-foreground text-sm">Loading…</div>}>
              <SlopeFieldParticles fn={particleFn} label={`dy/dx = ${particleExpr}`} />
            </Suspense>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
};

export default VisualizationLabPage;
