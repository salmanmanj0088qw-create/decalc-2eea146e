import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const IntegralOf1X3Page = () => {
  return (
    <ProgrammaticSolverTemplate
      seoTitle="Integral of 1/x³ — Step-by-Step Solution"
      seoDescription="Find the integral of 1/x³ (or x⁻³) with a detailed step-by-step solution. Learn the power rule for integration applied to negative exponents."
      canonicalPath="/differential-equation-calculator/solve/integral-of-1-x-3/"
      h1="Integral of 1/x³"
      subtitle="Evaluate ∫(1/x³)dx step by step using the power rule for integration."
      exampleEquation="∫ (1/x³) dx = ∫ x⁻³ dx"
      exampleDescription="Rewrite as a power of x, then apply the power rule for integration."
      steps={[
        { number: 1, title: "Rewrite using negative exponents", content: "Express 1/x³ as x⁻³ to apply the power rule.", result: "∫ x⁻³ dx" },
        { number: 2, title: "Apply the power rule", content: "The power rule states ∫xⁿdx = xⁿ⁺¹/(n+1) + C for n ≠ −1. Here n = −3.", result: "= x⁻³⁺¹ / (−3+1) + C = x⁻² / (−2) + C" },
        { number: 3, title: "Simplify", content: "Rewrite x⁻² back as 1/x².", result: "= −1/(2x²) + C" },
      ]}
      finalAnswer="∫ (1/x³) dx = −1/(2x²) + C"
      explanationTitle="How to Integrate 1/x³"
      explanationContent={
        <div className="space-y-3">
          <p>The integral of <strong className="text-foreground">1/x³</strong> (also written as x⁻³) is a straightforward application of the <strong className="text-foreground">power rule for integration</strong>. The key is rewriting the fraction as a negative exponent first.</p>
          <p>The power rule: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C, valid for all n ≠ −1. For n = −3: xˉ³⁺¹/(−3+1) = x⁻²/(−2) = −1/(2x²).</p>
          <p>This type of integral appears frequently when solving <strong className="text-foreground">differential equations</strong> using separation of variables or integrating factors, especially in problems involving inverse-square laws in physics.</p>
        </div>
      }
      faqItems={[
        { question: "What is the integral of 1/x³?", answer: "The integral of 1/x³ is −1/(2x²) + C. You get this by rewriting as x⁻³ and applying the power rule." },
        { question: "Why can't we use the ln rule here?", answer: "The ln|x| + C formula only applies when n = −1 (i.e., ∫1/x dx). For 1/x³, n = −3, so the standard power rule applies." },
        { question: "What if the integral is definite?", answer: "For a definite integral ∫[a,b] (1/x³)dx, evaluate −1/(2x²) at the bounds: [−1/(2b²)] − [−1/(2a²)] = 1/(2a²) − 1/(2b²)." },
      ]}
      relatedLinks={[
        { label: "Integral of 1/x² − 4", href: "/differential-equation-calculator/solve/integral-1-x-2-4" },
        { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
        { label: "Standard Integrals Reference", href: "/differential-equation-calculator/methods/standard-integrals" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      ]}
    />
  );
};

export default IntegralOf1X3Page;
