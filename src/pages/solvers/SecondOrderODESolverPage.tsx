import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const SecondOrderODESolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Second Order ODE Solver — Step-by-Step Solutions"
      seoDescription="Free second order ODE solver. Solve y'' + by' + cy = g(x) with the characteristic equation method, undetermined coefficients, and variation of parameters."
      canonicalPath="/differential-equation-calculator/solvers/second-order-ode-solver/"
      h1="Second Order ODE Solver"
      subtitle="Solve second-order ordinary differential equations with constant coefficients step by step."
      exampleEquation="y'' + 4y' + 4y = 0"
      exampleDescription="Solve the homogeneous second-order ODE with repeated roots."
      steps={[
        { number: 1, title: "Write the characteristic equation", content: "Replace y'' → r², y' → r, y → 1.", result: "r² + 4r + 4 = 0" },
        { number: 2, title: "Solve the characteristic equation", content: "Factor or use the quadratic formula.", result: "(r + 2)² = 0  →  r = −2 (repeated root)" },
        { number: 3, title: "Write the general solution for repeated roots", content: "For repeated root r, the solution is y = (C₁ + C₂x)eʳˣ.", result: "y = (C₁ + C₂x)e^(−2x)" },
      ]}
      finalAnswer="y(x) = (C₁ + C₂x)e^(−2x)"
      explanationTitle="How to Solve Second Order ODEs"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">second-order ODE</strong> has the form y'' + p(x)y' + q(x)y = g(x). For constant coefficients, the solution method depends on the characteristic equation r² + pr + q = 0.</p>
          <p><strong className="text-foreground">Three cases based on the discriminant:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Δ &gt; 0</strong>: y = C₁e^(r₁x) + C₂e^(r₂x)</li>
            <li><strong className="text-foreground">Δ = 0</strong>: y = (C₁ + C₂x)e^(rx)</li>
            <li><strong className="text-foreground">Δ &lt; 0</strong>: y = e^(αx)[C₁cos(βx) + C₂sin(βx)]</li>
          </ul>
        </div>
      }
      faqItems={[
        { question: "What is a second order differential equation?", answer: "A differential equation where the highest derivative is the second derivative (y'')." },
        { question: "How do you solve a second order ODE with constant coefficients?", answer: "Write the characteristic equation, find its roots using the quadratic formula, then construct the general solution based on root type." },
        { question: "What is the characteristic equation?", answer: "The characteristic equation is obtained by replacing y'' with r², y' with r, and y with 1." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' + 4y' + 4y = 0" buttonLabel="Solve" />
      }
    />
  );
};

export default SecondOrderODESolverPage;
