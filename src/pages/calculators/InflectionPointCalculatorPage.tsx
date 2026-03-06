import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const InflectionPointCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Inflection Point Calculator — Find Points of Inflection"
      seoDescription="Free inflection point calculator. Find where the concavity of a function changes by computing the second derivative and solving f''(x) = 0."
      canonicalPath="/differential-equation-calculator/calculators/inflection-point-calculator/"
      h1="Inflection Point Calculator"
      subtitle="Find inflection points where the concavity of a function changes sign."
      exampleEquation="f(x) = x³ − 3x² + 2"
      exampleDescription="Find the inflection points of f(x) = x³ − 3x² + 2."
      steps={[
        { number: 1, title: "Find the first derivative", content: "f'(x) = 3x² − 6x.", result: "f'(x) = 3x² − 6x" },
        { number: 2, title: "Find the second derivative", content: "f''(x) = 6x − 6.", result: "f''(x) = 6x − 6" },
        { number: 3, title: "Set f''(x) = 0 and solve", content: "6x − 6 = 0 → x = 1.", result: "x = 1" },
        { number: 4, title: "Verify concavity change", content: "f''(0) = −6 < 0 (concave down). f''(2) = 6 > 0 (concave up). Concavity changes at x = 1.", result: "Inflection point at (1, 0)" },
      ]}
      finalAnswer="Inflection point at (1, 0)"
      explanationTitle="What Is an Inflection Point?"
      explanationContent="An inflection point is where the concavity of a function changes — from concave up to concave down, or vice versa. To find inflection points: (1) compute f''(x), (2) solve f''(x) = 0, (3) verify the sign of f''(x) changes at those points. Inflection points are important in analyzing solution curves of differential equations and understanding how solutions transition between convex and concave behavior."
      faqItems={[
        { question: "What is an inflection point?", answer: "An inflection point is a point on a curve where the concavity changes sign. At an inflection point, f''(x) = 0 (or is undefined) and f''(x) changes sign." },
        { question: "How do you find inflection points?", answer: "Take the second derivative, set it equal to zero, solve for x, then verify the second derivative changes sign at those x-values." },
        { question: "Can inflection points occur where f''(x) doesn't exist?", answer: "Yes. Inflection points can occur where f''(x) is undefined, as long as the concavity changes. Example: f(x) = x^(1/3) has an inflection point at x = 0." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Domain and Range Calculator", href: "/differential-equation-calculator/calculators/domain-range-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a function</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., x³ − 3x² + 2" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Find Inflection Points</Button>
          </div>
        </div>
      }
    />
  );
};

export default InflectionPointCalculatorPage;
