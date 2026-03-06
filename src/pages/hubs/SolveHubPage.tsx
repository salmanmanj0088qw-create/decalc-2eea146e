import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Search, ArrowRight } from "lucide-react";

const solvePages = [
  { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3", desc: "Step-by-step solution for ∫(1/x³)dx using the power rule." },
  { label: "Quadratic Polynomial", href: "/differential-equation-calculator/solve/quadratic-polynomial", desc: "Understand and work with second-degree polynomial expressions." },
  { label: "Second Degree Polynomial", href: "/differential-equation-calculator/solve/second-degree-polynomial", desc: "Properties and solutions of second-degree polynomials." },
  { label: "Integral of 5/x", href: "/differential-equation-calculator/solve/integral-5-x", desc: "Solve ∫(5/x)dx step by step using logarithmic integration." },
  { label: "Integral dx/x", href: "/differential-equation-calculator/solve/integral-dx-x", desc: "The fundamental integral ∫(1/x)dx = ln|x| + C explained." },
];

const SolveHubPage = () => (
  <>
    <Helmet>
      <title>Quick Solve — Instant Math Solutions | DE Calculator</title>
      <meta name="description" content="Get instant step-by-step solutions for specific integrals, polynomials, and equations. Quick solve pages for common math problems." />
      <link rel="canonical" href="https://example.com/differential-equation-calculator/solve" />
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
            Instant solutions to specific equations and integrals with full step-by-step explanations.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {solvePages.map((s) => (
              <Link key={s.href} to={s.href} className="card-elevated-hover p-5 flex flex-col group">
                <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{s.label}</span>
                <span className="text-sm text-muted-foreground flex-1">{s.desc}</span>
                <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                  View solution <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>
);

export default SolveHubPage;
