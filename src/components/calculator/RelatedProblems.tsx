import { Link } from "react-router-dom";
import { ArrowRight, Shuffle } from "lucide-react";
import { useMemo } from "react";

interface RelatedProblem {
  label: string;
  href: string;
  equation?: string;
}

// Cross-link mappings between solve pages and related calculator/example pages
const solvePageCrossLinks: Record<string, RelatedProblem[]> = {
  "integral-dx-x": [
    { label: "Integral of 1/x³", href: "/solve/integral-of-1-x-3", equation: "∫(1/x³)dx" },
    { label: "Integral of 5x", href: "/solve/integral-of-5x", equation: "∫5x dx" },
    { label: "Anti-Derivative Calculator", href: "/calculators/anti-derivative-calculator" },
    { label: "U-Substitution Calculator", href: "/calculators/u-substitution-calculator" },
  ],
  "integral-of-1-x-3": [
    { label: "Integral of dx/x", href: "/solve/integral-dx-x", equation: "∫(1/x)dx" },
    { label: "Integral of 5x", href: "/solve/integral-of-5x", equation: "∫5x dx" },
    { label: "Power Series Calculator", href: "/calculators/power-series-calculator" },
    { label: "Anti-Derivative Calculator", href: "/calculators/anti-derivative-calculator" },
  ],
  "integral-of-5x": [
    { label: "Integral of dx/x", href: "/solve/integral-dx-x", equation: "∫(1/x)dx" },
    { label: "Integral of 1/x³", href: "/solve/integral-of-1-x-3", equation: "∫(1/x³)dx" },
    { label: "Chain Rule Calculator", href: "/calculators/chain-rule-calculator" },
    { label: "Anti-Derivative Calculator", href: "/calculators/anti-derivative-calculator" },
  ],
  "quadratic-polynomial": [
    { label: "Second Degree Polynomial", href: "/solve/second-degree-polynomial", equation: "ax² + bx + c = 0" },
    { label: "Discriminant Calculator", href: "/calculators/discriminant-calculator" },
    { label: "Quadratic Formula Calculator", href: "/calculators/quadratic-formula-calculator" },
    { label: "Find Discriminant Example", href: "/examples/find-discriminant-example" },
  ],
  "second-degree-polynomial": [
    { label: "Quadratic Polynomial", href: "/solve/quadratic-polynomial", equation: "ax² + bx + c" },
    { label: "Quadratic Formula Calculator", href: "/calculators/quadratic-formula-calculator" },
    { label: "Discriminant Calculator", href: "/calculators/discriminant-calculator" },
    { label: "b²-4ac Discriminant", href: "/examples/b2-4ac-discriminant" },
  ],
};

interface RelatedProblemsProps {
  currentSlug: string;
  currentType: string;
  h1: string;
}

const RelatedProblems = ({ currentSlug, currentType, h1 }: RelatedProblemsProps) => {
  const problems = useMemo(() => {
    // Direct mapping first
    if (solvePageCrossLinks[currentSlug]) {
      return solvePageCrossLinks[currentSlug];
    }

    // Auto-generate based on type and topic
    const h1Lower = h1.toLowerCase();
    const autoLinks: RelatedProblem[] = [];

    if (h1Lower.includes("integr") || h1Lower.includes("anti-deriv")) {
      autoLinks.push(
        { label: "Integral of dx/x", href: "/solve/integral-dx-x" },
        { label: "Integral of 5x", href: "/solve/integral-of-5x" },
        { label: "U-Substitution Calculator", href: "/calculators/u-substitution-calculator" },
      );
    } else if (h1Lower.includes("quadratic") || h1Lower.includes("discriminant") || h1Lower.includes("polynomial")) {
      autoLinks.push(
        { label: "Quadratic Polynomial Solver", href: "/solve/quadratic-polynomial" },
        { label: "Quadratic Formula Calculator", href: "/calculators/quadratic-formula-calculator" },
        { label: "Discriminant Calculator", href: "/calculators/discriminant-calculator" },
      );
    } else if (h1Lower.includes("deriv") || h1Lower.includes("differentiat")) {
      autoLinks.push(
        { label: "Chain Rule Calculator", href: "/calculators/chain-rule-calculator" },
        { label: "Implicit Differentiation", href: "/calculators/implicit-differentiation-calculator" },
        { label: "Quotient Rule Calculator", href: "/calculators/quotient-rule-calculator" },
      );
    } else if (h1Lower.includes("ode") || h1Lower.includes("differential eq")) {
      autoLinks.push(
        { label: "First Order ODE Solver", href: "/solvers/first-order-ode-solver" },
        { label: "Second Order ODE Solver", href: "/solvers/second-order-ode-solver" },
        { label: "Separation of Variables", href: "/tutorials/separation-of-variables" },
      );
    } else {
      // Fallback: link to popular pages
      autoLinks.push(
        { label: "Differential Equation Calculator", href: "/" },
        { label: "First Order ODE Solver", href: "/solvers/first-order-ode-solver" },
        { label: "Laplace Transform Calculator", href: "/calculators/laplace-transform-calculator" },
      );
    }

    // Filter out self-links
    return autoLinks.filter(
      (l) => !l.href.endsWith(currentSlug)
    );
  }, [currentSlug, currentType, h1]);

  if (problems.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
        <Shuffle className="h-3.5 w-3.5" /> Related Problems
      </h3>
      <div className="grid sm:grid-cols-2 gap-2">
        {problems.slice(0, 4).map((problem) => (
          <Link
            key={problem.href}
            to={problem.href}
            className="text-sm text-primary hover:underline p-2.5 rounded-lg hover:bg-primary/5 transition-colors flex items-center gap-2"
          >
            <ArrowRight className="h-3 w-3 flex-shrink-0" />
            <span>{problem.label}</span>
            {problem.equation && (
              <span className="text-xs text-muted-foreground font-mono ml-auto hidden sm:inline">
                {problem.equation}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedProblems;
