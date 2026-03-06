import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const PowerSeriesCalculatorPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Power Series Calculator — Expand Functions into Series"
      seoDescription="Free power series calculator. Find the Taylor or Maclaurin series expansion of any function with radius of convergence and step-by-step solution."
      canonicalPath="/differential-equation-calculator/calculators/power-series-calculator/"
      h1="Power Series Calculator"
      subtitle="Expand functions into power series (Taylor/Maclaurin series) and find the radius of convergence."
      exampleEquation="e^x = Σ xⁿ/n!"
      exampleDescription="Find the Maclaurin series for e^x."
      steps={[
        { number: 1, title: "Compute derivatives at x = 0", content: "f(x) = e^x. All derivatives of e^x are e^x, so f⁽ⁿ⁾(0) = 1 for all n.", result: "f(0) = 1, f'(0) = 1, f''(0) = 1, ..." },
        { number: 2, title: "Apply the Maclaurin formula", content: "f(x) = Σ f⁽ⁿ⁾(0)·xⁿ/n! = Σ xⁿ/n!.", result: "e^x = 1 + x + x²/2! + x³/3! + ..." },
        { number: 3, title: "Find radius of convergence", content: "Apply the ratio test: lim|a_{n+1}/a_n| = lim|x/(n+1)| = 0 for all x.", result: "R = ∞ (converges for all x)" },
      ]}
      finalAnswer="e^x = Σ (n=0 to ∞) xⁿ/n!,  R = ∞"
      explanationTitle="What Is a Power Series?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">power series</strong> is an infinite series of the form Σaₙ(x − c)ⁿ, where c is the center and aₙ are the coefficients. When aₙ = f⁽ⁿ⁾(c)/n!, this becomes the Taylor series of f(x) about x = c.</p>
          <p>Power series are one of the most powerful methods for solving differential equations, especially when coefficient functions aren't constant. The <strong className="text-foreground">power series method</strong> assumes a solution y = Σaₙxⁿ, substitutes into the ODE, and finds a recurrence relation for the coefficients.</p>
        </div>
      }
      faqItems={[
        { question: "What is a power series?", answer: "A power series is an infinite sum Σaₙ(x−c)ⁿ that represents a function as a polynomial of infinite degree. Taylor and Maclaurin series are specific types of power series." },
        { question: "How do you solve a differential equation using power series?", answer: "Assume y = Σaₙxⁿ, substitute into the ODE, match coefficients of each power of x, and derive a recurrence relation for the aₙ coefficients." },
        { question: "What is the radius of convergence?", answer: "The radius R such that the series converges for |x−c| < R and diverges for |x−c| > R. Use the ratio test or root test to find R." },
      ]}
      relatedLinks={[
        { label: "Power Series Method Tutorial", href: "/differential-equation-calculator/methods/power-series-method" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Polynomial Expansion Calculator", href: "/differential-equation-calculator/calculators/polynomial-expansion-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a function to expand</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., e^x, sin(x), 1/(1-x)" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Expand</Button>
          </div>
        </div>
      }
    />
  );
};

export default PowerSeriesCalculatorPage;
