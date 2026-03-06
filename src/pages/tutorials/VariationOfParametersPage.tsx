import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const VariationOfParametersPage = () => (
  <TutorialPageTemplate
    seoTitle="Variation of Parameters — Method & Examples"
    seoDescription="Learn the method of variation of parameters for solving nonhomogeneous differential equations. Step-by-step tutorial with worked examples."
    canonicalPath="/differential-equation-calculator/methods/variation-of-parameters/"
    h1="Variation of Parameters"
    subtitle="Solve nonhomogeneous ODEs using the variation of parameters method — more general than undetermined coefficients."
    exampleEquation="y'' + y = sec(x)"
    exampleDescription="Solve y'' + y = sec(x) using variation of parameters."
    steps={[
      { number: 1, title: "Solve the homogeneous equation", content: "y'' + y = 0 has characteristic equation r² + 1 = 0 → r = ±i.", result: "y_h = C₁cos(x) + C₂sin(x)" },
      { number: 2, title: "Set up the Wronskian", content: "y₁ = cos(x), y₂ = sin(x). W = cos(x)·cos(x) − (−sin(x))·sin(x) = 1.", result: "W = 1" },
      { number: 3, title: "Find u₁' and u₂'", content: "u₁' = −y₂·g(x)/W = −sin(x)·sec(x) = −tan(x). u₂' = y₁·g(x)/W = cos(x)·sec(x) = 1.", result: "u₁' = −tan(x),  u₂' = 1" },
      { number: 4, title: "Integrate", content: "u₁ = ∫−tan(x)dx = ln|cos(x)|. u₂ = ∫1 dx = x.", result: "u₁ = ln|cos(x)|,  u₂ = x" },
      { number: 5, title: "Write particular solution", content: "y_p = u₁y₁ + u₂y₂ = cos(x)·ln|cos(x)| + x·sin(x).", result: "y_p = cos(x)·ln|cos(x)| + x·sin(x)" },
    ]}
    finalAnswer="y = C₁cos(x) + C₂sin(x) + cos(x)·ln|cos(x)| + x·sin(x)"
    explanationTitle="The Method of Variation of Parameters"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Variation of parameters</strong> is a powerful method for finding particular solutions to nonhomogeneous linear ODEs. Unlike undetermined coefficients, it works for any nonhomogeneous term g(x) — including sec(x), tan(x), and other functions that undetermined coefficients cannot handle.</p>
        <p>The method assumes the particular solution has the same form as the complementary solution, but with constants replaced by unknown functions: y_p = u₁(x)y₁(x) + u₂(x)y₂(x). The Wronskian W determines u₁' and u₂'.</p>
      </div>
    }
    faqItems={[
      { question: "When do you use variation of parameters vs undetermined coefficients?", answer: "Undetermined coefficients works only when g(x) is a polynomial, exponential, sine/cosine, or a combination. Variation of parameters works for ANY g(x) but requires more computation." },
      { question: "What is the Wronskian?", answer: "The Wronskian W of two functions y₁, y₂ is W = y₁y₂' − y₁'y₂. If W ≠ 0, the functions are linearly independent and form a fundamental set of solutions." },
      { question: "Does variation of parameters work for higher-order ODEs?", answer: "Yes. For an nth-order ODE, you need n linearly independent homogeneous solutions and solve an n×n system of equations for u₁', u₂', ..., uₙ'." },
    ]}
    relatedLinks={[
      { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default VariationOfParametersPage;
