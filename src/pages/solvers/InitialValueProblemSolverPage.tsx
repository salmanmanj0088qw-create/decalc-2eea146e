import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const InitialValueProblemSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Initial Value Problem Solver — Solve IVPs Step by Step"
      seoDescription="Free initial value problem calculator. Solve differential equations with given initial conditions to find the particular solution."
      canonicalPath="/differential-equation-calculator/solvers/initial-value-problem-solver/"
      h1="Initial Value Problem Solver"
      subtitle="Solve differential equations with initial conditions to find the unique particular solution."
      exampleEquation="y' = 3y,  y(0) = 2"
      exampleDescription="Solve the IVP y' = 3y with y(0) = 2."
      steps={[
        { number: 1, title: "Separate variables", content: "dy/y = 3 dx.", result: "dy/y = 3 dx" },
        { number: 2, title: "Integrate both sides", content: "ln|y| = 3x + C₁.", result: "ln|y| = 3x + C₁" },
        { number: 3, title: "Solve for y", content: "y = Ce^(3x).", result: "y = Ce^(3x)" },
        { number: 4, title: "Apply initial condition", content: "y(0) = 2: C = 2.", result: "C = 2" },
      ]}
      finalAnswer="y(x) = 2e^(3x)"
      explanationTitle="What Is an Initial Value Problem?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">initial value problem (IVP)</strong> pairs a differential equation with initial conditions.</p>
          <p>The <strong className="text-foreground">Existence and Uniqueness Theorem</strong> guarantees a unique local solution under mild conditions.</p>
        </div>
      }
      faqItems={[
        { question: "What is an initial value problem?", answer: "A differential equation paired with conditions specifying the value of the solution at a single point." },
        { question: "What is the difference between IVP and BVP?", answer: "An IVP specifies conditions at one point. A BVP specifies conditions at two or more points." },
        { question: "How many initial conditions are needed?", answer: "The number equals the order of the ODE." },
      ]}
      relatedLinks={[
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Improved Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y' = 3y, y(0) = 2" buttonLabel="Solve IVP" />
      }
    />
  );
};

export default InitialValueProblemSolverPage;
