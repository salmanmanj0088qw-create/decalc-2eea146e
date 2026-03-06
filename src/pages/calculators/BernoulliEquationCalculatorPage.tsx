import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const BernoulliEquationCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Bernoulli Equation Calculator — Solve Bernoulli DEs Online"
      seoDescription="Free Bernoulli equation calculator. Enter a Bernoulli differential equation and get a step-by-step solution using the substitution method."
      canonicalPath="/differential-equation-calculator/calculators/bernoulli-equation-calculator/"
      h1="Bernoulli Equation Calculator"
      subtitle="Solve Bernoulli differential equations of the form y' + P(x)y = Q(x)yⁿ step by step."
      exampleEquation="y' + y/x = x·y²"
      exampleDescription="Solve the Bernoulli equation y' + y/x = x·y² using the substitution v = y^(1−n)."
      steps={[
        { number: 1, title: "Identify Bernoulli form", content: "P(x) = 1/x, Q(x) = x, n = 2. This is a Bernoulli equation since n ≠ 0, 1.", result: "y' + (1/x)y = x·y²" },
        { number: 2, title: "Substitute v = y^(1−n)", content: "Let v = y^(1−2) = y⁻¹ = 1/y. Then v' = −y⁻²·y'.", result: "v = 1/y,  v' = −y⁻²y'" },
        { number: 3, title: "Transform the equation", content: "Divide original by y² and substitute: −v' + v/x = x, or v' − v/x = −x.", result: "v' − v/x = −x" },
        { number: 4, title: "Solve the linear ODE", content: "Integrating factor: μ = e^(∫−1/x dx) = 1/x. Multiply through: (v/x)' = −1.", result: "v/x = −x + C" },
        { number: 5, title: "Back-substitute", content: "v = −x² + Cx, and v = 1/y.", result: "y = 1/(Cx − x²)" },
      ]}
      finalAnswer="y = 1/(Cx − x²)"
      explanationTitle="What Is a Bernoulli Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">Bernoulli differential equation</strong> has the form y' + P(x)y = Q(x)yⁿ, where n is any real number. When n = 0 or n = 1, the equation is linear. For all other values of n, the substitution v = y^(1−n) converts it into a linear first-order ODE.</p>
          <p>Named after <strong className="text-foreground">Jacob Bernoulli</strong>, these equations appear in fluid dynamics, population models, and circuit analysis. The key insight is that the nonlinear term yⁿ can always be eliminated through a power substitution.</p>
        </div>
      }
      faqItems={[
        { question: "What is a Bernoulli equation in differential equations?", answer: "A Bernoulli equation is a first-order ODE of the form y' + P(x)y = Q(x)yⁿ. It's nonlinear when n ≠ 0,1 but can be transformed into a linear equation using the substitution v = y^(1−n)." },
        { question: "How do you solve a Bernoulli equation?", answer: "Substitute v = y^(1−n) to transform it into a linear first-order ODE. Solve the linear ODE using an integrating factor, then back-substitute to find y." },
        { question: "What is the difference between Bernoulli and linear equations?", answer: "A linear first-order ODE has the form y' + P(x)y = Q(x). A Bernoulli equation adds a yⁿ term: y' + P(x)y = Q(x)yⁿ. When n = 0 or 1, the Bernoulli equation reduces to a linear equation." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a Bernoulli equation</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y' + y/x = x·y²" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve</Button>
          </div>
        </div>
      }
    />
  );
};

export default BernoulliEquationCalculatorPage;
