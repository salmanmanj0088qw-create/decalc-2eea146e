import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { GraduationCap, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticTutorials = [
  { label: "Introduction to Differential Equations", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations", desc: "Learn the fundamentals — what DEs are, classification, and notation." },
  { label: "Partial Derivatives Introduction", href: "/differential-equation-calculator/tutorials/partial-derivatives-introduction", desc: "Understand partial derivatives for multivariable functions." },
  { label: "How to Find the Discriminant", href: "/differential-equation-calculator/tutorials/how-to-find-discriminant", desc: "Master the discriminant formula b²−4ac and its meaning." },
  { label: "Implicit Differentiation & Partial Derivatives", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives", desc: "Connect implicit differentiation with partial derivatives." },
  { label: "Slope Fields", href: "/differential-equation-calculator/tutorials/slope-fields", desc: "Visualize solutions to DEs using directional field plots." },
  { label: "Exactness of Differential Equations", href: "/differential-equation-calculator/tutorials/exactness-of-differential-equation", desc: "Test and solve exact differential equations." },
  { label: "Orthogonal Trajectories", href: "/differential-equation-calculator/tutorials/orthogonal-trajectories", desc: "Find curves perpendicular to a family of curves using DEs." },
  { label: "Logistic Growth Equation", href: "/differential-equation-calculator/tutorials/logistic-growth-equation", desc: "Model population dynamics with the logistic differential equation." },
  { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation", desc: "Apply DEs to exponential and logistic population growth models." },
  { label: "Laplace Transform Tutorial", href: "/differential-equation-calculator/tutorials/laplace-transform", desc: "Use Laplace transforms to solve linear ODEs with initial conditions." },
];

const staticMethods = [
  { label: "Separation of Variables", href: "/differential-equation-calculator/methods/separation-of-variables", desc: "The most fundamental method for solving separable DEs." },
  { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients", desc: "Find particular solutions by guessing the solution form." },
  { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters", desc: "A general method for nonhomogeneous second-order ODEs." },
  { label: "Power Series Method", href: "/differential-equation-calculator/methods/power-series-method", desc: "Solve DEs by assuming power series solutions." },
];

const TutorialsHubPage = () => {
  const dynamicTutorials = getPagesByType("tutorial").map(p => ({
    label: p.h1,
    href: getCanonicalPath("tutorial", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));
  const dynamicMethods = getPagesByType("method").map(p => ({
    label: p.h1,
    href: getCanonicalPath("method", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seenT = new Set<string>();
  const allTutorials = [...staticTutorials, ...dynamicTutorials].filter(t => {
    if (seenT.has(t.href)) return false;
    seenT.add(t.href);
    return true;
  });

  const seenM = new Set<string>();
  const allMethods = [...staticMethods, ...dynamicMethods].filter(m => {
    if (seenM.has(m.href)) return false;
    seenM.add(m.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Differential Equations Tutorials & Methods | Learn Step by Step</title>
        <meta name="description" content="Free tutorials on differential equations — separation of variables, Laplace transforms, slope fields, logistic growth, variation of parameters, and more." />
        <link rel="canonical" href="https://example.com/differential-equation-calculator/tutorials" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Tutorials & Methods</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Tutorials & Methods</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Learn differential equations from the ground up with in-depth tutorials and method guides.
            </p>

            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Tutorials</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {allTutorials.map((t) => (
                <Link key={t.href} to={t.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{t.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{t.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Read tutorial <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>

            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Solving Methods</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allMethods.map((m) => (
                <Link key={m.href} to={m.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{m.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{m.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Learn method <ArrowRight className="h-3 w-3" />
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

export default TutorialsHubPage;
