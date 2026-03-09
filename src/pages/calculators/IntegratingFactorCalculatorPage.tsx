import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const IntegratingFactorCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Integrating Factor Calculator — Solve First-Order ODEs"
      seoDescription="Free integrating factor calculator. Enter a first-order linear ODE and get the integrating factor and complete solution step by step."
      canonicalPath="/differential-equation-calculator/calculators/integrating-factor-calculator/"
      h1="Integrating Factor Calculator"
      subtitle="Find the integrating factor for first-order linear ODEs and solve them step by step."
      exampleEquation="dy/dx + 2y = 4x"
      exampleDescription="Solve the first-order linear ODE dy/dx + 2y = 4x using an integrating factor."
      steps={[
        { number: 1, title: "Identify P(x) and Q(x)", content: "Write in standard form dy/dx + P(x)y = Q(x).", result: "P(x) = 2,  Q(x) = 4x" },
        { number: 2, title: "Compute the integrating factor", content: "μ(x) = e^(∫P(x)dx) = e^(∫2dx).", result: "μ(x) = e^(2x)" },
        { number: 3, title: "Multiply both sides by μ(x)", content: "e^(2x)·dy/dx + 2e^(2x)·y = 4x·e^(2x).", result: "d/dx[y·e^(2x)] = 4x·e^(2x)" },
        { number: 4, title: "Integrate both sides", content: "y·e^(2x) = ∫4x·e^(2x)dx. Use integration by parts.", result: "y·e^(2x) = 2x·e^(2x) − e^(2x) + C" },
        { number: 5, title: "Solve for y", content: "Divide both sides by e^(2x).", result: "y = 2x − 1 + Ce^(−2x)" },
      ]}
      finalAnswer="y = 2x − 1 + Ce^(−2x)"
      explanationTitle="What Is an Integrating Factor?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">integrating factor</strong> is a function μ(x) that, when multiplied with a first-order linear ODE, transforms the left side into the derivative of a product. This makes the equation directly integrable.</p>
          <p>For the standard form <strong className="text-foreground">dy/dx + P(x)y = Q(x)</strong>, the integrating factor is always μ(x) = e^(∫P(x)dx). After multiplication, the left side becomes d/dx[μ(x)·y], and integration gives the solution.</p>
          <p>The integrating factor method was developed by Leonhard Euler in the 1730s and remains the primary technique for solving first-order linear differential equations. It works for any continuous P(x) and Q(x), making it one of the most universally applicable ODE solving methods.</p>
        </div>
      }
      detailedTheory="The integrating factor method transforms a first-order linear ODE into an exact derivative. Starting with y' + P(x)y = Q(x), multiplying by μ(x) = e^(∫P(x)dx) gives μy' + μPy = μQ. The crucial observation is that the left side equals d/dx[μy] by the product rule: d/dx[μy] = μ'y + μy' = μPy + μy' (since μ' = μP by construction). This transforms the equation into d/dx[μy] = μQ, which integrates directly: μy = ∫μQ dx + C, so y = (1/μ)[∫μQ dx + C]. The existence and uniqueness theorem for first-order linear ODEs guarantees that this method always produces the complete general solution when P and Q are continuous on an interval. The integrating factor approach extends to other equation types: for exact equations M dx + N dy = 0 where ∂M/∂y ≠ ∂N/∂x, you can sometimes find an integrating factor μ(x) or μ(y) that makes the equation exact. The condition for μ = μ(x) alone is (∂M/∂y − ∂N/∂x)/N = f(x), in which case μ = e^(∫f(x)dx). This generalization connects the integrating factor method to the theory of exact differential equations and one-parameter symmetry groups."
      commonMistakes={[
        "Not putting the equation in standard form y' + P(x)y = Q(x) before computing the integrating factor — the coefficient of y' must be 1",
        "Forgetting that ∫P(x)dx in the exponent does NOT include a constant of integration — any antiderivative works",
        "Incorrectly computing μ(x) when P(x) is not constant — e.g., for P(x) = 2/x, μ = e^(2ln|x|) = x², not e^(2/x)",
        "Forgetting the product rule verification: after multiplying by μ, the left side must equal d/dx[μy]",
        "Making errors in the integration of ∫μQ dx, especially when integration by parts is needed",
        "Losing the constant C during integration — it represents the full family of solutions"
      ]}
      proTips={[
        "Always check: is the coefficient of y' equal to 1? If not, divide through first to get standard form",
        "For P(x) = a (constant), the integrating factor simplifies to μ = e^(ax) — memorize this common case",
        "When P(x) = n/x, the integrating factor is μ = x^n — this handles many textbook problems",
        "After finding μy = ∫μQ dx + C, verify by differentiating both sides to recover the original ODE",
        "If Q(x) = 0 (homogeneous), the solution simplifies to y = Ce^(−∫P dx) — no integration by parts needed",
        "For initial value problems, apply the condition y(x₀) = y₀ after finding the general solution to determine C"
      ]}
      realWorldApplications="The integrating factor method solves countless real-world problems modeled by first-order linear ODEs. In electrical engineering, RL circuits satisfy L·dI/dt + RI = V(t), where the integrating factor e^(Rt/L) gives the current response to any voltage input. In pharmacokinetics, drug concentration in the bloodstream follows dC/dt + kC = D(t)/V, solved by integrating factors to predict drug levels over time. Newton's law of cooling dT/dt = −k(T − Tₐ) is a first-order linear ODE solved by this method, used in forensic science to estimate time of death. Mixing problems in chemistry — where a solution enters and leaves a tank at specified rates — produce first-order linear ODEs solved by integrating factors. In population biology, the linear growth model with harvesting dP/dt − rP = −h is solved by this method to determine sustainable harvest rates."
      additionalExamples={[
        { equation: "y' + y/x = x", answer: "y = x²/3 + C/x", note: "P = 1/x → μ = x. Then d/dx[xy] = x² → xy = x³/3 + C" },
        { equation: "y' − 3y = e^(2x)", answer: "y = −e^(2x) + Ce^(3x)", note: "μ = e^(−3x). Integrate e^(−3x)·e^(2x) = e^(−x)" },
        { equation: "y' + 2xy = x", answer: "y = 1/2 + Ce^(−x²)", note: "P = 2x → μ = e^(x²). Gaussian integrating factor" },
        { equation: "dy/dt + 0.5y = 3", answer: "y = 6 + Ce^(−t/2)", note: "Models approach to equilibrium y = 6 from any initial condition" }
      ]}
      faqItems={[
        { question: "How do you find the integrating factor?", answer: "For dy/dx + P(x)y = Q(x), the integrating factor is μ(x) = e^(∫P(x)dx). Compute the integral of P(x), then exponentiate." },
        { question: "When do you use an integrating factor?", answer: "Use it for first-order linear ODEs — equations of the form y' + P(x)y = Q(x). This includes RL/RC circuits, mixing problems, and population models." },
        { question: "Can integrating factors be used for nonlinear equations?", answer: "Not directly. Integrating factors apply to linear first-order ODEs. However, some nonlinear equations (like Bernoulli) can be transformed into linear form first." },
        { question: "Why doesn't the constant of integration matter in the integrating factor?", answer: "Any antiderivative of P(x) works because multiplying μ by a constant doesn't change the solution method — the constant cancels when dividing by μ at the end." },
        { question: "What if I can't integrate μ·Q?", answer: "If ∫μQ dx has no elementary antiderivative, express the solution using a definite integral: y = (1/μ(x))[∫ₓ₀ˣ μ(t)Q(t)dt + C·μ(x₀)]." },
      ]}
      relatedLinks={[
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., integrating factor dy/dx + 2y = 4x" buttonLabel="Find Factor" />
      }
    />
  );
};

export default IntegratingFactorCalculatorPage;
