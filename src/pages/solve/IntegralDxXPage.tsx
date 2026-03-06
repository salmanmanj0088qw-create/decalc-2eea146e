import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const IntegralDxXPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Integral of dx/x — Step-by-Step Solution"
    seoDescription="Find the integral of dx/x. Step-by-step solution showing why ∫dx/x = ln|x| + C using the fundamental logarithm rule."
    canonicalPath="/differential-equation-calculator/solve/integral-dx-x/"
    h1="Integral of dx/x"
    subtitle="Evaluate ∫(dx/x) = ∫(1/x)dx using the natural logarithm rule."
    exampleEquation="∫ dx/x"
    exampleDescription="Compute the antiderivative of 1/x."
    steps={[
      { number: 1, title: "Recognize the form", content: "∫dx/x is the same as ∫(1/x)dx. This is a fundamental integral.", result: "∫(1/x) dx" },
      { number: 2, title: "Apply the rule", content: "The antiderivative of 1/x is the natural logarithm of |x|.", result: "= ln|x| + C" },
    ]}
    finalAnswer="∫ dx/x = ln|x| + C"
    explanationTitle="Why Is the Integral of 1/x Equal to ln|x|?"
    explanationContent="The integral ∫(1/x)dx = ln|x| + C is one of the most important results in calculus. It's the one case where the power rule doesn't apply (n = −1 would give division by zero). Instead, the natural logarithm is defined as the antiderivative of 1/x. This integral is fundamental in solving separable differential equations where dy/y or dx/x terms appear."
    faqItems={[
      { question: "What is the integral of dx/x?", answer: "∫dx/x = ln|x| + C. This is a fundamental integral formula." },
      { question: "Why can't you use the power rule for 1/x?", answer: "The power rule ∫xⁿdx = xⁿ⁺¹/(n+1) fails at n = −1 because it gives division by zero (0 in the denominator). The natural log fills this gap." },
    ]}
    relatedLinks={[
      { label: "Integral of 5/x", href: "/differential-equation-calculator/solve/integral-5-x" },
      { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "Standard Integrals", href: "/differential-equation-calculator/methods/standard-integrals" },
    ]}
  />
);

export default IntegralDxXPage;
