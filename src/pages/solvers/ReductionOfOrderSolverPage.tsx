import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const ReductionOfOrderSolverPage = () => {
  const [equation, setEquation] = useState("");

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
        { number: 1, title: "Assume y₂ = v(x)·y₁", content: "Let y₂ = v·x. Then y₂' = v'x + v and y₂'' = v''x + 2v'.", result: "y₂ = vx,  y₂' = v'x + v,  y₂'' = v''x + 2v'" },
        { number: 2, title: "Substitute into the ODE", content: "(v''x + 2v') − 2(v'x + v)/x + 2vx/x² = 0.", result: "v''x + 2v' − 2v' − 2v/x + 2v/x = 0" },
        { number: 3, title: "Simplify", content: "v''x = 0, so v'' = 0.", result: "v'' = 0" },
        { number: 4, title: "Integrate twice", content: "v' = C₁, v = C₁x + C₂. Take C₁ = 1, C₂ = 0.", result: "v = x,  y₂ = x·x = x²" },
      ]}
      finalAnswer="y₂ = x²,  General solution: y = C₁x + C₂x²"
      explanationTitle="What Is Reduction of Order?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">Reduction of order</strong> is a technique for finding a second solution to a second-order linear ODE when one solution y₁ is already known. You substitute y₂ = v(x)·y₁(x), which reduces the second-order ODE to a first-order ODE in v'.</p>
          <p>This method works because the substitution eliminates one order of differentiation. It's especially useful for equations with variable coefficients where the characteristic equation approach doesn't apply.</p>
        </div>
      }
      faqItems={[
        { question: "What is reduction of order?", answer: "A method for finding a second linearly independent solution to a second-order ODE when one solution is known. Substitute y₂ = v(x)·y₁ to reduce the order by one." },
        { question: "When do you use reduction of order?", answer: "When you know one solution y₁ of a second-order linear ODE and need to find the general solution. This commonly occurs with variable-coefficient ODEs where one solution can be guessed." },
        { question: "What is the formula for reduction of order?", answer: "y₂ = y₁ ∫ [e^(−∫P(x)dx) / y₁²] dx, where the ODE is in standard form y'' + P(x)y' + Q(x)y = 0. This is Abel's formula." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a second-order ODE and one known solution</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y'' − 2y'/x + 2y/x² = 0, y₁ = x" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Find y₂</Button>
          </div>
        </div>
      }
    />
  );
};

export default ReductionOfOrderSolverPage;
