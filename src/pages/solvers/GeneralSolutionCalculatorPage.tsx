import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const GeneralSolutionCalculatorPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="General Solution Calculator — Find the General Solution"
      seoDescription="Free general solution calculator for differential equations. Enter an ODE and find the complete general solution with arbitrary constants."
      canonicalPath="/differential-equation-calculator/solvers/general-solution-calculator/"
      h1="General Solution Calculator"
      subtitle="Find the general solution of any ordinary differential equation with all arbitrary constants."
      exampleEquation="y'' + y = 0"
      exampleDescription="Find the general solution of y'' + y = 0 (the simple harmonic oscillator equation)."
      steps={[
        { number: 1, title: "Write the characteristic equation", content: "Replace derivatives with powers of r.", result: "r² + 1 = 0" },
        { number: 2, title: "Solve for r", content: "r² = −1, so r = ±i (complex roots).", result: "r = ±i  (α = 0, β = 1)" },
        { number: 3, title: "Apply the complex root formula", content: "y = e^(αx)[C₁cos(βx) + C₂sin(βx)].", result: "y = C₁cos(x) + C₂sin(x)" },
      ]}
      finalAnswer="y(x) = C₁cos(x) + C₂sin(x)"
      explanationTitle="What Is a General Solution?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">general solution</strong> of a differential equation includes all possible solutions, expressed with arbitrary constants.</p>
          <p>A <strong className="text-foreground">particular solution</strong> is obtained by applying initial or boundary conditions.</p>
        </div>
      }
      faqItems={[
        { question: "What is the difference between general and particular solutions?", answer: "The general solution contains arbitrary constants. A particular solution has specific constant values from initial/boundary conditions." },
        { question: "How many constants does the general solution have?", answer: "The number equals the order of the ODE." },
        { question: "What is a singular solution?", answer: "A solution that cannot be obtained from the general solution for any value of the constants." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' + y = 0" buttonLabel="Find General Solution" />
      }
    />
  );
};

export default GeneralSolutionCalculatorPage;
