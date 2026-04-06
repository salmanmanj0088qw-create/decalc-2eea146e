import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { BookOpen, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticExamples = [
  { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant", desc: "Worked example computing the discriminant of a quadratic equation." },
  { label: "Find the Discriminant", href: "/differential-equation-calculator/examples/find-discriminant", desc: "Step-by-step example of finding the discriminant b²−4ac." },
  { label: "b²−4ac Discriminant", href: "/differential-equation-calculator/examples/b2-4ac-discriminant", desc: "Detailed walkthrough of the discriminant formula with real numbers." },
  { label: "Intercept Formula for Quadratics", href: "/differential-equation-calculator/examples/intercept-formula-quadratic", desc: "Find x-intercepts of quadratic functions using the quadratic formula." },
];

const ExamplesHubPage = () => {
  const dynamicExamples = getPagesByType("example").map(p => ({
    label: p.h1,
    href: getCanonicalPath("example", p.slug),
    desc: p.seoDescription.slice(0, 100) + "...",
  }));

  const seen = new Set<string>();
  const allExamples = [...staticExamples, ...dynamicExamples].filter(e => {
    if (seen.has(e.href)) return false;
    seen.add(e.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Solved Math Examples | Step-by-Step Solutions</title>
        <meta name="description" content="Browse worked examples with detailed step-by-step solutions for discriminants, quadratics, integrals, and differential equations." />
        <link rel="canonical" href="https://www.diffcalculator.com/differential-equation-calculator/examples" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Examples</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Solved Examples</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Detailed worked examples showing how to solve equations step by step.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {allExamples.map((e) => (
                <Link key={e.href} to={e.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{e.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{e.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    View example <ArrowRight className="h-3 w-3" />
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

export default ExamplesHubPage;
