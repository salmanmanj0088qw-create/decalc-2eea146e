import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const ImplicitDifferentiationCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Implicit Differentiation Calculator — Step-by-Step Solutions"
      seoDescription="Free implicit differentiation calculator. Enter an implicit equation and find dy/dx step by step using the chain rule and implicit differentiation."
      canonicalPath="/differential-equation-calculator/calculators/implicit-differentiation-calculator/"
      h1="Implicit Differentiation Calculator"
      subtitle="Find dy/dx for implicitly defined functions using the chain rule and implicit differentiation."
      exampleEquation="x² + y² = 25"
      exampleDescription="Find dy/dx for the circle x² + y² = 25 using implicit differentiation."
      steps={[
        { number: 1, title: "Differentiate both sides with respect to x", content: "Apply d/dx to each term. Remember that y is a function of x, so d/dx[y²] = 2y·(dy/dx).", result: "2x + 2y·(dy/dx) = 0" },
        { number: 2, title: "Solve for dy/dx", content: "Isolate dy/dx on one side.", result: "2y·(dy/dx) = −2x" },
        { number: 3, title: "Simplify", content: "Divide both sides by 2y.", result: "dy/dx = −x/y" },
      ]}
      finalAnswer="dy/dx = −x/y"
      explanationTitle="What Is Implicit Differentiation?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">Implicit differentiation</strong> is a technique for finding dy/dx when y is not explicitly isolated as a function of x. Instead of solving for y first (which may be impossible), you differentiate both sides of the equation with respect to x, treating y as a function of x.</p>
          <p>The key rule is the <strong className="text-foreground">chain rule</strong>: when differentiating a term containing y, multiply by dy/dx. For example, d/dx[y³] = 3y²·(dy/dx).</p>
          <p>This technique is fundamental in differential equations, where solutions are often given implicitly. Verifying that an implicit solution satisfies an ODE requires implicit differentiation.</p>
        </div>
      }
      faqItems={[
        { question: "What is implicit differentiation?", answer: "Implicit differentiation finds dy/dx from an equation relating x and y without first solving for y. You differentiate both sides with respect to x, applying the chain rule to y terms, then solve for dy/dx." },
        { question: "When do you use implicit differentiation?", answer: "Use it when you can't easily solve for y explicitly, such as circles (x² + y² = r²), ellipses, or higher-degree curves. It's also used to verify solutions of differential equations." },
        { question: "How is implicit differentiation related to partial derivatives?", answer: "For F(x,y) = 0, implicit differentiation gives dy/dx = −Fx/Fy, where Fx and Fy are partial derivatives. This connects single-variable and multivariable calculus." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Derivative Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter an implicit equation</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., x² + y² = 25" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Differentiate</Button>
          </div>
        </div>
      }
    />
  );
};

export default ImplicitDifferentiationCalculatorPage;
