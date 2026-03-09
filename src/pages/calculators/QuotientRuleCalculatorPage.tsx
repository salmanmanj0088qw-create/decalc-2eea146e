import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const QuotientRuleCalculatorPage = () => {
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
        { number: 4, title: "Simplify", content: "Combine like terms.", result: "(x² − 6x − 1)/(x − 3)²" },
      ]}
      finalAnswer="d/dx [(x²+1)/(x−3)] = (x² − 6x − 1)/(x − 3)²"
      explanationTitle="What Is the Quotient Rule?"
      explanationContent="The quotient rule states that for h(x) = f(x)/g(x), the derivative is h'(x) = (f'(x)g(x) − f(x)g'(x)) / [g(x)]²."
      faqItems={[
        { question: "What is the quotient rule formula?", answer: "d/dx[f(x)/g(x)] = [f'(x)g(x) − f(x)g'(x)] / [g(x)]²." },
        { question: "When do you use the quotient rule vs the power rule?", answer: "Use the quotient rule when you have a fraction with both numerator and denominator depending on x." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., quotient rule (x² + 1)/(x − 3)" buttonLabel="Differentiate" />
      }
    />
  );
};

export default QuotientRuleCalculatorPage;
