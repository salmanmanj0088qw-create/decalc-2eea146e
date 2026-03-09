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
          <p>An <strong className="text-foreground">integrating factor</strong> is a function μ(x) that, when multiplied with a first-order linear ODE, transforms the left side into the derivative of a product.</p>
          <p>For the standard form <strong className="text-foreground">dy/dx + P(x)y = Q(x)</strong>, the integrating factor is always μ(x) = e^(∫P(x)dx).</p>
        </div>
      }
      faqItems={[
        { question: "How do you find the integrating factor?", answer: "For dy/dx + P(x)y = Q(x), the integrating factor is μ(x) = e^(∫P(x)dx)." },
        { question: "When do you use an integrating factor?", answer: "Use it for first-order linear ODEs that aren't separable." },
        { question: "Can integrating factors be used for nonlinear equations?", answer: "Not directly. Integrating factors apply to linear first-order ODEs." },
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
