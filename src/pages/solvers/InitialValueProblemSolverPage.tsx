import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const InitialValueProblemSolverPage = () => {
  const [equation, setEquation] = useState("");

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
        { number: 3, title: "Solve for y", content: "y = Ce^(3x) where C = ±e^(C₁).", result: "y = Ce^(3x)" },
        { number: 4, title: "Apply initial condition", content: "y(0) = 2: C·e⁰ = C = 2.", result: "C = 2" },
      ]}
      finalAnswer="y(x) = 2e^(3x)"
      explanationTitle="What Is an Initial Value Problem?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">initial value problem (IVP)</strong> pairs a differential equation with initial conditions that specify the value of the solution at a particular point. For example, y' = f(x,y) with y(x₀) = y₀.</p>
          <p>The <strong className="text-foreground">Existence and Uniqueness Theorem</strong> (Picard-Lindelöf) guarantees that if f is continuous and Lipschitz in y, then the IVP has a unique local solution. Initial conditions determine the particular solution from the family of general solutions.</p>
        </div>
      }
      faqItems={[
        { question: "What is an initial value problem?", answer: "A differential equation paired with conditions specifying the value of the solution (and possibly its derivatives) at a single point. The initial conditions determine a unique particular solution." },
        { question: "What is the difference between IVP and BVP?", answer: "An initial value problem (IVP) specifies conditions at one point. A boundary value problem (BVP) specifies conditions at two or more points. IVPs always have a unique solution (under mild conditions); BVPs may have none, one, or infinitely many." },
        { question: "How many initial conditions are needed?", answer: "The number of initial conditions equals the order of the ODE. A first-order ODE needs y(x₀) = y₀. A second-order ODE needs y(x₀) = y₀ and y'(x₀) = y₁." },
      ]}
      relatedLinks={[
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Improved Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter an ODE with initial conditions</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y' = 3y, y(0) = 2" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve IVP</Button>
          </div>
        </div>
      }
    />
  );
};

export default InitialValueProblemSolverPage;
