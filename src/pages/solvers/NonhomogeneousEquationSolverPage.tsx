import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const NonhomogeneousEquationSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Nonhomogeneous Differential Equation Solver — Step by Step"
      seoDescription="Free nonhomogeneous differential equation solver. Find particular and general solutions using undetermined coefficients or variation of parameters."
      canonicalPath="/differential-equation-calculator/solvers/nonhomogeneous-equation-solver/"
      h1="Nonhomogeneous Differential Equation Solver"
      subtitle="Solve nonhomogeneous ODEs of the form y'' + by' + cy = g(x) with detailed step-by-step solutions."
      exampleEquation="y'' − 3y' + 2y = 4eˣ"
      exampleDescription="Find the general solution of y'' − 3y' + 2y = 4eˣ using undetermined coefficients."
      steps={[
        { number: 1, title: "Solve the homogeneous part", content: "r² − 3r + 2 = 0 → (r−1)(r−2) = 0.", result: "yc = C₁eˣ + C₂e²ˣ" },
        { number: 2, title: "Guess a particular solution", content: "Since g(x) = 4eˣ and eˣ is already in yc, multiply by x.", result: "yp = Axeˣ" },
        { number: 3, title: "Substitute yp into the ODE", content: "Find yp' and yp''. Substitute and simplify.", result: "−Aeˣ = 4eˣ → A = −4" },
        { number: 4, title: "Write the general solution", content: "y = yc + yp.", result: "y = C₁eˣ + C₂e²ˣ − 4xeˣ" },
      ]}
      finalAnswer="y(x) = C₁eˣ + C₂e²ˣ − 4xeˣ"
      explanationTitle="What Is a Nonhomogeneous Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">nonhomogeneous differential equation</strong> has the form y'' + p(x)y' + q(x)y = g(x), where g(x) ≠ 0.</p>
          <p>The general solution is y = yc + yp.</p>
        </div>
      }
      faqItems={[
        { question: "What makes a differential equation nonhomogeneous?", answer: "A non-zero right-hand side: g(x) ≠ 0." },
        { question: "When do I multiply my guess by x?", answer: "If your initial guess for yp is already part of the complementary solution yc." },
        { question: "What is variation of parameters?", answer: "An alternative method that works for any forcing function g(x)." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' - 3y' + 2y = 4e^x" buttonLabel="Solve" />
      }
    />
  );
};

export default NonhomogeneousEquationSolverPage;
