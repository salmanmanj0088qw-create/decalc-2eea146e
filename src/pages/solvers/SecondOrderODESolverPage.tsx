import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const SecondOrderODESolverPage = () => {
  const [equation, setEquation] = useState("");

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
            <li><strong className="text-foreground">Δ &gt; 0</strong> (distinct real roots r₁, r₂): y = C₁e^(r₁x) + C₂e^(r₂x)</li>
            <li><strong className="text-foreground">Δ = 0</strong> (repeated root r): y = (C₁ + C₂x)e^(rx)</li>
            <li><strong className="text-foreground">Δ &lt; 0</strong> (complex roots α ± βi): y = e^(αx)[C₁cos(βx) + C₂sin(βx)]</li>
          </ul>
          <p>For nonhomogeneous equations (g(x) ≠ 0), use undetermined coefficients or variation of parameters to find a particular solution.</p>
        </div>
      }
      faqItems={[
        { question: "What is a second order differential equation?", answer: "A differential equation where the highest derivative is the second derivative (y''). Examples include y'' + y = 0 (simple harmonic oscillator) and y'' − y = eˣ." },
        { question: "How do you solve a second order ODE with constant coefficients?", answer: "Write the characteristic equation, find its roots using the quadratic formula, then construct the general solution based on whether roots are real distinct, repeated, or complex." },
        { question: "What is the characteristic equation?", answer: "The characteristic equation is obtained by replacing y'' with r², y' with r, and y with 1. For ay'' + by' + cy = 0, it's ar² + br + c = 0." },
        { question: "What if the equation is nonhomogeneous?", answer: "Find the complementary solution (homogeneous part) plus a particular solution using undetermined coefficients or variation of parameters. The general solution is y = yc + yp." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Undetermined Coefficients Method", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
        { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a second-order ODE</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y'' + 4y' + 4y = 0" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve</Button>
          </div>
        </div>
      }
    />
  );
};

export default SecondOrderODESolverPage;
