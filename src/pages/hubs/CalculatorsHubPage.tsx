import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Calculator, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticCalculators = [
  { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator", desc: "Calculate the discriminant of quadratic equations using b²−4ac." },
  { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator", desc: "Compute partial derivatives of multivariable functions step by step." },
  { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator", desc: "Find integrating factors for first-order linear ODEs." },
  { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator", desc: "Solve integrals using u-substitution with detailed steps." },
  { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator", desc: "Solve quadratic equations using the quadratic formula." },
  { label: "Domain & Range Calculator", href: "/differential-equation-calculator/calculators/domain-range-calculator", desc: "Find domain and range of mathematical functions." },
  { label: "Bernoulli Equation Calculator", href: "/differential-equation-calculator/calculators/bernoulli-equation-calculator", desc: "Solve Bernoulli differential equations step by step." },
  { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator", desc: "Generate and visualize slope fields for differential equations." },
  { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator", desc: "Find antiderivatives and indefinite integrals." },
  { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator", desc: "Differentiate implicit functions with step-by-step solutions." },
  { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator", desc: "Apply the chain rule to composite functions." },
  { label: "Quotient Rule Calculator", href: "/differential-equation-calculator/calculators/quotient-rule-calculator", desc: "Differentiate quotients of functions using the quotient rule." },
  { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator", desc: "Find power series representations and radius of convergence." },
  { label: "Inflection Point Calculator", href: "/differential-equation-calculator/calculators/inflection-point-calculator", desc: "Find inflection points where concavity changes." },
  { label: "Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator", desc: "Approximate ODE solutions using Euler's numerical method." },
  { label: "Polynomial Expansion Calculator", href: "/differential-equation-calculator/calculators/polynomial-expansion-calculator", desc: "Expand and simplify polynomial expressions." },
];

const CalculatorsHubPage = () => {
  const dynamicCalcs = getPagesByType("calculator").map(p => ({
    label: p.h1,
    href: getCanonicalPath("calculator", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seen = new Set<string>();
  const all = [...staticCalculators, ...dynamicCalcs].filter(c => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Free Math Calculators | Differential Equation Calculator</title>
        <meta name="description" content="Browse our complete collection of free math calculators — discriminant, partial derivative, integrating factor, chain rule, power series, and more." />
        <link rel="canonical" href="https://example.com/differential-equation-calculator/calculators" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Calculators</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Calculator className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">All Calculators</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Free online calculators for differential equations, integrals, derivatives, and more — each with step-by-step solutions.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.map((c) => (
                <Link key={c.href} to={c.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{c.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{c.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Open calculator <ArrowRight className="h-3 w-3" />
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

export default CalculatorsHubPage;
