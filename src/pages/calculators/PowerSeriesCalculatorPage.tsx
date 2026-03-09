import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const PowerSeriesCalculatorPage = () => {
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
          <p>A <strong className="text-foreground">power series</strong> is an infinite series of the form Σaₙ(x − c)ⁿ.</p>
          <p>Power series are one of the most powerful methods for solving differential equations, especially when coefficient functions aren't constant.</p>
        </div>
      }
      faqItems={[
        { question: "What is a power series?", answer: "A power series is an infinite sum Σaₙ(x−c)ⁿ that represents a function as a polynomial of infinite degree." },
        { question: "How do you solve a differential equation using power series?", answer: "Assume y = Σaₙxⁿ, substitute into the ODE, match coefficients of each power of x." },
        { question: "What is the radius of convergence?", answer: "The radius R such that the series converges for |x−c| < R and diverges for |x−c| > R." },
      ]}
      relatedLinks={[
        { label: "Power Series Method Tutorial", href: "/differential-equation-calculator/methods/power-series-method" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Polynomial Expansion Calculator", href: "/differential-equation-calculator/calculators/polynomial-expansion-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., power series e^x or series solution y'' + xy = 0" buttonLabel="Expand" />
      }
    />
  );
};

export default PowerSeriesCalculatorPage;
