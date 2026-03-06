import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const IntegralOf5XPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Integral of 5/x — Step-by-Step Solution"
    seoDescription="Find the integral of 5/x step by step. Learn how the natural logarithm rule applies to this integral."
    canonicalPath="/differential-equation-calculator/solve/integral-5-x/"
    h1="Integral of 5/x"
    subtitle="Evaluate ∫(5/x)dx using the logarithm rule for integration."
    exampleEquation="∫ (5/x) dx"
    exampleDescription="Compute the antiderivative of 5/x."
    steps={[
      { number: 1, title: "Factor out the constant", content: "∫(5/x)dx = 5·∫(1/x)dx.", result: "5 · ∫(1/x) dx" },
      { number: 2, title: "Apply the logarithm rule", content: "∫(1/x)dx = ln|x| + C.", result: "5 · ln|x| + C" },
    ]}
    finalAnswer="∫ (5/x) dx = 5·ln|x| + C"
    explanationTitle="How to Integrate 5/x"
    explanationContent="The integral of 5/x uses the fundamental rule ∫(1/x)dx = ln|x| + C. Since 5 is a constant, it factors out. This integral appears frequently when solving separable differential equations where 1/y terms arise during variable separation."
    faqItems={[
      { question: "What is the integral of 5/x?", answer: "∫(5/x)dx = 5·ln|x| + C. Factor out the constant 5 and apply the logarithm rule." },
      { question: "Why is it ln|x| and not ln(x)?", answer: "The absolute value ensures the function is defined for negative x values. ln|x| has domain x ≠ 0, while ln(x) only allows x > 0." },
    ]}
    relatedLinks={[
      { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
      { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
      { label: "Standard Integrals", href: "/differential-equation-calculator/methods/standard-integrals" },
    ]}
  />
);

export default IntegralOf5XPage;
