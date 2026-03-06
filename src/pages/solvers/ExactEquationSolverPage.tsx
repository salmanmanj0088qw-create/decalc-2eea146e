import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const ExactEquationSolverPage = () => {
  const [equation, setEquation] = useState("");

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
        { number: 1, title: "Identify M and N", content: "From the equation M(x,y)dx + N(x,y)dy = 0, identify the functions.", result: "M(x,y) = 2xy + 3,  N(x,y) = x² − 1" },
        { number: 2, title: "Check exactness condition", content: "Verify ∂M/∂y = ∂N/∂x.", result: "∂M/∂y = 2x,  ∂N/∂x = 2x  ✓ Exact!" },
        { number: 3, title: "Find F(x,y) by integrating M w.r.t. x", content: "Integrate M with respect to x: F = ∫(2xy + 3)dx.", result: "F(x,y) = x²y + 3x + g(y)" },
        { number: 4, title: "Determine g(y)", content: "Differentiate F w.r.t. y and set equal to N: ∂F/∂y = x² + g'(y) = x² − 1, so g'(y) = −1.", result: "g(y) = −y" },
        { number: 5, title: "Write the general solution", content: "The solution is F(x,y) = C.", result: "x²y + 3x − y = C" },
      ]}
      finalAnswer="x²y + 3x − y = C"
      explanationTitle="What Is an Exact Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">exact differential equation</strong> has the form M(x,y)dx + N(x,y)dy = 0 where <strong className="text-foreground">∂M/∂y = ∂N/∂x</strong>. This means there exists a function F(x,y) such that dF = Mdx + Ndy, and the solution is F(x,y) = C.</p>
          <p>If the equation is not exact, you may be able to find an <strong className="text-foreground">integrating factor</strong> — a function μ that makes the equation exact when multiplied through.</p>
          <p>Exact equations frequently appear in physics and engineering, particularly in thermodynamics, fluid mechanics, and conservative force fields.</p>
        </div>
      }
      faqItems={[
        { question: "How do I know if an equation is exact?", answer: "Check if ∂M/∂y equals ∂N/∂x. If they are equal, the equation is exact." },
        { question: "What if the equation is not exact?", answer: "You can try to find an integrating factor μ(x), μ(y), or μ(x,y) that makes it exact. Common forms include μ = μ(x) or μ = μ(y)." },
        { question: "What is an integrating factor?", answer: "An integrating factor is a function that, when multiplied with both sides of a non-exact equation, makes it exact so it can be solved using the standard method." },
        { question: "Can exact equations have initial conditions?", answer: "Yes. After finding the general solution F(x,y) = C, substitute the initial condition to find the specific value of C." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Separable Equations Tutorial", href: "/differential-equation-calculator/tutorials/separable-equations" },
        { label: "Exact Equation Examples", href: "/differential-equation-calculator/examples/exact-equations" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">
            Enter your exact differential equation
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={equation}
              onChange={(e) => setEquation(e.target.value)}
              placeholder="e.g., (2xy + 3)dx + (x² − 1)dy = 0"
              className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
            <Button variant="solve" size="xl">
              <Play className="h-5 w-5" /> Solve
            </Button>
          </div>
        </div>
      }
    />
  );
};

export default ExactEquationSolverPage;
