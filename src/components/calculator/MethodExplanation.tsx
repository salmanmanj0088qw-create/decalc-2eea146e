import { useMemo } from "react";
import { Brain, ArrowRight } from "lucide-react";

interface MethodExplanationProps {
  equation: string;
  h1: string;
  className?: string;
}

interface MethodInfo {
  primary: { name: string; reason: string };
  alternatives: { name: string; note: string }[];
}

function detectMethod(equation: string, h1: string): MethodInfo {
  const eq = (equation + " " + h1).toLowerCase();

  if (eq.includes("deriv") || eq.includes("d/dx")) {
    const isChain = eq.includes("sin(") || eq.includes("cos(") || eq.includes("ln(") || eq.includes("e^");
    const isProduct = /\w+\s*[·*]\s*\w+/.test(eq) || eq.includes("product");
    const isImplicit = eq.includes("implicit") || (eq.includes("y") && eq.includes("x"));

    if (isImplicit) return {
      primary: { name: "Implicit Differentiation", reason: "The equation contains both x and y as dependent variables, so we differentiate both sides with respect to x and solve for dy/dx." },
      alternatives: [
        { name: "Explicit solving first", note: "Isolate y, then differentiate — works when y can be expressed as a function of x." },
        { name: "Parametric differentiation", note: "If both x and y are functions of a parameter t." },
      ],
    };
    if (isProduct) return {
      primary: { name: "Product Rule", reason: "The expression is a product of two functions, so we apply (fg)' = f'g + fg' to differentiate each factor." },
      alternatives: [
        { name: "Logarithmic differentiation", note: "Take ln of both sides — useful when the product has many factors." },
        { name: "Expand first", note: "Multiply out, then differentiate term by term — works for simple polynomials." },
      ],
    };
    if (isChain) return {
      primary: { name: "Chain Rule", reason: "The function is a composition f(g(x)), so we differentiate the outer function and multiply by the derivative of the inner function." },
      alternatives: [
        { name: "Substitution", note: "Let u = inner function, differentiate, then substitute back." },
        { name: "Direct expansion", note: "Expand using identities first (e.g., trig), then differentiate — may be longer." },
      ],
    };
    return {
      primary: { name: "Power Rule + Sum Rule", reason: "Each term is a power of x. We differentiate term by term using d/dx(xⁿ) = nxⁿ⁻¹." },
      alternatives: [
        { name: "Definition of derivative", note: "Use limit definition — foundational but slower for computation." },
        { name: "Logarithmic differentiation", note: "Useful for exponential expressions like xˣ." },
      ],
    };
  }

  if (eq.includes("integr") || eq.includes("∫") || eq.includes("antideriv")) {
    if (eq.includes("substitut") || eq.includes("u-sub")) return {
      primary: { name: "U-Substitution", reason: "The integrand contains a composite function. By substituting u = inner function, the integral simplifies to a standard form." },
      alternatives: [
        { name: "Integration by parts", note: "∫u dv = uv − ∫v du — try when substitution doesn't simplify." },
        { name: "Trigonometric substitution", note: "Use for integrands involving √(a²−x²), √(a²+x²), or √(x²−a²)." },
      ],
    };
    if (eq.includes("by parts") || eq.includes("parts")) return {
      primary: { name: "Integration by Parts", reason: "The integrand is a product of two different types of functions (e.g., polynomial × exponential). We use ∫u dv = uv − ∫v du." },
      alternatives: [
        { name: "Tabular integration", note: "A shortcut for repeated integration by parts — faster for polynomial × exponential." },
        { name: "Reduction formula", note: "Derive a recurrence relation for the integral." },
      ],
    };
    return {
      primary: { name: "Power Rule for Integration", reason: "The integrand consists of power terms. We integrate term by term: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C." },
      alternatives: [
        { name: "U-Substitution", note: "Try if the integrand has a composite structure." },
        { name: "Partial fractions", note: "Decompose rational expressions into simpler fractions before integrating." },
      ],
    };
  }

  if (eq.includes("separab") || (eq.includes("dy/dx") && eq.includes("="))) return {
    primary: { name: "Separation of Variables", reason: "The equation can be written as f(y)dy = g(x)dx, allowing us to integrate each side independently." },
    alternatives: [
      { name: "Integrating factor", note: "Multiply by μ(x) to make the equation exact — works for linear first-order ODEs." },
      { name: "Exact equation method", note: "Check if M dx + N dy = 0 is exact (∂M/∂y = ∂N/∂x)." },
    ],
  };

  if (eq.includes("quadrat") || /x[²^]/.test(eq) || eq.includes("ax²")) return {
    primary: { name: "Quadratic Formula", reason: "This is a second-degree polynomial equation. We use x = (-b ± √(b²-4ac)) / 2a to find both roots." },
    alternatives: [
      { name: "Factoring", note: "If the discriminant is a perfect square, factor into (x−r₁)(x−r₂) = 0." },
      { name: "Completing the square", note: "Rewrite as (x+p)² = q, then take square roots." },
    ],
  };

  if (eq.includes("y''") || eq.includes("second order") || eq.includes("characteristic")) return {
    primary: { name: "Characteristic Equation", reason: "This is a linear ODE with constant coefficients. We solve the auxiliary equation ar² + br + c = 0 to determine the solution form." },
    alternatives: [
      { name: "Variation of parameters", note: "Works for non-homogeneous equations where undetermined coefficients fail." },
      { name: "Laplace transform", note: "Transform the ODE into an algebraic equation, solve, then invert." },
    ],
  };

  return {
    primary: { name: "Direct Computation", reason: "We apply standard mathematical rules and simplification to solve this problem step by step." },
    alternatives: [
      { name: "Numerical methods", note: "Approximate the solution using iterative methods when an exact answer is hard to find." },
      { name: "Graphical analysis", note: "Visualize the function to understand behavior before solving algebraically." },
    ],
  };
}

const MethodExplanation = ({ equation, h1, className = "" }: MethodExplanationProps) => {
  const method = useMemo(() => detectMethod(equation, h1), [equation, h1]);

  return (
    <div className={`card-elevated p-5 sm:p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <Brain className="h-5 w-5 text-primary flex-shrink-0" />
        <h3 className="text-lg font-display font-semibold text-foreground">Why This Method?</h3>
      </div>

      {/* Primary method */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/15 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
            Method Used
          </span>
          <span className="font-display font-semibold text-foreground text-sm">{method.primary.name}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{method.primary.reason}</p>
      </div>

      {/* Alternative methods */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Alternative Approaches</h4>
        <div className="space-y-2">
          {method.alternatives.map((alt, i) => (
            <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-xs font-semibold text-foreground">{alt.name}</span>
                <span className="text-xs text-muted-foreground"> — {alt.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MethodExplanation;
