import { useMemo } from "react";
import { ArrowRight, GitBranch } from "lucide-react";
import { SolverResult } from "@/lib/equationSolver";

interface AlternativeMethodsDisplayProps {
  result: SolverResult;
  equation: string;
  className?: string;
}

interface AltMethod {
  name: string;
  applicability: "recommended" | "possible" | "advanced";
  description: string;
  pros: string;
  cons: string;
}

function getAlternativeMethods(result: SolverResult, equation: string): AltMethod[] {
  const type = (result.equationType || "").toLowerCase();
  const eq = equation.toLowerCase();
  const methods: AltMethod[] = [];

  if (type.includes("quadratic") || /x[²^]2?\s*[+\-]/.test(eq)) {
    if (result.method?.toLowerCase().includes("formula")) {
      methods.push(
        { name: "Factoring", applicability: "recommended", description: "Express as (x−r₁)(x−r₂) = 0 when discriminant is a perfect square.", pros: "Faster, no square roots needed", cons: "Only works when roots are rational" },
        { name: "Completing the Square", applicability: "possible", description: "Rewrite as (x+p)² = q, then solve by taking square roots.", pros: "Always works, reveals vertex form", cons: "More algebraic steps than the formula" },
        { name: "Graphical Method", applicability: "possible", description: "Plot y = ax²+bx+c and find x-intercepts visually.", pros: "Good intuition builder", cons: "Imprecise for irrational roots" },
      );
    } else {
      methods.push(
        { name: "Quadratic Formula", applicability: "recommended", description: "x = (−b ± √(b²−4ac)) / 2a works for any quadratic.", pros: "Universal, always gives exact roots", cons: "Requires computing discriminant" },
      );
    }
  }

  if (type.includes("derivative") || type.includes("differentiation")) {
    methods.push(
      { name: "Limit Definition", applicability: "advanced", description: "f'(x) = lim[h→0] (f(x+h)−f(x))/h — the foundational approach.", pros: "Proves derivative from first principles", cons: "Very slow for complex functions" },
      { name: "Logarithmic Differentiation", applicability: "possible", description: "Take ln of both sides, differentiate, multiply back by f(x).", pros: "Essential for xˣ type functions", cons: "Extra steps for simple functions" },
      { name: "Implicit Differentiation", applicability: "possible", description: "Differentiate both sides with respect to x, treating y as y(x).", pros: "Works when y can't be isolated", cons: "Requires careful chain rule application" },
    );
  }

  if (type.includes("integral") || type.includes("antiderivative")) {
    methods.push(
      { name: "U-Substitution", applicability: "recommended", description: "Let u = g(x), transform ∫f(g(x))g'(x)dx into ∫f(u)du.", pros: "Most commonly applicable technique", cons: "Requires identifying the right substitution" },
      { name: "Integration by Parts", applicability: "possible", description: "∫u dv = uv − ∫v du, useful for products of different function types.", pros: "Handles polynomial × exponential/trig", cons: "May need multiple applications" },
      { name: "Partial Fractions", applicability: "possible", description: "Decompose rational functions into simpler fractions before integrating.", pros: "Systematic for rational integrands", cons: "Algebraically intensive for high-degree denominators" },
      { name: "Numerical Integration (Simpson's)", applicability: "advanced", description: "Approximate definite integral using parabolic interpolation.", pros: "Works for any continuous function", cons: "Only gives approximate numerical value" },
    );
  }

  if (type.includes("separable") || type.includes("first-order")) {
    methods.push(
      { name: "Integrating Factor", applicability: "recommended", description: "Multiply by μ(x) = e^{∫P(x)dx} to make the equation exact.", pros: "Works for all linear first-order ODEs", cons: "Requires computing an integral for μ(x)" },
      { name: "Exact Equation Check", applicability: "possible", description: "Test if Mdx + Ndy = 0 satisfies ∂M/∂y = ∂N/∂x.", pros: "Elegant when applicable", cons: "Many ODEs aren't naturally exact" },
      { name: "Euler's Method (Numerical)", applicability: "advanced", description: "Step-by-step numerical approximation: y_{n+1} = y_n + h·f(x_n, y_n).", pros: "Works for any ODE, easy to implement", cons: "Accumulates error, only approximate" },
      { name: "Runge-Kutta (RK4)", applicability: "advanced", description: "Fourth-order numerical method with much better accuracy than Euler.", pros: "Highly accurate for most problems", cons: "More computations per step" },
    );
  }

  if (type.includes("second-order") || type.includes("characteristic") || eq.includes("y''")) {
    methods.push(
      { name: "Variation of Parameters", applicability: "recommended", description: "Find particular solution using Wronskian: yp = -y₁∫(y₂g/W)dx + y₂∫(y₁g/W)dx.", pros: "Works for any forcing function g(x)", cons: "Requires knowing homogeneous solutions first" },
      { name: "Undetermined Coefficients", applicability: "possible", description: "Guess solution form based on g(x), then solve for coefficients.", pros: "Quick when g(x) is polynomial, exponential, or trig", cons: "Only works for specific forcing function types" },
      { name: "Laplace Transform", applicability: "possible", description: "Transform ODE to algebraic equation in s-domain, solve, invert.", pros: "Handles IVPs naturally, good for discontinuous forcing", cons: "Requires inverse Laplace transform tables" },
      { name: "Power Series Method", applicability: "advanced", description: "Assume y = Σaₙxⁿ, substitute into ODE, match coefficients.", pros: "Works near regular/singular points", cons: "Solution is an infinite series, convergence must be checked" },
    );
  }

  if (type.includes("bernoulli")) {
    methods.push(
      { name: "Direct Substitution v = y^(1-n)", applicability: "recommended", description: "Transform Bernoulli to linear ODE via substitution.", pros: "Systematic, always reduces to linear form", cons: "Algebra can be messy for large n" },
      { name: "Numerical Solution", applicability: "possible", description: "Use RK4 with initial conditions for approximate solution.", pros: "Works regardless of equation complexity", cons: "No symbolic closed-form answer" },
    );
  }

  if (type.includes("limit")) {
    methods.push(
      { name: "L'Hôpital's Rule", applicability: "recommended", description: "For 0/0 or ∞/∞ forms: lim f/g = lim f'/g'.", pros: "Mechanical, easy to apply", cons: "Only for indeterminate forms" },
      { name: "Taylor Series Expansion", applicability: "possible", description: "Expand numerator and denominator around the limit point.", pros: "Reveals the order of vanishing", cons: "Requires knowing Taylor expansions" },
      { name: "Squeeze Theorem", applicability: "advanced", description: "Bound f(x) between two functions with the same limit.", pros: "Elegant for oscillating functions", cons: "Finding bounds can be non-obvious" },
    );
  }

  return methods.slice(0, 5);
}

const badgeColors: Record<string, string> = {
  recommended: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  possible: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  advanced: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
};

const AlternativeMethodsDisplay = ({ result, equation, className = "" }: AlternativeMethodsDisplayProps) => {
  const methods = useMemo(() => getAlternativeMethods(result, equation), [result, equation]);

  if (methods.length === 0) return null;

  return (
    <div className={`card-elevated p-5 sm:p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <GitBranch className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-display font-semibold text-foreground">Alternative Methods</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Other approaches you could use to solve this type of problem:
      </p>
      <div className="space-y-3">
        {methods.map((m, i) => (
          <div key={i} className="p-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-2 mb-1.5">
              <ArrowRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />
              <span className="text-sm font-semibold text-foreground">{m.name}</span>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border ${badgeColors[m.applicability]}`}>
                {m.applicability}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-1.5 pl-5">{m.description}</p>
            <div className="flex gap-4 pl-5 text-[10px]">
              <span className="text-emerald-600 dark:text-emerald-400">✓ {m.pros}</span>
              <span className="text-amber-600 dark:text-amber-400">✗ {m.cons}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlternativeMethodsDisplay;
