import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const FirstOrderODESolverPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <SolverPageTemplate
      seoTitle="First Order ODE Solver — Solve First-Order Differential Equations"
      seoDescription="Free first-order ODE solver. Enter a first-order differential equation and get step-by-step solutions using separation of variables, integrating factors, or exact methods."
      canonicalPath="/differential-equation-calculator/solvers/first-order-ode-solver/"
      h1="First Order ODE Solver"
      subtitle="Solve first-order ordinary differential equations using separation of variables, integrating factors, and exact equation methods."
      exampleEquation="dy/dx = 2xy"
      exampleDescription="Solve the separable first-order ODE dy/dx = 2xy."
      steps={[
        { number: 1, title: "Identify as separable", content: "dy/dx = 2xy can be written as (1/y)dy = 2x dx.", result: "(1/y) dy = 2x dx" },
        { number: 2, title: "Integrate both sides", content: "∫(1/y) dy = ∫2x dx.", result: "ln|y| = x² + C₁" },
        { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^(x²)" },
      ]}
      finalAnswer="y = Ce^(x²)"
      explanationTitle="Solving First-Order Ordinary Differential Equations"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">first-order ODE</strong> involves only the first derivative of the unknown function. The general form is dy/dx = f(x,y) or M(x,y)dx + N(x,y)dy = 0.</p>
          <p>Common solution methods include: <strong className="text-foreground">separation of variables</strong> (when f(x,y) = g(x)h(y)), <strong className="text-foreground">integrating factors</strong> (for linear equations y' + P(x)y = Q(x)), <strong className="text-foreground">exact equations</strong> (when ∂M/∂y = ∂N/∂x), and <strong className="text-foreground">Bernoulli substitution</strong> (for y' + P(x)y = Q(x)yⁿ).</p>
        </div>
      }
      faqItems={[
        { question: "What is a first-order differential equation?", answer: "A differential equation involving only the first derivative (dy/dx or y'). The order of a DE is the highest derivative that appears." },
        { question: "What methods solve first-order ODEs?", answer: "Separation of variables, integrating factors, exact equations, Bernoulli substitution, homogeneous substitution, and numerical methods like Euler's method." },
        { question: "What is the difference between first and second order?", answer: "A first-order ODE has only y' (first derivative). A second-order ODE includes y'' (second derivative). First-order solutions have one arbitrary constant; second-order have two." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Bernoulli Equation Calculator", href: "/differential-equation-calculator/calculators/bernoulli-equation-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a first-order ODE</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., dy/dx = 2xy" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve</Button>
          </div>
        </div>
      }
    />
  );
};

export default FirstOrderODESolverPage;
