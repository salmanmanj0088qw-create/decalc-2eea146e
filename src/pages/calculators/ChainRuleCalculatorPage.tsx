import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ChainRuleCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Chain Rule Derivative Calculator — Step-by-Step Solutions"
      seoDescription="Free chain rule calculator. Differentiate composite functions step by step using the chain rule. Enter f(g(x)) and get the derivative instantly."
      canonicalPath="/differential-equation-calculator/calculators/chain-rule-derivative-calculator/"
      h1="Chain Rule Derivative Calculator"
      subtitle="Differentiate composite functions using the chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)."
      exampleEquation="d/dx [sin(x²)]"
      exampleDescription="Find the derivative of sin(x²) using the chain rule."
      steps={[
        { number: 1, title: "Identify outer and inner functions", content: "Outer: f(u) = sin(u). Inner: g(x) = x².", result: "f(u) = sin(u),  g(x) = x²" },
        { number: 2, title: "Differentiate each", content: "f'(u) = cos(u), g'(x) = 2x.", result: "f'(u) = cos(u),  g'(x) = 2x" },
        { number: 3, title: "Apply the chain rule", content: "d/dx[f(g(x))] = f'(g(x))·g'(x) = cos(x²)·2x.", result: "= 2x·cos(x²)" },
      ]}
      finalAnswer="d/dx [sin(x²)] = 2x·cos(x²)"
      explanationTitle="What Is the Chain Rule?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">chain rule</strong> is the fundamental rule for differentiating composite functions. If y = f(g(x)), then dy/dx = f'(g(x))·g'(x). In Leibniz notation: dy/dx = (dy/du)·(du/dx).</p>
          <p>The chain rule is absolutely essential in differential equations. When solving ODEs using substitution methods, separation of variables, or verifying solutions, the chain rule is used at nearly every step.</p>
        </div>
      }
      faqItems={[
        { question: "What is the chain rule?", answer: "The chain rule states that the derivative of a composite function f(g(x)) equals f'(g(x))·g'(x). It tells you to differentiate the outer function, keep the inner function, then multiply by the derivative of the inner function." },
        { question: "When do you use the chain rule?", answer: "Use the chain rule whenever you differentiate a composite function — a function inside another function. Examples: sin(x²), e^(3x), (2x+1)⁵, ln(cos(x))." },
        { question: "Can you apply the chain rule multiple times?", answer: "Yes. For deeply nested functions like sin(e^(x²)), apply the chain rule layer by layer: cos(e^(x²))·e^(x²)·2x." },
      ]}
      relatedLinks={[
        { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator" },
        { label: "Quotient Rule Calculator", href: "/differential-equation-calculator/calculators/quotient-rule-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., d/dx sin(x²) or chain rule e^(3x)" buttonLabel="Differentiate" />
      }
    />
  );
};

export default ChainRuleCalculatorPage;
