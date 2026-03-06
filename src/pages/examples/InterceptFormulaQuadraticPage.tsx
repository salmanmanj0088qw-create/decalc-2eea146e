import ExamplePageTemplate from "@/components/templates/ExamplePageTemplate";

const InterceptFormulaQuadraticPage = () => (
  <ExamplePageTemplate
    seoTitle="Intercept Formula Quadratic — Find x and y Intercepts"
    seoDescription="Learn how to find the x-intercepts and y-intercept of a quadratic function using the intercept formula. Worked example with step-by-step solution."
    canonicalPath="/differential-equation-calculator/examples/intercept-formula-quadratic/"
    h1="Intercept Formula for Quadratic Equations"
    subtitle="Find the x-intercepts and y-intercept of a quadratic function with a complete worked example."
    exampleEquation="f(x) = 2x² − 8x + 6"
    exampleDescription="Find all intercepts of f(x) = 2x² − 8x + 6."
    steps={[
      { number: 1, title: "Find the y-intercept", content: "Set x = 0: f(0) = 2(0)² − 8(0) + 6.", result: "y-intercept: (0, 6)" },
      { number: 2, title: "Find x-intercepts (set f(x) = 0)", content: "Solve 2x² − 8x + 6 = 0. Divide by 2: x² − 4x + 3 = 0.", result: "x² − 4x + 3 = 0" },
      { number: 3, title: "Factor", content: "(x − 1)(x − 3) = 0.", result: "x = 1 or x = 3" },
      { number: 4, title: "Write all intercepts", content: "The function crosses the y-axis at (0,6) and the x-axis at (1,0) and (3,0).", result: "y-int: (0,6), x-ints: (1,0) and (3,0)" },
    ]}
    finalAnswer="y-intercept: (0, 6) | x-intercepts: (1, 0) and (3, 0)"
    explanationTitle="How to Find Intercepts of a Quadratic"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">y-intercept</strong> is found by setting x = 0, giving f(0) = c (the constant term). The <strong className="text-foreground">x-intercepts</strong> (roots/zeros) are found by solving ax² + bx + c = 0 using factoring, the quadratic formula, or completing the square.</p>
        <p>The <strong className="text-foreground">intercept form</strong> of a quadratic is f(x) = a(x − p)(x − q), where p and q are the x-intercepts. This form makes it easy to read off the roots directly.</p>
        <p>In differential equations, the roots of the characteristic equation are analogous to x-intercepts — they determine the fundamental solutions of the ODE.</p>
      </div>
    }
    faqItems={[
      { question: "What is the intercept formula for a quadratic?", answer: "The intercept (factored) form is f(x) = a(x − p)(x − q), where p and q are x-intercepts. The y-intercept is always the constant term c in standard form." },
      { question: "How many x-intercepts can a quadratic have?", answer: "A quadratic can have 0, 1, or 2 x-intercepts, determined by the discriminant b²−4ac." },
      { question: "What if the quadratic doesn't cross the x-axis?", answer: "If the discriminant is negative, the quadratic has no real x-intercepts. The parabola sits entirely above or below the x-axis." },
    ]}
    relatedLinks={[
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "Domain and Range Calculator", href: "/differential-equation-calculator/calculators/domain-range-calculator" },
    ]}
  />
);

export default InterceptFormulaQuadraticPage;
