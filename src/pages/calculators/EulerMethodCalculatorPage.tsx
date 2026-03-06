import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const EulerMethodCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Improved Euler Method Calculator — Heun's Method Step by Step"
      seoDescription="Free improved Euler method (Heun's method) calculator. Numerically solve differential equations with step-by-step computation of each iteration."
      canonicalPath="/differential-equation-calculator/calculators/improved-euler-method-calculator/"
      h1="Improved Euler Method Calculator"
      subtitle="Solve ODEs numerically using the improved Euler method (Heun's method) with step-by-step iterations."
      exampleEquation="y' = x + y,  y(0) = 1,  h = 0.1"
      exampleDescription="Approximate y(0.2) using the improved Euler method with step size h = 0.1."
      steps={[
        { number: 1, title: "Step 1: Predictor (x₀=0, y₀=1)", content: "k₁ = f(0,1) = 0+1 = 1. Predictor: ỹ₁ = 1 + 0.1(1) = 1.1.", result: "k₁ = 1,  ỹ₁ = 1.1" },
        { number: 2, title: "Step 1: Corrector", content: "k₂ = f(0.1, 1.1) = 0.1+1.1 = 1.2. y₁ = 1 + 0.1(1+1.2)/2 = 1 + 0.11 = 1.11.", result: "k₂ = 1.2,  y₁ = 1.11" },
        { number: 3, title: "Step 2: Predictor (x₁=0.1, y₁=1.11)", content: "k₁ = f(0.1, 1.11) = 1.21. ỹ₂ = 1.11 + 0.1(1.21) = 1.231.", result: "k₁ = 1.21,  ỹ₂ = 1.231" },
        { number: 4, title: "Step 2: Corrector", content: "k₂ = f(0.2, 1.231) = 1.431. y₂ = 1.11 + 0.1(1.21+1.431)/2 ≈ 1.2420.", result: "y(0.2) ≈ 1.2420" },
      ]}
      finalAnswer="y(0.2) ≈ 1.2420"
      explanationTitle="What Is the Improved Euler Method?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">improved Euler method</strong> (also called Heun's method) is a second-order numerical method for solving ODEs. It improves on basic Euler's method by using a predictor-corrector approach: first predict using the slope at the current point, then correct using the average of slopes at both endpoints.</p>
          <p>This makes it <strong className="text-foreground">second-order accurate</strong> (error proportional to h²) compared to Euler's first-order accuracy (error proportional to h). It's a good balance between simplicity and accuracy.</p>
        </div>
      }
      faqItems={[
        { question: "What is the improved Euler method?", answer: "A numerical method that predicts y_{n+1} using Euler's method, then corrects using the average of slopes at x_n and x_{n+1}. It's second-order accurate, meaning errors decrease quadratically as step size shrinks." },
        { question: "How does the improved Euler differ from regular Euler?", answer: "Regular Euler uses the slope at only the start point. Improved Euler averages the slope at the start and end points, giving much better accuracy for the same step size." },
        { question: "Is the improved Euler method the same as Heun's method?", answer: "Yes, the improved Euler method and Heun's method refer to the same algorithm. It's also a specific case of a 2nd-order Runge-Kutta method." },
      ]}
      relatedLinks={[
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter dy/dx = f(x,y), initial condition, and step size</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y' = x + y, y(0) = 1, h = 0.1" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Compute</Button>
          </div>
        </div>
      }
    />
  );
};

export default EulerMethodCalculatorPage;
