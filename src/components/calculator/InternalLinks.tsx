import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Wrench, BookOpen, GraduationCap, Cog, Search } from "lucide-react";

const categories = [
  {
    title: "Calculators",
    description: "Specialized math calculators for specific equation types",
    icon: Calculator,
    href: "/differential-equation-calculator/calculators",
    links: [
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
    ],
  },
  {
    title: "Solvers",
    description: "Interactive solvers for different differential equation types",
    icon: Wrench,
    href: "/differential-equation-calculator/solvers",
    links: [
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
    ],
  },
  {
    title: "Examples",
    description: "Worked examples with detailed step-by-step solutions",
    icon: BookOpen,
    href: "/differential-equation-calculator/examples",
    links: [
      { label: "Quadratic Discriminant", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "Find the Discriminant", href: "/differential-equation-calculator/examples/find-discriminant" },
      { label: "b²−4ac Discriminant", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
    ],
  },
  {
    title: "Tutorials",
    description: "Learn differential equation concepts and techniques",
    icon: GraduationCap,
    href: "/differential-equation-calculator/tutorials",
    links: [
      { label: "Partial Derivatives Guide", href: "/differential-equation-calculator/tutorials/partial-derivatives-introduction" },
      { label: "Implicit Differentiation", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
      { label: "Slope Fields", href: "/differential-equation-calculator/tutorials/slope-fields" },
    ],
  },
  {
    title: "Methods",
    description: "Deep dives into differential equation solving methods",
    icon: Cog,
    href: "/differential-equation-calculator/tutorials",
    links: [
      { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
      { label: "Separation of Variables", href: "/differential-equation-calculator/methods/separation-of-variables" },
      { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
    ],
  },
  {
    title: "Solve",
    description: "Quick solutions for specific equations and integrals",
    icon: Search,
    href: "/differential-equation-calculator/solve",
    links: [
      { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
      { label: "Quadratic Polynomial", href: "/differential-equation-calculator/solve/quadratic-polynomial" },
      { label: "Second Degree Polynomial", href: "/differential-equation-calculator/solve/second-degree-polynomial" },
    ],
  },
];

const InternalLinks = forwardRef<HTMLElement>((props, ref) => {
  return (
    <section ref={ref} className="py-16 bg-surface-sunken" id="explore">
      <div className="section-container">
        <h2 className="text-3xl font-display font-bold text-foreground mb-2">
          Explore More Tools & Resources
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          Discover our full suite of differential equation tools, from calculators and solvers to tutorials and solved examples.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat.title} className="card-elevated-hover p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <cat.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg">{cat.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
              <nav className="space-y-2 flex-1" aria-label={`${cat.title} links`}>
                {cat.links.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors group"
                  >
                    <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
                    {link.label}
                  </Link>
                ))}
              </nav>
              <Link
                to={cat.href}
                className="mt-4 pt-4 border-t border-border flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View all {cat.title.toLowerCase()} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

InternalLinks.displayName = "InternalLinks";

export default InternalLinks;
