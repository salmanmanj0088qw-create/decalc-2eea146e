import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const QuotientRuleCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Quotient Rule Calculator — Differentiate Fractions Step by Step"
      seoDescription="Free quotient rule calculator. Find the derivative of a fraction f(x)/g(x) using the quotient rule with step-by-step solutions."
      canonicalPath="/differential-equation-calculator/calculators/quotient-rule-calculator/"
      h1="Quotient Rule Calculator"
      subtitle="Differentiate rational functions using the quotient rule: d/dx[f/g] = (f'g − fg')/g²."
      exampleEquation="d/dx [(x² + 1)/(x − 3)]"
      exampleDescription="Find the derivative of (x² + 1)/(x − 3) using the quotient rule."
      steps={[
        { number: 1, title: "Identify f and g", content: "f(x) = x² + 1, g(x) = x − 3.", result: "f = x² + 1,  g = x − 3" },
        { number: 2, title: "Find f' and g'", content: "f'(x) = 2x, g'(x) = 1.", result: "f' = 2x,  g' = 1" },
        { number: 3, title: "Apply the quotient rule", content: "d/dx[f/g] = (f'g − fg')/g² = (2x(x−3) − (x²+1)(1))/(x−3)².", result: "(2x² − 6x − x² − 1)/(x − 3)²" },
        { number: 4, title: "Simplify", content: "Combine like terms in the numerator.", result: "(x² − 6x − 1)/(x − 3)²" },
      ]}
      finalAnswer="d/dx [(x²+1)/(x−3)] = (x² − 6x − 1)/(x − 3)²"
      explanationTitle="What Is the Quotient Rule?"
      explanationContent="The quotient rule states that for a function h(x) = f(x)/g(x), the derivative is h'(x) = (f'(x)g(x) − f(x)g'(x)) / [g(x)]². A helpful mnemonic is 'low d-high minus high d-low, over low squared.' The quotient rule is crucial when differentiating rational functions that arise in partial fractions, integrating factors, and solutions to differential equations."
      faqItems={[
        { question: "What is the quotient rule formula?", answer: "d/dx[f(x)/g(x)] = [f'(x)g(x) − f(x)g'(x)] / [g(x)]². Memorize it as: (derivative of top × bottom − top × derivative of bottom) / bottom²." },
        { question: "When do you use the quotient rule vs the power rule?", answer: "Use the quotient rule when you have a fraction with both numerator and denominator depending on x. If only the numerator depends on x, you can just differentiate the numerator. Sometimes rewriting as f·g⁻¹ and using the product/chain rule is easier." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a fraction to differentiate</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., (x² + 1)/(x − 3)" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Differentiate</Button>
          </div>
        </div>
      }
    />
  );
};

export default QuotientRuleCalculatorPage;
