import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Search, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticSolvePages = [
  { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3", desc: "Step-by-step solution for ∫(1/x³)dx using the power rule." },
  { label: "Quadratic Polynomial", href: "/differential-equation-calculator/solve/quadratic-polynomial", desc: "Understand and work with second-degree polynomial expressions." },
  { label: "Second Degree Polynomial", href: "/differential-equation-calculator/solve/second-degree-polynomial", desc: "Properties and solutions of second-degree polynomials." },
  { label: "Integral of 5/x", href: "/differential-equation-calculator/solve/integral-5-x", desc: "Solve ∫(5/x)dx step by step using logarithmic integration." },
  { label: "Integral dx/x", href: "/differential-equation-calculator/solve/integral-dx-x", desc: "The fundamental integral ∫(1/x)dx = ln|x| + C explained." },
];

const SolveHubPage = () => {
  const dynamicSolve = getPagesByType("solve").map(p => ({
    label: p.h1,
    href: getCanonicalPath("solve", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seen = new Set<string>();
  const all = [...staticSolvePages, ...dynamicSolve].filter(s => {
    if (seen.has(s.href)) return false;
    seen.add(s.href);
    return true;
  });

  // Group by type
  const derivatives = all.filter(s => s.label.toLowerCase().includes("derivative"));
  const integrals = all.filter(s => s.label.toLowerCase().includes("integral"));
  const equations = all.filter(s => s.label.toLowerCase().includes("solve") || (!s.label.toLowerCase().includes("derivative") && !s.label.toLowerCase().includes("integral")));

  return (
    <>
      <Helmet>
        <title>Quick Solve — Instant Math Solutions | DE Calculator</title>
        <meta name="description" content="Get instant step-by-step solutions for specific derivatives, integrals, and equations. Quick solve pages for common math problems." />
        <link rel="canonical" href="https://www.diffcalculator.com/differential-equation-calculator/solve" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Quick Solve</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Search className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Quick Solve</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Instant solutions to specific derivatives, integrals, and equations with full step-by-step explanations.
            </p>

            {derivatives.length > 0 && (
              <>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Derivatives</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                  {derivatives.map((s) => (
                    <Link key={s.href} to={s.href} className="card-elevated-hover p-4 flex flex-col group">
                      <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1 text-sm">{s.label}</span>
                      <span className="text-xs text-muted-foreground flex-1">{s.desc}</span>
                      <span className="mt-2 flex items-center gap-1 text-xs font-medium text-primary">
                        View <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {integrals.length > 0 && (
              <>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Integrals</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                  {integrals.map((s) => (
                    <Link key={s.href} to={s.href} className="card-elevated-hover p-4 flex flex-col group">
                      <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1 text-sm">{s.label}</span>
                      <span className="text-xs text-muted-foreground flex-1">{s.desc}</span>
                      <span className="mt-2 flex items-center gap-1 text-xs font-medium text-primary">
                        View <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {equations.length > 0 && (
              <>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Equations</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {equations.map((s) => (
                    <Link key={s.href} to={s.href} className="card-elevated-hover p-4 flex flex-col group">
                      <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1 text-sm">{s.label}</span>
                      <span className="text-xs text-muted-foreground flex-1">{s.desc}</span>
                      <span className="mt-2 flex items-center gap-1 text-xs font-medium text-primary">
                        View <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default SolveHubPage;
