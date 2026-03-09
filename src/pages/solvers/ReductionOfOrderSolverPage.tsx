import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ReductionOfOrderSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Reduction of Order — Solve 2nd Order ODEs Step by Step"
      seoDescription="Free reduction of order solver. Given one solution to a second-order ODE, find the second linearly independent solution using the reduction of order method."
      canonicalPath="/differential-equation-calculator/solvers/reduction-of-order/"
      h1="Reduction of Order Solver"
      subtitle="Find a second solution to a second-order ODE when one solution is already known."
      exampleEquation="y'' − 2y'/x + 2y/x² = 0,  y₁ = x"
      exampleDescription="Given y₁ = x is a solution, find y₂ using reduction of order."
      steps={[
        { number: 1, title: "Assume y₂ = v(x)·y₁", content: "Let y₂ = v·x.", result: "y₂ = vx,  y₂' = v'x + v,  y₂'' = v''x + 2v'" },
        { number: 2, title: "Substitute into the ODE", content: "(v''x + 2v') − 2(v'x + v)/x + 2vx/x² = 0.", result: "v''x = 0" },
        { number: 3, title: "Simplify", content: "v'' = 0.", result: "v'' = 0" },
        { number: 4, title: "Integrate twice", content: "v = x, y₂ = x².", result: "y₂ = x²" },
      ]}
      finalAnswer="y₂ = x²,  General solution: y = C₁x + C₂x²"
      explanationTitle="What Is Reduction of Order?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">Reduction of order</strong> finds a second solution when one solution y₁ is known.</p>
          <p>Substitute y₂ = v(x)·y₁(x) to reduce the order by one.</p>
        </div>
      }
      faqItems={[
        { question: "What is reduction of order?", answer: "A method for finding a second solution when one is known. Substitute y₂ = v(x)·y₁." },
        { question: "When do you use reduction of order?", answer: "When you know one solution of a second-order linear ODE and need the general solution." },
        { question: "What is the formula for reduction of order?", answer: "y₂ = y₁ ∫ [e^(−∫P(x)dx) / y₁²] dx (Abel's formula)." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., reduction of order y'' − 2y'/x + 2y/x² = 0, y₁ = x" buttonLabel="Find y₂" />
      }
    />
  );
};

export default ReductionOfOrderSolverPage;
