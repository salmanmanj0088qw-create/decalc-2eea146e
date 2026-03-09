import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const USubstitutionCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="U-Substitution Calculator — Integrate Step by Step"
      seoDescription="Free u-substitution calculator. Enter an integral and get a step-by-step solution using u-substitution (integration by substitution)."
      canonicalPath="/differential-equation-calculator/calculators/u-substitution-calculator/"
      h1="U-Substitution Calculator"
      subtitle="Solve integrals using u-substitution (integration by substitution) with detailed step-by-step solutions."
      exampleEquation="∫ 2x·cos(x²) dx"
      exampleDescription="Evaluate the integral ∫ 2x·cos(x²) dx using u-substitution."
      steps={[
        { number: 1, title: "Choose u", content: "Let u = x² (the inner function in the composition).", result: "u = x²" },
        { number: 2, title: "Find du", content: "Differentiate u: du/dx = 2x, so du = 2x dx.", result: "du = 2x dx" },
        { number: 3, title: "Substitute", content: "Replace x² with u and 2x dx with du.", result: "∫ cos(u) du" },
        { number: 4, title: "Integrate", content: "The integral of cos(u) is sin(u) + C.", result: "= sin(u) + C" },
        { number: 5, title: "Back-substitute", content: "Replace u with x².", result: "= sin(x²) + C" },
      ]}
      finalAnswer="∫ 2x·cos(x²) dx = sin(x²) + C"
      explanationTitle="What Is U-Substitution?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">U-substitution</strong> (also called integration by substitution) is the reverse of the chain rule.</p>
          <p>U-substitution is essential when solving <strong className="text-foreground">separable differential equations</strong>.</p>
        </div>
      }
      faqItems={[
        { question: "How do you choose u in u-substitution?", answer: "Choose u as the 'inner function' — typically the expression inside a composite function." },
        { question: "What if du doesn't match exactly?", answer: "If du differs by a constant factor, multiply and divide to adjust." },
        { question: "When should I use u-substitution vs integration by parts?", answer: "Use u-sub when you see a function and its derivative together." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Antiderivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
        { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., u-sub ∫ 2x·cos(x²) dx" buttonLabel="Integrate" />
      }
    />
  );
};

export default USubstitutionCalculatorPage;
