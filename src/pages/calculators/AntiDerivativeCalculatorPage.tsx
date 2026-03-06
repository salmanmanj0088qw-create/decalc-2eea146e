import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const AntiDerivativeCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Antiderivative Calculator — Find Integrals Step by Step"
      seoDescription="Free antiderivative calculator. Enter any function and get the indefinite integral with step-by-step solution using power rule, substitution, and more."
      canonicalPath="/differential-equation-calculator/calculators/anti-derivative-calculator/"
      h1="Antiderivative Calculator"
      subtitle="Find the antiderivative (indefinite integral) of any function with detailed steps."
      exampleEquation="∫ (3x² + 2x − 5) dx"
      exampleDescription="Find the antiderivative of 3x² + 2x − 5."
      steps={[
        { number: 1, title: "Apply the sum rule", content: "Break into separate integrals: ∫3x²dx + ∫2x dx − ∫5 dx.", result: "∫3x²dx + ∫2x dx − ∫5 dx" },
        { number: 2, title: "Apply the power rule to each term", content: "∫xⁿdx = xⁿ⁺¹/(n+1). For 3x²: 3·x³/3 = x³. For 2x: 2·x²/2 = x². For 5: 5x.", result: "x³ + x² − 5x" },
        { number: 3, title: "Add constant of integration", content: "Every indefinite integral includes an arbitrary constant C.", result: "x³ + x² − 5x + C" },
      ]}
      finalAnswer="∫(3x² + 2x − 5) dx = x³ + x² − 5x + C"
      explanationTitle="What Is an Antiderivative?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">antiderivative</strong> of a function f(x) is a function F(x) such that F'(x) = f(x). Finding antiderivatives is the reverse of differentiation and is fundamental to solving differential equations.</p>
          <p>The <strong className="text-foreground">indefinite integral</strong> ∫f(x)dx represents the most general antiderivative: F(x) + C, where C is an arbitrary constant. This constant arises because the derivative of any constant is zero.</p>
          <p>Antiderivatives are essential in differential equations — solving a first-order separable ODE requires integrating both sides. Techniques like u-substitution, integration by parts, and partial fractions extend the range of functions you can integrate.</p>
        </div>
      }
      faqItems={[
        { question: "What is the antiderivative?", answer: "The antiderivative of f(x) is a function F(x) whose derivative equals f(x). It's written as ∫f(x)dx = F(x) + C. For example, the antiderivative of 2x is x² + C." },
        { question: "How do you find the antiderivative?", answer: "Use integration rules: the power rule (∫xⁿdx = xⁿ⁺¹/(n+1) + C), trigonometric integrals, u-substitution, integration by parts, or partial fractions depending on the function." },
        { question: "What is the difference between antiderivative and integral?", answer: "An antiderivative is a function. The indefinite integral represents the family of all antiderivatives (differing by a constant). A definite integral is a number representing area under a curve." },
      ]}
      relatedLinks={[
        { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a function to integrate</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., 3x² + 2x − 5" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Find Antiderivative</Button>
          </div>
        </div>
      }
    />
  );
};

export default AntiDerivativeCalculatorPage;
