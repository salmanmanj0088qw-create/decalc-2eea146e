import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const GeneralSolutionCalculatorPage = () => {
  const [equation, setEquation] = useState("");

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
        { number: 3, title: "Apply the complex root formula", content: "For r = α ± βi: y = e^(αx)[C₁cos(βx) + C₂sin(βx)].", result: "y = e^(0x)[C₁cos(x) + C₂sin(x)]" },
        { number: 4, title: "Simplify", content: "e^0 = 1.", result: "y = C₁cos(x) + C₂sin(x)" },
      ]}
      finalAnswer="y(x) = C₁cos(x) + C₂sin(x)"
      explanationTitle="What Is a General Solution?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">general solution</strong> of a differential equation includes all possible solutions, expressed with arbitrary constants (C₁, C₂, etc.). The number of constants equals the order of the ODE.</p>
          <p>A <strong className="text-foreground">particular solution</strong> is obtained by applying initial or boundary conditions to determine the constants. For example, y(0) = 1, y'(0) = 0 would give specific values for C₁ and C₂.</p>
          <p>The general solution of a second-order linear homogeneous ODE always has the form y = C₁y₁ + C₂y₂, where y₁ and y₂ are linearly independent solutions.</p>
        </div>
      }
      faqItems={[
        { question: "What is the difference between general and particular solutions?", answer: "The general solution contains arbitrary constants representing all possible solutions. A particular solution is one specific solution where the constants have been determined by initial/boundary conditions." },
        { question: "How many constants does the general solution have?", answer: "The number of arbitrary constants equals the order of the ODE. A first-order ODE has one constant (C), a second-order has two (C₁, C₂), etc." },
        { question: "What is a singular solution?", answer: "A singular solution is a solution that cannot be obtained from the general solution for any value of the constants. They arise from envelope curves of the family of solutions." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a differential equation</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y'' + y = 0" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Find General Solution</Button>
          </div>
        </div>
      }
    />
  );
};

export default GeneralSolutionCalculatorPage;
