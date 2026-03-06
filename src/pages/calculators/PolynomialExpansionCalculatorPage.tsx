import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const PolynomialExpansionCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Polynomial Expansion Calculator — Expand Expressions Step by Step"
      seoDescription="Free polynomial expansion calculator. Expand expressions like (x+a)ⁿ using the binomial theorem or FOIL method with step-by-step solutions."
      canonicalPath="/differential-equation-calculator/calculators/polynomial-expansion-calculator/"
      h1="Polynomial Expansion Calculator"
      subtitle="Expand polynomial expressions using the binomial theorem, FOIL, and distribution."
      exampleEquation="(x + 3)⁴"
      exampleDescription="Expand (x + 3)⁴ using the binomial theorem."
      steps={[
        { number: 1, title: "Apply binomial theorem", content: "(x+3)⁴ = Σ C(4,k)·x^(4−k)·3^k for k = 0 to 4.", result: "C(4,0)x⁴ + C(4,1)x³·3 + C(4,2)x²·9 + C(4,3)x·27 + C(4,4)·81" },
        { number: 2, title: "Compute binomial coefficients", content: "C(4,0)=1, C(4,1)=4, C(4,2)=6, C(4,3)=4, C(4,4)=1.", result: "x⁴ + 12x³ + 54x² + 108x + 81" },
      ]}
      finalAnswer="(x + 3)⁴ = x⁴ + 12x³ + 54x² + 108x + 81"
      explanationTitle="What Is Polynomial Expansion?"
      explanationContent="Polynomial expansion rewrites a factored expression as a sum of terms. The binomial theorem provides a formula for expanding (a+b)ⁿ. Polynomial expansion is used in differential equations when working with characteristic equations, power series solutions, and Taylor expansions."
      faqItems={[
        { question: "What is the binomial theorem?", answer: "(a+b)ⁿ = Σ C(n,k)·aⁿ⁻ᵏ·bᵏ for k = 0 to n, where C(n,k) = n!/(k!(n−k)!) are binomial coefficients." },
        { question: "How do you expand a polynomial?", answer: "For binomials, use the binomial theorem or repeated FOIL. For general products, distribute each term in one factor to every term in the other." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter an expression to expand</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., (x + 3)⁴" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Expand</Button>
          </div>
        </div>
      }
    />
  );
};

export default PolynomialExpansionCalculatorPage;
