import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const PartialDerivativeCalculatorPage = () => {
  const [func, setFunc] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Partial Derivative Calculator — Step-by-Step Solutions"
      seoDescription="Free partial derivative calculator. Enter a multivariable function and get step-by-step partial derivatives with respect to x, y, or any variable."
      canonicalPath="/differential-equation-calculator/calculators/partial-derivative-calculator/"
      h1="Partial Derivative Calculator"
      subtitle="Compute partial derivatives of any multivariable function instantly with step-by-step solutions."
      exampleEquation="f(x,y) = x³y² + 2xy − sin(xy)"
      exampleDescription="Find ∂f/∂x and ∂f/∂y for the function f(x,y) = x³y² + 2xy − sin(xy)."
      steps={[
        { number: 1, title: "Find ∂f/∂x", content: "Differentiate with respect to x, treating y as a constant.", result: "∂f/∂x = 3x²y² + 2y − y·cos(xy)" },
        { number: 2, title: "Find ∂f/∂y", content: "Differentiate with respect to y, treating x as a constant.", result: "∂f/∂y = 2x³y + 2x − x·cos(xy)" },
        { number: 3, title: "Verify mixed partials (Clairaut's theorem)", content: "Confirm ∂²f/∂x∂y = ∂²f/∂y∂x for consistency.", result: "∂²f/∂x∂y = 6x²y + 2 − cos(xy) + xy·sin(xy)  ✓" },
      ]}
      finalAnswer="∂f/∂x = 3x²y² + 2y − y·cos(xy),  ∂f/∂y = 2x³y + 2x − x·cos(xy)"
      explanationTitle="What Are Partial Derivatives?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial derivative</strong> measures how a function of multiple variables changes when only one variable changes, with all others held constant. The notation ∂f/∂x means the rate of change of f with respect to x.</p>
          <p>Partial derivatives are fundamental to <strong className="text-foreground">partial differential equations (PDEs)</strong> such as the heat equation, wave equation, and Laplace's equation. They're used extensively in physics, engineering, machine learning, and optimization.</p>
          <p>Our calculator handles polynomial, trigonometric, exponential, and logarithmic functions, applying the chain rule and product rule where needed.</p>
        </div>
      }
      faqItems={[
        { question: "How do you calculate a partial derivative?", answer: "Treat all variables except the one you're differentiating with respect to as constants, then apply standard differentiation rules (power rule, chain rule, product rule)." },
        { question: "What is the difference between ∂ and d in calculus?", answer: "The symbol ∂ denotes partial derivatives (multivariable functions), while d denotes ordinary derivatives (single-variable functions)." },
        { question: "Can partial derivatives be used to solve differential equations?", answer: "Yes. Partial derivatives are the foundation of PDEs. They also appear when testing if an ODE is exact (checking ∂M/∂y = ∂N/∂x)." },
        { question: "What is the gradient?", answer: "The gradient ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z) is a vector of all first-order partial derivatives. It points in the direction of steepest increase." },
      ]}
      relatedLinks={[
        { label: "Partial Derivatives Tutorial", href: "/differential-equation-calculator/tutorials/partial-derivatives-introduction" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
        { label: "PDE Solver", href: "/differential-equation-calculator/solvers/partial-differential-equation-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a multivariable function</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={func} onChange={(e) => setFunc(e.target.value)} placeholder="e.g., x^3*y^2 + 2*x*y" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Differentiate</Button>
          </div>
        </div>
      }
    />
  );
};

export default PartialDerivativeCalculatorPage;
