import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const ExactnessTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Exactness of Differential Equations — Test & Solve"
    seoDescription="Learn how to test for exactness in differential equations and solve exact ODEs. Step-by-step tutorial with the exactness condition ∂M/∂y = ∂N/∂x."
    canonicalPath="/differential-equation-calculator/tutorials/exactness-of-differential-equation/"
    h1="Exactness of Differential Equations"
    subtitle="Learn to test if M dx + N dy = 0 is exact and solve it when ∂M/∂y = ∂N/∂x."
    exampleEquation="(2xy + 3)dx + (x² + 4y)dy = 0"
    exampleDescription="Test for exactness and solve (2xy + 3)dx + (x² + 4y)dy = 0."
    steps={[
      { number: 1, title: "Identify M and N", content: "M = 2xy + 3, N = x² + 4y.", result: "M = 2xy + 3,  N = x² + 4y" },
      { number: 2, title: "Test for exactness", content: "∂M/∂y = 2x. ∂N/∂x = 2x. Since ∂M/∂y = ∂N/∂x, the equation is exact.", result: "∂M/∂y = ∂N/∂x = 2x  ✓ Exact" },
      { number: 3, title: "Find F(x,y)", content: "F = ∫M dx = ∫(2xy + 3)dx = x²y + 3x + g(y).", result: "F = x²y + 3x + g(y)" },
      { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = N = x² + 4y → g'(y) = 4y → g(y) = 2y².", result: "g(y) = 2y²" },
    ]}
    finalAnswer="x²y + 3x + 2y² = C"
    explanationTitle="Understanding Exact Differential Equations"
    explanationContent={
      <div className="space-y-3">
        <p>An equation M(x,y)dx + N(x,y)dy = 0 is <strong className="text-foreground">exact</strong> if there exists a function F(x,y) such that ∂F/∂x = M and ∂F/∂y = N. The solution is then F(x,y) = C.</p>
        <p>The <strong className="text-foreground">exactness test</strong> is: ∂M/∂y = ∂N/∂x (assuming continuous second partial derivatives). If not exact, an integrating factor may make it exact.</p>
      </div>
    }
    faqItems={[
      { question: "How do you test if a differential equation is exact?", answer: "For M dx + N dy = 0, compute ∂M/∂y and ∂N/∂x. If they're equal, the equation is exact." },
      { question: "What if the equation is not exact?", answer: "Look for an integrating factor μ(x), μ(y), or μ(x,y) that makes μM dx + μN dy = 0 exact. Common cases: μ depends on x alone or y alone." },
      { question: "What is the relationship between exact equations and conservative fields?", answer: "An exact equation corresponds to a conservative vector field F = (M, N) with potential function F. The solution curves are level curves of this potential." },
    ]}
    relatedLinks={[
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default ExactnessTutorialPage;
