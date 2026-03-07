import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Wrench, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticSolvers = [
  { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver", desc: "Solve exact differential equations M(x,y)dx + N(x,y)dy = 0." },
  { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver", desc: "Solve second-order linear ODEs with constant coefficients." },
  { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver", desc: "Find particular and general solutions for nonhomogeneous ODEs." },
  { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator", desc: "Compute general solutions for linear differential equations." },
  { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver", desc: "Solve first-order ordinary differential equations of all types." },
  { label: "Reduction of Order Solver", href: "/differential-equation-calculator/solvers/reduction-of-order", desc: "Find a second solution using reduction of order technique." },
  { label: "Systems of DE Solver", href: "/differential-equation-calculator/solvers/systems-of-differential-equations", desc: "Solve systems of differential equations simultaneously." },
  { label: "Partial Differential Equation Solver", href: "/differential-equation-calculator/solvers/partial-differential-equation-solver", desc: "Solve PDEs using separation of variables and other methods." },
  { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver", desc: "Solve IVPs with given initial conditions for unique solutions." },
];

const SolversHubPage = () => {
  const dynamicSolvers = getPagesByType("solver").map(p => ({
    label: p.h1,
    href: getCanonicalPath("solver", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seen = new Set<string>();
  const all = [...staticSolvers, ...dynamicSolvers].filter(s => {
    if (seen.has(s.href)) return false;
    seen.add(s.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Differential Equation Solvers | Step-by-Step ODE & PDE Solvers</title>
        <meta name="description" content="Free online solvers for exact equations, second-order ODEs, nonhomogeneous equations, systems of DEs, PDEs, and initial value problems." />
        <link rel="canonical" href="https://example.com/differential-equation-calculator/solvers" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Solvers</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Wrench className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Equation Solvers</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Powerful solvers for every type of differential equation — from first-order ODEs to systems and PDEs.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.map((s) => (
                <Link key={s.href} to={s.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{s.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{s.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Open solver <ArrowRight className="h-3 w-3" />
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
};

export default SolversHubPage;
