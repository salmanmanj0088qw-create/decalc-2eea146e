import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ImplicitDifferentiationCalculatorPage = () => {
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
          <p><strong className="text-foreground">Implicit differentiation</strong> is a technique for finding dy/dx when y is not explicitly isolated as a function of x.</p>
          <p>The key rule is the <strong className="text-foreground">chain rule</strong>: when differentiating a term containing y, multiply by dy/dx.</p>
        </div>
      }
      faqItems={[
        { question: "What is implicit differentiation?", answer: "Implicit differentiation finds dy/dx from an equation relating x and y without first solving for y." },
        { question: "When do you use implicit differentiation?", answer: "Use it when you can't easily solve for y explicitly, such as circles (x² + y² = r²), ellipses, or higher-degree curves." },
        { question: "How is implicit differentiation related to partial derivatives?", answer: "For F(x,y) = 0, implicit differentiation gives dy/dx = −Fx/Fy, where Fx and Fy are partial derivatives." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Derivative Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., implicit x² + y² = 25" buttonLabel="Differentiate" />
      }
    />
  );
};

export default ImplicitDifferentiationCalculatorPage;
