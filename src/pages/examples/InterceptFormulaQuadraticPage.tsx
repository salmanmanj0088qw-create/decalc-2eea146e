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
      { number: 3, title: "Factor", content: "Find two numbers that multiply to 3 and add to −4: −1 and −3.", result: "(x − 1)(x − 3) = 0" },
      { number: 4, title: "Solve for x", content: "Set each factor to zero: x − 1 = 0 or x − 3 = 0.", result: "x = 1 or x = 3" },
      { number: 5, title: "Write all intercepts", content: "The function crosses the y-axis at (0,6) and the x-axis at (1,0) and (3,0).", result: "y-int: (0,6), x-ints: (1,0) and (3,0)" },
    ]}
    finalAnswer="y-intercept: (0, 6) | x-intercepts: (1, 0) and (3, 0)"
    explanationTitle="How to Find Intercepts of a Quadratic"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">y-intercept</strong> of any function is found by setting x = 0 and evaluating f(0). For a quadratic f(x) = ax² + bx + c, the y-intercept is simply the constant term c, giving the point (0, c). This makes the y-intercept the easiest intercept to find — no solving required.</p>
        <p>The <strong className="text-foreground">x-intercepts</strong> (also called roots, zeros, or solutions) are found by solving f(x) = 0, which means setting ax² + bx + c = 0 and solving for x. You can use factoring (when roots are rational), the quadratic formula x = (−b ± √(b²−4ac))/(2a), or completing the square.</p>
        <p>The <strong className="text-foreground">intercept form</strong> (or factored form) of a quadratic is f(x) = a(x − p)(x − q), where p and q are the x-intercepts. This form makes it easy to read off the roots directly and is especially useful for graphing. Converting between standard form and intercept form is a fundamental skill in algebra.</p>
        <p>In differential equations, the roots of the characteristic equation are analogous to x-intercepts — they determine the fundamental solutions of the ODE. Just as x-intercepts tell you where a parabola crosses the x-axis, the roots of the characteristic polynomial tell you the exponential rates in the general solution.</p>
      </div>
    }
    detailedTheory="The intercept formula for quadratics connects three equivalent representations of the same polynomial, each revealing different information. The standard form f(x) = ax² + bx + c immediately gives the y-intercept (c) and the coefficients needed for the quadratic formula. The vertex form f(x) = a(x − h)² + k reveals the vertex (h, k) and the axis of symmetry x = h. The intercept (factored) form f(x) = a(x − p)(x − q) displays the x-intercepts p and q directly. Mastering the conversions between these three forms is essential for a complete understanding of quadratic functions. Converting from standard to intercept form requires finding the roots (factoring or quadratic formula). Converting from intercept to standard form requires expanding the product. Converting from standard to vertex form requires completing the square. Each conversion preserves the function but highlights different geometric features. The relationship between the three forms is governed by Vieta's formulas: p + q = −b/a (the x-intercepts sum to the negative ratio of coefficients) and p · q = c/a (they multiply to the constant-to-leading ratio). These formulas provide elegant checks and shortcuts. The axis of symmetry x = (p + q)/2 = −b/(2a) lies exactly halfway between the x-intercepts, reflecting the parabola's bilateral symmetry. In the complex plane, every quadratic has exactly two roots (counting multiplicity) by the Fundamental Theorem of Algebra. When the discriminant is negative, the x-intercepts become complex conjugates, and the parabola doesn't cross the x-axis. The 'intercepts' still exist in ℂ² but have no real geometric representation on the standard xy-plane. The notion of intercepts extends to higher-degree polynomials, rational functions, and transcendental functions, making it one of the most general and useful concepts in mathematical analysis."
    commonMistakes={[
      "Confusing x-intercepts with y-intercepts: x-intercepts have y = 0 (solve f(x) = 0); the y-intercept has x = 0 (evaluate f(0)).",
      "Forgetting to divide by the leading coefficient before factoring: for 2x² − 8x + 6 = 0, divide by 2 first to get x² − 4x + 3 = 0.",
      "Writing intercepts as single numbers instead of coordinate pairs: the x-intercept is the point (1, 0), not just '1'.",
      "Assuming every quadratic has two x-intercepts: when Δ < 0, there are no real x-intercepts; when Δ = 0, there is exactly one.",
      "Confusing the factored form a(x − p)(x − q) with a(x + p)(x + q): the signs matter — roots p and q appear with negative signs in the factors.",
      "Not verifying intercepts by substitution: always plug the intercept values back into the original function to confirm f(x) = 0 or f(0) = c."
    ]}
    proTips={[
      "The y-intercept is always the constant term c — no computation needed. For f(x) = 2x² − 8x + 6, the y-intercept is (0, 6) by inspection.",
      "Use the discriminant to predict the number of x-intercepts before solving: Δ > 0 → 2 intercepts, Δ = 0 → 1, Δ < 0 → 0.",
      "The axis of symmetry is the midpoint of the x-intercepts: (p + q)/2 = (1 + 3)/2 = 2. The vertex x-coordinate is always x = 2.",
      "To quickly find the vertex y-value, substitute the axis of symmetry x-value: f(2) = 2(4) − 8(2) + 6 = 8 − 16 + 6 = −2. Vertex: (2, −2).",
      "In graphing, plot the three intercepts and vertex, then sketch the parabola through these four points for an accurate graph.",
      "For word problems, interpret intercepts in context: if f(x) models height, x-intercepts are where the object hits the ground; the y-intercept is the initial height."
    ]}
    realWorldApplications="Understanding intercepts of quadratic functions has direct practical applications across many fields. In business, the break-even analysis of a product is essentially finding the x-intercepts of the profit function P(x) = Revenue − Cost. When P(x) = −ax² + bx − c (profit as a function of units sold), the x-intercepts give the break-even quantities, and the region between them represents profitable production levels. The y-intercept P(0) = −c represents the fixed costs (loss when nothing is produced). In physics, projectile motion provides the classic application: h(t) = −½gt² + v₀t + h₀ is a quadratic in time. The y-intercept h(0) = h₀ is the initial height, and the positive x-intercept gives the time of landing. Engineers use these intercepts to calculate range, flight time, and maximum height of projectiles, rockets, and ballistic trajectories. In environmental science, quadratic models of pollutant concentration C(t) = at² + bt + c have intercepts that indicate when contamination begins and when it reaches zero — critical for remediation planning. In architecture, parabolic arches are defined by their intercepts (the support points on the ground) and vertex (the apex). The intercept form f(x) = a(x − p)(x − q) directly gives the span width |p − q| and, with the leading coefficient a, determines the arch height. Even in sports analytics, the trajectory of a thrown ball, kicked soccer ball, or hit baseball follows a parabolic path whose intercepts with the ground determine the landing point and maximum distance."
    faqItems={[
      { question: "What is the intercept formula for a quadratic?", answer: "The intercept (factored) form is f(x) = a(x − p)(x − q), where p and q are x-intercepts. The y-intercept is always the constant term c in standard form." },
      { question: "How many x-intercepts can a quadratic have?", answer: "A quadratic can have 0, 1, or 2 x-intercepts, determined by the discriminant b²−4ac. Positive gives 2, zero gives 1, negative gives 0." },
      { question: "What if the quadratic doesn't cross the x-axis?", answer: "If the discriminant is negative, the quadratic has no real x-intercepts. The parabola sits entirely above or below the x-axis." },
      { question: "How do you convert from standard form to intercept form?", answer: "Find the roots using factoring or the quadratic formula, then write f(x) = a(x − r₁)(x − r₂) where r₁, r₂ are the roots." },
      { question: "Is the y-intercept always equal to c?", answer: "Yes — for f(x) = ax² + bx + c, f(0) = a(0) + b(0) + c = c. The y-intercept is always the constant term." },
      { question: "How do intercepts relate to differential equations?", answer: "The roots of a characteristic equation (analogous to x-intercepts) determine the exponential terms in the general solution of a linear ODE." },
    ]}
    additionalExamples={[
      { equation: "f(x) = x² − 4", answer: "y-int: (0, −4), x-ints: (2, 0) and (−2, 0)", note: "Difference of squares: (x − 2)(x + 2) = 0." },
      { equation: "f(x) = x² + 1", answer: "y-int: (0, 1), no real x-intercepts", note: "Δ = 0 − 4 = −4 < 0. Parabola sits above the x-axis." },
      { equation: "f(x) = −x² + 4x − 4", answer: "y-int: (0, −4), x-int: (2, 0) double root", note: "−(x − 2)² = 0. Parabola touches x-axis at one point." },
      { equation: "f(x) = 3x² − 12x", answer: "y-int: (0, 0), x-ints: (0, 0) and (4, 0)", note: "Factor: 3x(x − 4) = 0. The y-intercept IS an x-intercept here." },
    ]}
    relatedLinks={[
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "Domain and Range Calculator", href: "/differential-equation-calculator/calculators/domain-range-calculator" },
      { label: "Find the Discriminant", href: "/differential-equation-calculator/examples/find-discriminant" },
    ]}
  />
);

export default InterceptFormulaQuadraticPage;
