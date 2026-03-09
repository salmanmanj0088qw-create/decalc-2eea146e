import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ExactEquationSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Exact Equation Solver — Solve Exact ODEs Step by Step"
      seoDescription="Free exact differential equation solver. Enter an exact ODE and get a detailed step-by-step solution with the integrating process explained."
      canonicalPath="/differential-equation-calculator/solvers/exact-equation-solver/"
      h1="Exact Equation Solver"
      subtitle="Solve exact differential equations of the form M(x,y)dx + N(x,y)dy = 0 with detailed step-by-step solutions."
      exampleEquation="(2xy + 3)dx + (x² − 1)dy = 0"
      exampleDescription="Verify this equation is exact and find the general solution."
      steps={[
        { number: 1, title: "Identify M and N", content: "From the equation M(x,y)dx + N(x,y)dy = 0.", result: "M(x,y) = 2xy + 3,  N(x,y) = x² − 1" },
        { number: 2, title: "Check exactness condition", content: "Verify ∂M/∂y = ∂N/∂x.", result: "∂M/∂y = 2x,  ∂N/∂x = 2x  ✓ Exact!" },
        { number: 3, title: "Find F(x,y) by integrating M w.r.t. x", content: "F = ∫(2xy + 3)dx.", result: "F(x,y) = x²y + 3x + g(y)" },
        { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = x² − 1, so g'(y) = −1.", result: "g(y) = −y" },
        { number: 5, title: "Write the general solution", content: "F(x,y) = C.", result: "x²y + 3x − y = C" },
      ]}
      finalAnswer="x²y + 3x − y = C"
      explanationTitle="What Is an Exact Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">exact differential equation</strong> has the form M(x,y)dx + N(x,y)dy = 0 where <strong className="text-foreground">∂M/∂y = ∂N/∂x</strong>.</p>
          <p>If the equation is not exact, you may be able to find an <strong className="text-foreground">integrating factor</strong>.</p>
        </div>
      }
      faqItems={[
        { question: "How do I know if an equation is exact?", answer: "Check if ∂M/∂y equals ∂N/∂x." },
        { question: "What if the equation is not exact?", answer: "Try to find an integrating factor μ(x) or μ(y) that makes it exact." },
        { question: "What is an integrating factor?", answer: "A function that, when multiplied with both sides of a non-exact equation, makes it exact." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., exact (2xy + 3)dx + (x² − 1)dy = 0" buttonLabel="Solve" />
      }
    />
  );
};

export default ExactEquationSolverPage;
