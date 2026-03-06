import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const DomainRangeCalculatorPage = () => {
  const [func, setFunc] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Domain and Range Calculator — Find Domain Step by Step"
      seoDescription="Free domain and range calculator. Enter any function and find its domain and range with step-by-step analysis of restrictions."
      canonicalPath="/differential-equation-calculator/calculators/domain-range-calculator/"
      h1="Domain and Range Calculator"
      subtitle="Find the domain and range of any function with detailed step-by-step analysis."
      exampleEquation="f(x) = √(x − 3) / (x − 5)"
      exampleDescription="Find the domain and range of f(x) = √(x − 3) / (x − 5)."
      steps={[
        { number: 1, title: "Find restrictions from the square root", content: "The expression under the square root must be ≥ 0.", result: "x − 3 ≥ 0  →  x ≥ 3" },
        { number: 2, title: "Find restrictions from the denominator", content: "The denominator cannot be zero.", result: "x − 5 ≠ 0  →  x ≠ 5" },
        { number: 3, title: "Combine restrictions", content: "Intersect both conditions.", result: "Domain: [3, 5) ∪ (5, ∞)" },
        { number: 4, title: "Determine the range", content: "Analyze the function behavior on its domain.", result: "Range: (−∞, 0] ∪ (0, ∞) = ℝ \\ {0} ... (full analysis required)" },
      ]}
      finalAnswer="Domain: [3, 5) ∪ (5, ∞)"
      explanationTitle="How to Find Domain and Range"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">domain</strong> of a function is the set of all valid input values (x-values). The <strong className="text-foreground">range</strong> is the set of all possible output values (y-values).</p>
          <p>Common restrictions that limit the domain: division by zero (denominator ≠ 0), square roots of negatives (radicand ≥ 0), logarithms of non-positives (argument &gt; 0).</p>
          <p>Understanding domain and range is critical for <strong className="text-foreground">differential equations</strong> — solutions are only valid on intervals where all functions involved are defined and continuous.</p>
        </div>
      }
      faqItems={[
        { question: "What is the domain of a function?", answer: "The domain is the set of all x-values for which the function is defined. You find it by identifying values that cause division by zero, negative square roots, or undefined operations." },
        { question: "How do you find the range?", answer: "Find the range by analyzing what y-values the function can produce. Methods include algebraic analysis, graphing, or solving y = f(x) for x and finding valid y-values." },
        { question: "Why is domain important for differential equations?", answer: "The solution to a differential equation is only valid on intervals contained in the domain of all coefficient functions. Singularities in the domain can create multiple solution branches." },
      ]}
      relatedLinks={[
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a function</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={func} onChange={(e) => setFunc(e.target.value)} placeholder="e.g., sqrt(x-3)/(x-5)" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Find Domain</Button>
          </div>
        </div>
      }
    />
  );
};

export default DomainRangeCalculatorPage;
